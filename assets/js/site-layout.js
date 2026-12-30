/* =========================================================
   DSYS Lab - Shared Site Layout
   Trilingual Header, Navigation, Language Switcher & Footer
   ========================================================= */

(() => {
  "use strict";

  const LANGUAGES = ["en", "ja", "zh"];

  const TEXT = {
    en: {
      home: "Home",
      research: "Research",
      researchAreas: "Research Areas",
      projects: "Projects",
      people: "People",
      members: "Members",
      labLife: "Lab Life",
      resources: "Publications & Resources",
      publications: "Publications",
      datasets: "Datasets",
      tools: "Code & Tools",
      virtualLab: "Virtual Lab",
      joinUs: "Join Us",
      about: "About",
      news: "News",
      contact: "Contact",
      quickLinks: "Quick Links",
      backHome: "Back to Home",
      university: "Kanazawa University",
      labName: "Data-Driven Social Systems Laboratory",
      navLabel: "Main navigation",
      langLabel: "Language selection"
    },

    ja: {
      home: "ホーム",
      research: "研究",
      researchAreas: "研究内容",
      projects: "研究プロジェクト",
      people: "研究室紹介",
      members: "メンバー",
      labLife: "研究室生活",
      resources: "研究業績・リソース",
      publications: "研究業績",
      datasets: "データセット",
      tools: "コード・ツール",
      virtualLab: "国際共同研究",
      joinUs: "研究室への参加",
      about: "その他",
      news: "ニュース",
      contact: "お問い合わせ",
      quickLinks: "クイックリンク",
      backHome: "ホームに戻る",
      university: "金沢大学",
      labName: "データ駆動型社会システム研究室",
      navLabel: "メインナビゲーション",
      langLabel: "言語選択"
    },

    zh: {
      home: "首页",
      research: "研究",
      researchAreas: "研究方向",
      projects: "研究项目",
      people: "研究室介绍",
      members: "研究室成员",
      labLife: "研究室生活",
      resources: "研究成果与资源",
      publications: "学术论文",
      datasets: "数据集",
      tools: "代码与工具",
      virtualLab: "国际合作",
      joinUs: "加入我们",
      about: "更多信息",
      news: "最新动态",
      contact: "联系我们",
      quickLinks: "快速链接",
      backHome: "返回首页",
      university: "金泽大学",
      labName: "数据驱动型社会系统研究室",
      navLabel: "主导航",
      langLabel: "语言选择"
    }
  };

  const MENU = [
    {
      key: "home",
      path: ""
    },
    {
      key: "research",
      children: [
        { key: "researchAreas", path: "research" },
        { key: "projects", path: "projects" }
      ]
    },
    {
      key: "people",
      children: [
        { key: "members", path: "members" },
        { key: "labLife", path: "lab-life" }
      ]
    },
    {
      key: "resources",
      children: [
        { key: "publications", path: "publications" },
        { key: "datasets", path: "datasets" },
        { key: "tools", path: "tools" }
      ]
    },
    {
      key: "virtualLab",
      path: "virtual-lab"
    },
    {
      key: "joinUs",
      path: "join-us"
    },
    {
      key: "about",
      children: [
        { key: "news", path: "news" },
        { key: "contact", path: "contact" }
      ]
    }
  ];

  /* -------------------------------------------------------
     Detect current language and page
     ------------------------------------------------------- */

  function getPageInfo() {
    const segments = window.location.pathname
      .split("/")
      .filter(Boolean);

    let lang = "en";
    let page = "";

    if (segments.length > 0 && LANGUAGES.includes(segments[0])) {
      lang = segments[0];
      page = segments[1] || "";
    }

    return { lang, page };
  }

  const { lang, page } = getPageInfo();
  const t = TEXT[lang];

  /* -------------------------------------------------------
     URL helpers
     ------------------------------------------------------- */

  function pageUrl(language, path = "") {
    return "/" + language + "/" + (path ? path + "/" : "");
  }

  function currentPageUrl(language) {
    return pageUrl(language, page);
  }

  function isActive(path) {
    return page === path;
  }

  /* -------------------------------------------------------
     Safe DOM helpers
     ------------------------------------------------------- */

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  function createLink(label, href, active = false) {
    const a = createElement("a", "", label);
    a.href = href;

    if (active) {
      a.setAttribute("aria-current", "page");
    }

    return a;
  }

  /* -------------------------------------------------------
     Header / Navigation
     ------------------------------------------------------- */

  function createHeader() {
    const header = createElement("header", "site-header");
    const container = createElement("div", "container header-inner");

    const brand = createLink("", pageUrl(lang));
    brand.className = "brand";

    const brandIcon = createElement("img", "brand-logo");
    brandIcon.src = "/assets/images/branding/dsys-logo-icon.png";
    brandIcon.alt = "";
    brandIcon.width = 44;
    brandIcon.height = 44;
    const brandText = createElement("span", "brand-text");
    const brandStrong = createElement("strong", "", "DSYS Lab");

    const brandSubtitle = createElement(
      "span",
      "",
      "DATA-DRIVEN SOCIAL SYSTEMS LABORATORY"
    );

    brandText.appendChild(brandStrong);
    brandText.appendChild(brandSubtitle);
    brand.appendChild(brandIcon);
    brand.appendChild(brandText);

   container.appendChild(brand);
   
   /* Mobile navigation toggle */
   const menuToggle = createElement("button", "mobile-menu-toggle");
   menuToggle.type = "button";
   menuToggle.setAttribute("aria-label", "Toggle navigation");
   menuToggle.setAttribute("aria-expanded", "false");
   menuToggle.setAttribute("aria-controls", "site-main-navigation");
   
   const menuIcon = createElement("span", "menu-icon", "☰");
   const menuText = createElement(
     "span",
     "menu-text",
     lang === "ja" ? "メニュー" :
     lang === "zh" ? "菜单" : "Menu"
   );
   
   menuToggle.appendChild(menuIcon);
   menuToggle.appendChild(menuText);
   
   container.appendChild(menuToggle);
   
   const nav = createElement("nav", "navigation");
   nav.id = "site-main-navigation";
    nav.setAttribute("aria-label", t.navLabel);

    MENU.forEach(item => {
      if (!item.children) {
        nav.appendChild(
          createLink(
            t[item.key],
            pageUrl(lang, item.path),
            isActive(item.path)
          )
        );

        return;
      }

      const details = createElement("details", "dropdown");

      const hasActiveChild = item.children.some(child =>
        isActive(child.path)
      );

      if (hasActiveChild) {
        details.classList.add("current-section");
      }

      const summary = createElement(
        "summary",
        "",
        t[item.key]
      );

      const dropdownMenu = createElement(
        "div",
        "dropdown-menu"
      );

      item.children.forEach(child => {
        dropdownMenu.appendChild(
          createLink(
            t[child.key],
            pageUrl(lang, child.path),
            isActive(child.path)
          )
        );
      });

      details.appendChild(summary);
      details.appendChild(dropdownMenu);
      nav.appendChild(details);
    });

    container.appendChild(nav);

    /* Language switcher */

    const languages = createElement("nav", "languages");
    languages.setAttribute("aria-label", t.langLabel);

    const languageLabels = {
      en: "EN",
      ja: "JP",
      zh: "中文"
    };

    const languageTags = {
      en: "en",
      ja: "ja",
      zh: "zh-CN"
    };

    LANGUAGES.forEach((language, index) => {
      if (index > 0) {
        languages.appendChild(
          createElement("span", "", "|")
        );
      }

      const link = createLink(
        languageLabels[language],
        currentPageUrl(language),
        language === lang
      );

      link.lang = languageTags[language];

      if (language === lang) {
        link.classList.add("active");
      }

      languages.appendChild(link);
    });

container.appendChild(languages);
header.appendChild(container);

/* Mobile menu interaction */
function closeMenu() {
  nav.classList.remove("mobile-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuIcon.textContent = "☰";
}

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("mobile-open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuIcon.textContent = isOpen ? "✕" : "☰";
});

document.addEventListener("click", event => {
  if (!header.contains(event.target)) {
    closeMenu();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    closeMenu();
  }
});

return header;
  }

  /* -------------------------------------------------------
     Footer
     ------------------------------------------------------- */

  function createFooter() {
    const footer = createElement("footer", "footer");
    const container = createElement("div", "container");

    const title = createElement(
      "strong",
      "",
      "DSYS Lab"
    );

    const footerBrand = createElement("div", "footer-brand");
    const footerIcon = createElement("img", "footer-brand-logo");
    footerIcon.src = "/assets/images/branding/dsys-logo-icon.png";
    footerIcon.alt = "";
    footerIcon.width = 36;
    footerIcon.height = 36;
    footerBrand.append(footerIcon, title);
    const labName = createElement(
      "p",
      "",
      t.labName
    );

    const university = createElement(
      "p",
      "",
      t.university
    );

    const quickLinks = createElement(
      "div",
      "site-footer-links"
    );

    const quickTitle = createElement(
      "strong",
      "",
      t.quickLinks
    );

    quickLinks.appendChild(quickTitle);

    const links = createElement(
      "nav",
      "site-footer-nav"
    );

    [
      { key: "home", path: "" },
      { key: "research", path: "research" },
      { key: "publications", path: "publications" },
      { key: "news", path: "news" },
      { key: "contact", path: "contact" },
      { key: "joinUs", path: "join-us" }
    ].forEach(item => {
      links.appendChild(
        createLink(
          t[item.key],
          pageUrl(lang, item.path),
          isActive(item.path)
        )
      );
    });

    quickLinks.appendChild(links);

    const copyright = createElement(
      "p",
      "site-footer-copyright",
      "© " + new Date().getFullYear() +
      " DSYS Lab. All rights reserved."
    );

    container.appendChild(footerBrand);
    container.appendChild(labName);
    container.appendChild(university);
    container.appendChild(quickLinks);
    container.appendChild(copyright);

    footer.appendChild(container);

    return footer;
  }

  /* -------------------------------------------------------
     Render shared layout
     ------------------------------------------------------- */

  function renderLayout() {
    const headerTarget = document.getElementById("site-header");
    const footerTarget = document.getElementById("site-footer");

    if (headerTarget) {
      headerTarget.replaceWith(createHeader());
    }

    if (footerTarget) {
      footerTarget.replaceWith(createFooter());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      renderLayout
    );
  } else {
    renderLayout();
  }

})();
