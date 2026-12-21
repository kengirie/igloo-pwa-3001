import * as React from 'react';

// Minimal ja/en i18n for the Igloo PWA fork. Japanese is a first-class
// locale (the primary user found the English-only UI hard to navigate);
// English remains available via the header toggle. The choice is stored in
// localStorage; the default follows the browser language.

export type Locale = 'ja' | 'en';

const STORAGE_KEY = 'igloo-locale';

const ja = {
  'header.subtitle': 'Nostrの閾値署名（FROST）',
  'header.website': 'ウェブサイト',
  'header.docs': 'ドキュメント',
  'header.task.create': '鍵セット作成',
  'header.task.rotate': '鍵の更新',
  'header.task.onboard': 'デバイス追加',
  'header.task.import': 'インポート',
  'header.task.workspace': 'ブラウザ署名ワークスペース',

  'welcome.tagline': 'Nostrの鍵を分割して、どこからでも共同署名。',
  'welcome.generateTitle': '新しい鍵セットを作る',
  'welcome.generateDesc': '閾値署名の鍵セットを新規作成し、最初のデバイスを設定します。',
  'welcome.generate': '鍵セットを作成（Generate Keyset）',
  'welcome.import': '既存デバイスをインポート',
  'welcome.onboard': '新しいデバイスを追加（Onboard）',
  'welcome.or': 'または',
  'welcome.back': 'おかえりなさい。続きからどうぞ。',
  'welcome.resume': '再開する（Resume）',
  'welcome.unlock': 'ロック解除（Unlock）',
  'welcome.moreActions': 'その他の操作',
  'welcome.rotate': 'shareを更新（Rotate）',
  'welcome.recover': '鍵を復元（Recover）',
  'welcome.delete': '削除',
  'welcome.unlockTitle': 'プロフィールのロック解除',
  'welcome.unlockDesc': '保存時に決めたパスワードを入れてください。このデバイスのshareを復号して読み込みます。',
  'welcome.profilePassword': 'プロフィールのパスワード（保存時に決めたもの）',
  'welcome.deleteTitle': 'プロフィールを削除',
  'welcome.deleteWarning': 'このプロフィールと暗号化されたshareをこのデバイスから完全に削除します。バックアップからしか復元できず、元に戻せません。',
  'welcome.cancel': 'キャンセル',
  'welcome.deleteConfirm': 'プロフィールを削除',
  'welcome.profileCount': '{count}件のプロフィール',
  'welcome.device': 'デバイス {id}',

  'nav.dashboard': '署名（Dashboard）',
  'nav.permissions': '権限（Permissions）',
  'nav.settings': '設定（Settings）',
  'nav.aria': 'ダッシュボードのセクション',

  'signer.intro': 'この画面が署名の待機場所です。署名リクエストが届くと「承認待ち」に表示されるので、内容を確認して承認してください。画面は前面に開いたままにしてください。',
  'signer.emptyTitle': 'プロフィールがありません',
  'signer.emptyDesc': 'デバイス追加（Onboard）かインポートを完了してから開いてください。',
  'signer.title': '署名の状態',
  'signer.helpAria': '署名の状態について',
  'signer.help': '署名が動いているか、相手（peer）とつながっているか、承認待ちのリクエストがあるかを確認できます。',
  'signer.unnamed': '名前なしの署名者',
  'signer.start': '署名を開始（Start Signer）',
  'signer.stop': '署名を停止（Stop Signer）',
  'signer.refreshPeers': '相手を再確認（Refresh Peers）',
  'signer.passphrasePlaceholder': 'パスワード（保存時に決めたもの）',
  'signer.passphraseAria': 'デバイスのパスワード（Device passphrase）',
  'signer.passphraseHelp': '「プロフィールを保存」で決めたパスワードを入れてから「署名を開始」を押してください。',
  'signer.guideStopped': '停止中です。パスワードを入れて「署名を開始」を押すと、署名リクエストを受け取れるようになります。',
  'signer.guideRunning': '待機中です。署名リクエストが届くと下の「承認待ち」に出ます。この画面を前面に開いたままにしてください（承認は約30秒以内）。',
  'signer.guideApproval': '承認待ちのリクエストがあります。下の内容を確認して、問題なければ「承認する」を押してください（約30秒以内）。',
  'signer.groupKey': 'グループ公開鍵（共同アカウント）',
  'signer.shareKey': 'このshareの公開鍵',
  'signer.relays': 'リレー',
  'signer.relayConnected': '接続中',
  'signer.relayStopped': '停止中（署名を開始すると接続します）',
  'signer.copy': 'コピー',
  'signer.copied': 'コピーしました',
  'signer.copyAs': '{label}を{format}形式でコピー',
  'signer.copyFormat': '{label}を別の形式でコピー',

  'status.stopped': '停止中（SIGNER STOPPED）',
  'status.running': '待機中（SIGNER RUNNING）',
  'status.degraded': '待機中・準備中（SIGNER RUNNING）',
  'status.share': 'share #{idx}',
  'status.thresholdNA': '閾値 不明',
  'status.unnamedDevice': '名前なしのデバイス',

  'peers.title': '相手（Peers）',
  'peers.desc': '共同署名の相手とつながっているか、署名できる状態かを表示します。',
  'peers.online': '{online}/{total} 接続中',
  'peers.ready': '{count} 署名可能',
  'peers.none': '相手がまだ表示されていません。署名を開始すると表示されます。',
  'peers.incoming': '受信nonce',
  'peers.outgoing': '送信nonce',
  'peers.spent': '使用済み',
  'peers.alias': '相手 {idx}',
  'peers.signReady': '署名可能',
  'peers.onlineLabel': '接続中',
  'peers.known': '既知（未接続）',
  'peers.offline': 'オフライン',
  'peers.lastSeen': '最終確認 {time}',

  'approvals.title': '承認待ち（Pending Approvals）',
  'approvals.desc': '署名リクエストです。内容を確認してから承認してください。心当たりがなければ拒否してください。',
  'approvals.approve': '承認する（Approve）',
  'approvals.reject': '拒否する（Reject）',
  'approvals.none': '承認待ちはありません。リクエストが届くとここに表示されます。',
  'approvals.sign': '署名リクエスト',
  'approvals.from': 'share #{idx} から',
  'approvals.kind': '種類（kind）: {kind}',
  'approvals.kindNote': 'kind 1 = 通常の投稿',
  'approvals.kindProfile': 'kind 0 = プロフィール更新',
  'approvals.content': '署名する内容',
  'approvals.noContent': '（本文なし。ハッシュのみの署名です）',
  'approvals.hash': 'ハッシュ: {hash}',
  'approvals.received': '受信 {time}',

  'ops.title': '進行中の処理（Pending Operations）',
  'ops.desc': '署名・ECDH・ping・デバイス追加など、進行中の処理です。',
  'ops.none': '進行中の処理はありません。',
  'ops.started': '開始',
  'ops.timeout': 'タイムアウト',
  'ops.responses': '応答',
  'ops.threshold': '閾値 {threshold}',
  'ops.responseCount': '{count}件の応答',

  'diag.title': '診断ログ（Diagnostics）',
  'diag.desc': '最近の動作ログです。困ったときの手がかりになります。',
  'diag.none': 'ログはまだありません。',
  'diag.all': 'すべて',
  'diag.clear': 'ログを消す',

  'flow.backWelcome': 'トップに戻る',
  'flow.back': '戻る',
  'flow.next': '次へ',
  'flow.launchSigner': '保存して署名を開始',
  'flow.createKeyset': '鍵セットを作成',
  'flow.createKeysetDesc': '新しい鍵セットのグループを設定します。生成後、このデバイスに残すshareを選び、残りを配布します。',
  'flow.newKeyset': '新規作成',
  'flow.rotateExisting': '既存を更新',
  'flow.selectShare': 'shareを選ぶ',
  'flow.selectShareDesc': 'このデバイスに残すshareを選んでください。グループ公開鍵が共同署名アカウントの識別子です。',
  'flow.saveProfile': 'プロフィールを保存',
  'flow.saveProfileDesc': '名前とパスワードを決めて、このデバイスに保存します。パスワードは次回から署名を開始するときに必要です。忘れないでください。',
  'flow.distribute': 'shareを配布',
  'flow.distributeDesc': '相手用パッケージを作り、渡したら配布済みにしてください。',
  'flow.remoteShares': '相手のshare',
  'flow.remoteSharesDesc': 'コピー・保存・QR表示ができます。渡したら配布済みにしてください。',
  'flow.qrTitle': 'デバイス追加パッケージのQR',
  'flow.importTitle': 'デバイスをインポート',
  'flow.importDesc': '暗号化バックアップから既存の署名デバイスを復元します。',
  'flow.importError': 'インポートエラー',
  'flow.importErrorDesc': 'バックアップをインポートできませんでした。下の内容を確認してやり直してください。',
  'flow.importFailed': 'インポート失敗',
  'flow.tryAgain': 'もう一度試す',
  'flow.inputPackage': 'パッケージを入力',
  'flow.inputPackageDesc': '受け取ったデバイス追加パッケージ（bfonboard1...）を貼り付けて、このデバイスを共同署名メンバーにします。',
  'flow.onboardDevice': 'デバイス追加中',
  'flow.onboardFailed': 'デバイス追加に失敗',
  'flow.onboardFailedDesc': 'デバイス追加を完了できませんでした。内容を確認してやり直してください。',
  'flow.step.create': '鍵セット作成',
  'flow.step.selectShare': 'share選択',
  'flow.step.saveProfile': '保存',
  'flow.step.distribute': '配布',
  'flow.step.import': 'インポート',
  'flow.step.inputPackage': 'パッケージ入力',
  'flow.step.onboard': '接続',
  'flow.step.collectShares': 'share収集',
  'flow.step.recoverKey': '鍵復元',

  'onboard.package': 'デバイス追加パッケージ（bfonboard）',
  'onboard.packageHelp': '受け取った bfonboard1... の文字列を、途中で切れないよう全部貼り付けてください。',
  'onboard.scanQr': 'QRスキャン（未対応）',
  'onboard.scanQrHelp': 'QRスキャンはまだ使えません。文字列をコピーして貼り付けてください。長いので、コピーが途中で切れていないか確認してください。',
  'onboard.validFormat': 'パッケージの形式は正しそうです',
  'onboard.password': 'パッケージのパスワード',
  'onboard.passwordHelp': 'パッケージを受け取ったときに一緒に伝えられたパスワードです。',
  'import.backup': 'プロフィールのバックアップ',
  'import.backupHelp': '暗号化されたバックアップ文字列（bfprofile1...）を全部貼り付けてください。',
  'import.password': 'バックアップのパスワード',

  'profile.name': 'プロフィール名',
  'profile.nameHelp': 'このデバイスを見分けるための名前です。',
  'profile.passwordTitle': 'プロフィールのパスワード',
  'profile.passwordDesc': 'このパスワードでプロフィールを暗号化して保存します。署名を開始するたびに必要です。忘れると復元できません。',
  'profile.password': 'パスワード',
  'profile.confirm': 'パスワード（確認）',
  'profile.relays': 'リレー',

  'error.unexpected': '予期しないエラーが起きました。',
  'error.incorrectPassword': 'パスワードが違います。もう一度試してください。',
  'error.passphraseRequired': 'パスワードが未入力です。「プロフィールを保存」で決めたパスワードを入力欄に入れてから、もう一度押してください。',
  'error.invalidPackage': 'パッケージを読み取れませんでした。文字列が途中で切れていないか、余分な空白や改行が入っていないか確認して、全部貼り直してください。',
  'error.timeout': '時間内に相手から応答がありませんでした。相手が起動しているか、この画面が前面にあるか確認して、もう一度試してください。',
  'error.passwordMismatch': 'パスワードが一致しません。',
  'error.original': '（元のエラー: {message}）',
} as const;

export type MessageKey = keyof typeof ja;

const en: Record<MessageKey, string> = {
  'header.subtitle': 'Threshold Signing for Nostr',
  'header.website': 'Website',
  'header.docs': 'Docs',
  'header.task.create': 'Create',
  'header.task.rotate': 'Rotate',
  'header.task.onboard': 'Onboard',
  'header.task.import': 'Import',
  'header.task.workspace': 'Installable browser workspace',
  'welcome.tagline': 'Split your Nostr key. Sign from anywhere.',
  'welcome.generateTitle': 'Generate New Keyset',
  'welcome.generateDesc': 'Generate a new threshold keyset and set up its first device profile.',
  'welcome.generate': 'Generate Keyset',
  'welcome.import': 'Import Existing Device',
  'welcome.onboard': 'Onboard New Device',
  'welcome.or': 'or',
  'welcome.back': 'Welcome back.',
  'welcome.resume': 'Resume',
  'welcome.unlock': 'Unlock',
  'welcome.moreActions': 'More actions',
  'welcome.rotate': 'Rotate',
  'welcome.recover': 'Recover',
  'welcome.delete': 'Delete',
  'welcome.unlockTitle': 'Unlock Profile',
  'welcome.unlockDesc': 'Enter your profile password to decrypt and load the signing share.',
  'welcome.profilePassword': 'Profile Password',
  'welcome.deleteTitle': 'Delete Profile',
  'welcome.deleteWarning': 'This permanently removes this profile and its encrypted share from this device. You can only restore it from a backup, and this cannot be undone.',
  'welcome.cancel': 'Cancel',
  'welcome.deleteConfirm': 'Delete Profile',
  'welcome.profileCount': '{count} profile(s)',
  'welcome.device': 'Device {id}',
  'nav.dashboard': 'Dashboard',
  'nav.permissions': 'Permissions',
  'nav.settings': 'Settings',
  'nav.aria': 'Dashboard sections',
  'signer.intro': 'This is where signing requests arrive. When one comes in, check it under Pending Approvals and approve it. Keep this screen in the foreground.',
  'signer.emptyTitle': 'No onboarding profile',
  'signer.emptyDesc': 'Complete onboarding to configure this signer.',
  'signer.title': 'Manage your signer runtime',
  'signer.helpAria': 'About the signer runtime',
  'signer.help': 'Inspect runtime health, peer state, pending operations, and recent diagnostics from one operator surface.',
  'signer.unnamed': 'Unnamed signer',
  'signer.start': 'Start Signer',
  'signer.stop': 'Stop Signer',
  'signer.refreshPeers': 'Refresh Peers',
  'signer.passphrasePlaceholder': 'Device passphrase',
  'signer.passphraseAria': 'Device passphrase',
  'signer.passphraseHelp': 'Enter the password you set when saving the profile, then press Start Signer.',
  'signer.guideStopped': 'Stopped. Enter your password and press Start Signer to receive signing requests.',
  'signer.guideRunning': 'Waiting. Signing requests will appear under Pending Approvals below. Keep this screen in the foreground (approve within ~30 seconds).',
  'signer.guideApproval': 'A signing request is waiting. Check the content below and approve it if it looks right (within ~30 seconds).',
  'signer.groupKey': 'Group Public Key',
  'signer.shareKey': 'Share Public Key',
  'signer.relays': 'Relays',
  'signer.relayConnected': 'Browser runtime connected',
  'signer.relayStopped': 'Runtime stopped',
  'signer.copy': 'Copy',
  'signer.copied': 'copied',
  'signer.copyAs': 'Copy {label} as {format}',
  'signer.copyFormat': 'Copy {label} in another format',
  'status.stopped': 'Signer Stopped',
  'status.running': 'Signer Running',
  'status.degraded': 'Signer Running (Degraded)',
  'status.share': 'Share #{idx}',
  'status.thresholdNA': 'threshold n/a',
  'status.unnamedDevice': 'Unnamed device',
  'peers.title': 'Peers',
  'peers.desc': 'Signer-owned peer liveness, readiness, and policy state.',
  'peers.online': '{online}/{total} online',
  'peers.ready': '{count} ready',
  'peers.none': 'No peers are currently tracked.',
  'peers.incoming': 'Incoming',
  'peers.outgoing': 'Outgoing',
  'peers.spent': 'Spent',
  'peers.alias': 'Peer {idx}',
  'peers.signReady': 'sign-ready',
  'peers.onlineLabel': 'online',
  'peers.known': 'known',
  'peers.offline': 'offline',
  'peers.lastSeen': 'last seen {time}',
  'approvals.title': 'Pending Approvals',
  'approvals.desc': 'Signing requests awaiting your approval. Check the content before approving.',
  'approvals.approve': 'Approve',
  'approvals.reject': 'Reject',
  'approvals.none': 'No pending approvals.',
  'approvals.sign': 'SIGN',
  'approvals.from': 'Share #{idx}',
  'approvals.kind': 'kind: {kind}',
  'approvals.kindNote': 'kind 1 = a regular note',
  'approvals.kindProfile': 'kind 0 = profile update',
  'approvals.content': 'Content to sign',
  'approvals.noContent': '(No content; signing a hash only.)',
  'approvals.hash': 'hash: {hash}',
  'approvals.received': 'received {time}',
  'ops.title': 'Pending Operations',
  'ops.desc': 'In-flight sign, ECDH, ping, and onboard operations still tracked by the device.',
  'ops.none': 'No operations are currently pending.',
  'ops.started': 'Started',
  'ops.timeout': 'Timeout',
  'ops.responses': 'Responses',
  'ops.threshold': 'threshold {threshold}',
  'ops.responseCount': '{count} responses',
  'diag.title': 'Diagnostics',
  'diag.desc': 'Recent structured runtime and control-plane events.',
  'diag.none': 'No diagnostics captured yet.',
  'diag.all': 'All',
  'diag.clear': 'Clear Log',
  'flow.backWelcome': 'Back to Welcome',
  'flow.back': 'Back',
  'flow.next': 'Next Step',
  'flow.launchSigner': 'Launch Signer',
  'flow.createKeyset': 'Create Keyset',
  'flow.createKeysetDesc': 'Define the group profile for a new keyset. After generation, choose which share stays on this device, then distribute the rest.',
  'flow.newKeyset': 'New Keyset',
  'flow.rotateExisting': 'Rotate Existing',
  'flow.selectShare': 'Select Share',
  'flow.selectShareDesc': 'Choose which share stays on this device. The group public key identifies the shared signer for every device.',
  'flow.saveProfile': 'Save Profile',
  'flow.saveProfileDesc': 'Name and protect the local profile. You will need this password each time you start the signer.',
  'flow.distribute': 'Distribute Shares',
  'flow.distributeDesc': 'Create each remote onboarding package and mark it delivered when handed off.',
  'flow.remoteShares': 'Remote Shares',
  'flow.remoteSharesDesc': 'Each share can be copied, saved, shown as a QR package, or marked delivered after handoff.',
  'flow.qrTitle': 'Onboarding Package QR',
  'flow.importTitle': 'Import Device Profile',
  'flow.importDesc': 'Import an existing signing device using an encrypted backup.',
  'flow.importError': 'Import Error',
  'flow.importErrorDesc': "We couldn't import this profile backup. Resolve the issue below and try again.",
  'flow.importFailed': 'Import Failed',
  'flow.tryAgain': 'Try Again',
  'flow.inputPackage': 'Input Package',
  'flow.inputPackageDesc': 'Create a new signing device from an onboarding package.',
  'flow.onboardDevice': 'Onboard Device',
  'flow.onboardFailed': 'Onboarding Failed',
  'flow.onboardFailedDesc': "We couldn't finish onboarding this device. Review the details below and retry.",
  'flow.step.create': 'Create Keyset',
  'flow.step.selectShare': 'Select Share',
  'flow.step.saveProfile': 'Save Profile',
  'flow.step.distribute': 'Distribute Shares',
  'flow.step.import': 'Import Profile',
  'flow.step.inputPackage': 'Input Package',
  'flow.step.onboard': 'Onboard Device',
  'flow.step.collectShares': 'Collect Shares',
  'flow.step.recoverKey': 'Recover Key',
  'onboard.package': 'Onboarding Package',
  'onboard.packageHelp': 'Paste a bfonboard1... package or scan its QR code.',
  'onboard.scanQr': 'Scan QR (not available)',
  'onboard.scanQrHelp': 'QR scanning is not available yet. Copy and paste the full package text instead, and make sure the copy is not truncated.',
  'onboard.validFormat': 'Valid package format',
  'onboard.password': 'Encryption Password',
  'onboard.passwordHelp': 'The password that came with the package.',
  'import.backup': 'Profile Backup',
  'import.backupHelp': 'Paste the encrypted profile backup string.',
  'import.password': 'Backup Password',
  'profile.name': 'Profile Name',
  'profile.nameHelp': 'A name for this profile to identify it in the peer list.',
  'profile.passwordTitle': 'Profile Password',
  'profile.passwordDesc': "This password encrypts your profile on this device. You'll need it each time you unlock it.",
  'profile.password': 'Password',
  'profile.confirm': 'Confirm Password',
  'profile.relays': 'Relays',
  'error.unexpected': 'Unexpected error.',
  'error.incorrectPassword': 'Incorrect password. Please try again.',
  'error.passphraseRequired': 'Enter the device passphrase to start the signer.',
  'error.invalidPackage': 'Could not read the package. Make sure the full text was pasted without truncation or extra whitespace.',
  'error.timeout': 'No response in time. Check that the peer is running and this screen is in the foreground, then try again.',
  'error.passwordMismatch': 'Passwords do not match.',
  'error.original': '(original error: {message})',
};

const dictionaries: Record<Locale, Record<MessageKey, string>> = { ja, en };

export type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string;

function detectLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ja' || saved === 'en') return saved;
  } catch {
    // storage unavailable; fall through to browser language
  }
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('ja')
    ? 'ja'
    : 'en';
}

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translate;
};

const LocaleContext = React.createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => undefined,
  t: (key) => en[key],
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>(() => detectLocale());

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage failures; the in-memory choice still applies
    }
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = React.useCallback<Translate>(
    (key, vars) => {
      let text = dictionaries[locale][key] ?? en[key] ?? key;
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          text = text.split(`{${name}}`).join(String(value));
        }
      }
      return text;
    },
    [locale],
  );

  const value = React.useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  return React.useContext(LocaleContext);
}

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();
  const next: Locale = locale === 'ja' ? 'en' : 'ja';
  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      aria-label={locale === 'ja' ? 'Switch to English' : '日本語に切り替え'}
      className="shrink-0 rounded-full border border-igloo-border px-2.5 py-1 text-xs text-igloo-muted hover:text-igloo-primary"
    >
      {locale === 'ja' ? 'EN' : '日本語'}
    </button>
  );
}
