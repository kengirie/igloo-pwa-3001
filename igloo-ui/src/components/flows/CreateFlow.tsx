import * as React from 'react';
import { AlertTriangle, Check, Copy, EyeOff, HelpCircle, KeyRound, Loader2, Pencil, Play, QrCode, RefreshCw, RotateCcw, Square, X } from 'lucide-react';

import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { PasswordField } from '../ui/password-field';
import { StatusDot } from '../ui/status-indicator';
import { Textarea } from '../ui/textarea';
import { CRITICAL_E2E_TEST_IDS } from '../../lib/e2e-test-ids';
import { passwordManagerOptOutProps } from '../../lib/password-manager';
import { useLocale } from '../../lib/i18n';

export type SharedCreateFormState = {
  groupName: string;
  threshold: string;
  count: string;
  privateKey?: string;
};

export type SharedRotationSource = {
  packageText: string;
  packagePassword: string;
};

export type SharedGeneratedShare = {
  name: string;
  member_idx: number;
  share_public_key: string;
};

export type SharedDistributionDraft = {
  label: string;
  packagePassword: string;
  confirmPassword: string;
};

export type SharedDistributionStatus = 'draft' | 'packaged' | 'delivered' | 'saved' | 'onboarded';

export type SharedDistributionResult = {
  status: SharedDistributionStatus;
  label: string;
  packageText?: string;
};

export type SharedDistributionAction = 'prepare' | 'copy' | 'qr' | 'save' | 'mark' | 'cancel' | 'revert';

export type SharedLocalSaveDraft = {
  label: string;
  relayUrls: string;
  primarySecret: string;
  secondarySecret?: string;
};

export type SharedOnboardProfilePreview = {
  label: string;
  sharePublicKey: string;
  groupPublicKey: string;
  relays: string[];
};

export type SharedPeerPermissionRow = {
  label: string;
  detail?: string;
  enabled: Array<'sign' | 'ecdh' | 'ping' | 'onboard'>;
};

export function CreateFlowTaskBanner({
  kicker,
  description,
  points,
}: {
  kicker: string;
  description: React.ReactNode;
  points: string[];
}) {
  return (
    <section className="igloo-task-banner">
      <span className="igloo-task-kicker">{kicker}</span>
      {description ? <p>{description}</p> : null}
      <div className="igloo-task-points">
        {points.map((point, index) => {
          const [title, ...detailParts] = point.split('|');
          const detail = detailParts.join('|');
          return (
            <span key={point}>
              <em>{index + 1}</em>
              {detail ? (
                <strong>
                  {title}
                  <small>{detail}</small>
                </strong>
              ) : (
                point
              )}
            </span>
          );
        })}
      </div>
    </section>
  );
}

function CreateActionRow({ onBack, children }: { onBack?: () => void; children: React.ReactNode }) {
  const { t } = useLocale();
  if (!onBack) return <>{children}</>;
  return (
    <div className="igloo-create-action-row">
      <Button type="button" variant="secondary" className="igloo-create-back-action" data-testid={CRITICAL_E2E_TEST_IDS.createBack} onClick={onBack}>
        {t('common.back')}
      </Button>
      {children}
    </div>
  );
}

export function CreateFlowGenerateCard({
  groupName,
  threshold,
  count,
  privateKey = '',
  onChangeForm,
  onGenerate,
  onBack,
}: {
  groupName: string;
  threshold: string;
  count: string;
  privateKey?: string;
  onChangeForm: (
    field: 'groupName' | 'threshold' | 'count' | 'privateKey',
    value: string,
  ) => void;
  onGenerate: () => void;
  onBack?: () => void;
}) {
  const { t } = useLocale();
  const thresholdValue = Number.parseInt(threshold, 10) || 2;
  const countValue = Number.parseInt(count, 10) || 3;
  const thresholdSummary = t('create.thresholdSummary', { threshold: thresholdValue, count: countValue });

  const adjustNumber = (field: 'threshold' | 'count', direction: -1 | 1) => {
    const currentValue = field === 'threshold' ? thresholdValue : countValue;
    const nextValue = Math.max(2, currentValue + direction);
    onChangeForm(field, String(nextValue));
  };

  return (
    <div className="igloo-create-keyset-form">
      <label className="igloo-create-field">
        <span>{t('create.name')}</span>
        <div className="igloo-create-input-shell">
          <Pencil size={16} aria-hidden="true" />
          <input
            aria-label={t('create.name')}
            value={groupName}
            onChange={(event) => onChangeForm('groupName', event.target.value)}
            placeholder={t('create.namePlaceholder')}
          />
        </div>
      </label>

      <div className="igloo-create-threshold-row">
        <CreateCounterControl
          label={t('create.threshold')}
          value={threshold}
          onDecrease={() => adjustNumber('threshold', -1)}
          onIncrease={() => adjustNumber('threshold', 1)}
          onChange={(value) => onChangeForm('threshold', value)}
        />
        <span className="igloo-create-threshold-divider">/</span>
        <CreateCounterControl
          label={t('create.total')}
          value={count}
          onDecrease={() => adjustNumber('count', -1)}
          onIncrease={() => adjustNumber('count', 1)}
          onChange={(value) => onChangeForm('count', value)}
        />
      </div>

      <p className="igloo-create-threshold-help">{thresholdSummary}</p>

      <label className="igloo-create-field">
        <span className="igloo-create-label-with-help">
          {t('create.existingKey')}
          <HelpCircle size={14} aria-hidden="true" />
        </span>
        <div className="igloo-create-private-row">
          <div className="igloo-create-input-shell">
            <input
              aria-label={t('create.existingKey')}
              value={privateKey}
              onChange={(event) => onChangeForm('privateKey', event.target.value)}
              placeholder={t('create.existingKeyPlaceholder')}
            />
            <EyeOff size={16} aria-hidden="true" />
          </div>
        </div>
        <small>{t('create.existingKeyHelp')}</small>
      </label>

      <CreateActionRow onBack={onBack}>
        <Button type="button" className="igloo-create-primary-action" data-testid={CRITICAL_E2E_TEST_IDS.createGenerateNext} onClick={onGenerate}>
          {t('common.next')}
        </Button>
      </CreateActionRow>
    </div>
  );
}

function CreateCounterControl({
  label,
  value,
  onDecrease,
  onIncrease,
  onChange,
}: {
  label: string;
  value: string;
  onDecrease: () => void;
  onIncrease: () => void;
  onChange: (value: string) => void;
}) {
  const { t } = useLocale();
  return (
    <label className="igloo-create-field">
      <span className="igloo-create-label-with-help">
        {label}
        <HelpCircle size={14} aria-hidden="true" />
      </span>
      <div className="igloo-create-counter">
        <button type="button" aria-label={t('create.decrease', { label })} onClick={onDecrease}>
          -
        </button>
        <input
          aria-label={label}
          type="number"
          min={2}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <button type="button" aria-label={t('create.increase', { label })} onClick={onIncrease}>
          +
        </button>
      </div>
    </label>
  );
}

export function RotateKeysetPanel({
  sourceProfileId,
  availableProfiles,
  rotationSources,
  onChangeSourceProfile,
  onChangeRotationSource,
  onAddRotationSource,
  onRemoveRotationSource,
  onRotate,
  title,
  description,
  actionLabel,
}: {
  sourceProfileId: string;
  availableProfiles: Array<{ id: string; label: string }>;
  rotationSources: SharedRotationSource[];
  onChangeSourceProfile: (profileId: string) => void;
  onChangeRotationSource: (index: number, field: 'packageText' | 'packagePassword', value: string) => void;
  onAddRotationSource: () => void;
  onRemoveRotationSource: (index: number) => void;
  onRotate: () => void;
  title?: string;
  description?: string;
  actionLabel?: string;
}) {
  const { t } = useLocale();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title ?? t('rotate.panelTitle')}</CardTitle>
        {description ?? t('rotate.panelDesc') ? <CardDescription>{description ?? t('rotate.panelDesc')}</CardDescription> : null}
      </CardHeader>
      <CardContent className="igloo-stack">
        <label>
          {t('rotate.sourceProfile')}
          <select
            data-testid={CRITICAL_E2E_TEST_IDS.rotateSourceProfile}
            value={sourceProfileId}
            onChange={(event) => onChangeSourceProfile(event.target.value)}
          >
            <option value="">{t('rotate.selectProfile')}</option>
            {availableProfiles.map((profile) => (
              <option key={profile.id} value={profile.id}>
                {profile.label}
              </option>
            ))}
          </select>
        </label>
        <div className="igloo-stack">
          {rotationSources.map((source, index) => (
            <div key={`rotation-source-${index}`} className="igloo-generated-card">
              <header>
                <strong>{t('rotate.recoveryShare', { idx: index + 1 })}</strong>
              </header>
              <label>
                bfshare
                <Textarea
                  className="min-h-[96px]"
                  value={source.packageText}
                  onChange={(event) => onChangeRotationSource(index, 'packageText', event.target.value)}
                  placeholder="bfshare1..."
                />
              </label>
              <label>
                {t('create.packagePassword')}
                <input
                  type="password"
                  {...passwordManagerOptOutProps}
                  value={source.packagePassword}
                  onChange={(event) => onChangeRotationSource(index, 'packagePassword', event.target.value)}
                />
              </label>
              <div className="igloo-button-row">
                <Button type="button" size="sm" variant="secondary" onClick={() => onRemoveRotationSource(index)}>
                  {t('common.remove')}
                </Button>
              </div>
            </div>
          ))}
          <div className="igloo-button-row">
            <Button type="button" size="sm" variant="secondary" data-testid={CRITICAL_E2E_TEST_IDS.rotateAddSource} onClick={onAddRotationSource}>
              {t('rotate.addSource')}
            </Button>
          </div>
        </div>
        <div className="igloo-button-row">
          <Button type="button" size="sm" data-testid={CRITICAL_E2E_TEST_IDS.rotateSubmit} onClick={onRotate}>
            {actionLabel ?? t('rotate.panelAction')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function CreateFlowSharePicker({
  shares,
  selectedMemberIdx,
  onSelect,
}: {
  shares: SharedGeneratedShare[];
  selectedMemberIdx: number | null;
  onSelect: (memberIdx: number) => void;
}) {
  const { t } = useLocale();
  return (
    <div className="igloo-flow-list">
      {shares.map((share) => (
        <div
          key={share.member_idx}
          className={selectedMemberIdx === share.member_idx ? 'igloo-flow-card is-selected' : 'igloo-flow-card'}
        >
          <button type="button" className="igloo-flow-card-select" onClick={() => onSelect(share.member_idx)}>
            <strong>{share.name}</strong>
            <span>{t('create.member', { idx: share.member_idx })}</span>
            <small>{share.share_public_key}</small>
          </button>
        </div>
      ))}
    </div>
  );
}

export function CreateFlowLocalSaveCard({
  share,
  draft,
  actionLabel,
  actionVariant = 'default',
  title = share.name,
  subtitle,
  labelInputLabel,
  primarySecretLabel,
  secondarySecretLabel,
  relayLabel,
  relayPlaceholder,
  onLabelChange,
  onPrimarySecretChange,
  onSecondarySecretChange,
  onRelayUrlsChange,
  onAction,
}: {
  share: SharedGeneratedShare;
  draft: SharedLocalSaveDraft;
  actionLabel: string;
  actionVariant?: 'default' | 'secondary';
  title?: string;
  subtitle?: string;
  labelInputLabel?: string;
  primarySecretLabel: string;
  secondarySecretLabel?: string;
  relayLabel?: string;
  relayPlaceholder?: string;
  onLabelChange: (value: string) => void;
  onPrimarySecretChange: (value: string) => void;
  onSecondarySecretChange?: (value: string) => void;
  onRelayUrlsChange: (value: string) => void;
  onAction: () => void;
}) {
  const { t } = useLocale();
  return (
    <section className="igloo-panel igloo-stack">
      <div>
        <strong>{title}</strong>
        <p className="igloo-message-muted">{subtitle ?? t('create.member', { idx: share.member_idx })}</p>
      </div>
      <div className="igloo-two-up">
        <label>
          {labelInputLabel ?? t('create.deviceLabel')}
          <input
            value={draft.label}
            onChange={(event) => onLabelChange(event.target.value)}
          />
        </label>
        <label>
          {primarySecretLabel}
          <input
            type="password"
            {...passwordManagerOptOutProps}
            value={draft.primarySecret}
            onChange={(event) => onPrimarySecretChange(event.target.value)}
          />
        </label>
      </div>
      {secondarySecretLabel ? (
        <label>
          {secondarySecretLabel}
          <input
            type="password"
            {...passwordManagerOptOutProps}
            value={draft.secondarySecret ?? ''}
            onChange={(event) => onSecondarySecretChange?.(event.target.value)}
          />
        </label>
      ) : null}
      <label>
        {relayLabel ?? t('create.relayUrls')}
        <Textarea
          className="min-h-[96px]"
          placeholder={relayPlaceholder ?? t('create.relayPlaceholder')}
          value={draft.relayUrls}
          onChange={(event) => onRelayUrlsChange(event.target.value)}
        />
      </label>
      <div className="igloo-button-row">
        <Button
          type="button"
          size="sm"
          variant={actionVariant}
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      </div>
    </section>
  );
}

export function CreateFlowShareSelection({
  shares,
  selectedMemberIdx,
  keysetName,
  groupPublicKey,
  actionLabel,
  onSelectShare,
  onCopyGroupPublicKey,
  onAction,
  onBack,
}: {
  shares: SharedGeneratedShare[];
  selectedMemberIdx: number | null;
  keysetName: string;
  groupPublicKey: string;
  actionLabel?: string;
  onSelectShare: (memberIdx: number) => void;
  onCopyGroupPublicKey: () => void;
  onAction: () => void;
  onBack?: () => void;
}) {
  const { t } = useLocale();
  const selectedShare = shares.find((share) => share.member_idx === selectedMemberIdx) ?? shares[0] ?? null;

  return (
    <div className="igloo-create-profile-form">
      <section className="igloo-create-profile-panel">
        <header>
          <h3>{t('create.groupKey')}</h3>
        </header>
        <div className="igloo-create-profile-summary">
          <div>
            <span>{keysetName}</span>
            <strong>{groupPublicKey}</strong>
          </div>
          <Button type="button" size="sm" variant="secondary" data-testid={CRITICAL_E2E_TEST_IDS.selectShareCopyGroupKey} onClick={onCopyGroupPublicKey}>
            <Copy size={13} aria-hidden="true" />
            {t('create.copyGroupKey')}
          </Button>
        </div>
      </section>

      <section className="igloo-create-profile-panel">
        <header>
          <h3>{t('create.chooseShare')}</h3>
          <p>{t('create.chooseShareDesc')}</p>
        </header>
        <div className="igloo-create-share-list">
          {shares.map((share) => {
            const isSelected = share.member_idx === selectedShare?.member_idx;
            return (
              <button
                type="button"
                key={share.member_idx}
                className={isSelected ? 'igloo-create-share-option is-selected' : 'igloo-create-share-option'}
                data-testid={CRITICAL_E2E_TEST_IDS.selectShareOption}
                data-member-idx={share.member_idx}
                onClick={() => onSelectShare(share.member_idx)}
                aria-pressed={isSelected}
              >
                <span className="igloo-create-share-radio" aria-hidden="true" />
                <span className="igloo-create-share-copy">
                  <strong>{share.name}</strong>
                  <small>{share.share_public_key}</small>
                </span>
                <span className="igloo-create-share-state">
                  {isSelected ? t('create.saveHere') : t('create.distribute')}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <CreateActionRow onBack={onBack}>
        <Button type="button" className="igloo-create-primary-action" data-testid={CRITICAL_E2E_TEST_IDS.selectShareNext} onClick={onAction}>
          {actionLabel ?? t('common.next')}
        </Button>
      </CreateActionRow>
    </div>
  );
}

export type RelayPingFn = (url: string) => Promise<{ latencyMs?: number; error?: string }>;

type RelayPingState = { status: 'idle' | 'pinging' | 'ok' | 'failed'; latencyMs?: number };

function RelayList({
  relays,
  onChange,
  onPing,
  readOnly = false,
}: {
  relays: string[];
  onChange: (relays: string[]) => void;
  onPing?: RelayPingFn;
  readOnly?: boolean;
}) {
  const { t } = useLocale();
  const [pings, setPings] = React.useState<Record<string, RelayPingState>>({});
  const [draft, setDraft] = React.useState('');

  const runPing = React.useCallback(
    async (url: string) => {
      if (!onPing) return;
      setPings((current) => ({ ...current, [url]: { status: 'pinging' } }));
      const result = await onPing(url);
      setPings((current) => ({
        ...current,
        [url]:
          typeof result.latencyMs === 'number'
            ? { status: 'ok', latencyMs: result.latencyMs }
            : { status: 'failed' },
      }));
    },
    [onPing],
  );

  // Auto-ping relays that don't yet have a recorded result (initial mount + new adds).
  React.useEffect(() => {
    for (const url of relays) {
      if (!pings[url]) void runPing(url);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [relays]);

  function addRelay() {
    const next = draft.trim();
    if (!next || relays.includes(next)) {
      setDraft('');
      return;
    }
    onChange([...relays, next]);
    setDraft('');
  }

  return (
    <div className="igloo-create-relay-list" data-testid={CRITICAL_E2E_TEST_IDS.relayList}>
      {relays.map((relay) => {
        const ping = pings[relay];
        const status = ping?.status ?? 'idle';
        const dotState = status === 'ok' ? 'online' : status === 'failed' ? 'offline' : status === 'pinging' ? 'warning' : 'idle';
        return (
          <div className="igloo-create-relay-row" key={relay} data-testid={CRITICAL_E2E_TEST_IDS.relayRow} data-relay-url={relay}>
            <span className="igloo-create-relay-url">{relay}</span>
            <span className="igloo-create-relay-status" aria-label={t('create.relayStatus')}>
              {status === 'pinging' ? (
                <Loader2 size={14} aria-hidden="true" className="igloo-spin" />
              ) : (
                <StatusDot state={dotState} />
              )}
            </span>
            <span className="igloo-create-relay-ping">{ping?.latencyMs != null ? `${ping.latencyMs}ms` : '---'}</span>
            <button
              type="button"
              className="igloo-create-relay-icon"
              aria-label={t('create.pingRelay')}
              onClick={() => void runPing(relay)}
              disabled={!onPing || status === 'pinging'}
            >
              <RefreshCw size={14} aria-hidden="true" />
            </button>
            {readOnly ? null : (
              <button
                type="button"
                className="igloo-create-relay-icon igloo-create-relay-remove"
                aria-label={t('create.removeRelay')}
                onClick={() => onChange(relays.filter((entry) => entry !== relay))}
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        );
      })}
      {readOnly ? null : (
        <div className="igloo-create-relay-add">
          <input
            aria-label={t('create.addRelay')}
            data-testid={CRITICAL_E2E_TEST_IDS.relayAddInput}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                addRelay();
              }
            }}
            placeholder="wss://relay.example.com"
          />
          <Button type="button" size="sm" variant="secondary" data-testid={CRITICAL_E2E_TEST_IDS.relayAddSubmit} onClick={addRelay}>
            {t('create.addRelay')}
          </Button>
        </div>
      )}
    </div>
  );
}

export function CreateFlowProfileSetup({
  draft,
  actionLabel,
  onLabelChange,
  onPrimarySecretChange,
  onSecondarySecretChange,
  onRelaysChange,
  onPingRelay,
  onAction,
  onBack,
  lockIdentity = false,
  lockName = lockIdentity,
}: {
  draft: SharedLocalSaveDraft;
  actionLabel: string;
  onLabelChange: (value: string) => void;
  onPrimarySecretChange: (value: string) => void;
  onSecondarySecretChange: (value: string) => void;
  onRelaysChange: (relays: string[]) => void;
  onPingRelay?: RelayPingFn;
  onAction: () => void;
  onBack?: () => void;
  lockIdentity?: boolean;
  // Whether the device name is read-only. Defaults to lockIdentity so existing
  // callers are unchanged; the onboard flow opts out so the recipient can name
  // their own device while the keyset relays stay locked.
  lockName?: boolean;
}) {
  const { t } = useLocale();
  const relayRows = draft.relayUrls
    .split(/\r?\n/)
    .map((relay) => relay.trim())
    .filter(Boolean);

  return (
    <div className="igloo-create-profile-form">
      <label className="igloo-create-profile-field">
        <span>{t('profile.name')}</span>
        {t('profile.nameHelp') ? <small>{t('profile.nameHelp')}</small> : null}
        <input
          aria-label={t('profile.name')}
          data-testid={CRITICAL_E2E_TEST_IDS.saveProfileName}
          value={draft.label}
          onChange={(event) => onLabelChange(event.target.value)}
          readOnly={lockName}
        />
      </label>

      <section className="igloo-create-profile-section">
        <header>
          <h3>{t('profile.passwordTitle')}</h3>
          {t('profile.passwordDesc') ? <p>{t('profile.passwordDesc')}</p> : null}
        </header>
        <div className="igloo-create-profile-passwords">
          <label>
            <span>{t('profile.password')}</span>
            <PasswordField
              aria-label={t('profile.password')}
              data-testid={CRITICAL_E2E_TEST_IDS.saveProfilePassword}
              value={draft.primarySecret}
              onChange={(event) => onPrimarySecretChange(event.target.value)}
            />
          </label>
          <label>
            <span>{t('profile.confirm')}</span>
            <PasswordField
              aria-label={t('profile.confirm')}
              data-testid={CRITICAL_E2E_TEST_IDS.saveProfileConfirm}
              value={draft.secondarySecret ?? ''}
              onChange={(event) => onSecondarySecretChange(event.target.value)}
            />
          </label>
        </div>
      </section>

      <section className="igloo-create-profile-section">
        <header>
          <h3>{t('profile.relays')}</h3>
        </header>
        <RelayList
          relays={relayRows}
          onChange={onRelaysChange}
          onPing={onPingRelay}
          readOnly={lockIdentity}
        />
      </section>

      <CreateActionRow onBack={onBack}>
        <Button type="button" className="igloo-create-primary-action" data-testid={CRITICAL_E2E_TEST_IDS.saveProfileNext} onClick={onAction}>
          {actionLabel}
        </Button>
      </CreateActionRow>
    </div>
  );
}

export function CreateFlowReviewPanel({
  profileName,
  sharePublicKey,
  groupPublicKey,
  relays,
  actionLabel,
  onAccept,
  title,
  description,
}: {
  profileName: string;
  sharePublicKey: string;
  groupPublicKey: string;
  relays: string[];
  actionLabel: string;
  onAccept: () => void;
  title?: string;
  description?: string;
}) {
  const { t } = useLocale();
  const rows = [
    { label: t('create.deviceLabelRow'), value: profileName },
    { label: t('create.shareKey'), value: shortKey(sharePublicKey) },
    { label: t('create.groupKey'), value: shortKey(groupPublicKey) },
    { label: t('profile.relays'), value: t('create.relaysConnected', { count: relays.length }) },
  ];

  return (
    <div className="igloo-create-review-form">
      <section className="igloo-create-review-panel">
        <header>
          <span>{t('create.reviewKicker')}</span>
          <h3>{title ?? t('create.reviewTitle')}</h3>
          {description ?? t('create.reviewDesc') ? <p>{description ?? t('create.reviewDesc')}</p> : null}
        </header>
        <div className="igloo-create-review-summary">
          {rows.map((row) => (
            <div className="igloo-create-review-row" key={row.label}>
              <span>{row.label}</span>
              <strong>{row.value}</strong>
            </div>
          ))}
        </div>
      </section>
      <Button type="button" className="igloo-create-primary-action" onClick={onAccept}>
        {actionLabel}
      </Button>
    </div>
  );
}

function shortKey(value: string) {
  if (!value || value === 'n/a') return '—';
  if (value.length <= 18) return value;
  return `${value.slice(0, 10)}...${value.slice(-6)}`;
}

function statusLabel(t: (key: 'create.distDraft' | 'create.distPackaged' | 'create.distDelivered' | 'create.distSaved' | 'create.distOnboarded') => string, status: SharedDistributionStatus) {
  switch (status) {
    case 'packaged':
      return t('create.distPackaged');
    case 'delivered':
      return t('create.distDelivered');
    case 'saved':
      return t('create.distSaved');
    case 'onboarded':
      return t('create.distOnboarded');
    default:
      return t('create.distDraft');
  }
}

function packagePreview(t: (key: 'create.waitingPassword') => string, result?: SharedDistributionResult) {
  if (!result?.packageText) return t('create.waitingPassword');
  return `${result.packageText.slice(0, 24)}...`;
}

export type SharedDistributionPermission = 'sign' | 'ecdh' | 'ping' | 'onboard';

function CreatePermissionToggles({
  share,
  enabled,
  onTogglePermission,
}: {
  share: SharedGeneratedShare;
  enabled: SharedDistributionPermission[];
  onTogglePermission?: (memberIdx: number, permission: SharedDistributionPermission, enabled: boolean) => void;
}) {
  const { t } = useLocale();
  return (
    <div className="igloo-create-peer-permission-row">
      <div>
        <strong>{t('create.permissions')}</strong>
      </div>
      <div aria-label={t('create.permissions')}>
        {(['sign', 'ecdh', 'ping', 'onboard'] as const).map((permission) => {
          const isEnabled = enabled.includes(permission);
          return (
            <button
              type="button"
              key={permission}
              className={isEnabled ? `is-${permission}` : 'is-disabled'}
              aria-pressed={isEnabled}
              onClick={() => onTogglePermission?.(share.member_idx, permission, !isEnabled)}
            >
              {t(`method.${permission}` as const)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function OnboardingClientCard({
  running,
  relayCount,
  peerCount,
  signerPubkey,
  onStart,
  onStop,
}: {
  running: boolean;
  relayCount: number;
  peerCount?: number;
  signerPubkey?: string;
  onStart: () => void;
  onStop: () => void;
}) {
  const { t } = useLocale();
  const metaParts = [t('create.relayCount', { count: relayCount })];
  if (typeof peerCount === 'number') {
    metaParts.push(t('create.peerCount', { count: peerCount }));
  }
  if (signerPubkey) {
    metaParts.push(shortKey(signerPubkey));
  }

  return (
    <section className={running ? 'igloo-create-client-card is-running' : 'igloo-create-client-card'}>
      <div className="igloo-create-client-info">
        <header>
          <StatusDot state={running ? 'online' : 'offline'} />
          <strong>{t('create.clientTitle')}</strong>
          <span className="igloo-create-client-state">{running ? t('create.running') : t('create.stopped')}</span>
        </header>
        <p>{metaParts.join(' · ')}</p>
      </div>
      {running ? (
        <Button type="button" size="sm" variant="secondary" onClick={onStop}>
          <Square size={13} aria-hidden="true" />
          {t('create.stop')}
        </Button>
      ) : (
        <Button type="button" size="sm" onClick={onStart}>
          <Play size={13} aria-hidden="true" />
          {t('create.start')}
        </Button>
      )}
    </section>
  );
}

function CreateFlowDistributionCard({
  share,
  draft,
  result,
  permissions,
  onTogglePermission,
  onChangeDraft,
  onDistribute,
}: {
  share: SharedGeneratedShare;
  draft: SharedDistributionDraft;
  result?: SharedDistributionResult;
  permissions?: SharedDistributionPermission[];
  onTogglePermission?: (memberIdx: number, permission: SharedDistributionPermission, enabled: boolean) => void;
  onChangeDraft: (
    memberIdx: number,
    field: keyof SharedDistributionDraft,
    value: string,
  ) => void;
  onDistribute: (memberIdx: number, kind: SharedDistributionAction) => void;
}) {
  const { t } = useLocale();
  const status: SharedDistributionStatus = result?.status ?? 'draft';
  const isDraft = status === 'draft';
  const isPackaged = status === 'packaged';
  const isCompleted = status === 'delivered' || status === 'saved' || status === 'onboarded';
  const enabledPermissions = permissions ?? ['sign', 'ecdh', 'ping', 'onboard'];

  const statusClass =
    status === 'onboarded'
      ? 'igloo-create-distribution-status is-onboarded'
      : isCompleted || isPackaged
        ? 'igloo-create-distribution-status is-ready'
        : 'igloo-create-distribution-status';
  const cardClass =
    status === 'onboarded'
      ? 'igloo-create-distribution-card is-onboarded'
      : isCompleted || isPackaged
        ? 'igloo-create-distribution-card is-ready'
        : 'igloo-create-distribution-card';

  return (
    <section
      className={cardClass}
      data-testid={CRITICAL_E2E_TEST_IDS.distributionCard}
      data-member-idx={share.member_idx}
      data-status={status}
    >
      <header>
        <div>
          <h3>{share.name}</h3>
        </div>
        <span className={statusClass}>
          {isCompleted || isPackaged ? <Check size={12} aria-hidden="true" /> : null}
          {statusLabel(t, status)}
        </span>
      </header>

      <CreatePermissionToggles
        share={share}
        enabled={enabledPermissions}
        onTogglePermission={onTogglePermission}
      />

      {isDraft ? (
        <>
          <div className="igloo-create-package-password">
            <label>
              <span>{t('create.packagePassword')}</span>
              <input
                aria-label={t('create.packagePassword')}
                data-testid={CRITICAL_E2E_TEST_IDS.distributionPackagePassword}
                type="password"
                {...passwordManagerOptOutProps}
                value={draft.packagePassword}
                onChange={(event) => {
                  onChangeDraft(share.member_idx, 'packagePassword', event.target.value);
                  onChangeDraft(share.member_idx, 'confirmPassword', event.target.value);
                }}
                placeholder={t('create.passwordPlaceholder')}
              />
            </label>
          </div>
          <Button type="button" className="igloo-create-package-action" data-testid={CRITICAL_E2E_TEST_IDS.distributionPrepare} onClick={() => onDistribute(share.member_idx, 'prepare')}>
            <KeyRound size={14} aria-hidden="true" />
            {t('create.createPackage')}
          </Button>
        </>
      ) : null}

      {isPackaged ? (
        <>
          <div className="igloo-create-package-preview">
            <code>{packagePreview(t, result)}</code>
          </div>
          <div className="igloo-create-distribution-actions">
            <Button type="button" size="sm" variant="secondary" data-testid={CRITICAL_E2E_TEST_IDS.distributionCopy} onClick={() => onDistribute(share.member_idx, 'copy')}>
              <Copy size={13} aria-hidden="true" />
              {t('common.copy')}
            </Button>
            <Button type="button" size="sm" variant="secondary" data-testid={CRITICAL_E2E_TEST_IDS.distributionSave} onClick={() => onDistribute(share.member_idx, 'save')}>
              {t('common.save')}
            </Button>
            <Button type="button" size="sm" variant="secondary" data-testid={CRITICAL_E2E_TEST_IDS.distributionQr} onClick={() => onDistribute(share.member_idx, 'qr')}>
              <QrCode size={13} aria-hidden="true" />
              {t('common.qr')}
            </Button>
          </div>
          <div className="igloo-create-distribution-actions">
            <Button type="button" size="sm" variant="secondary" data-testid={CRITICAL_E2E_TEST_IDS.distributionCancel} onClick={() => onDistribute(share.member_idx, 'cancel')}>
              <X size={13} aria-hidden="true" />
              {t('common.cancel')}
            </Button>
            <Button type="button" size="sm" data-testid={CRITICAL_E2E_TEST_IDS.distributionMark} onClick={() => onDistribute(share.member_idx, 'mark')}>
              <Check size={13} aria-hidden="true" />
              {t('create.markDelivered')}
            </Button>
          </div>
        </>
      ) : null}

      {isCompleted ? (
        <div className="igloo-create-distribution-actions">
          <Button type="button" size="sm" variant="secondary" data-testid={CRITICAL_E2E_TEST_IDS.distributionRevert} onClick={() => onDistribute(share.member_idx, 'revert')}>
            <RotateCcw size={13} aria-hidden="true" />
            {t('create.revert')}
          </Button>
        </div>
      ) : null}
    </section>
  );
}

export function CreateFlowDistributionCards({
  shares,
  drafts,
  results,
  permissions = {},
  onTogglePermission,
  onChangeDraft,
  onDistribute,
  onFinish,
  onBack,
  finishLabel,
}: {
  shares: SharedGeneratedShare[];
  drafts: Record<number, SharedDistributionDraft>;
  results: Record<number, SharedDistributionResult>;
  permissions?: Record<number, SharedDistributionPermission[]>;
  onTogglePermission?: (memberIdx: number, permission: SharedDistributionPermission, enabled: boolean) => void;
  onChangeDraft: (
    memberIdx: number,
    field: keyof SharedDistributionDraft,
    value: string,
  ) => void;
  onDistribute: (memberIdx: number, kind: SharedDistributionAction) => void;
  onFinish: () => void;
  onBack?: () => void;
  finishLabel?: string;
}) {
  const { t } = useLocale();
  const orderedShares = [...shares].sort((a, b) => a.member_idx - b.member_idx);

  return (
    <div className="igloo-create-distribution-list">
      {orderedShares.map((share) => {
        const form = drafts[share.member_idx] ?? {
          label: share.name,
          packagePassword: '',
          confirmPassword: '',
        };
        const result = results[share.member_idx];
        return (
          <CreateFlowDistributionCard
            key={`distribution-${share.member_idx}`}
            share={share}
            draft={form}
            result={result}
            permissions={permissions[share.member_idx]}
            onTogglePermission={onTogglePermission}
            onChangeDraft={onChangeDraft}
            onDistribute={onDistribute}
          />
        );
      })}
      <CreateActionRow onBack={onBack}>
        <Button type="button" className="igloo-create-primary-action" data-testid={CRITICAL_E2E_TEST_IDS.distributionFinish} onClick={onFinish}>
          {finishLabel ?? t('create.finish')}
        </Button>
      </CreateActionRow>
    </div>
  );
}

export function CreateFlowDistributionSection({
  sectionTitle,
  sectionDescription,
  shares,
  drafts,
  results,
  permissions,
  onTogglePermission,
  onChangeDraft,
  onDistribute,
  onFinish,
  onBack,
  finishLabel,
  beforeCards,
}: {
  bannerKicker?: string;
  bannerDescription?: React.ReactNode;
  bannerPoints?: string[];
  sectionTitle: string;
  sectionDescription: string;
  shares: SharedGeneratedShare[];
  drafts: Record<number, SharedDistributionDraft>;
  results: Record<number, SharedDistributionResult>;
  permissions?: Record<number, SharedDistributionPermission[]>;
  onTogglePermission?: (memberIdx: number, permission: SharedDistributionPermission, enabled: boolean) => void;
  onChangeDraft: (
    memberIdx: number,
    field: keyof SharedDistributionDraft,
    value: string,
  ) => void;
  onDistribute: (memberIdx: number, kind: SharedDistributionAction) => void;
  onFinish: () => void;
  onBack?: () => void;
  finishLabel?: string;
  beforeCards?: React.ReactNode;
}) {
  return (
    <section className="igloo-create-distribution-form">
      {beforeCards}
      <div className="igloo-create-distribution-heading">
        <h3>{sectionTitle}</h3>
        <p>{sectionDescription}</p>
      </div>
      <CreateFlowDistributionCards
        shares={shares}
        drafts={drafts}
        results={results}
        permissions={permissions}
        onTogglePermission={onTogglePermission}
        onChangeDraft={onChangeDraft}
        onDistribute={onDistribute}
        onFinish={onFinish}
        onBack={onBack}
        finishLabel={finishLabel}
      />
    </section>
  );
}

export function OnboardPackageEntry({
  packageText,
  password,
  onPackageTextChange,
  onPasswordChange,
  onConnect,
  actionLabel,
}: {
  packageText: string;
  password: string;
  onPackageTextChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onConnect: () => void;
  actionLabel?: string;
}) {
  const { t } = useLocale();
  const hasPackage = packageText.trim().startsWith('bfonboard1');

  return (
    <div className="igloo-onboard-form">
      <section className="igloo-onboard-package-section">
        <label className="igloo-onboard-field">
          <span className="igloo-create-label-with-help">
            {t('onboard.package')}
            <HelpCircle size={14} aria-hidden="true" />
          </span>
          {t('onboard.packageHelp') ? <small>{t('onboard.packageHelp')}</small> : null}
          <Textarea
            aria-label="bfonboard"
            data-testid={CRITICAL_E2E_TEST_IDS.onboardPackageInput}
            value={packageText}
            onChange={(event) => onPackageTextChange(event.target.value)}
            placeholder="bfonboard1..."
          />
        </label>
        <div className="igloo-onboard-scan-row">
          <Button type="button" variant="secondary" disabled aria-disabled="true">
            <QrCode size={15} aria-hidden="true" />
            {t('onboard.scanQr')}
          </Button>
          {t('onboard.scanQrHelp') ? <small>{t('onboard.scanQrHelp')}</small> : null}
        </div>
        {hasPackage ? (
          <p className="igloo-onboard-valid-status">{t('onboard.validFormat')}</p>
        ) : null}
      </section>
      <div className="igloo-onboard-divider" />
      <section className="igloo-onboard-package-section">
        <label className="igloo-onboard-field">
          <span className="igloo-create-label-with-help">
            {t('onboard.password')}
            <HelpCircle size={14} aria-hidden="true" />
          </span>
          {t('onboard.passwordHelp') ? <small>{t('onboard.passwordHelp')}</small> : null}
          <PasswordField
            aria-label={t('onboard.password')}
            data-testid={CRITICAL_E2E_TEST_IDS.onboardPasswordInput}
            value={password}
            onChange={(event) => onPasswordChange(event.target.value)}
          />
        </label>
      </section>
      <Button type="button" className="igloo-create-primary-action" data-testid={CRITICAL_E2E_TEST_IDS.onboardConnectSubmit} onClick={onConnect}>
        {actionLabel ?? t('create.applyPackage')}
      </Button>
    </div>
  );
}

export function ImportProfileEntry({
  profileString,
  password,
  onProfileStringChange,
  onPasswordChange,
  onNext,
  actionLabel,
}: {
  profileString: string;
  password: string;
  onProfileStringChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onNext: () => void;
  actionLabel?: string;
}) {
  const { t } = useLocale();
  return (
    <div className="igloo-onboard-form">
      <section className="igloo-onboard-package-section">
        <label className="igloo-onboard-field">
          <span className="igloo-create-label-with-help">
            {t('import.backup')}
            <HelpCircle size={14} aria-hidden="true" />
          </span>
          {t('import.backupHelp') ? <small>{t('import.backupHelp')}</small> : null}
          <Textarea
            aria-label={t('import.backup')}
            data-testid={CRITICAL_E2E_TEST_IDS.importProfileInput}
            value={profileString}
            onChange={(event) => onProfileStringChange(event.target.value)}
            placeholder="bfprofile1..."
          />
        </label>
      </section>
      <div className="igloo-onboard-divider" />
      <section className="igloo-onboard-package-section">
        <label className="igloo-onboard-field">
          <span className="igloo-create-label-with-help">
            {t('import.password')}
            <HelpCircle size={14} aria-hidden="true" />
          </span>
          <PasswordField
            aria-label={t('import.password')}
            data-testid={CRITICAL_E2E_TEST_IDS.importPasswordInput}
            value={password}
            onChange={(event) => onPasswordChange(event.target.value)}
          />
        </label>
      </section>
      <Button type="button" className="igloo-create-primary-action" data-testid={CRITICAL_E2E_TEST_IDS.importNext} onClick={onNext}>
        {actionLabel ?? t('common.next')}
      </Button>
    </div>
  );
}

export type SharedRecoverSource = { packageText: string; packagePassword: string };

export function RecoverCollectSharesPanel({
  deviceShareLabel,
  sources,
  threshold,
  collectedCount,
  onChangeSource,
  onAddSource,
  onRemoveSource,
  onNext,
  actionLabel,
}: {
  deviceShareLabel?: string;
  sources: SharedRecoverSource[];
  threshold: number;
  collectedCount: number;
  onChangeSource: (index: number, field: 'packageText' | 'packagePassword', value: string) => void;
  onAddSource: () => void;
  onRemoveSource: (index: number) => void;
  onNext: () => void;
  actionLabel?: string;
}) {
  const { t } = useLocale();
  const pct = threshold > 0 ? Math.min(100, Math.round((collectedCount / threshold) * 100)) : 0;
  return (
    <div className="igloo-recover-collect">
      <div className="igloo-recover-device-row">
        <strong>{deviceShareLabel ?? t('recover.deviceShare')}</strong>
        <span className="igloo-recover-validated">
          <Check size={14} aria-hidden="true" />
          {t('recover.validated')}
        </span>
      </div>
      <div className="igloo-stack">
        {sources.map((source, index) => (
          <div key={`recover-source-${index}`} className="igloo-generated-card">
            <header>
              <strong>{t('recover.shareN', { idx: index + 2 })}</strong>
            </header>
            <label>
              {t('recover.sourcePackage')}
              <Textarea
                className="min-h-[96px]"
                value={source.packageText}
                onChange={(event) => onChangeSource(index, 'packageText', event.target.value)}
                placeholder={t('recover.sourcePlaceholder')}
              />
            </label>
            <label>
              {t('recover.packagePassword')}
              <PasswordField
                value={source.packagePassword}
                onChange={(event) => onChangeSource(index, 'packagePassword', event.target.value)}
              />
            </label>
            <div className="igloo-button-row">
              <Button type="button" size="sm" variant="secondary" onClick={() => onRemoveSource(index)}>
                {t('common.remove')}
              </Button>
            </div>
          </div>
        ))}
        <div className="igloo-button-row">
          <Button type="button" size="sm" variant="secondary" onClick={onAddSource}>
            {t('recover.addSource')}
          </Button>
        </div>
      </div>
      <div className="igloo-recover-meter">
        <div className="igloo-recover-meter-head">
          <span>{t('recover.collected')}</span>
          <span>{t('recover.collectedCount', { count: collectedCount, threshold })}</span>
        </div>
        <div className="igloo-recover-meter-track">
          <div className="igloo-recover-meter-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <p className="igloo-recover-helper">
        {t('recover.helper')}
      </p>
      <Button type="button" className="igloo-create-primary-action" onClick={onNext}>
        {actionLabel ?? t('common.next')}
      </Button>
    </div>
  );
}

type OnboardTimelineStep = { key: OnboardTimelineStepKey; label: string; detail?: string };
export type OnboardTimelineStepKey = 'connect' | 'negotiate' | 'finish';

function buildOnboardSteps(t: ReturnType<typeof useLocale>['t'], keysetName: string, thresholdLabel: string): OnboardTimelineStep[] {
  return [
    { key: 'connect', label: t('onboard.timelineConnect'), detail: `${keysetName} (${thresholdLabel})` },
    { key: 'negotiate', label: t('onboard.timelineNegotiate') },
    { key: 'finish', label: t('onboard.timelineFinish') },
  ];
}

function OnboardTimeline({
  steps,
  activeStep,
  failed = false,
}: {
  steps: OnboardTimelineStep[];
  activeStep: OnboardTimelineStepKey;
  failed?: boolean;
}) {
  const activeIndex = Math.max(0, steps.findIndex((step) => step.key === activeStep));
  return (
    <ol className={failed ? 'igloo-onboard-timeline is-failed' : 'igloo-onboard-timeline'}>
      {steps.map((step, index) => {
        const state =
          index < activeIndex
            ? 'is-complete'
            : index === activeIndex
              ? failed
                ? 'is-failed'
                : 'is-active'
              : 'is-waiting';
        return (
          <li className={state} key={step.key}>
            <span aria-hidden="true">
              {index < activeIndex ? (
                <Check size={14} />
              ) : index === activeIndex ? (
                failed ? <X size={14} /> : '...'
              ) : (
                ''
              )}
            </span>
            <div>
              <strong>{step.label}</strong>
              {step.detail ? <small>{step.detail}</small> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function OnboardHandshakePanel({
  packageText = '',
  keysetName,
  thresholdLabel = '2/3',
  activeStep = 'negotiate',
  onCancel,
  title,
}: {
  packageText?: string;
  keysetName?: string;
  thresholdLabel?: string;
  activeStep?: OnboardTimelineStepKey;
  onCancel?: () => void;
  title?: string;
}) {
  const { t } = useLocale();
  const compactPackage = packageText ? packageText.slice(0, 24) : 'bfonboard1...';
  return (
    <div className="igloo-onboard-handshake-flow">
      <header>
        <h3>{title ?? t('flow.onboardDevice')}</h3>
        <p>{t('onboard.handshakeDesc')}</p>
      </header>
      <OnboardTimeline steps={buildOnboardSteps(t, keysetName ?? t('common.defaultKeyName'), thresholdLabel)} activeStep={activeStep} />
      <div className="igloo-onboard-package-summary">
        {t('onboard.packageSummary')}: {compactPackage}
      </div>
      <Button type="button" variant="secondary" onClick={onCancel}>
        {t('onboard.cancel')}
      </Button>
    </div>
  );
}

export function WarningCard({ title, message }: { title: string; message: React.ReactNode }) {
  return (
    <section className="igloo-onboard-panel igloo-onboard-failed">
      <div className="igloo-onboard-warning-row">
        <AlertTriangle size={16} aria-hidden="true" />
        <div>
          <h3>{title}</h3>
          <p>{message}</p>
        </div>
      </div>
    </section>
  );
}

export function OnboardFailedPanel({
  keysetName,
  thresholdLabel = '2/3',
  activeStep = 'negotiate',
  message,
  onRetry,
}: {
  keysetName?: string;
  thresholdLabel?: string;
  activeStep?: OnboardTimelineStepKey;
  message?: string;
  onRetry: () => void;
}) {
  const { t } = useLocale();
  return (
    <div className="igloo-onboard-form">
      <OnboardTimeline steps={buildOnboardSteps(t, keysetName ?? t('common.defaultKeyName'), thresholdLabel)} activeStep={activeStep} failed />
      <WarningCard title={t('onboard.failedTitle')} message={message ?? t('flow.onboardFailedDesc')} />
      <div className="igloo-onboard-action-row">
        <Button type="button" onClick={onRetry}>
          {t('onboard.retry')}
        </Button>
        <Button type="button" variant="secondary" onClick={onRetry}>
          {t('onboard.back')}
        </Button>
      </div>
    </div>
  );
}

export function OnboardCompletePanel({
  preview,
  groupName,
  thresholdLabel = '2/3',
  shareLabel = '#0',
  peerPolicyCount = 3,
  draft,
  onLabelChange,
  onPasswordChange,
  onConfirmPasswordChange,
  onSave,
}: {
  preview: SharedOnboardProfilePreview;
  groupName?: string;
  thresholdLabel?: string;
  shareLabel?: string;
  peerPolicyCount?: number;
  draft: { label: string; password: string; confirmPassword: string };
  onLabelChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
  onSave: () => void;
}) {
  const { t } = useLocale();
  const groupRows = [
    { label: t('onboard.keysetName'), value: groupName ?? t('common.defaultKeyName') },
    { label: t('onboard.threshold'), value: thresholdLabel },
  ];
  const deviceRows = [
    { label: t('onboard.shareKey'), value: shareLabel },
    { label: t('profile.relays'), value: t('onboard.relaysConnected', { count: preview.relays.length }) },
    { label: t('onboard.peerPolicies'), value: t('common.totalCount', { count: peerPolicyCount }) },
  ];

  return (
    <div className="igloo-onboard-form">
      <section className="igloo-onboard-complete-hero">
        <span aria-hidden="true">
          <Check size={22} />
        </span>
        <div>
          <h3>{t('onboard.completeTitle')}</h3>
          <p>{t('onboard.completeDesc')}</p>
        </div>
      </section>
      <section className="igloo-onboard-panel igloo-onboard-summary-card">
        <span>{t('onboard.groupProfile')}</span>
        <div className="igloo-create-review-summary">
          {groupRows.map((row) => (
            <div className="igloo-create-review-row" key={row.label}>
              <span>{row.label}</span>
              <strong>{row.value}</strong>
            </div>
          ))}
        </div>
      </section>
      <section className="igloo-onboard-panel igloo-onboard-summary-card">
        <span>{t('onboard.deviceProfile')}</span>
        <div className="igloo-create-review-summary">
          {deviceRows.map((row) => (
            <div className="igloo-create-review-row" key={row.label}>
              <span>{row.label}</span>
              <strong>{row.value}</strong>
            </div>
          ))}
        </div>
      </section>
      <section className="igloo-onboard-panel">
        <label className="igloo-onboard-field">
          <span>{t('onboard.deviceName')}</span>
          <input
            aria-label={t('onboard.deviceName')}
            data-testid={CRITICAL_E2E_TEST_IDS.onboardSaveName}
            value={draft.label}
            onChange={(event) => onLabelChange(event.target.value)}
          />
        </label>
      </section>
      <section className="igloo-onboard-password-section">
        <header>
          <h3>{t('profile.passwordTitle')} <HelpCircle size={13} aria-hidden="true" /></h3>
          {t('profile.passwordDesc') ? <p>{t('profile.passwordDesc')}</p> : null}
        </header>
        <div className="igloo-create-profile-passwords">
          <label>
            <span>{t('profile.password')}</span>
            <input
              aria-label={t('profile.password')}
              data-testid={CRITICAL_E2E_TEST_IDS.onboardSavePassword}
              type="password"
              {...passwordManagerOptOutProps}
              value={draft.password}
              onChange={(event) => onPasswordChange(event.target.value)}
            />
          </label>
          <label>
            <span>{t('profile.confirm')}</span>
            <input
              aria-label={t('profile.confirm')}
              data-testid={CRITICAL_E2E_TEST_IDS.onboardSaveConfirm}
              type="password"
              {...passwordManagerOptOutProps}
              value={draft.confirmPassword}
              onChange={(event) => onConfirmPasswordChange(event.target.value)}
            />
          </label>
        </div>
      </section>
      <Button type="button" className="igloo-create-primary-action" data-testid={CRITICAL_E2E_TEST_IDS.onboardSaveSubmit} onClick={onSave}>
        {t('onboard.saveLaunch')}
      </Button>
    </div>
  );
}
