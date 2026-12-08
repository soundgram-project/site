/* ==========================================================================
   SoundGram Showcase — Interactive Modules
   - Hero real-device stage switcher
   - Music catalog showcase (Search, Artists, Playlists, Albums, Lyrics)
   - Live My Wave stereo bar-waveform canvas
   - 5-band EQ spline renderer
   - Lightbox screenshot inspector with mobile swipe support
   - RU / EN localization
   ========================================================================== */

(() => {
  "use strict";

  const SCREENS = [
    {
      id: "wave",
      src: "assets/screens/wave.webp",
      ru: "Настройка потока по жанру и настроению. Обучается локально на устройстве.",
      en: "Tune your stream by genre and mood. Trains locally on your device.",
      titleRu: "Моя волна",
      titleEn: "My Wave",
    },
    {
      id: "player",
      src: "assets/screens/player.webp",
      ru: "Адаптивный MD3-плеер с палитрой обложки, бейджем FLAC и скоростью воспроизведения.",
      en: "Adaptive MD3 player with artwork palette, FLAC badge, and playback speed.",
      titleRu: "MD3-плеер",
      titleEn: "MD3 Player",
    },
    {
      id: "lyrics",
      src: "assets/screens/lyrics.webp",
      ru: "Синхронизированные тексты песен с построчной подсветкой прямо внутри плеера.",
      en: "Time-synced lyrics with live line highlighting directly inside the player.",
      titleRu: "Тексты песен",
      titleEn: "Synced Lyrics",
    },
    {
      id: "search",
      src: "assets/screens/search.webp",
      ru: "Поиск по трекам, исполнителям, альбомам и строкам из песен в стриминге.",
      en: "Search across streaming tracks, artists, albums, and lyrics snippets.",
      titleRu: "Поиск музыки",
      titleEn: "Music Search",
    },
    {
      id: "artist",
      src: "assets/screens/artist.webp",
      ru: "Профиль исполнителя с популярными треками, дискографией и «Волной артиста».",
      en: "Artist profile with top tracks, discography, and one-tap Artist Wave.",
      titleRu: "Профиль исполнителя",
      titleEn: "Artist Profile",
    },
    {
      id: "playlist",
      src: "assets/screens/playlist.webp",
      ru: "Собственные и импортированные плейлисты с сортировкой и запуском волны.",
      en: "Personal and imported playlists with sorting and instant wave mix.",
      titleRu: "Плейлисты",
      titleEn: "Playlists",
    },
    {
      id: "album",
      src: "assets/screens/album.webp",
      ru: "Страница альбома с обложкой, треклистом и сохранением в медиатеку.",
      en: "Album view with artwork, tracklist, and one-tap library saving.",
      titleRu: "Альбомы",
      titleEn: "Albums",
    },
    {
      id: "chat-wallpaper",
      src: "assets/screens/chat-wallpaper.webp",
      ru: "Обои в списке чатов, папки и стеклянная нижняя панель с вкладкой «Музыка».",
      en: "Custom chat-list wallpaper, folders, and glass bottom bar with the Music tab.",
      titleRu: "Обои в списке чатов",
      titleEn: "Chat-List Wallpaper",
    },
    {
      id: "library",
      src: "assets/screens/library.webp",
      ru: "Общая медиатека с плейлистами, метками FLAC и мини-плеером поверх списка.",
      en: "Music library with playlists, FLAC badges, and floating mini-player.",
      titleRu: "Медиатека",
      titleEn: "Music Library",
    },
    {
      id: "equalizer",
      src: "assets/screens/equalizer.webp",
      ru: "5-полосный эквалайзер, пресеты, Bass Boost и настройка объёмного звука.",
      en: "5-band equalizer, presets, Bass Boost, and 3D virtualizer controls.",
      titleRu: "Эквалайзер",
      titleEn: "Equalizer",
    },
    {
      id: "bypass",
      src: "assets/screens/bypass.webp",
      ru: "Встроенный обход замедления без VPN с автоподбором рабочего маршрута.",
      en: "Built-in non-VPN throttling bypass with automatic route probing.",
      titleRu: "Обход блокировок",
      titleEn: "Throttling Bypass",
    },
    {
      id: "privacy",
      src: "assets/screens/privacy.webp",
      ru: "Экстренный пароль выхода, подтверждение удаления и скрытие архива.",
      en: "Emergency logout passcode, delete confirmation, and disguised archive.",
      titleRu: "Конфиденциальность",
      titleEn: "Privacy & Security",
    },
  ];

  // Exact mB levels from SoundGramAudioFX.java
  const EQ_PRESETS = {
    flat:  [0, 0, 0, 0, 0],
    rock:  [500, 300, -100, 300, 500],
    pop:   [-100, 200, 500, 200, -100],
    vocal: [-200, 300, 700, 400, -100],
    bass:  [900, 600, 200, 0, -200],
  };

  const I18N = {
    ru: {
      "nav.catalog": "Медиатека",
      "nav.audio": "Волна и звук",
      "nav.interface": "Интерфейс",
      "nav.bypass": "Обход",
      "nav.screens": "Экраны",
      "nav.download": "Скачать",
      "nav.cta": "Скачать APK",
      "hero.kicker": "Android-клиент · SoundGram + Cherrygram",
      "hero.title": "Telegram, в\u00a0котором живёт музыка.",
      "hero.lead": "Поиск треков, профили исполнителей, альбомы, плейлисты и\u00a0тексты песен прямо в\u00a0нижней вкладке. Потоковое аудио в\u00a0FLAC, локальная «Моя\u00a0волна», 5&#8209;полосный эквалайзер и\u00a0встроенный обход блокировок без\u00a0VPN.",
      "hero.btnDownload": "Скачать APK",
      "hero.btnSource": "Исходный код",
      "hero.spec1Label": "Пакет",
      "hero.spec2Label": "Аудио",
      "hero.spec3Label": "Сеть",
      "hero.spec3Val": "Без VPN (TG-WS)",
      "hero.spec4Label": "Платформа",
      "stage.tabWave": "Моя волна",
      "stage.tabPlayer": "Плеер MD3",
      "stage.tabLyrics": "Тексты песен",
      "stage.tabSearch": "Поиск",
      "stage.tabArtist": "Исполнители",
      "stage.tabChats": "Обои в чатах",
      "catalog.title": "Полноценный стриминг внутри мессенджера.",
      "catalog.sub": "Вся музыкальная медиатека открывается во вкладке «Музыка»: поиск по стримингу, карточки артистов, альбомы, плейлисты и синхронизированные тексты песен.",
      "catalog.s1Title": "Поиск по стриминговой библиотеке",
      "catalog.s1Desc": "Фильтры по трекам, исполнителям и альбомам. Находит релизы даже по строке из песни.",
      "catalog.s2Title": "Профили исполнителей",
      "catalog.s2Desc": "Собственная страница артиста с популярными треками, дискографией и запуском персональной «Волны артиста».",
      "catalog.s3Title": "Плейлисты и импорт",
      "catalog.s3Desc": "Создавайте свои подборки или импортируйте готовые плейлисты: сортировка по недавним, алфавиту и своему порядку.",
      "catalog.s4Title": "Альбомы с обложками и треклистом",
      "catalog.s4Desc": "Полноэкранные карточки релизов с длительностью, сохранением в библиотеку и переходом к исполнителю.",
      "catalog.s5Title": "Синхронизированные тексты песен",
      "catalog.s5Desc": "Строки подсвечиваются синхронно с воспроизведением прямо в адаптивном плеере — без сторонних ботов.",
      "audio.title": "«Моя волна» и звук без потерь.",
      "audio.sub": "Поток подстраивается под дослушивания и пропуски локально на телефоне, треки подгружаются в FLAC, а звучание можно докрутить встроенным 5-полосным эквалайзером.",
      "wave.cardTitle": "Настройка «Моей волны»",
      "wave.cardDesc": "Выберите жанр и настроение — модель рекомендаций хранит историю вкуса только на устройстве, без отправки в облако.",
      "wave.calm": "Спокойно",
      "wave.energetic": "Бодро",
      "wave.moodCalm": "Спокойное",
      "wave.moodUpbeat": "Бодрое",
      "wave.moodDrive": "Бодро",
      "eq.title": "FLAC и 5-полосный эквалайзер",
      "eq.desc": "Автоподбор зеркал lossless-потока с мгновенным откатом на MP3 320, плюс 10 пресетов эквалайзера, Bass Boost, виртуализатор и кроссфейд.",
      "eq.p1": "Несколько независимых источников FLAC с проверкой пинга в настройках",
      "eq.p2": "Полноэкранный MD3-плеер с палитрой обложки, бейджем FLAC и скоростью 0.5x–2x",
      "eq.p3": "Стеклянный мини-плеер и компактная карточка поверх чатов",
      "ui.title": "Обои в списке чатов и удобная нижняя панель.",
      "ui.sub": "В SoundGram можно поставить собственные обои прямо на фон списка чатов, а папки, поиск и вкладка «Музыка» остаются под рукой в полупрозрачной нижней панели.",
      "ui.p1Title": "Любые обои под ваши папки чатов",
      "ui.p1Desc": "Выбирайте собственное изображение для главного списка диалогов и настраивайте прозрачность элементов.",
      "ui.p2Title": "Экстренный пароль на экране блокировки",
      "ui.p2Desc": "Задайте второй пароль в разделе конфиденциальности: если ввести его вместо основного, клиент мгновенно выйдет из всех аккаунтов на устройстве. Рядом — подтверждение удаления чатов по биометрии и скрытие архива.",
      "ui.btnPrivacy": "Посмотреть экран приватности",
      "bypass.title": "Обход замедления без\u00a0VPN и\u00a0разряда батареи.",
      "bypass.sub": "Встроенный локальный прокси работает внутри самого клиента на <code>127.0.0.1:1443</code>: не занимает системный слот VPN и не влияет на остальные приложения.",
      "bypass.f1Title": "Автоподбор рабочего маршрута",
      "bypass.f1Desc": "В один тап проверяет реальный пинг и стабильность соединения через встроенный DoH DNS, отсеивая заглушки провайдера.",
      "bypass.f2Title": "Нулевой фон в выключенном состоянии",
      "bypass.f2Desc": "Когда обход отключён, сетевые сервисы полностью остановлены. Если на телефоне включён системный VPN, прокси автоматически уступает ему канал.",
      "bypass.f3Title": "Работает и для сообщений, и для FLAC",
      "bypass.f3Desc": "Туннель пропускает не только трафик Telegram, но и потоки lossless-музыки при ограничениях со стороны провайдера.",
      "screens.title": "Скриншоты с реального устройства.",
      "screens.hint": "Нажмите на любой экран, чтобы открыть в полном размере",
      "shot.search": "Поиск музыки",
      "shot.artist": "Профиль артиста",
      "shot.playlist": "Плейлисты",
      "shot.album": "Альбомы",
      "shot.lyrics": "Тексты песен",
      "shot.chats": "Обои в чатах",
      "shot.wave": "Моя волна",
      "shot.player": "MD3 Плеер",
      "shot.library": "Медиатека",
      "shot.equalizer": "Эквалайзер",
      "shot.bypass": "Обход блокировок",
      "shot.privacy": "Приватность",
      "dl.title": "Установить SoundGram.",
      "dl.sub": "Свежие APK&#8209;сборки публикуются на\u00a0GitHub&nbsp;Releases. Исходный код открыт под\u00a0лицензией GNU&nbsp;GPL&nbsp;v2+.",
      "dl.apkTitle": "Скачать APK",
      "dl.channelTitle": "Канал проекта",
      "dl.chatTitle": "Чат пользователей",
      "dl.gitTitle": "Репозиторий на GitHub",
      "dl.noteTitle": "Вход в аккаунт и приватность",
      "dl.noteBody": "Согласно политике Telegram для сторонних клиентов, вход по\u00a0СМС и\u00a0смена номера отключены — используйте QR&#8209;код или код, пришедший в\u00a0активную сессию официального Telegram. Данные «Моей волны», история прослушивания и\u00a0настройки обхода хранятся только локально на\u00a0вашем устройстве.",
      "spec.header": "О сборке",
      "spec.app": "Приложение",
      "spec.version": "Версия клиента",
      "spec.pkg": "Package ID",
      "spec.fork": "Модификация",
      "spec.sdk": "Android",
      "spec.abi": "Архитектура",
      "spec.audio": "Аудио",
      "spec.proxy": "Обход блокировок",
      "spec.license": "Лицензия",
      "footer.copy": "Неофициальный open-source клиент Telegram на базе Cherrygram. Все товарные знаки принадлежат их владельцам.",
    },
    en: {
      "nav.catalog": "Library",
      "nav.audio": "Wave & Audio",
      "nav.interface": "Interface",
      "nav.bypass": "Bypass",
      "nav.screens": "Screens",
      "nav.download": "Download",
      "nav.cta": "Get APK",
      "hero.kicker": "Android Client · SoundGram + Cherrygram",
      "hero.title": "Telegram where music actually lives.",
      "hero.lead": "Search tracks, artist profiles, albums, playlists, and synced lyrics right in the bottom bar. Lossless FLAC streaming, on-device My Wave, 5-band equalizer, and built-in non-VPN throttling bypass.",
      "hero.btnDownload": "Download APK",
      "hero.btnSource": "Source Code",
      "hero.spec1Label": "Package",
      "hero.spec2Label": "Audio",
      "hero.spec3Label": "Network",
      "hero.spec3Val": "No-VPN (TG-WS)",
      "hero.spec4Label": "Platform",
      "stage.tabWave": "My Wave",
      "stage.tabPlayer": "MD3 Player",
      "stage.tabLyrics": "Lyrics",
      "stage.tabSearch": "Search",
      "stage.tabArtist": "Artists",
      "stage.tabChats": "Chat Wallpapers",
      "catalog.title": "Full music streaming inside your messenger.",
      "catalog.sub": "Your entire music library lives in the dedicated Music tab: streaming search, artist pages, albums, playlists, and live synced lyrics.",
      "catalog.s1Title": "Streaming catalog search",
      "catalog.s1Desc": "Filter across tracks, artists, and albums — even finds songs from a single lyric line.",
      "catalog.s2Title": "Artist profiles",
      "catalog.s2Desc": "Dedicated artist pages with top tracks, discography, and a one-tap Artist Wave radio stream.",
      "catalog.s3Title": "Playlists & import",
      "catalog.s3Desc": "Build your own mixes or import external playlists with custom order, recent, and A–Z sorting.",
      "catalog.s4Title": "Albums with artwork & tracklist",
      "catalog.s4Desc": "Full release pages with runtime, one-tap library saving, and instant jump to the artist.",
      "catalog.s5Title": "Time-synced lyrics",
      "catalog.s5Desc": "Karaoke-style line highlighting right inside the adaptive player — no external bots required.",
      "audio.title": "My Wave and lossless sound.",
      "audio.sub": "Your feed adapts to skips and full listens strictly on-device, tracks stream in FLAC, and a built-in 5-band equalizer shapes the output.",
      "wave.cardTitle": "Tune \"My Wave\"",
      "wave.cardDesc": "Pick a genre and energy level — your taste model stays on your phone with zero cloud tracking.",
      "wave.calm": "Calm",
      "wave.energetic": "Upbeat",
      "wave.moodCalm": "Calm",
      "wave.moodUpbeat": "Balanced",
      "wave.moodDrive": "Energetic",
      "eq.title": "FLAC & 5-band equalizer",
      "eq.desc": "Automatic lossless mirror switching with instant MP3 320 fallback, plus 10 presets, Bass Boost, 3D virtualizer, and crossfade.",
      "eq.p1": "Multiple independent FLAC sources with built-in latency testing",
      "eq.p2": "Fullscreen MD3 player with artwork palette, FLAC badge, and 0.5x–2x speed",
      "eq.p3": "Glass mini-player and compact overlay card while browsing chats",
      "ui.title": "Chat-list wallpapers and a clean bottom bar.",
      "ui.sub": "Set custom wallpaper artwork directly behind your chat list while keeping folders, search, and the Music tab in a translucent bottom bar.",
      "ui.p1Title": "Custom wallpapers for your chat folders",
      "ui.p1Desc": "Apply your own background image to the main chat list and adjust surface translucency.",
      "ui.p2Title": "Emergency passcode on the lock screen",
      "ui.p2Desc": "Set a decoy password in Privacy settings: entering it instead of your real PIN immediately logs out of all accounts on the device, alongside biometric delete confirmation and disguised archives.",
      "ui.btnPrivacy": "Inspect privacy screen",
      "bypass.title": "Throttling bypass without VPN or battery drain.",
      "bypass.sub": "The embedded local proxy runs inside the app on <code>127.0.0.1:1443</code> — leaving your system VPN slot free and other apps untouched.",
      "bypass.f1Title": "One-tap route benchmark",
      "bypass.f1Desc": "Tests real latency and stability over built-in DoH DNS, bypassing ISP DNS stubs automatically.",
      "bypass.f2Title": "Zero background load when off",
      "bypass.f2Desc": "When disabled, all proxy services stop completely. Automatically yields if a system VPN connects.",
      "bypass.f3Title": "Covers both chats and FLAC streams",
      "bypass.f3Desc": "Routes both Telegram messaging traffic and lossless music downloads when your ISP throttles connections.",
      "screens.title": "Real screenshots from the device.",
      "screens.hint": "Tap any screen to inspect full-size",
      "shot.search": "Music Search",
      "shot.artist": "Artist Profile",
      "shot.playlist": "Playlists",
      "shot.album": "Albums",
      "shot.lyrics": "Synced Lyrics",
      "shot.chats": "Chat Wallpapers",
      "shot.wave": "My Wave",
      "shot.player": "MD3 Player",
      "shot.library": "Music Library",
      "shot.equalizer": "Equalizer",
      "shot.bypass": "DPI Bypass",
      "shot.privacy": "Privacy",
      "dl.title": "Install SoundGram.",
      "dl.sub": "Latest APK builds are published on GitHub Releases. Source code is open under GNU GPL v2+.",
      "dl.apkTitle": "Download APK",
      "dl.channelTitle": "Project Channel",
      "dl.chatTitle": "Community Chat",
      "dl.gitTitle": "GitHub Repository",
      "dl.noteTitle": "Login & Local Privacy",
      "dl.noteBody": "Per Telegram's policy for third-party clients, SMS login and phone number changes are disabled — sign in via QR code or a code sent to an active official Telegram session. My Wave training, listening stats, and bypass configs stay strictly on-device.",
      "spec.header": "Build Specification",
      "spec.app": "Application",
      "spec.version": "Client Version",
      "spec.pkg": "Package ID",
      "spec.fork": "Fork Base",
      "spec.sdk": "Android",
      "spec.abi": "Architecture",
      "spec.audio": "Audio",
      "spec.proxy": "Throttling Bypass",
      "spec.license": "License",
      "footer.copy": "Unofficial open-source Telegram client based on Cherrygram. All trademarks belong to their respective owners.",
    },
  };

  let currentLang = "ru";
  let activeScreenId = "wave";
  let activeCatalogId = "search";

  // ------------------------------------------------------------------------
  // Language Switcher
  // ------------------------------------------------------------------------
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = I18N[lang]?.[key];
      if (val !== undefined) {
        el.innerHTML = val;
      }
    });

    document.querySelectorAll("#langSwitch .lang-opt").forEach((opt) => {
      opt.classList.toggle("is-active", opt.dataset.lang === lang);
    });

    const s = SCREENS.find((x) => x.id === activeScreenId);
    const stageDesc = document.getElementById("stageDesc");
    if (s && stageDesc) {
      stageDesc.textContent = lang === "ru" ? s.ru : s.en;
    }

    const activeCatalogBtn = document.querySelector(".catalog-item.is-active");
    const catalogMobileDesc = document.getElementById("catalogMobileDesc");
    if (activeCatalogBtn && catalogMobileDesc) {
      const descEl = activeCatalogBtn.querySelector(".catalog-desc");
      if (descEl) catalogMobileDesc.textContent = descEl.textContent;
    }

    const genreLabels = {
      "Любой жанр": { ru: "Любой жанр", en: "Any Genre" },
      "Эмбиент": { ru: "Эмбиент", en: "Ambient" },
      "Ло-фай": { ru: "Ло-фай", en: "Lo-Fi" },
      "Фонк": { ru: "Фонк", en: "Phonk" },
      "Рок": { ru: "Рок", en: "Rock" },
      "Электроника": { ru: "Электроника", en: "Electronic" },
    };
    document.querySelectorAll("#tunerGenres .genre-chip").forEach((btn) => {
      const key = btn.dataset.genre;
      if (genreLabels[key]) {
        btn.textContent = genreLabels[key][lang];
      }
    });

    const activeChip = document.querySelector("#tunerGenres .genre-chip.is-active");
    if (activeChip) {
      const unit = lang === "ru" ? "МГц" : "MHz";
      document.getElementById("freqReadout").textContent = `${activeChip.dataset.freq} ${unit}`;
    }

    if (typeof renderApkState === "function") {
      renderApkState();
    }
  }

  document.getElementById("langSwitch")?.addEventListener("click", () => {
    applyLanguage(currentLang === "ru" ? "en" : "ru");
  });

  // ------------------------------------------------------------------------
  // Mobile Drawer
  // ------------------------------------------------------------------------
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function closeDrawer() {
    if (!burgerBtn || !mobileDrawer) return;
    burgerBtn.setAttribute("aria-expanded", "false");
    mobileDrawer.hidden = true;
  }

  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener("click", () => {
      const expanded = burgerBtn.getAttribute("aria-expanded") === "true";
      burgerBtn.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.hidden = expanded;
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeDrawer);
    });
  }

  // ------------------------------------------------------------------------
  // Smooth Image Swap Helper
  // ------------------------------------------------------------------------
  function swapPhoneImage(imgEl, screenId) {
    const item = SCREENS.find((s) => s.id === screenId);
    if (!item || !imgEl) return null;
    imgEl.classList.add("is-fading");
    const nextSrc = item.src;
    const loader = new Image();
    loader.onload = () => {
      imgEl.src = nextSrc;
      imgEl.alt = currentLang === "ru" ? item.titleRu : item.titleEn;
      imgEl.classList.remove("is-fading");
    };
    loader.onerror = () => {
      imgEl.classList.remove("is-fading");
    };
    loader.src = nextSrc;
    return item;
  }

  // ------------------------------------------------------------------------
  // Hero Phone Stage Switcher
  // ------------------------------------------------------------------------
  const heroImg = document.getElementById("heroScreenImg");
  const stageDesc = document.getElementById("stageDesc");
  const stageTabs = Array.from(document.querySelectorAll(".stage-tab"));

  function setHeroScreen(screenId) {
    const item = swapPhoneImage(heroImg, screenId);
    if (!item) return;
    activeScreenId = screenId;

    stageTabs.forEach((tab) => {
      const match = tab.dataset.screen === screenId;
      tab.classList.toggle("is-active", match);
      tab.setAttribute("aria-selected", String(match));
    });

    if (stageDesc) {
      stageDesc.textContent = currentLang === "ru" ? item.ru : item.en;
    }
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => setHeroScreen(tab.dataset.screen));
  });

  document.getElementById("heroPhone")?.addEventListener("click", () => {
    openLightbox(activeScreenId);
  });

  // ------------------------------------------------------------------------
  // Catalog Showcase Switcher (Search, Artist, Playlist, Album, Lyrics)
  // ------------------------------------------------------------------------
  const catalogImg = document.getElementById("catalogScreenImg");
  const catalogItems = Array.from(document.querySelectorAll(".catalog-item"));
  const catalogMobileDesc = document.getElementById("catalogMobileDesc");

  function setCatalogScreen(screenId) {
    const item = swapPhoneImage(catalogImg, screenId);
    if (!item) return;
    activeCatalogId = screenId;

    catalogItems.forEach((btn) => {
      const match = btn.dataset.catalogScreen === screenId;
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
      if (match && catalogMobileDesc) {
        const descEl = btn.querySelector(".catalog-desc");
        if (descEl) catalogMobileDesc.textContent = descEl.textContent;
      }
    });
  }

  catalogItems.forEach((btn) => {
    btn.addEventListener("click", () => setCatalogScreen(btn.dataset.catalogScreen));
  });

  document.getElementById("catalogPhone")?.addEventListener("click", () => {
    openLightbox(activeCatalogId);
  });

  // ------------------------------------------------------------------------
  // Interactive My Wave Canvas
  // ------------------------------------------------------------------------
  const waveCanvas = document.getElementById("waveCanvas");
  let waveAmp = 0.65;
  let waveSpeed = 1.0;
  let moodMult = 1.0;
  let phase = 0;

  function renderWaveFrame() {
    if (!waveCanvas) return;
    const ctx = waveCanvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = waveCanvas.clientWidth || 520;
    const h = waveCanvas.clientHeight || 92;
    if (waveCanvas.width !== Math.floor(w * dpr) || waveCanvas.height !== Math.floor(h * dpr)) {
      waveCanvas.width = Math.floor(w * dpr);
      waveCanvas.height = Math.floor(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const bars = Math.max(32, Math.floor(w / 10));
    const gap = w / bars;
    const barW = Math.max(3, Math.min(4.5, gap * 0.45));
    const centerY = h / 2;
    const splitIdx = Math.floor(bars * 0.72);

    for (let i = 0; i < bars; i++) {
      const t = i / bars;
      const env = Math.sin(t * Math.PI);
      const n1 = Math.sin(i * 0.35 - phase * 1.4) * 0.5 + 0.5;
      const n2 = Math.cos(i * 0.19 + phase * 0.9) * 0.5 + 0.5;
      const raw = (0.22 + (n1 * 0.52 + n2 * 0.48) * waveAmp * moodMult) * (0.35 + 0.65 * env);
      const barH = Math.max(8, Math.min(h - 10, raw * (h - 12)));

      const x = i * gap + (gap - barW) / 2;
      const y = centerY - barH / 2;

      if (i < splitIdx) {
        ctx.fillStyle = "#2AABEE";
      } else if (i === splitIdx) {
        ctx.fillStyle = "#F1F4F8";
      } else {
        ctx.fillStyle = "rgba(255, 255, 255, 0.2)";
      }

      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, barW / 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function animateWave() {
    renderWaveFrame();
    phase += 0.032 * waveSpeed * moodMult;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(animateWave);
    }
  }

  document.querySelectorAll("#tunerGenres .genre-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#tunerGenres .genre-chip").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      waveAmp = parseFloat(btn.dataset.amp || "0.65");
      waveSpeed = parseFloat(btn.dataset.speed || "1.0");
      const unit = currentLang === "ru" ? "МГц" : "MHz";
      document.getElementById("freqReadout").textContent = `${btn.dataset.freq} ${unit}`;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        renderWaveFrame();
      }
    });
  });

  document.querySelectorAll("#moodPills .mood-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#moodPills .mood-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      moodMult = parseFloat(btn.dataset.mult || "1.0");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        renderWaveFrame();
      }
    });
  });

  if (waveCanvas) {
    animateWave();
    window.addEventListener("resize", renderWaveFrame, { passive: true });
  }

  // ------------------------------------------------------------------------
  // Interactive 5-Band EQ SVG Spline
  // ------------------------------------------------------------------------
  function drawEqCurve(presetKey) {
    const levels = EQ_PRESETS[presetKey] || EQ_PRESETS.flat;
    const curve = document.getElementById("eqCurve");
    const area = document.getElementById("eqArea");
    const dots = document.getElementById("eqDots");
    if (!curve || !area || !dots) return;

    const xs = [26, 92, 160, 228, 294];
    const pts = levels.map((mb, idx) => {
      const norm = (mb + 1500) / 3000;
      const y = 78 - norm * 64;
      return { x: xs[idx], y };
    });

    let d = `M ${pts[0].x} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x} ${p2.y.toFixed(1)}`;
    }

    curve.setAttribute("d", d);
    area.setAttribute("d", `${d} L ${pts[pts.length - 1].x} 86 L ${pts[0].x} 86 Z`);

    dots.innerHTML = pts
      .map(
        (p) =>
          `<circle cx="${p.x}" cy="${p.y.toFixed(1)}" r="4.5" fill="#0D1015" stroke="#2AABEE" stroke-width="2.2" />`
      )
      .join("");
  }

  document.querySelectorAll("#eqPresets .eq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#eqPresets .eq-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      drawEqCurve(btn.dataset.preset);
    });
  });
  drawEqCurve("rock");

  // ------------------------------------------------------------------------
  // Lightbox Modal (with touch swipe support for mobile)
  // ------------------------------------------------------------------------
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbFigure = document.getElementById("lbFigure");
  let lbIndex = 0;

  function renderLightbox(idx) {
    lbIndex = (idx + SCREENS.length) % SCREENS.length;
    const item = SCREENS[lbIndex];
    lbImg.src = item.src;
    const title = currentLang === "ru" ? item.titleRu : item.titleEn;
    const desc = currentLang === "ru" ? item.ru : item.en;
    lbImg.alt = title;
    lbCaption.textContent = `${title} — ${desc}`;
  }

  function openLightbox(screenId) {
    const idx = SCREENS.findIndex((s) => s.id === screenId);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".lightbox-trigger").forEach((el) => {
    el.addEventListener("click", () => openLightbox(el.dataset.screen));
  });

  document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lbPrev")?.addEventListener("click", () => renderLightbox(lbIndex - 1));
  document.getElementById("lbNext")?.addEventListener("click", () => renderLightbox(lbIndex + 1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  let touchStartX = 0;
  let touchStartY = 0;
  lbFigure?.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  lbFigure?.addEventListener("touchend", (e) => {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      renderLightbox(dx < 0 ? lbIndex + 1 : lbIndex - 1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      if (lightbox && !lightbox.hidden) closeLightbox();
      return;
    }
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "ArrowLeft") renderLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(lbIndex + 1);
  });

  // ------------------------------------------------------------------------
  // GitHub APK Release Resolver & Filename Version Parser
  // ------------------------------------------------------------------------
  const GH_OWNER = "soundgram-project";
  const GH_REPO = "SoundGram";
  const GH_RELEASES_FALLBACK_URL = `https://github.com/${GH_OWNER}/${GH_REPO}/releases`;
  const APK_CACHE_KEY = "sg_gh_apk_v1";
  const APK_CACHE_TTL_MS = 5 * 60 * 1000;

  let resolvedApk = null;

  function parseVersionFromApkName(fileName) {
    if (!fileName || typeof fileName !== "string") return null;
    const base = fileName.replace(/\.apk$/i, "");
    const match = base.match(/(?:^|[^0-9])v?(\d+\.\d+(?:\.\d+){0,2})(?=[^0-9]|$)/i);
    return match ? match[1] : null;
  }

  function formatApkSize(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function pickPreferredApk(apks) {
    if (!Array.isArray(apks) || !apks.length) return null;
    return (
      apks.find((a) => /arm64|aarch64|afat/i.test(a.name)) ||
      apks.find((a) => /universal/i.test(a.name)) ||
      apks[0]
    );
  }

  function buildApkRecord(fileName, downloadUrl, sizeBytes, fallbackTag) {
    const parsedVersion = parseVersionFromApkName(fileName) || (fallbackTag ? fallbackTag.replace(/^v/i, "") : null);
    return {
      fileName,
      downloadUrl,
      sizeBytes: Number(sizeBytes) || 0,
      version: parsedVersion || null,
    };
  }

  function renderApkState() {
    const isRu = currentLang === "ru";
    const heroKicker = document.getElementById("heroKicker");
    const heroBtn = document.getElementById("heroDownloadBtn");
    const heroText = document.getElementById("heroDownloadText");
    const navBtn = document.getElementById("navDownloadBtn");
    const drawerBtn = document.getElementById("drawerDownloadBtn");
    const cardBtn = document.getElementById("cardDownloadBtn");
    const dlMeta = document.getElementById("dlApkMeta");
    const specVersion = document.getElementById("specClientVersion");

    const verLabel = resolvedApk && resolvedApk.version ? `v${resolvedApk.version}` : null;

    if (heroKicker) {
      if (verLabel) {
        heroKicker.textContent = isRu
          ? `Android-клиент · SoundGram ${verLabel} + Cherrygram`
          : `Android Client · SoundGram ${verLabel} + Cherrygram`;
      } else {
        heroKicker.textContent = I18N[currentLang]["hero.kicker"];
      }
    }

    if (specVersion) {
      specVersion.textContent = verLabel || (isRu ? "Ожидается на GitHub" : "Pending on GitHub");
    }

    const targetUrl = resolvedApk && resolvedApk.downloadUrl ? resolvedApk.downloadUrl : GH_RELEASES_FALLBACK_URL;
    const downloadBtns = [heroBtn, cardBtn, navBtn, drawerBtn].filter(Boolean);

    downloadBtns.forEach((btn) => {
      btn.setAttribute("href", targetUrl);
      if (resolvedApk && resolvedApk.downloadUrl) {
        btn.setAttribute("download", resolvedApk.fileName || "SoundGram.apk");
        btn.removeAttribute("target");
      } else {
        btn.removeAttribute("download");
        btn.setAttribute("target", "_blank");
      }
    });

    if (heroText) {
      heroText.textContent = verLabel
        ? (isRu ? `Скачать APK (${verLabel})` : `Download APK (${verLabel})`)
        : I18N[currentLang]["hero.btnDownload"];
    }

    if (dlMeta) {
      if (resolvedApk) {
        const parts = [resolvedApk.fileName];
        if (verLabel) parts.push(verLabel);
        const sizeStr = formatApkSize(resolvedApk.sizeBytes);
        if (sizeStr) parts.push(sizeStr);
        dlMeta.textContent = parts.join(" · ");
      } else {
        dlMeta.textContent = `${GH_OWNER}/${GH_REPO} · GitHub Releases`;
      }
    }
  }

  async function fetchJsonSafe(url) {
    try {
      const resp = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store",
      });
      if (!resp.ok) return null;
      return await resp.json();
    } catch {
      return null;
    }
  }

  async function resolveLatestGithubApk() {
    try {
      const cachedRaw = sessionStorage.getItem(APK_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - cached.ts < APK_CACHE_TTL_MS && cached.data) {
          resolvedApk = cached.data;
          renderApkState();
          return;
        }
      }
    } catch {}

    // 1. Check GitHub Releases first
    const releases = await fetchJsonSafe(`https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/releases?per_page=10`);
    if (Array.isArray(releases)) {
      for (const rel of releases) {
        if (!rel || rel.draft) continue;
        const apkAssets = (rel.assets || []).filter((a) => a && /\.apk$/i.test(a.name) && a.browser_download_url);
        const picked = pickPreferredApk(apkAssets);
        if (picked) {
          resolvedApk = buildApkRecord(picked.name, picked.browser_download_url, picked.size, rel.tag_name);
          break;
        }
      }
    }

    // 2. Fallback: check APK files uploaded directly to SoundGram or site repositories
    if (!resolvedApk) {
      const repoRoots = [
        `https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/contents/`,
        `https://api.github.com/repos/${GH_OWNER}/site/contents/`,
      ];
      for (const rootUrl of repoRoots) {
        const items = await fetchJsonSafe(rootUrl);
        if (!Array.isArray(items)) continue;
        const apks = items.filter((f) => f && f.type === "file" && /\.apk$/i.test(f.name) && f.download_url);
        let picked = pickPreferredApk(apks);
        if (!picked) {
          for (const subDir of items.filter((f) => f && f.type === "dir" && /^(apk|releases)$/i.test(f.name))) {
            const subItems = await fetchJsonSafe(subDir.url);
            if (!Array.isArray(subItems)) continue;
            picked = pickPreferredApk(
              subItems.filter((f) => f && f.type === "file" && /\.apk$/i.test(f.name) && f.download_url)
            );
            if (picked) break;
          }
        }
        if (picked) {
          resolvedApk = buildApkRecord(picked.name, picked.download_url, picked.size, null);
          break;
        }
      }
    }

    if (resolvedApk) {
      try {
        sessionStorage.setItem(APK_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: resolvedApk }));
      } catch {}
    }

    renderApkState();
  }

  renderApkState();
  resolveLatestGithubApk();
})();
