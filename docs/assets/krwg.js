(function () {
  'use strict';

  var I18N = {
    en: {
      'nav.graph': 'Graph', 'nav.home': 'Home', 'nav.bio': 'Bio',
      'nav.pet': 'Selected projects', 'nav.contact': 'Contact', 'nav.posts': 'Posts',
      'hero.label': 'Personal page',
      'hero.sub': 'Student. Developer. I write desktop apps and tools.',
      'hero.location': 'Location', 'hero.locationVal': 'Moscow, Russia',
      'hero.age': 'Age', 'hero.status': 'Status', 'hero.statusVal': 'Student. Developer.',
      'hero.shift': 'When do I work?',
      'portrait.caption': 'Portrait · 肖像',
      'stack.label': 'Stack',
      'stack.intro': 'What I use to build and maintain projects: languages, shells, libraries, utilities, IDEs, and the machines I work on.',
      'stack.langs': 'Languages', 'stack.frameworks': 'Stack', 'stack.libs': 'Libraries',
      'stack.tools': 'Utilities', 'stack.ides': 'IDE', 'stack.os': 'OS',
      'stack.langs.note': 'Systems code, interfaces, scripts, and local data.',
      'stack.frameworks.note': 'Desktop, web, and bundling: Tauri and Electron next to React and Vite.',
      'stack.libs.note': 'Networking, storage, rendering, and local models where the project needs them.',
      'stack.tools.note': 'Repos, CI, packages, and UI checks before a release.',
      'stack.ides.note': 'Main editor is Cursor, with VS Code and the system terminal beside it.',
      'stack.os.note': 'Daily work across Linux, macOS, and Windows.',
      'comments.title': 'Discussion',
      'bio.title': 'Bio',
      'bio.h.about': 'About me',
      'bio.about.1': 'I build software: applications and tools from architecture to interface and local data. Right now I am shipping zapp and BLIP.',
      'bio.about.2': 'I write desktop software meant for daily use: a clear interface, its own logic, and control over what happens on the user\'s machine.',
      'bio.h.bg': 'Background',
      'bio.bg.1': 'In 2021 I started with <a href="https://github.com/krwg/tiver" target="_blank" rel="noopener">Tiver</a> — a first social network in HTML/CSS with a friend. After that: Python, Tkinter, networks, and virtualization.',
      'bio.bg.2': 'In 2026 I came back to development more systematically: Electron, local data, then Rust and Tauri. The background stayed the same — desktop apps, networks, and tools for a concrete job.',
      'bio.t1': 'First project <a href="https://github.com/EZH001/Tiver" target="_blank" rel="noopener">Tiver</a> — social network with a friend. Six months on HTML/CSS.',
      'bio.t2': 'Python, <strong>JKeep</strong> on Tkinter, Telegram themes, networks and virtualization.',
      'bio.t3': 'Return. Electron, then Rust and Tauri. Now — <a href="https://krwg.github.io/zapp/" target="_blank" rel="noopener">zapp</a> and <a href="https://krwg.github.io/blip/" target="_blank" rel="noopener">BLIP</a>.',
      'pet.title': 'Selected projects',
      'pet.lead': 'Two products I am still growing past the first working version.',
      'pet.zapp.status': 'Released', 'pet.zapp.hanko': '現行', 'pet.zapp.tag': 'Quiet zapret client',
      'pet.zapp.1': 'zapp is a Windows desktop client in Rust and Tauri. It finds a zapret strategy that works for your ISP, keeps it running in the background, and shows whether YouTube and Discord are alive.',
      'pet.zapp.2': 'Instead of BAT files and an open console: one button, a tray icon, and separate updates for the app, the engine, and the strategies.',
      'pet.blip.status': 'Active', 'pet.blip.hanko': '現行', 'pet.blip.tag': 'LAN messenger',
      'pet.blip.1': 'BLIP is a peer-to-peer messenger for one local network or VPN. Text, files, voice, video, and screen share — no cloud, no servers, no accounts.',
      'pet.blip.2': 'The stable line is Electron Spark. A Rust and Tauri beta is moving in parallel.',
      'graph.title': 'Graph',
      'graph.lead': 'Site map: nodes, links, backlinks. Drag · pan · zoom · click.',
      'graph.legend.hub': 'krwg', 'graph.legend.page': 'Pages', 'graph.legend.note': 'Notes',
      'graph.legend.project': 'Projects',
      'graph.backlinks': 'Linked from', 'graph.tip.open': 'Open →',
      'graph.node.krwg': 'krwg', 'graph.node.home': 'Home', 'graph.node.graph': 'Graph',
      'graph.node.bio': 'Bio', 'graph.node.pet': 'Selected projects', 'graph.node.posts': 'Posts', 'graph.node.contact': 'Contact',
      'graph.node.zapp': 'zapp', 'graph.node.blip': 'BLIP',
      'graph.node.tiver': 'Tiver', 'graph.node.work': 'When I work',
      'contact.title': 'Contact',
      'contact.lead': 'Open to discussions, collaborations, and good conversations about software. If our views align — <em>write</em>.',
      'posts.title': 'Posts',
      'posts.lead': 'Notes from Telegraph — published here.',
      'posts.loading': 'Loading…',
      'posts.empty': 'No posts yet.',
      'posts.readMore': 'Read →',
      'posts.back': '← Back to posts',
      'posts.by': 'By',
      'posts.tag': 'Telegraph',
      'posts.tagLocal': 'Note',
      'posts.openTelegraph': 'Open in Telegraph →',
      'posts.openSource': 'Open site →',
      'posts.error': 'Could not load this post. Open it on Telegraph or add to posts-cache.json.',
      'title.graph': 'Graph — krwg', 'title.bio': 'Bio — krwg',
      'title.pet': 'Selected projects — krwg', 'title.posts': 'Posts — krwg', 'title.contact': 'Contact — krwg'
    },
    ru: {
      'nav.graph': 'Граф', 'nav.home': 'Главная', 'nav.bio': 'Биография',
      'nav.pet': 'Избранные проекты', 'nav.contact': 'Контакт', 'nav.posts': 'Посты',
      'hero.label': 'Личная страница',
      'hero.sub': 'Студент. Разработчик. Пишу настольные приложения и инструменты.',
      'hero.location': 'Локация', 'hero.locationVal': 'Москва, Россия',
      'hero.age': 'Возраст', 'hero.status': 'Статус', 'hero.statusVal': 'Студент. Разработчик.',
      'hero.shift': 'Когда я работаю?',
      'portrait.caption': 'Портрет · 肖像',
      'stack.label': 'Стек',
      'stack.intro': 'Чем собираю и сопровождаю проекты: языки, оболочки, библиотеки, утилиты, IDE и рабочие ОС.',
      'stack.langs': 'Языки', 'stack.frameworks': 'Стек', 'stack.libs': 'Библиотеки',
      'stack.tools': 'Утилиты', 'stack.ides': 'IDE', 'stack.os': 'ОС',
      'stack.langs.note': 'Системный код, интерфейсы, скрипты и локальные данные.',
      'stack.frameworks.note': 'Десктоп, веб и сборка: Tauri и Electron рядом с React и Vite.',
      'stack.libs.note': 'Сеть, хранение, рендер и локальные модели в тех проектах, где это нужно.',
      'stack.tools.note': 'Репозитории, CI, пакеты и проверка интерфейса перед релизом.',
      'stack.ides.note': 'Основная среда — Cursor, рядом VS Code и системный терминал.',
      'stack.os.note': 'Рабочие машины: Linux, macOS и Windows.',
      'comments.title': 'Обсуждение',
      'bio.title': 'Биография',
      'bio.h.about': 'Обо мне',
      'bio.about.1': 'Я разработчик программного обеспечения: собираю приложения и инструменты от архитектуры до интерфейса и локальных данных. Сейчас веду zapp и BLIP.',
      'bio.about.2': 'Пишу настольный софт, с которым можно работать каждый день: понятный интерфейс, своя логика, контроль над тем, что происходит на машине пользователя.',
      'bio.h.bg': 'Бэкграунд',
      'bio.bg.1': 'В 2021 году начал с <a href="https://github.com/krwg/tiver" target="_blank" rel="noopener">Tiver</a> — первой социальной сети на HTML/CSS вместе с другом. Потом Python, Tkinter, сети и виртуализация.',
      'bio.bg.2': 'В 2026 вернулся к разработке уже системнее: Electron, локальные данные, затем Rust и Tauri. Фон остался прежним — настольные приложения, сети и инструменты под конкретную задачу.',
      'bio.t1': 'Первый проект <a href="https://github.com/EZH001/Tiver" target="_blank" rel="noopener">Tiver</a> — социальная сеть с другом. Шесть месяцев на HTML/CSS.',
      'bio.t2': 'Python, <strong>JKeep</strong> на Tkinter, темы для Telegram, сети и виртуализация.',
      'bio.t3': 'Возвращение. Electron, затем Rust и Tauri. Сейчас — <a href="https://krwg.github.io/zapp/" target="_blank" rel="noopener">zapp</a> и <a href="https://krwg.github.io/blip/" target="_blank" rel="noopener">BLIP</a>.',
      'pet.title': 'Избранные проекты',
      'pet.lead': 'Два продукта, которые сейчас развиваю дальше первой рабочей версии.',
      'pet.zapp.status': 'В релизе', 'pet.zapp.hanko': '現行', 'pet.zapp.tag': 'Тихий клиент для zapret',
      'pet.zapp.1': 'zapp — настольный клиент на Rust и Tauri для Windows. Он подбирает рабочую стратегию zapret под провайдера, держит её в фоне и показывает, живы ли YouTube и Discord.',
      'pet.zapp.2': 'Вместо BAT-файлов и открытой консоли — одна кнопка, трей и раздельные обновления приложения, движка и стратегий.',
      'pet.blip.status': 'Активный', 'pet.blip.hanko': '現行', 'pet.blip.tag': 'LAN-мессенджер',
      'pet.blip.1': 'BLIP — пиринговый мессенджер для одной локальной сети или VPN. Текст, файлы, голос, видео и демонстрация экрана без облака, серверов и аккаунтов.',
      'pet.blip.2': 'Стабильная линия — Electron Spark. Параллельно идёт бета на Rust и Tauri.',
      'contact.title': 'Контакт',
      'contact.lead': 'Открыт для обсуждений, коллабораций и просто хороших разговоров о софте. Если наши взгляды совпадают — <em>напиши</em>.',
      'graph.title': 'Граф',
      'graph.lead': 'Карта сайта: узлы, связи, бэклинки. Тяни · двигай · зумь · кликай.',
      'graph.legend.hub': 'krwg', 'graph.legend.page': 'Страницы', 'graph.legend.note': 'Заметки',
      'graph.legend.project': 'Проекты',
      'graph.backlinks': 'Связано с', 'graph.tip.open': 'Открыть →',
      'graph.node.krwg': 'krwg', 'graph.node.home': 'Главная', 'graph.node.graph': 'Граф',
      'graph.node.bio': 'Биография', 'graph.node.pet': 'Избранные проекты', 'graph.node.posts': 'Посты', 'graph.node.contact': 'Контакт',
      'graph.node.zapp': 'zapp', 'graph.node.blip': 'BLIP',
      'graph.node.tiver': 'Tiver', 'graph.node.work': 'Когда я работаю',
      'posts.title': 'Посты',
      'posts.lead': 'Заметки из Telegraph — публикую сюда.',
      'posts.loading': 'Загрузка…',
      'posts.empty': 'Пока нет постов.',
      'posts.readMore': 'Читать →',
      'posts.back': '← К постам',
      'posts.by': 'Автор',
      'posts.tag': 'Telegraph',
      'posts.tagLocal': 'Заметка',
      'posts.openTelegraph': 'Открыть в Telegraph →',
      'posts.openSource': 'Открыть сайт →',
      'posts.error': 'Не удалось загрузить пост. Откройте в Telegraph или добавьте в posts-cache.json.',
      'title.graph': 'Граф — krwg', 'title.bio': 'Биография — krwg',
      'title.pet': 'Избранные проекты — krwg', 'title.posts': 'Посты — krwg', 'title.contact': 'Контакт — krwg'
    },
    ja: {
      'nav.graph': 'グラフ', 'nav.home': 'ホーム', 'nav.bio': '自己紹介',
      'nav.pet': 'プロジェクト', 'nav.contact': '連絡', 'nav.posts': '投稿',
      'hero.label': '個人ページ',
      'hero.sub': '学生。開発者。デスクトップアプリとツールを書いています。',
      'hero.location': '所在地', 'hero.locationVal': 'モスクワ、ロシア',
      'hero.age': '年齢', 'hero.status': 'ステータス', 'hero.statusVal': '学生。開発者。',
      'hero.shift': 'いつ働いている？',
      'portrait.caption': '肖像 · Portrait',
      'stack.label': 'スタック',
      'stack.intro': 'プロジェクトを組み立て、保守するために使っている言語、シェル、ライブラリ、道具、IDE、作業環境。',
      'stack.langs': '言語', 'stack.frameworks': 'スタック', 'stack.libs': 'ライブラリ',
      'stack.tools': 'ユーティリティ', 'stack.ides': 'IDE', 'stack.os': 'OS',
      'stack.langs.note': 'システム寄りのコード、画面、スクリプト、ローカルデータ。',
      'stack.frameworks.note': 'デスクトップとウェブ。Tauri と Electron、React と Vite。',
      'stack.libs.note': '通信、保存、描画、必要なところでのローカルモデル。',
      'stack.tools.note': 'リポジトリ、CI、パッケージ、リリース前の画面確認。',
      'stack.ides.note': '主な環境は Cursor。横に VS Code とシステムの端末。',
      'stack.os.note': 'Linux、macOS、Windows で作業しています。',
      'comments.title': 'ディスカッション',
      'bio.title': '自己紹介',
      'bio.h.about': '私について',
      'bio.about.1': 'ソフトウェアを作っています。設計から画面、ローカルデータまで一気通貫で組み立てます。いまは zapp と BLIP を進めています。',
      'bio.about.2': '毎日使えるデスクトップソフトを書いています。わかりやすい操作、自分のロジック、ユーザーの機械で何が起きているかの制御。',
      'bio.h.bg': '背景',
      'bio.bg.1': '2021年、友人と HTML/CSS で最初の SNS <a href="https://github.com/krwg/tiver" target="_blank" rel="noopener">Tiver</a> を作りました。その後は Python、Tkinter、ネットワーク、仮想化。',
      'bio.bg.2': '2026年に開発へ戻り、やり方はより体系的になりました。Electron とローカルデータ、そのあと Rust と Tauri。土台は変わらず、デスクトップアプリ、ネットワーク、具体的な仕事のための道具です。',
      'bio.t1': '最初のプロジェクト <a href="https://github.com/EZH001/Tiver" target="_blank" rel="noopener">Tiver</a> — 友人との SNS。HTML/CSS で半年。',
      'bio.t2': 'Python、<strong>JKeep</strong>（Tkinter）、Telegram テーマ、ネットワークと仮想化。',
      'bio.t3': '復帰。Electron、そのあと Rust と Tauri。いまは <a href="https://krwg.github.io/zapp/" target="_blank" rel="noopener">zapp</a> と <a href="https://krwg.github.io/blip/" target="_blank" rel="noopener">BLIP</a>。',
      'pet.title': 'プロジェクト',
      'pet.lead': '最初の動く版の先まで育てている、二つのプロダクト。',
      'pet.zapp.status': 'リリース済', 'pet.zapp.hanko': '現行', 'pet.zapp.tag': '静かな zapret クライアント',
      'pet.zapp.1': 'zapp は Rust と Tauri の Windows 向けデスクトップクライアントです。プロバイダに合う zapret 戦略を選び、裏で動かし続け、YouTube と Discord が生きているかを示します。',
      'pet.zapp.2': 'BAT ファイルと開きっぱなしのコンソールの代わりに、一つのボタン、トレイ、アプリ・エンジン・戦略の独立した更新。',
      'pet.blip.status': '開発中', 'pet.blip.hanko': '現行', 'pet.blip.tag': 'LAN メッセンジャー',
      'pet.blip.1': 'BLIP は一つの LAN または VPN 向けの P2P メッセンジャーです。テキスト、ファイル、音声、映像、画面共有。クラウドもサーバーもアカウントもありません。',
      'pet.blip.2': '安定版は Electron の Spark。並行して Rust と Tauri のベータが進んでいます。',
      'graph.title': 'グラフ',
      'graph.lead': 'サイトの地図。ノード、リンク、バックリンク。ドラッグ · 移動 · ズーム · クリック。',
      'graph.legend.hub': 'krwg', 'graph.legend.page': 'ページ', 'graph.legend.note': 'ノート',
      'graph.legend.project': 'プロジェクト',
      'graph.backlinks': 'リンク元', 'graph.tip.open': '開く →',
      'graph.node.krwg': 'krwg', 'graph.node.home': 'ホーム', 'graph.node.graph': 'グラフ',
      'graph.node.bio': '自己紹介', 'graph.node.pet': 'プロジェクト', 'graph.node.posts': '投稿', 'graph.node.contact': '連絡',
      'graph.node.zapp': 'zapp', 'graph.node.blip': 'BLIP',
      'graph.node.tiver': 'Tiver', 'graph.node.work': '勤務時間',
      'contact.title': '連絡',
      'contact.lead': '議論、共同作業、ソフトウェアの話を歓迎します。考えが近いなら、<em>書いてください</em>。',
      'posts.title': '投稿',
      'posts.lead': 'Telegraph のノートをここに出しています。',
      'posts.loading': '読み込み中…',
      'posts.empty': 'まだ投稿はありません。',
      'posts.readMore': '読む →',
      'posts.back': '← 投稿一覧',
      'posts.by': '著者',
      'posts.tag': 'Telegraph',
      'posts.tagLocal': 'ノート',
      'posts.openTelegraph': 'Telegraph で開く →',
      'posts.openSource': 'サイトを開く →',
      'posts.error': '投稿を読み込めませんでした。Telegraph で開くか、posts-cache.json に追加してください。',
      'title.graph': 'グラフ — krwg', 'title.bio': '自己紹介 — krwg',
      'title.pet': 'プロジェクト — krwg', 'title.posts': '投稿 — krwg', 'title.contact': '連絡 — krwg'
    }
  };

  function featureOn(name) {
    var features = window.KRWG_FEATURES;
    if (!features || typeof features[name] === 'undefined') return true;
    return features[name] !== false;
  }

  function enabledPages() {
    var pages = ['home', 'bio', 'contact', 'graph'];
    if (featureOn('pet')) pages.push('pet');
    if (featureOn('posts')) pages.push('posts');
    return pages;
  }

  function enabledCommentSections() {
    return ['bio', 'graph', 'contact'].concat(featureOn('pet') ? ['pet'] : []).concat(featureOn('posts') ? ['posts'] : []);
  }

  var COMMENT_SECTIONS = enabledCommentSections();
  var LANGS = ['ru', 'en', 'ja'];
  var html = document.documentElement;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) html.setAttribute('data-reduced-motion', 'true');

  function getLang() {
    var lang = html.getAttribute('data-lang');
    return LANGS.indexOf(lang) >= 0 ? lang : 'ru';
  }
  function getTheme() { return html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function applyI18n() {
    var lang = getLang();
    html.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = (I18N[lang] && I18N[lang][key]) || I18N.en[key];
      if (typeof val === 'string') el.innerHTML = val;
    });
    var langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang.toUpperCase();
  }

  function setLang(lang) {
    html.setAttribute('data-lang', lang);
    localStorage.setItem('krwg-lang', lang);
    applyI18n();
    if (window.krwgInitGraph && getRoute() === 'graph') {
      if (window.krwgStopGraph) window.krwgStopGraph();
      window.krwgInitGraph();
    }
    if (featureOn('posts') && getRoute() === 'posts' && window.krwgPostsRoute) {
      window.krwgPostsRoute(getSubRoute());
    }
    loadGiscus(getRoute(), true);
    showPage(getRoute());
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('krwg-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#121110' : '#faf9f7';
    loadGiscus(getRoute(), true);
  }

  function initPrefs() {
    var t = localStorage.getItem('krwg-theme');
    if (t === 'dark' || t === 'light') html.setAttribute('data-theme', t);
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) html.setAttribute('data-theme', 'dark');
    else html.setAttribute('data-theme', 'light');

    var l = localStorage.getItem('krwg-lang');
    if (LANGS.indexOf(l) >= 0) html.setAttribute('data-lang', l);
    else {
      var n = (navigator.language || 'en').toLowerCase();
      html.setAttribute('data-lang', n.indexOf('ru') === 0 ? 'ru' : n.indexOf('ja') === 0 ? 'ja' : 'en');
    }
    applyI18n();
  }

  initPrefs();

  document.getElementById('langToggle').addEventListener('click', function () {
    var i = LANGS.indexOf(getLang());
    setLang(LANGS[(i + 1) % LANGS.length]);
  });
  document.getElementById('themeToggle').addEventListener('click', function () {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem('krwg-theme')) setTheme(e.matches ? 'dark' : 'light');
  });

  var drawer = document.getElementById('mobileDrawer');
  document.getElementById('menuToggle').addEventListener('click', function () {
    drawer.classList.toggle('is-open');
  });
  drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { drawer.classList.remove('is-open'); });
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href || href === '#') return;
      e.preventDefault();
      if (location.hash !== href) location.hash = href;
      else onRouteChange();
    });
  });

  window.krwgGetLang = getLang;
  window.krwgGraphLabel = function (key) {
    var lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key;
  };

  window.krwgPostsLabel = window.krwgGraphLabel;

  function parseHash() {
    var raw = (location.hash || '#home').replace(/^#/, '');
    var slash = raw.indexOf('/');
    if (slash >= 0) {
      return { page: raw.slice(0, slash).toLowerCase(), sub: decodeURIComponent(raw.slice(slash + 1)) };
    }
    return { page: (raw || 'home').toLowerCase(), sub: null };
  }

  function getRoute() {
    var page = parseHash().page;
    var pages = enabledPages();
    return pages.indexOf(page) >= 0 ? page : 'home';
  }

  function getSubRoute() {
    return parseHash().sub;
  }

  function pageTitle(route) {
    if (route === 'home') return 'krwg — アイダ ミール';
    return window.krwgGraphLabel('title.' + route);
  }

  function showPage(route) {
    document.querySelectorAll('.page-view').forEach(function (p) {
      var active = p.getAttribute('data-page') === route;
      p.classList.toggle('is-active', active);
      p.hidden = !active;
      if (active) {
        p.querySelectorAll('.reveal:not(.visible)').forEach(function (el) {
          requestAnimationFrame(function () { el.classList.add('visible'); });
        });
      }
    });
    document.title = pageTitle(route);
    if (route !== getRoute()) return;
    window.scrollTo(0, 0);
  }

  function setActiveNav(route) {
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-nav') === route);
    });
  }

  function onRouteChange() {
    var requested = parseHash().page;
    var route = getRoute();
    if (requested && enabledPages().indexOf(requested) < 0 && location.hash !== '#home') {
      location.hash = '#home';
      return;
    }
    showPage(route);
    setActiveNav(route);
    if (route === 'graph') {
      if (window.krwgInitGraph) window.krwgInitGraph();
    } else if (window.krwgStopGraph) {
      window.krwgStopGraph();
    }
    if (featureOn('posts') && route === 'posts' && window.krwgPostsRoute) {
      window.krwgPostsRoute(getSubRoute());
    }
    if (COMMENT_SECTIONS.indexOf(route) >= 0) loadGiscus(route);
  }

  var postsBack = document.getElementById('postsBack');
  if (postsBack) {
    postsBack.addEventListener('click', function () {
      location.hash = '#posts';
    });
  }

  window.addEventListener('hashchange', onRouteChange);

  var birth = new Date('2004-08-03T00:00:00').getTime();
  var timerEl = document.getElementById('age-timer');
  if (timerEl) {
    (function tick() {
      var diff = Date.now() - birth;
      var years = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
      var remainder = diff % (365.25 * 24 * 60 * 60 * 1000);
      var days = Math.floor(remainder / (24 * 60 * 60 * 1000));
      var ms = remainder % (24 * 60 * 60 * 1000);
      timerEl.textContent = years + '.' + String(days).padStart(3, '0') + '.' + String(ms).padStart(8, '0');
      requestAnimationFrame(tick);
    })();
  }

  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { obs.observe(el); });
  }

  onRouteChange();

  var giscusLoadedFor = '';

  function resolveCategoryId() {
    var cfg = window.KRWG && window.KRWG.giscus;
    if (!cfg) return Promise.resolve(null);
    if (cfg.categoryId) return Promise.resolve(cfg.categoryId);
    var cached = localStorage.getItem('krwg-giscus-category-id');
    if (cached) { cfg.categoryId = cached; return Promise.resolve(cached); }
    return fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: 'query($o:String!,$n:String!){repository(owner:$o,name:$n){discussionCategories(first:10){nodes{id name}}}}',
        variables: { o: 'krwg', n: 'krwg' }
      })
    }).then(function (r) { return r.json(); }).then(function (json) {
      if (json.errors || !json.data || !json.data.repository) return null;
      var nodes = json.data.repository.discussionCategories && json.data.repository.discussionCategories.nodes;
      if (!nodes || !nodes.length) return null;
      var pick = nodes.find(function (n) { return /general/i.test(n.name); }) || nodes[0];
      cfg.categoryId = pick.id;
      localStorage.setItem('krwg-giscus-category-id', pick.id);
      return pick.id;
    }).catch(function () { return null; });
  }

  function giscusHintHtml(term) {
    return '<div class="giscus-hint">' +
      'Комментарии через Giscus. Установите <a href="https://github.com/apps/giscus" target="_blank" rel="noopener">giscus app</a> на <code>krwg/krwg</code>, ' +
      'затем выполните <code>GH_TOKEN=… node scripts/ensure-giscus-discussions.mjs</code> — создаст тред <code>' + term + '</code>. ' +
      '<a href="https://github.com/krwg/krwg/discussions/new?category=general" target="_blank" rel="noopener">Или создайте Discussion вручную</a> с заголовком <code>' + term + '</code>.' +
      '</div>';
  }

  function clearGiscusWidgets() {
    document.querySelectorAll('script[src="https://giscus.app/client.js"]').forEach(function (el) {
      el.remove();
    });
    document.querySelectorAll('.giscus').forEach(function (el) {
      el.remove();
    });
    document.querySelectorAll('.giscus-mount').forEach(function (el) {
      el.innerHTML = '';
    });
  }

  function loadGiscus(term, force) {
    if (!term || COMMENT_SECTIONS.indexOf(term) < 0) return;
    var wrap = document.querySelector('.page-view.is-active .giscus-mount[data-giscus-term="' + term + '"]');
    if (!wrap) return;
    if (!force && giscusLoadedFor === term && wrap.querySelector('.giscus-frame')) return;

    giscusLoadedFor = term;
    clearGiscusWidgets();

    resolveCategoryId().then(function (catId) {
      var activeWrap = document.querySelector('.page-view.is-active .giscus-mount[data-giscus-term="' + term + '"]');
      if (!activeWrap) return;
      var cfg = window.KRWG.giscus;
      if (!cfg.repoId || !catId) {
        activeWrap.innerHTML = giscusHintHtml('krwg-' + term);
        return;
      }
      var discussionNum = cfg.discussions && cfg.discussions[term];
      var s = document.createElement('script');
      s.src = 'https://giscus.app/client.js';
      s.setAttribute('data-repo', cfg.repo);
      s.setAttribute('data-repo-id', cfg.repoId);
      s.setAttribute('data-category', cfg.category);
      s.setAttribute('data-category-id', catId);
      if (discussionNum) {
        s.setAttribute('data-mapping', 'number');
        s.setAttribute('data-term', String(discussionNum));
      } else {
        s.setAttribute('data-mapping', 'specific');
        s.setAttribute('data-term', 'krwg-' + term);
      }
      s.setAttribute('data-strict', '1');
      s.setAttribute('data-reactions-enabled', '1');
      s.setAttribute('data-emit-metadata', '0');
      s.setAttribute('data-input-position', 'bottom');
      s.setAttribute('data-theme', getTheme() === 'dark' ? 'dark' : 'light');
      s.setAttribute('data-lang', getLang());
      s.crossOrigin = 'anonymous';
      s.async = true;
      activeWrap.appendChild(s);
    });
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
