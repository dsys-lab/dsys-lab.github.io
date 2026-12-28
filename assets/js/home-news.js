/* =========================================================
   DSYS Lab - Home Latest Updates
   Reads shared news.json and displays latest 3 items
   ========================================================= */

(() => {
  "use strict";

  const root = document.getElementById("home-news");
  if (!root) return;

  const lang = ["en", "ja", "zh"].includes(root.dataset.lang)
    ? root.dataset.lang
    : "en";

  const DATA_URL = "/assets/data/news.json";
  const MAX_ITEMS = 3;

  const TEXT = {
    en: {
      title: "Latest Updates",
      more: "View All News",
      categories: {
        research: "Research",
        publications: "Publications",
        events: "Events",
        members: "Members",
        announcements: "Announcements"
      }
    },

    ja: {
      title: "最新情報",
      more: "ニュース一覧を見る",
      categories: {
        research: "研究",
        publications: "研究成果",
        events: "イベント",
        members: "メンバー",
        announcements: "お知らせ"
      }
    },

    zh: {
      title: "最新动态",
      more: "查看全部新闻",
      categories: {
        research: "科研动态",
        publications: "论文成果",
        events: "学术活动",
        members: "成员动态",
        announcements: "通知公告"
      }
    }
  };

  const t = TEXT[lang];

  function localized(value) {
    if (typeof value === "string") {
      return value;
    }

    if (!value || typeof value !== "object") {
      return "";
    }

    return value[lang] || value.en || "";
  }

  function validDate(value) {
    if (
      typeof value !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
      return false;
    }

    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    );
  }

  function formatDate(value) {
    const [year, month, day] = value.split("-").map(Number);

    if (lang === "ja" || lang === "zh") {
      return year + "年" + month + "月" + day + "日";
    }

    return new Date(year, month - 1, day)
      .toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
  }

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

  function createNewsItem(item) {
    const article = createElement(
      "article",
      "home-news-item"
    );

    const meta = createElement(
      "div",
      "home-news-meta"
    );

    const date = createElement(
      "time",
      "",
      formatDate(item.date)
    );

    date.dateTime = item.date;

    const category = createElement(
      "span",
      "home-news-category",
      t.categories[item.category] || item.category
    );

    meta.appendChild(date);
    meta.appendChild(category);

    const title = createElement(
      "h3",
      "home-news-item-title"
    );

    const link = createElement(
      "a",
      "",
      localized(item.title)
    );

    link.href = "/" + lang + "/news/";

    title.appendChild(link);

    article.appendChild(meta);
    article.appendChild(title);

    return article;
  }

  function render(items) {
    if (!items.length) {
      root.hidden = true;
      return;
    }

    root.hidden = false;
    root.replaceChildren();

    const container = createElement(
      "div",
      "container"
    );

    const heading = createElement(
      "div",
      "home-news-heading"
    );

    heading.appendChild(
      createElement("h2", "", t.title)
    );

    const list = createElement(
      "div",
      "home-news-list"
    );

    items.forEach(item => {
      list.appendChild(createNewsItem(item));
    });

    const more = createElement(
      "a",
      "home-news-more",
      t.more
    );

    more.href = "/" + lang + "/news/";

    container.appendChild(heading);
    container.appendChild(list);
    container.appendChild(more);

    root.appendChild(container);
  }

  /* Hide until data is ready */
  root.hidden = true;

  fetch(DATA_URL)
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to load news.json");
      }

      return response.json();
    })
    .then(data => {
      if (!data || !Array.isArray(data.news)) {
        throw new Error("Invalid news data");
      }

      const items = data.news
        .filter(item =>
          item &&
          validDate(item.date) &&
          localized(item.title).trim()
        )
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, MAX_ITEMS);

      render(items);
    })
    .catch(error => {
      console.error("Home Latest Updates:", error);
      root.hidden = true;
    });

})();
