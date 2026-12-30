/* =========================================================
   DSYS Lab - Shared SEO Management
   Trilingual SEO for GitHub Pages
   ========================================================= */

(() => {
  "use strict";

  const SITE_URL = "https://dsyslab.org/";
  const SITE_NAME = "DSYS Lab";
  const LANGUAGES = ["en", "ja", "zh"];

  const LANGUAGE_TAGS = {
    en: "en",
    ja: "ja",
    zh: "zh-Hans"
  };

  const OG_LOCALES = {
    en: "en_US",
    ja: "ja_JP",
    zh: "zh_CN"
  };

  const DEFAULT_DESCRIPTIONS = {
    en:
      "DSYS Lab at Kanazawa University explores data-driven " +
      "approaches to sustainable social systems, regional " +
      "development, and resource and energy transitions.",

    ja:
      "金沢大学DSYS Labでは、データ駆動型のアプローチを通じて、" +
      "持続可能な社会システム、地域の発展、資源・エネルギー転換を研究しています。",

    zh:
      "金泽大学DSYS Lab致力于通过数据驱动方法研究可持续社会系统、" +
      "区域发展以及资源与能源转型。"
  };

  /* -------------------------------------------------------
     Page-specific SEO content
     ------------------------------------------------------- */

  const PAGES = {

    home: {
      path: "",
      title: {
        en: "DSYS Lab | Kanazawa University",
        ja: "DSYS Lab | 金沢大学",
        zh: "DSYS Lab | 金泽大学"
      },
      description: DEFAULT_DESCRIPTIONS
    },

    research: {
      path: "research",
      title: {
        en: "Research | DSYS Lab | Kanazawa University",
        ja: "研究内容 | DSYS Lab | 金沢大学",
        zh: "研究方向 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Explore DSYS Lab research in regional metabolism, " +
          "industrial and urban symbiosis, and integrated " +
          "assessment models.",

        ja:
          "DSYS Labの研究内容をご紹介します。地域メタボリズム、" +
          "産業・都市共生、統合評価モデルを中心に研究を進めています。",

        zh:
          "了解DSYS Lab的研究方向，包括区域代谢、产业与城市共生、" +
          "综合评价模型及相关的数据驱动研究方法。"
      }
    },

    projects: {
      path: "projects",
      title: {
        en: "Projects | DSYS Lab | Kanazawa University",
        ja: "研究プロジェクト | DSYS Lab | 金沢大学",
        zh: "研究项目 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Discover DSYS Lab research projects on urban and " +
          "regional dynamics, circular resource and energy " +
          "systems, and technology and policy assessment.",

        ja:
          "都市・地域の動態、資源・エネルギー循環、技術・政策評価に" +
          "関するDSYS Labの研究プロジェクトをご紹介します。",

        zh:
          "了解DSYS Lab在城市与区域动态、资源能源循环系统、" +
          "技术与政策评价等领域的研究项目。"
      }
    },

    members: {
      path: "members",
      title: {
        en: "Members | DSYS Lab | Kanazawa University",
        ja: "メンバー | DSYS Lab | 金沢大学",
        zh: "研究室成员 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Meet the researchers and members of the " +
          "Data-Driven Social Systems Laboratory at Kanazawa University.",

        ja:
          "金沢大学データ駆動型社会システム研究室の" +
          "研究者・メンバーをご紹介します。",

        zh:
          "认识金泽大学数据驱动型社会系统研究室的研究人员与成员。"
      }
    },

    publications: {
      path: "publications",
      title: {
        en: "Publications | DSYS Lab | Kanazawa University",
        ja: "研究業績 | DSYS Lab | 金沢大学",
        zh: "学术论文 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Browse academic publications, journal articles, " +
          "conference papers, and other research outputs from DSYS Lab.",

        ja:
          "DSYS Labの学術論文、国際会議発表、" +
          "その他の研究業績をご覧いただけます。",

        zh:
          "浏览DSYS Lab的学术论文、会议报告及其他科研成果。"
      }
    },

    datasets: {
      path: "datasets",
      title: {
        en: "Datasets | DSYS Lab | Kanazawa University",
        ja: "データセット | DSYS Lab | 金沢大学",
        zh: "数据集 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Information about research datasets and data resources " +
          "associated with DSYS Lab.",

        ja:
          "DSYS Labに関連する研究データセットや" +
          "データリソースについてご案内します。",

        zh:
          "了解DSYS Lab相关研究数据集与数据资源的信息。"
      }
    },

    tools: {
      path: "tools",
      title: {
        en: "Code & Tools | DSYS Lab | Kanazawa University",
        ja: "コード・ツール | DSYS Lab | 金沢大学",
        zh: "代码与工具 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Information about research code, analytical tools, " +
          "and computational resources associated with DSYS Lab.",

        ja:
          "DSYS Labに関連する研究用コード、分析ツール、" +
          "計算リソースについてご案内します。",

        zh:
          "了解DSYS Lab相关的研究代码、分析工具与计算资源。"
      }
    },

    "virtual-lab": {
      path: "virtual-lab",
      title: {
        en: "Virtual Lab | DSYS Lab | Kanazawa University",
        ja: "国際共同研究 | DSYS Lab | 金沢大学",
        zh: "国际合作 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Explore the DSYS Lab Virtual Lab concept for " +
          "international collaboration in data-driven " +
          "social systems and sustainability research.",

        ja:
          "データ駆動型社会システムと持続可能性研究における" +
          "国際共同研究を目指すDSYS LabのVirtual Lab構想をご紹介します。",

        zh:
          "了解DSYS Lab面向数据驱动型社会系统与可持续发展研究的" +
          "国际合作及Virtual Lab构想。"
      }
    },

    "lab-life": {
      path: "lab-life",
      title: {
        en: "Lab Life | DSYS Lab | Kanazawa University",
        ja: "研究室生活 | DSYS Lab | 金沢大学",
        zh: "研究室生活 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Learn about the research environment, mentoring, " +
          "laboratory guidelines, and academic life at DSYS Lab.",

        ja:
          "DSYS Labの研究環境、研究指導、研究室の方針、" +
          "日々の研究活動についてご紹介します。",

        zh:
          "了解DSYS Lab的研究环境、指导方式、研究室规范与学术生活。"
      }
    },

    "join-us": {
      path: "join-us",
      title: {
        en: "Join Us | DSYS Lab | Kanazawa University",
        ja: "研究室への参加 | DSYS Lab | 金沢大学",
        zh: "加入我们 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Explore opportunities for undergraduate and graduate " +
          "students, research students, and visiting researchers " +
          "interested in joining DSYS Lab.",

        ja:
          "DSYS Labへの参加を希望する学部生・大学院生、" +
          "研究生、訪問研究者向けの情報をご案内します。",

        zh:
          "了解本科生、硕士及博士研究生、研究生和访问研究人员" +
          "参与DSYS Lab研究活动的相关机会。"
      }
    },

    news: {
      path: "news",
      title: {
        en: "News | DSYS Lab | Kanazawa University",
        ja: "ニュース | DSYS Lab | 金沢大学",
        zh: "最新动态 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Read the latest research updates, publications, " +
          "academic events, and announcements from DSYS Lab.",

        ja:
          "DSYS Labの研究活動、研究成果、学術交流、" +
          "研究室からのお知らせをご紹介します。",

        zh:
          "了解DSYS Lab的科研进展、学术成果、交流活动及研究室通知。"
      }
    },

    contact: {
      path: "contact",
      title: {
        en: "Contact | DSYS Lab | Kanazawa University",
        ja: "お問い合わせ | DSYS Lab | 金沢大学",
        zh: "联系我们 | DSYS Lab | 金泽大学"
      },
      description: {
        en:
          "Contact DSYS Lab at Kanazawa University for research " +
          "collaboration, academic exchange, and information " +
          "for prospective students and visiting researchers.",

        ja:
          "金沢大学DSYS Labへのお問い合わせ。共同研究、" +
          "学術交流、進学希望者・訪問研究者向けの情報をご案内します。",

        zh:
          "联系金泽大学DSYS Lab，了解科研合作、学术交流、" +
          "学生申请及访问研究人员相关信息。"
      }
    }
  };

  /* -------------------------------------------------------
     Detect language and page
     ------------------------------------------------------- */

  function getPageInfo() {
    const segments = window.location.pathname
      .split("/")
      .filter(Boolean);

    if (
      segments.length === 0 ||
      !LANGUAGES.includes(segments[0])
    ) {
      return null;
    }

    const lang = segments[0];
    const page = segments[1] || "home";

    if (!Object.prototype.hasOwnProperty.call(PAGES, page)) {
      return null;
    }

    return {
      lang,
      page,
      config: PAGES[page]
    };
  }

  /* -------------------------------------------------------
     URL helpers
     ------------------------------------------------------- */

  function pageUrl(lang, path = "") {
    return SITE_URL + "/" + lang + "/" +
      (path ? path + "/" : "");
  }

  /* -------------------------------------------------------
     Meta tag helpers
     ------------------------------------------------------- */

  function setMeta(name, content) {
    const head = document.head;

    const existing = Array.from(
      head.querySelectorAll("meta[name]")
    ).filter(meta => meta.getAttribute("name") === name);

    let element = existing.shift();

    if (!element) {
      element = document.createElement("meta");
      element.setAttribute("name", name);
      head.appendChild(element);
    }

    element.setAttribute("content", content);

    existing.forEach(meta => meta.remove());
  }

  function setProperty(property, content) {
    const head = document.head;

    const existing = Array.from(
      head.querySelectorAll("meta[property]")
    ).filter(meta =>
      meta.getAttribute("property") === property
    );

    let element = existing.shift();

    if (!element) {
      element = document.createElement("meta");
      element.setAttribute("property", property);
      head.appendChild(element);
    }

    element.setAttribute("content", content);

    existing.forEach(meta => meta.remove());
  }

  function setLink(rel, href, hreflang = null) {
    const head = document.head;

    let selector = 'link[rel="' + rel + '"]';

    if (hreflang) {
      selector += '[hreflang="' + hreflang + '"]';
    }

    const existing = Array.from(
      head.querySelectorAll(selector)
    );

    let element = existing.shift();

    if (!element) {
      element = document.createElement("link");
      element.setAttribute("rel", rel);
      head.appendChild(element);
    }

    element.setAttribute("href", href);

    if (hreflang) {
      element.setAttribute("hreflang", hreflang);
    }

    existing.forEach(link => link.remove());
  }

  /* -------------------------------------------------------
     Apply SEO
     ------------------------------------------------------- */

  function applySEO() {
    const info = getPageInfo();
    if (!info) return;

    const { lang, config } = info;

    const title = config.title[lang];
    const description = config.description[lang];

    const canonical = pageUrl(lang, config.path);

    setLink("icon", "/assets/images/branding/favicon.png");
    setLink("apple-touch-icon", "/assets/images/branding/apple-touch-icon.png");
    /* Document title */
    document.title = title;

    /* Basic SEO */
    setMeta("description", description);

    /* Canonical */
    setLink("canonical", canonical);

    /* Hreflang */
    LANGUAGES.forEach(language => {
      setLink(
        "alternate",
        pageUrl(language, config.path),
        LANGUAGE_TAGS[language]
      );
    });

    /* Open Graph */
    setProperty("og:type", "website");
    setProperty("og:site_name", SITE_NAME);
    setProperty("og:title", title);
    setProperty("og:description", description);
    setProperty("og:url", canonical);
    setProperty("og:locale", OG_LOCALES[lang]);

    /* Twitter / X */
    setMeta("twitter:card", "summary");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    /* Language metadata */
    document.documentElement.lang =
      lang === "zh" ? "zh-CN" : lang;
  }

  /* -------------------------------------------------------
     Initialize
     ------------------------------------------------------- */

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applySEO);
  } else {
    applySEO();
  }

})();
