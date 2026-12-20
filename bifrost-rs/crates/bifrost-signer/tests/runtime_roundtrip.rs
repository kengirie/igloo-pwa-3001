use bifrost_core::types::{GroupPackage, SharePackage};
use bifrost_signer::{CompletedOperation, DeviceConfig, DeviceState, SignerInput, SigningDevice};
use frostr_utils::{CreateKeysetConfig, create_keyset};

fn build_signer(group: &GroupPackage, share: &SharePackage) -> SigningDevice {
    let peers = group
        .members
        .iter()
        .filter(|member| member.idx != share.idx)
        .map(|member| hex::encode(&member.pubkey[1..]))
        .collect::<Vec<_>>();
    SigningDevice::new(
        group.clone(),
        share.clone(),
        peers,
        DeviceState::new(share.idx, *share.seckey.expose_bytes()),
        DeviceConfig::default(),
    )
    .expect("build signer")
}

#[test]
fn onboarded_signer_can_respond_to_sign_request_after_nonce_advertisement() {
    let bundle = create_keyset(CreateKeysetConfig::new("Test Group", 2, 3)).expect("create keyset");
    let group = bundle.group.clone();
    let inviter_share = bundle.shares[0].clone();
    let requester_share = bundle.shares[1].clone();
    let inviter_pubkey = hex::encode(
        &group
            .members
            .iter()
            .find(|member| member.idx == inviter_share.idx)
            .expect("inviter member")
            .pubkey[1..],
    );

    let mut inviter = build_signer(&group, &inviter_share);
    let mut requester = build_signer(&group, &requester_share);

    let onboard_request = requester
        .apply(SignerInput::BeginOnboard {
            peer: inviter_pubkey.clone(),
        })
        .expect("begin onboard")
        .outbound;
    assert_eq!(onboard_request.len(), 1);
    let onboard_response = inviter
        .process_event(&onboard_request[0])
        .expect("process onboard request");
    assert_eq!(onboard_response.len(), 1);

    let effects = requester
        .apply(SignerInput::ProcessEvent {
            event: onboard_response[0].clone(),
        })
        .expect("process onboard response");
    assert!(effects.completions.iter().any(|completion| {
        matches!(
            completion,
            CompletedOperation::Onboard { nonces, .. } if !nonces.is_empty()
        )
    }));

    let ping_request = requester
        .apply(SignerInput::BeginPing {
            peer: inviter_pubkey,
        })
        .expect("requester begins ping")
        .outbound;
    assert_eq!(ping_request.len(), 1);
    let ping_response = inviter
        .process_event(&ping_request[0])
        .expect("inviter processes ping");
    assert_eq!(ping_response.len(), 1);

    let sign_request = inviter
        .initiate_sign([0xAB; 32])
        .expect("inviter initiates sign after requester ping");
    assert_eq!(sign_request.len(), 1);
    let sign_response = requester
        .process_event(&sign_request[0])
        .expect("requester responds to sign");
    assert!(!sign_response.is_empty());
}

#[test]
fn onboarded_signer_can_initiate_sign_with_inviter_bootstrap_nonces() {
    let bundle = create_keyset(CreateKeysetConfig::new("Test Group", 2, 3)).expect("create keyset");
    let group = bundle.group.clone();
    let inviter_share = bundle.shares[0].clone();
    let requester_share = bundle.shares[1].clone();
    let inviter_pubkey = hex::encode(
        &group
            .members
            .iter()
            .find(|member| member.idx == inviter_share.idx)
            .expect("inviter member")
            .pubkey[1..],
    );

    let mut inviter = build_signer(&group, &inviter_share);
    let mut requester = build_signer(&group, &requester_share);

    let onboard_request = requester
        .apply(SignerInput::BeginOnboard {
            peer: inviter_pubkey.clone(),
        })
        .expect("begin onboard")
        .outbound;
    let onboard_response = inviter
        .process_event(&onboard_request[0])
        .expect("process onboard request");
    requester
        .apply(SignerInput::ProcessEvent {
            event: onboard_response[0].clone(),
        })
        .expect("process onboard response");

    let outbound = requester
        .initiate_sign([0xCD; 32])
        .expect("requester initiates sign after onboarding");
    assert_eq!(outbound.len(), 1);
    let request_id = requester.latest_request_id().expect("latest request id");
    assert!(
        requester
            .state()
            .pending_operations
            .contains_key(&request_id),
        "sign request should create a pending operation"
    );
}

#[test]
fn sign_request_waits_for_manual_approval_when_required() {
    let bundle = create_keyset(CreateKeysetConfig::new("Test Group", 2, 3)).expect("create keyset");
    let group = bundle.group.clone();
    let inviter_share = bundle.shares[0].clone();
    let requester_share = bundle.shares[1].clone();
    let inviter_pubkey = hex::encode(
        &group
            .members
            .iter()
            .find(|member| member.idx == inviter_share.idx)
            .expect("inviter member")
            .pubkey[1..],
    );

    let mut inviter = build_signer(&group, &inviter_share);
    // Responder requires explicit local approval for inbound sign requests.
    let peers = group
        .members
        .iter()
        .filter(|member| member.idx != requester_share.idx)
        .map(|member| hex::encode(&member.pubkey[1..]))
        .collect::<Vec<_>>();
    let mut requester = SigningDevice::new(
        group.clone(),
        requester_share.clone(),
        peers,
        DeviceState::new(
            requester_share.idx,
            *requester_share.seckey.expose_bytes(),
        ),
        DeviceConfig {
            require_sign_approval: true,
            ..DeviceConfig::default()
        },
    )
    .expect("build approval-gated signer");

    let onboard_request = requester
        .apply(SignerInput::BeginOnboard {
            peer: inviter_pubkey.clone(),
        })
        .expect("begin onboard")
        .outbound;
    let onboard_response = inviter
        .process_event(&onboard_request[0])
        .expect("process onboard request");
    requester
        .apply(SignerInput::ProcessEvent {
            event: onboard_response[0].clone(),
        })
        .expect("process onboard response");
    let ping_request = requester
        .apply(SignerInput::BeginPing {
            peer: inviter_pubkey,
        })
        .expect("requester begins ping")
        .outbound;
    inviter
        .process_event(&ping_request[0])
        .expect("inviter processes ping");

    // First request: held, nothing sent back, summary exposes the hash.
    let sign_request = inviter
        .initiate_sign([0xAB; 32])
        .expect("inviter initiates sign");
    let held = requester
        .process_event(&sign_request[0])
        .expect("requester holds sign request");
    assert!(held.is_empty(), "no partial signature before approval");
    let pending = requester.pending_sign_approvals();
    assert_eq!(pending.len(), 1);
    assert_eq!(pending[0].hashes_hex, vec![hex::encode([0xAB; 32])]);
    assert_eq!(pending[0].sender_idx, inviter_share.idx);

    // Reject: error envelope goes back, queue drains, still no partial.
    let rejected = requester
        .apply(SignerInput::RejectSignRequest {
            request_id: pending[0].request_id.clone(),
        })
        .expect("reject held request")
        .outbound;
    assert_eq!(rejected.len(), 1);
    assert!(requester.pending_sign_approvals().is_empty());

    // Second request: approve produces the partial signature response.
    let sign_request = inviter
        .initiate_sign([0xCD; 32])
        .expect("inviter initiates second sign");
    let held = requester
        .process_event(&sign_request[0])
        .expect("requester holds second sign request");
    assert!(held.is_empty());
    let pending = requester.pending_sign_approvals();
    assert_eq!(pending.len(), 1);
    let approved = requester
        .apply(SignerInput::ApproveSignRequest {
            request_id: pending[0].request_id.clone(),
        })
        .expect("approve held request")
        .outbound;
    assert_eq!(approved.len(), 1);
    assert!(requester.pending_sign_approvals().is_empty());

    // Initiator aggregates and completes with a signature.
    let effects = inviter
        .apply(SignerInput::ProcessEvent {
            event: approved[0].clone(),
        })
        .expect("inviter processes partial");
    assert!(effects.completions.iter().any(|completion| {
        matches!(
            completion,
            CompletedOperation::Sign { signatures, .. } if !signatures.is_empty()
        )
    }));
}
