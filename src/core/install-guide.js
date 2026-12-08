import '../install-guide.css';

const APP_URL = 'https://maths-adventure-psi.vercel.app/';
const shareIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9H4v12h16V9h-3M12 16V2m-5 5 5-5 5 5"/></svg>';
const addIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 7v10M7 12h10"/></svg>';
const deviceIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 18h4M10 5h4"/></svg>';

// These are simplified explanatory diagrams, not screenshots of a particular OS.
function diagram(kind, label) {
  let content;
  if (kind === 'home') {
    content = '<div class="ig-home-icons"><i></i><i></i><i></i><i></i><div class="ig-app-icon">M<span>Maths-Adventure</span></div><i></i></div>';
  } else if (kind === 'share') {
    content = `<div class="ig-mini-page"><b>Maths-Adventure</b><span>算数を、冒険に。</span></div><div class="ig-toolbar"><span>‹</span><span>›</span><strong>${shareIcon}</strong><span>▢</span></div>`;
  } else if (kind === 'menu') {
    content = '<div class="ig-address">maths-adventure… <strong>⋮</strong></div><div class="ig-menu"><span>新しいタブ</span><span>ブックマーク</span><b>ホーム画面に追加 ＋</b></div>';
  } else if (kind === 'add') {
    content = `<div class="ig-sheet"><span>共有メニュー</span><span>コピー</span><b>${addIcon} ホーム画面に追加</b></div>`;
  } else if (kind === 'confirm') {
    content = '<div class="ig-confirm"><span>ホーム画面に追加</span><div class="ig-app-icon">M</div><b>Maths-Adventure</b><strong>追加</strong></div>';
  } else if (kind === 'desktop') {
    content = '<div class="ig-address">maths-adventure… <strong>⋮</strong></div><div class="ig-menu"><span>キャスト、保存、共有</span><b>ページをアプリとして<br>インストール ＋</b></div>';
  } else {
    content = '<div class="ig-confirm"><span>アプリをインストール</span><div class="ig-app-icon">M</div><b>Maths-Adventure</b><strong>インストール</strong></div>';
  }
  return `<div class="ig-diagram" role="img" aria-label="${label}"><div class="ig-device ${kind === 'desktop' ? 'ig-desktop' : ''}">${content}</div></div>`;
}

function step(number, title, kind, text, label) {
  return `<li><h4><span>${number}</span>${title}</h4>${diagram(kind, label)}<p>${text}</p></li>`;
}

const panels = {
  iphone: `<h3>iPhone・iPad <small>Safariで開いてください</small></h3>
    <ol class="ig-steps">
      ${step(1, '共有を開く', 'share', 'このアプリを<strong>Safari</strong>で開き、<strong>共有ボタン</strong>をタップ。ページメニューの中にある場合もあります。', 'Safariの共有ボタンは、四角から上向きの矢印が出たマークです。')}
      ${step(2, 'ホーム画面に追加', 'add', '共有メニューを下へ送り、<strong>「ホーム画面に追加」</strong>を選びます。', '共有メニューのホーム画面に追加を選びます。')}
      ${step(3, '追加して完成！', 'confirm', '<strong>「ウェブアプリとして開く」</strong>があればオンにし、<strong>「追加」</strong>をタップ。次からはホーム画面のアイコンで開けます。', '名前を確認して追加ボタンを押します。')}
    </ol>
    <div class="ig-tip"><b>「ホーム画面に追加」が見つからないとき</b><p>共有メニュー下部の「アクションを編集」で追加できる場合があります。iPadでは共有ボタンが上側にあるなど、位置は端末により異なります。</p></div>`,
  android: `<h3>Android <small>Chromeで開いてください</small></h3>
    <ol class="ig-steps">
      ${step(1, '右上の ⋮ を開く', 'menu', 'このアプリを<strong>Chrome</strong>で開き、右上の<strong>「⋮」メニュー</strong>をタップします。', 'Chromeのアドレス欄の右側にある縦に三つ並んだ点を押します。')}
      ${step(2, '追加・インストール', 'menu', '<strong>「ホーム画面に追加」</strong>を選択。「インストールしてショートカットを作成」「アプリをインストール」と表示される場合もあります。', 'メニュー内のホーム画面に追加を選びます。')}
      ${step(3, '画面の案内で追加', 'home', '<strong>「インストール」や「追加」</strong>を押し、画面の案内に従います。次からはホーム画面やアプリ一覧のアイコンから！', '追加したMaths-Adventureのアイコンから起動できます。')}
    </ol>
    <div class="ig-tip"><b>ショートカットでも使えます</b><p>「ショートカットを作成」と表示される場合は、それを選んで追加してください。機種やChromeのバージョンによって表示が変わります。</p></div>`,
  pc: `<h3>PC <small>Chrome・Edge・MacのSafari</small></h3>
    <ol class="ig-steps">
      ${step(1, 'アプリを開く', 'home', 'パソコンの<strong>ChromeまたはEdge</strong>でMaths-Adventureのトップ画面を開きます。', 'まずブラウザでMaths-Adventureを開きます。')}
      ${step(2, 'メニューから選ぶ', 'desktop', '<strong>Chrome：</strong>右上の「⋮」→「キャスト、保存、共有」→「ページをアプリとしてインストール」。', 'Chromeのメニューからページをアプリとしてインストールを選びます。')}
      ${step(3, 'インストール', 'install', '名前を確認して<strong>「インストール」</strong>。追加したアプリから、すぐに冒険へ出発できます。', 'Maths-Adventureをインストールする確認画面でインストールを選びます。')}
    </ol>
    <div class="ig-tip"><b>Edgeをお使いの場合</b><p>右上の「…」→「その他のツール」→「アプリ」→「このサイトをアプリとしてインストール」。バージョンによっては「アプリ」がメニューに直接表示されます。</p></div>
    <div class="ig-tip"><b>デスクトップにアイコンを置きたいとき</b><p>Chromeはアドレス欄に <code>chrome://apps</code> と入力 → 追加したアプリを右クリック →「ショートカットを作成」。Edgeは <code>edge://apps</code> → アプリの「詳細」からデスクトップのショートカットを作成できます。</p></div>
    <div class="ig-tip"><b>MacのSafari（macOS Sonoma 14以降）</b><p>上のメニューバーの「ファイル」→「Dockに追加」→ 名前を確認して「追加」。Dockのアイコンから開けます。</p></div>`
};

export function initInstallGuide() {
  const dialog = document.createElement('dialog');
  dialog.className = 'install-guide';
  dialog.setAttribute('aria-labelledby', 'ig-title');
  dialog.innerHTML = `<div class="ig-shell">
    <header class="ig-header"><div><p>Maths-Adventure ご利用ガイド</p><h2 id="ig-title">画面追加方法</h2></div><button type="button" class="ig-close" aria-label="案内を閉じる">✕<span>閉じる</span></button></header>
    <div class="ig-body">
      <div class="ig-intro">${deviceIcon}<div><h3>アイコンから、すぐ冒険へ！</h3><p>ホーム画面やデスクトップに追加する方法です。<br>会員登録をする操作ではありません。</p></div></div>
      <div class="ig-tabs" role="tablist" aria-label="お使いの端末">
        <button type="button" role="tab" id="ig-tab-iphone" aria-controls="ig-panel-iphone" data-device="iphone">iPhone・iPad</button>
        <button type="button" role="tab" id="ig-tab-android" aria-controls="ig-panel-android" data-device="android">Android</button>
        <button type="button" role="tab" id="ig-tab-pc" aria-controls="ig-panel-pc" data-device="pc">PC</button>
      </div>
      <p class="ig-diagram-note">図は操作位置のイメージです。OS・ブラウザにより表示名や位置が異なります。</p>
      ${Object.entries(panels).map(([id, html]) => `<section id="ig-panel-${id}" role="tabpanel" aria-labelledby="ig-tab-${id}" tabindex="0" hidden>${html}</section>`).join('')}
      <details class="ig-help"><summary>LINE・Instagramなどで開いている／追加できない</summary><p>アプリ内のブラウザでは追加メニューが出ない場合があります。下のURLをコピーし、iPhone・iPadはSafari、AndroidはChrome、PCはChromeかEdgeで開き直してください。項目が出ない場合はブラウザの更新もお試しください。</p><label for="ig-url">Maths-AdventureのURL</label><div class="ig-url-row"><input id="ig-url" readonly value="${APP_URL}"><button type="button" class="ig-copy">URLをコピー</button></div><p class="ig-copy-status" role="status"></p></details>
      <aside class="ig-records"><b>いままでの記録について</b><p>別のブラウザ・端末や、追加したアプリでは、記録が自動で引き継がれないことがあります。大切な記録は、追加前に「引っ越し・設定」で引き継ぎ方法をご確認ください。インターネットにつないでご利用ください。</p></aside>
      <details class="ig-sources"><summary>公式の詳しい手順</summary><ul>
        <li><a href="https://support.apple.com/ja-jp/guide/iphone/iphea86e5236/27/ios/27" target="_blank" rel="noopener noreferrer">Apple：iPhoneのホーム画面に追加</a></li>
        <li><a href="https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&amp;hl=ja" target="_blank" rel="noopener noreferrer">Google：Androidのウェブアプリ</a></li>
        <li><a href="https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DDesktop&amp;hl=ja" target="_blank" rel="noopener noreferrer">Google：PCのウェブアプリ</a></li>
        <li><a href="https://support.microsoft.com/ja-jp/edge/install-manage-or-uninstall-apps-in-microsoft-edge" target="_blank" rel="noopener noreferrer">Microsoft：Edgeのアプリ追加</a></li>
        <li><a href="https://support.apple.com/ja-jp/104996" target="_blank" rel="noopener noreferrer">Apple：MacのDockに追加</a></li>
      </ul></details>
    </div>
    <footer class="ig-footer">追加が終わったら、アイコンをタップして冒険へ！</footer>
  </div>`;
  document.body.append(dialog);
  const tabs = [...dialog.querySelectorAll('[role="tab"]')];
  let trigger;
  function selectDevice(id) {
    tabs.forEach(tab => {
      const selected = tab.dataset.device === id;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      dialog.querySelector(`#ig-panel-${tab.dataset.device}`).hidden = !selected;
    });
  }
  const ua = navigator.userAgent;
  selectDevice(/iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'iphone' : /Android/.test(ua) ? 'android' : 'pc');
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-install-guide]');
    if (!button || dialog.open) return;
    trigger = button;
    dialog.showModal();
    dialog.querySelector('.ig-body').scrollTop = 0;
    dialog.querySelector('.ig-close').focus();
  });
  dialog.querySelector('.ig-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { if (trigger?.isConnected) trigger.focus(); });
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectDevice(tab.dataset.device));
    tab.addEventListener('keydown', event => {
      const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
      if (next === null) return;
      event.preventDefault();
      selectDevice(tabs[next].dataset.device);
      tabs[next].focus();
    });
  });
  dialog.querySelector('.ig-copy').addEventListener('click', async () => {
    const status = dialog.querySelector('.ig-copy-status');
    try {
      await navigator.clipboard.writeText(APP_URL);
      status.textContent = 'コピーしました。ブラウザのアドレス欄に貼り付けてください。';
    } catch {
      const input = dialog.querySelector('#ig-url');
      input.focus();
      input.select();
      status.textContent = 'URLを選択しました。長押しまたは右クリックでコピーしてください。';
    }
  });
}
