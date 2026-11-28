(function () {
  const STORAGE_KEY = "dailytasks_page_lang";
  const SUPPORTED = ["en", "zh-Hans", "zh-Hant", "ja", "ko"];

  const T = {
    en: {
      pageTitle: { home: "TaskLoop Daily", privacy: "Privacy Policy", support: "Support", terms: "Terms of Use" },
      navHome: "Home",
      appName: "TaskLoop Daily",
      homeLead:
        "Recurring tasks, today's checklist, completion stats—and daily goals with a progress bar. Free plan: up to 5 tasks; one-time purchase unlocks unlimited.",
      linkPrivacy: "Privacy Policy",
      linkSupport: "Support",
      linkTerms: "Terms of Use",
      contact: "Contact",
      langLabel: "Language",
    },
    "zh-Hans": {
      pageTitle: { home: "每日任务 TaskLoop Daily", privacy: "隐私政策", support: "支持", terms: "使用条款" },
      navHome: "首页",
      appName: "每日任务",
      homeLead:
        "重复任务、今日清单与完成统计，并支持带进度条的每日目标。免费可创建 5 条任务，一次性买断解锁无限条。",
      linkPrivacy: "隐私政策",
      linkSupport: "支持",
      linkTerms: "使用条款",
      contact: "联系",
      langLabel: "语言",
    },
    "zh-Hant": {
      pageTitle: { home: "每日任務 TaskLoop Daily", privacy: "隱私權政策", support: "支援", terms: "使用條款" },
      navHome: "首頁",
      appName: "每日任務",
      homeLead:
        "重複任務、今日清單與完成統計，並支援含進度條的每日目標。免費最多 5 條任務，一次性買斷解鎖無限。",
      linkPrivacy: "隱私權政策",
      linkSupport: "支援",
      linkTerms: "使用條款",
      contact: "聯絡",
      langLabel: "語言",
    },
    ja: {
      pageTitle: { home: "TaskLoop Daily", privacy: "プライバシーポリシー", support: "サポート", terms: "利用規約" },
      navHome: "ホーム",
      appName: "TaskLoop Daily",
      homeLead:
        "繰り返しタスク、今日のリスト、統計、そして進捗バー付きの1日目標。無料は5件まで。一度の購入で無制限。",
      linkPrivacy: "プライバシーポリシー",
      linkSupport: "サポート",
      linkTerms: "利用規約",
      contact: "お問い合わせ",
      langLabel: "言語",
    },
    ko: {
      pageTitle: { home: "TaskLoop Daily", privacy: "개인정보 처리방침", support: "지원", terms: "이용 약관" },
      navHome: "홈",
      appName: "TaskLoop Daily",
      homeLead:
        "반복 할 일, 오늘 목록, 통계, 진행 막대가 있는 일일 목표. 무료 5개까지, 일회성 구매로 무제한.",
      linkPrivacy: "개인정보 처리방침",
      linkSupport: "지원",
      linkTerms: "이용 약관",
      contact: "문의",
      langLabel: "언어",
    },
  };

  const ARTICLES = {
    privacy: {
      en: {
        title: "Privacy Policy",
        updated: "Updated November 2026.",
        body: [
          "The App Store release does not upload your task content. There is no account, no ads, and no third-party analytics SDK.",
          "Task titles, schedules, goal progress, and completion history stay on your device (SwiftData). Premium is validated via Apple's in-app purchase system.",
          "Optional reminders are scheduled locally; we do not upload task text to our servers.",
          "Xcode Debug builds only may send an anonymous install ID, device name, app version, premium flag, and launch counts to our own server for operations; Release builds do not.",
        ],
      },
      "zh-Hans": {
        title: "隐私政策",
        updated: "最近更新：2026 年 11 月",
        body: [
          "每日任务（TaskLoop Daily）不对 App Store 正式版收集、上传或出售你的任务内容。没有账号，没有广告，没有第三方分析 SDK。",
          "任务名称、重复规则、目标进度与完成记录保存在本机（SwiftData）。买断状态由 Apple 的 App 内购买验证。",
          "你可在设置中开启提醒；通知由本机系统调度，我们不会把任务文字上传到服务器。",
          "仅供开发者本地调试的 Xcode Debug 构建，可能在启动时向自建服务上报匿名安装信息；上架的 Release 版不会调用该上报。",
        ],
      },
      "zh-Hant": {
        title: "隱私權政策",
        updated: "最近更新：2026 年 11 月",
        body: [
          "每日任務（TaskLoop Daily）的 App Store 正式版不會上傳或出售你的任務內容。無帳號、無廣告、無第三方分析 SDK。",
          "任務名稱、重複規則、目標進度與完成記錄僅存於本機（SwiftData）。進階版由 Apple 的 App 內購買驗證。",
          "可選提醒在本機排程，我們不會上傳任務文字至伺服器。",
          "僅 Xcode Debug 建置可能向自建服務回報匿名安裝資訊；Release 版不會。",
        ],
      },
      ja: {
        title: "プライバシーポリシー",
        updated: "2026年11月更新",
        body: [
          "App Store版はタスク内容をアップロードしません。アカウント・広告・第三者分析SDKはありません。",
          "タスク名、スケジュール、目標進捗、完了履歴は端末内（SwiftData）に保存されます。プレミアムはAppleの課金で検証します。",
          "リマインダーはローカルで予約され、タスク本文はサーバーに送信されません。",
          "XcodeのDebugビルドのみ、運用のため匿名の起動情報を送信する場合があります。Release版は送信しません。",
        ],
      },
      ko: {
        title: "개인정보 처리방침",
        updated: "2026년 11월 업데이트",
        body: [
          "App Store 버전은 할 일 내용을 업로드하지 않습니다. 계정·광고·제3자 분석 SDK 없음.",
          "할 일 이름, 일정, 목표 진행, 완료 기록은 기기(SwiftData)에만 저장됩니다. 프리미엄은 Apple 인앱 구매로 검증합니다.",
          "알림은 로컬로 예약되며, 할 일 텍스트는 서버로 보내지 않습니다.",
          "Xcode Debug 빌드만 익명 설치 정보를 보낼 수 있으며, Release 빌드는 보내지 않습니다.",
        ],
      },
    },
    support: {
      en: {
        title: "Support",
        faq: [
          ["Still on the free limit after purchase?", "Open Settings → Restore Purchases and use the same Apple ID as the purchase."],
          ["Weekdays / weekends", "When creating a task under Repeat → Weekly, or use the quick preset buttons."],
          ["Daily goals", "Edit a task → enable Goal, set target and unit. On Today, log amounts; the task completes when today's total reaches the target."],
          ["Language", "Follows the device: English, Simplified & Traditional Chinese, Japanese, or Korean."],
          ["Reminders", "Settings → Enable reminders; edit a task to set its time. The daily summary lists pending items at your chosen time."],
        ],
      },
      "zh-Hans": {
        title: "支持",
        faq: [
          ["买断后仍显示免费限额？", "设置 → 恢复购买，并确认与购买时相同的 Apple ID。"],
          ["工作日 / 双休日", "新建任务 → 重复 → 每周，或使用快捷按钮。"],
          ["目标与进度", "编辑任务 → 开启目标，设定数值与单位。在「今日」分次记进度，达标后自动完成。"],
          ["语言", "跟随系统：英语、简繁中文、日语、韩语。"],
          ["提醒", "设置 → 开启通知；在任务编辑里设定时间。摘要会在设定时间汇总当日待办。"],
        ],
      },
      "zh-Hant": {
        title: "支援",
        faq: [
          ["買斷後仍顯示免費限額？", "設定 → 恢復購買，並確認與購買時相同的 Apple ID。"],
          ["工作日 / 週末", "新建任務 → 重複 → 每週，或使用快捷按鈕。"],
          ["目標與進度", "編輯任務 → 開啟目標，設定數值與單位。在「今日」分次記進度，達標後自動完成。"],
          ["語言", "跟隨系統：英語、簡繁中文、日語、韓語。"],
          ["提醒", "設定 → 開啟通知；在任務編輯裡設定時間。"],
        ],
      },
      ja: {
        title: "サポート",
        faq: [
          ["購入後も無料制限のまま？", "設定 → 購入を復元。購入時と同じApple IDか確認してください。"],
          ["平日・週末", "タスク作成 → 繰り返し → 毎週、またはプリセットボタン。"],
          ["目標と進捗", "タスク編集で目標をオン → 今日タブで進捗を記録。合計が目標に達すると完了。"],
          ["言語", "端末の言語に従います（英語、簡体字・繁体字中国語、日本語、韓国語）。"],
          ["リマインダー", "設定で通知を有効にし、タスクごとに時刻を設定できます。"],
        ],
      },
      ko: {
        title: "지원",
        faq: [
          ["구매 후에도 무료 제한?", "설정 → 구매 복원, 구매 시와 동일한 Apple ID 확인."],
          ["평일 / 주말", "할 일 생성 → 반복 → 매주 또는 프리셋 버튼."],
          ["목표와 진행", "할 일 편집에서 목표 활성화 → 오늘에서 진행 기록. 합계가 목표에 도달하면 완료."],
          ["언어", "기기 언어를 따릅니다(영어, 간체·번체 중국어, 일본어, 한국어)."],
          ["알림", "설정에서 알림을 켜고, 할 일별 시간을 설정하세요."],
        ],
      },
    },
    terms: {
      en: {
        title: "Terms of Use",
        updated: "Updated November 2026.",
        body: [
          "By downloading or using TaskLoop Daily you agree to these terms. The app is provided as-is without warranty of any particular outcome.",
          "Premium is a non-consumable in-app purchase processed by Apple; refunds follow Apple's policies. Family Sharing follows App Store rules.",
        ],
      },
      "zh-Hans": {
        title: "使用条款",
        updated: "最近更新：2026 年 11 月",
        body: [
          "下载或使用每日任务即表示同意本条款。应用按「现状」提供。",
          "「高级版」为非消耗型 App 内购买，由 Apple 处理付款与退款。家庭共享遵循 App Store 规则。",
        ],
      },
      "zh-Hant": {
        title: "使用條款",
        updated: "最近更新：2026 年 11 月",
        body: [
          "下載或使用每日任務即表示同意本條款。App 依現狀提供。",
          "進階版為非消耗型 App 內購買，由 Apple 處理付款與退款。",
        ],
      },
      ja: {
        title: "利用規約",
        updated: "2026年11月更新",
        body: [
          "本アプリの利用により、本規約に同意したものとみなします。現状有姿で提供されます。",
          "プレミアムは非消耗型アプリ内課金で、Appleの返金ポリシーが適用されます。",
        ],
      },
      ko: {
        title: "이용 약관",
        updated: "2026년 11월 업데이트",
        body: [
          "앱을 다운로드하거나 사용하면 본 약관에 동의한 것으로 봅니다. 앱은 있는 그대로 제공됩니다.",
          "프리미엄은 소모성이 아닌 인앱 구매이며, 환불은 Apple 정책을 따릅니다.",
        ],
      },
    },
  };

  function resolveLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.includes(saved)) return saved;
    return "en";
  }

  function relRoot() {
    const path = window.location.pathname;
    if (path.includes("/privacy/") || path.includes("/support/") || path.includes("/terms/")) return "../";
    return "";
  }

  function buildLangSelect(lang) {
    const labels = { en: "English", "zh-Hans": "简体中文", "zh-Hant": "繁體中文", ja: "日本語", ko: "한국어" };
  return SUPPORTED.map(
      (code) => `<option value="${code}"${code === lang ? " selected" : ""}>${labels[code]}</option>`
    ).join("");
  }

  function renderHome(lang) {
    const t = T[lang];
    const r = relRoot();
    document.title = t.pageTitle.home;
    document.documentElement.lang = lang;
    const main = document.getElementById("site-main");
    if (!main) return;
    main.innerHTML = `
      <header class="site-header">
        <label class="lang-picker">${t.langLabel}
          <select id="lang-select" aria-label="${t.langLabel}">${buildLangSelect(lang)}</select>
        </label>
      </header>
      <h1>${t.appName}</h1>
      <p class="lead">${t.homeLead}</p>
      <ul class="links">
        <li><a href="${r}privacy/">${t.linkPrivacy}</a></li>
        <li><a href="${r}support/">${t.linkSupport}</a></li>
        <li><a href="${r}terms/">${t.linkTerms}</a></li>
      </ul>
      <p>${t.contact}: <a href="mailto:stephenmtree@gmail.com">stephenmtree@gmail.com</a></p>
    `;
  }

  function renderArticle(page, lang) {
    const t = T[lang];
    const a = ARTICLES[page][lang];
    const r = relRoot();
    document.title = t.pageTitle[page];
    document.documentElement.lang = lang;
    const main = document.getElementById("site-main");
    if (!main || !a) return;
    const faq = a.faq
      ? a.faq.map(([q, body]) => `<p><strong>${q}</strong> ${body}</p>`).join("")
      : a.body.map((p) => `<p>${p}</p>`).join("");
    main.innerHTML = `
      <header class="site-header">
        <p class="back"><a href="${r}">← ${t.navHome}</a></p>
        <label class="lang-picker">${t.langLabel}
          <select id="lang-select" aria-label="${t.langLabel}">${buildLangSelect(lang)}</select>
        </label>
      </header>
      <article>
        <h1>${a.title}</h1>
        ${a.updated ? `<p>${a.updated}</p>` : ""}
        ${faq}
        <p><a href="mailto:stephenmtree@gmail.com">stephenmtree@gmail.com</a></p>
      </article>
    `;
  }

  function bindSelect(lang) {
    const sel = document.getElementById("lang-select");
    if (!sel) return;
    sel.addEventListener("change", () => {
      const next = sel.value;
      localStorage.setItem(STORAGE_KEY, next);
      init();
    });
  }

  function init() {
    const page = document.body.dataset.page || "home";
    const lang = resolveLang();
    if (page === "home") renderHome(lang);
    else renderArticle(page, lang);
    bindSelect(lang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();