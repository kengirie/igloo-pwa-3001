# igloo-pwa-3001

Igloo PWA (FROSTR v2) rebuilt with a working **manual per-request approval
gate** for inbound FROST sign requests, deployable to GitHub Pages.

Upstream Igloo PWA never implemented Pending Approvals
(`pendingApprovalRows: []` hardcoded; the panel was a deferred empty
state), and the bifrost WASM runtime auto-responded to sign requests
inside `handle_inbound_event`. This fork fixes that at the source:

- `bifrost-rs`: new `DeviceConfig.require_sign_approval`. When set, an
  inbound `SignRequest` is validated and **queued** — no nonce is
  consumed and no partial signature is produced — until the host calls
  approve/reject. New WASM exports: `pending_sign_approvals()`,
  `approve_sign_request(id)`, `reject_sign_request(id)`.
- `igloo-shared`: `require_sign_approval` signer setting (default
  **true**; only explicit `false` disables), node/API wrappers, a
  `sign-approval-pending` event, and relay-ingress resubscribe on
  subscription close / page visibility return (bifrost events are
  ephemeral kind 20000, so a dropped subscription silently lost
  requests — observed 2026-12-20).
- `igloo-pwa` / `igloo-ui`: Pending Approvals card now lists held
  requests (peer share #, kind, hash(es), content if present) with
  Approve / Reject buttons. Relative Vite base (`./`) and base-relative
  WASM URLs so the site works under a Pages project subpath.

## Deploy to GitHub Pages

1. Create a repo (suggested name: `igloo-pwa-3001`) and push this tree.
2. Settings → Pages → Source: **GitHub Actions**.
3. Push to `main` (or run the workflow manually). The workflow in
   `.github/workflows/pages.yml` builds the WASM from `bifrost-rs`,
   builds the PWA, and deploys `igloo-pwa/dist`.
4. Site URL: `https://<user>.github.io/igloo-pwa-3001/`

Alternatively deploy the prebuilt `igloo-pwa/dist` to a `gh-pages`
branch. Note the trust caveat either way: whoever serves the page
serves the code that holds the share in `localStorage`. GitHub Pages
removes the nsite-gateway middleman but is still third-party hosting;
throwaway/low-stakes keys only until the stack is audited.

## Local build

```sh
export PATH="$HOME/.cargo/bin:$PATH"   # rustup + wasm-pack required
npm --prefix igloo-shared run build:browser-wasm
npm --prefix igloo-pwa run build:browser-wasm
cd igloo-pwa && npx vite build        # tsc step has a pre-existing
                                      # test-only export skew upstream
```

<!-- deploy trigger 2026-12-20 -->
