(() => {
  "use strict";

  const root = document.getElementById("news-app");
  if (!root) return;

  const lang = ["en", "ja", "zh"].includes(root.dataset.lang)
    ? root.dataset.lang
    : "en";

  const translations = {
    en: {
      all: "All News",
      last1: "Last 1 Year",
      last3: "Last 3 Years",
      earlier: "Earlier",
      allCategories: "All Categories",
      empty: "News and announcements will be published here.",
      noResults: "No news items match your selection.",
      loading: "Loading news...",
      error: "Unable to load news data.",
      readMore: "Read More",
      link: "Link",
      items: "news items",
      pinned: "Important Announcements",
      pinnedBadge: "Pinned"
    },
    ja: {
      all: "すべて",
      last1: "過去1年間",
      last3: "過去3年間",
      earlier: "それ以前",
      allCategories: "すべての区分",
      empty: "研究室からのお知らせや活動情報を今後掲載します。",
      noResults: "該当するニュースはありません。",
      loading: "ニュースを読み込み中...",
      error: "ニュースデータを読み込めませんでした。",
      readMore: "詳しく見る",
      link: "リンク",
      items: "件",
      pinned: "重要なお知らせ",
      pinnedBadge: "重要"
    },
    zh: {
      all: "全部新闻",
      last1: "近一年",
      last3: "近三年",
      earlier: "更早",
      allCategories: "全部类别",
      empty: "研究室新闻与活动信息将陆续发布。",
      noResults: "没有符合条件的新闻。",
      loading: "正在加载新闻...",
      error: "无法加载新闻数据。",
      readMore: "了解更多",
      link: "链接",
      items: "条新闻",
      pinned: "置顶通知",
      pinnedBadge: "置顶"
    }
  };

  const categories = [
    {
      id: "research",
      en: "Research",
      ja: "研究",
      zh: "科研动态"
    },
    {
      id: "publications",
      en: "Publications",
      ja: "研究成果",
      zh: "论文成果"
    },
    {
      id: "events",
      en: "Events",
      ja: "イベント",
      zh: "学术活动"
    },
    {
      id: "members",
      en: "Members",
      ja: "メンバー",
      zh: "成员动态"
    },
    {
      id: "announcements",
      en: "Announcements",
      ja: "お知らせ",
      zh: "通知公告"
    }
  ];

  const t = translations[lang];

  const periodFilter = root.querySelector("#news-period");
  const categoryFilter = root.querySelector("#news-category");
  const results = root.querySelector("#news-results");
  const count = root.querySelector("#news-count");

  if (!periodFilter || !categoryFilter || !results || !count) {
    return;
  }

  let newsItems = [];
  const pinnedSection = document.createElement("section");
  pinnedSection.className = "news-pinned-section";
  pinnedSection.setAttribute("aria-label", t.pinned);
  pinnedSection.hidden = true;
  const pinnedHeading = document.createElement("h2");
  pinnedHeading.className = "news-pinned-heading";
  pinnedHeading.textContent = t.pinned;
  const pinnedList = document.createElement("div");
  pinnedList.className = "news-pinned-list";
  pinnedSection.append(pinnedHeading, pinnedList);
  root.insertBefore(pinnedSection, root.firstChild);

  function isActivePin(item) {
    if (!item.pin || item.pin.enabled !== true) return false;
    const until = parseDate(item.pin.until);
    if (!until) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return until >= today;
  }


  function addOption(select, value, label) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
  }

  addOption(periodFilter, "all", t.all);
  addOption(periodFilter, "1", t.last1);
  addOption(periodFilter, "3", t.last3);
  addOption(periodFilter, "earlier", t.earlier);

  addOption(categoryFilter, "all", t.allCategories);

  categories.forEach(category => {
    addOption(
      categoryFilter,
      category.id,
      category[lang] || category.en
    );
  });

  function getCategoryName(id) {
    const category = categories.find(item => item.id === id);
    return category ? category[lang] : id;
  }

  function parseDate(value) {
    if (
      typeof value !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
      return null;
    }

    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }

    return date;
  }

  function cutoffYears(years) {
    const today = new Date();
    const day = today.getDate();

    today.setDate(1);
    today.setFullYear(today.getFullYear() - years);

    const lastDay = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0
    ).getDate();

    today.setDate(Math.min(day, lastDay));
    today.setHours(0, 0, 0, 0);

    return today;
  }

  function matchesPeriod(item) {
    const filter = periodFilter.value;

    if (filter === "all") return true;

    const date = parseDate(item.date);
    if (!date) return false;

    const today = new Date();
    today.setHours(23, 59, 59, 999);

    if (filter === "1") {
      return date >= cutoffYears(1) && date <= today;
    }

    if (filter === "3") {
      return date >= cutoffYears(3) && date <= today;
    }

    if (filter === "earlier") {
      return date < cutoffYears(3);
    }

    return true;
  }

  function localizedText(value) {
    if (typeof value === "string") return value;

    if (value && typeof value === "object") {
      return value[lang] || value.en || "";
    }

    return "";
  }

  function safeUrl(value) {
    if (!value || typeof value !== "string") return null;

    try {
      const url = new URL(value, window.location.origin);

      if (!["http:", "https:"].includes(url.protocol)) {
        return null;
      }

      return url;
    } catch {
      return null;
    }
  }

  function formatDate(value) {
    const date = parseDate(value);
    if (!date) return value;

    if (lang === "ja" || lang === "zh") {
      return (
        date.getFullYear() + "年" +
        (date.getMonth() + 1) + "月" +
        date.getDate() + "日"
      );
    }

    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  function createNewsItem(item, pinned = false) {
    const article = document.createElement("article");
    article.className = "news-entry";
    if (pinned) article.classList.add("news-entry-pinned");

    const imageUrl = safeUrl(item.image);

    if (imageUrl) {
      article.classList.add("has-image");

      const image = document.createElement("img");
      image.src = imageUrl.href;
      image.alt = localizedText(item.title);
      image.loading = "lazy";
      image.className = "news-entry-image";

      image.addEventListener("error", () => {
        image.remove();
        article.classList.remove("has-image");
      });

      article.appendChild(image);
    }

    const content = document.createElement("div");
    content.className = "news-entry-content";

    const meta = document.createElement("div");
    meta.className = "news-entry-meta";

    const date = document.createElement("time");
    date.dateTime = item.date;
    date.textContent = formatDate(item.date);

    const category = document.createElement("span");
    category.textContent = getCategoryName(item.category);

    if (pinned) {
      const badge = document.createElement("span");
      badge.className = "news-pin-badge";
      badge.textContent = t.pinnedBadge;
      meta.appendChild(badge);
    }
    meta.appendChild(date);
    meta.appendChild(category);
    content.appendChild(meta);

    const title = document.createElement("h2");
    title.textContent = localizedText(item.title);
    content.appendChild(title);

    const summary = document.createElement("p");
    summary.textContent = localizedText(item.summary);
    content.appendChild(summary);

    const url = safeUrl(item.url);

    if (url) {
      const anchor = document.createElement("a");
      anchor.href = url.href;
      anchor.className = "news-entry-link";

      const isInternal = url.origin === window.location.origin;

      anchor.textContent = isInternal ? t.readMore : t.link;

      if (!isInternal) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }

      content.appendChild(anchor);
    }

    article.appendChild(content);

    return article;
  }

  function render() {
    results.replaceChildren();

    if (newsItems.length === 0) {
      pinnedSection.hidden = true;
      count.textContent = "";
      results.textContent = t.empty;
      return;
    }

    const activePinned = newsItems.filter(isActivePin).slice(0, 3);
    pinnedList.replaceChildren();
    activePinned.forEach(item => pinnedList.appendChild(createNewsItem(item, true)));
    pinnedSection.hidden = activePinned.length === 0;
    const pinnedSet = new Set(activePinned);
    const filtered = newsItems.filter(item => {
      if (pinnedSet.has(item)) return false;
      return (
        matchesPeriod(item) &&
        (
          categoryFilter.value === "all" ||
          item.category === categoryFilter.value
        )
      );
    });

    count.textContent = lang === "en"
      ? filtered.length + " " + t.items
      : filtered.length + t.items;

    if (filtered.length === 0) {
      results.textContent = t.noResults;
      return;
    }

    filtered.forEach(item => {
      results.appendChild(createNewsItem(item));
    });
  }

  periodFilter.addEventListener("change", render);
  categoryFilter.addEventListener("change", render);

  results.textContent = t.loading;

  fetch("../../assets/data/news.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch news data");
      }

      return response.json();
    })
    .then(data => {
      if (!data || !Array.isArray(data.news)) {
        throw new Error("Invalid news data");
      }

      newsItems = data.news
        .filter(item =>
          item &&
          parseDate(item.date) &&
          categories.some(c => c.id === item.category)
        )
        .sort((a, b) => b.date.localeCompare(a.date));

      render();
    })
    .catch(error => {
      console.error(error);
      count.textContent = "";
      results.textContent = t.error;
    });

})();
