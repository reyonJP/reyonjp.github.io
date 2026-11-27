// wiki 共通ヘッダー。ホーム（mypage/header.js）と同じヘッダーを出す。
// 見た目は mypage/header.css をそのまま読み込んで使う。wiki 側のリセットとの差は main.css の「ヘッダー」で吸収している。
// メニューを変えるときは mypage/header.js も同じように直すこと。
// 各ページに置いた <div class="wiki-header"></div> をヘッダーに置き換える。document.write は使わない。
(function () {
  var mount = document.querySelector('.wiki-header');
  if (!mount) return;

  // このスクリプト（wiki/header.js）の場所からサイトのルートを求める。wiki のどの階層からでもリンクが合う。
  var root = new URL('../', document.currentScript.src).href;

  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = root + 'mypage/header.css';
  document.head.appendChild(css);

  var fa = document.createElement('script');
  fa.src = 'https://kit.fontawesome.com/5b986779f8.js';
  fa.crossOrigin = 'anonymous';
  document.head.appendChild(fa);

  var header = document.createElement('header');
  header.innerHTML =
    '<div id="header_inner" class="width_area">' +
      '<a href="' + root + 'mypage/" id="header_title">' +
        '<img src="' + root + 'mypage/myskin.png">' +
        '<p>れよんの部屋</p>' +
      '</a>' +
      '<div id="menu">' +
        '<ul id="textmenu">' +
          '<li><a href="' + root + 'mypage/">ホーム</a></li>' +
          '<li><a href="' + root + 'mypage/products">製作物</a></li>' +
          '<li><a href="' + root + 'wiki/">Wiki</a></li>' +
          '<li><a href="' + root + 'stats/ForgeWars">試合統計</a></li>' +
        '</ul>' +
        '<ul id="pngmenu">' +
          '<li id="discord"><a href="https://discord.gg/jj4TwcW"><i class="fa-brands fa-discord"></i></a>' +
            '<div id="discord_info"><p>ゲーム参加者募集中</p><p>入室通知無し!</p></div>' +
          '</li>' +
          '<li><a href="https://www.youtube.com/@ReyonGame"><i class="fa-brands fa-youtube"></i></a></li>' +
          '<li><a href="https://twitter.com/ReyonoyeR"><i class="fa-brands fa-x-twitter"></i></a></li>' +
        '</ul>' +
      '</div>' +
    '</div>';
  mount.replaceWith(header);
})();
