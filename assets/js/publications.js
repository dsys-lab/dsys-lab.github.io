(() => {
  "use strict";

  const root = document.getElementById("publications-app");
  if (!root) return;

  const lang = root.dataset.lang || "en";

  const translations = {
    en: {
      allYears: "All Years",
      last5: "Last 5 Years",
      last10: "Last 10 Years",
      earlier: "Earlier",
      allTypes: "All Categories",
      search: "Search publications...",
      searchLabel: "Search publications",
      yearsLabel: "Publication period",
      typeLabel: "Publication category",
      results: "publications",
      noResults: "No publications match your selection.",
      empty: "Publication records will be added soon.",
      loading: "Loading publications...",
      error: "Unable to load publication data.",
      link: "View Publication"
    },

    ja: {
      allYears: "すべての年",
      last5: "過去5年間",
      last10: "過去10年間",
      earlier: "それ以前",
      allTypes: "すべての区分",
      search: "論文・研究業績を検索...",
      searchLabel: "研究業績を検索",
      yearsLabel: "発表期間",
      typeLabel: "研究業績の区分",
      results: "件",
      noResults: "該当する研究業績はありません。",
      empty: "研究業績は今後順次掲載します。",
      loading: "研究業績を読み込み中...",
      error: "研究業績データを読み込めませんでした。",
      link: "文献を見る"
    },

    zh: {
      allYears: "全部年份",
      last5: "近5年",
      last10: "近10年",
      earlier: "更早",
      allTypes: "全部类别",
      search: "搜索论文或研究成果...",
      searchLabel: "搜索研究成果",
      yearsLabel: "发表时间",
      typeLabel: "成果类别",
      results: "项成果",
      noResults: "没有符合条件的研究成果。",
      empty: "研究成果信息将陆续更新。",
      loading: "正在加载研究成果...",
      error: "无法加载研究成果数据。",
      link: "查看文献"
    }
  };

  const categories = [
    {
      id: "journal-peer-reviewed",
      en: "Peer-Reviewed Journal Articles",
      ja: "査読付き学術論文",
      zh: "同行评审期刊论文"
    },
    {
      id: "journal-other",
      en: "Other Journal Articles",
      ja: "その他の学術論文",
      zh: "其他期刊论文"
    },
    {
      id: "book",
      en: "Books & Book Chapters",
      ja: "著書・分担執筆",
      zh: "专著与书籍章节"
    },
    {
      id: "proceedings",
      en: "Conference Proceedings",
      ja: "会議録掲載論文",
      zh: "会议论文集论文"
    },
    {
      id: "presentation",
      en: "Conference Presentations",
      ja: "学会発表",
      zh: "学术会议报告"
    },
    {
      id: "preprint",
      en: "Preprints",
      ja: "プレプリント",
      zh: "预印本"
    }
  ];

  const t = translations[lang] || translations.en;

  const yearFilter = root.querySelector("#year-filter");
  const typeFilter = root.querySelector("#type-filter");
  const searchInput = root.querySelector("#publication-search");
  const results = root.querySelector("#publication-results");
  const count = root.querySelector("#publication-count");

  let publications = [];

  function addOption(select, value, label) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
  }

  addOption(yearFilter, "all", t.allYears);
  addOption(yearFilter, "5", t.last5);
  addOption(yearFilter, "10", t.last10);
  addOption(yearFilter, "earlier", t.earlier);

  addOption(typeFilter, "all", t.allTypes);

  categories.forEach(category => {
    addOption(typeFilter, category.id, category[lang] || category.en);
  });

  searchInput.placeholder = t.search;
  searchInput.setAttribute("aria-label", t.searchLabel);
  yearFilter.setAttribute("aria-label", t.yearsLabel);
  typeFilter.setAttribute("aria-label", t.typeLabel);

  function getCategoryName(type) {
    const category = categories.find(item => item.id === type);
    return category ? (category[lang] || category.en) : type;
  }

  function validLink(publication) {
    const doi = typeof publication.doi === "string" ? publication.doi.trim() : "";
    const doiUrl = doi ? (/^https?:\/\//i.test(doi) ? doi : "https://doi.org/" + doi.replace(/^doi:\s*/i, "")) : "";
    const candidates = [publication.url, doiUrl];
    for (const candidate of candidates) {
      if (typeof candidate !== "string" || !candidate.trim()) continue;
      try {
        const url = new URL(candidate);
        if (["https:", "http:"].includes(url.protocol)) return url.href;
      } catch { /* Try next candidate. */ }
    }
    return null;
  }

  function matchesYear(publication) {
    const filter = yearFilter.value;
    const year = Number(publication.year);
    const currentYear = new Date().getFullYear();

    if (filter === "all") return true;
    if (!Number.isInteger(year)) return false;

    if (filter === "5") {
      return year >= currentYear - 4 && year <= currentYear;
    }

    if (filter === "10") {
      return year >= currentYear - 9 && year <= currentYear;
    }

    if (filter === "earlier") {
      return year < currentYear - 9;
    }

    return true;
  }

  function matchesSearch(publication) {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return true;

    const text = [
      publication.title,
      ...(publication.authors || []),
      publication.venue,
      publication.year,
      publication.doi,
      ...(publication.keywords || [])
    ].join(" ").toLowerCase();

    return text.includes(query);
  }

  function createPublicationItem(publication) {
    const article = document.createElement("article");
    article.className = "publication-item";

    const title = document.createElement("h3");
    title.textContent = publication.title || "";
    article.appendChild(title);

    const authors = document.createElement("p");
    authors.className = "publication-authors";
    authors.textContent = (publication.authors || []).join(", ");
    article.appendChild(authors);

    const details = document.createElement("p");
    details.className = "publication-details";

    const parts = [
      publication.venue,
      publication.volume,
      publication.issue ? "(" + publication.issue + ")" : "",
      publication.pages
    ].filter(Boolean);

    details.textContent = parts.join(", ");
    article.appendChild(details);

    const link = validLink(publication);

    if (link) {
      const anchor = document.createElement("a");
      anchor.className = "publication-link";
      anchor.href = link;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = t.link;
      anchor.setAttribute(
        "aria-label",
        t.link + ": " + (publication.title || "")
      );
      article.appendChild(anchor);
    }

    return article;
  }

  function render() {
    results.replaceChildren();

    if (publications.length === 0) {
      count.textContent = "";
      results.textContent = t.empty;
      return;
    }

    const filtered = publications.filter(publication => {
      return matchesYear(publication) &&
        (typeFilter.value === "all" ||
         publication.type === typeFilter.value) &&
        matchesSearch(publication);
    });

    count.textContent = lang === "en"
      ? filtered.length + " " + t.results
      : filtered.length + t.results;

    if (filtered.length === 0) {
      results.textContent = t.noResults;
      return;
    }

    const years = [...new Set(filtered.map(p => p.year))]
      .sort((a, b) => b - a);

    years.forEach(year => {
      const yearSection = document.createElement("section");
      yearSection.className = "publication-year";

      const yearTitle = document.createElement("h2");
      yearTitle.textContent = year;
      yearSection.appendChild(yearTitle);

      categories.forEach(category => {
        const items = filtered.filter(
          publication =>
            publication.year === year &&
            publication.type === category.id
        );

        if (items.length === 0) return;

        const heading = document.createElement("h3");
        heading.className = "publication-category";
        heading.textContent = getCategoryName(category.id);
        yearSection.appendChild(heading);

        items.forEach(publication => {
          yearSection.appendChild(
            createPublicationItem(publication)
          );
        });
      });

      results.appendChild(yearSection);
    });
  }

  [yearFilter, typeFilter].forEach(element => {
    element.addEventListener("change", render);
  });

  searchInput.addEventListener("input", render);

  results.textContent = t.loading;

  fetch("../../assets/data/publications.json")
    .then(response => {
      if (!response.ok) {
        throw new Error("Data request failed");
      }
      return response.json();
    })
    .then(data => {
      if (!data || !Array.isArray(data.publications)) {
        throw new Error("Invalid publication data");
      }

      publications = data.publications
        .filter(p =>
          p &&
          Number.isInteger(p.year) &&
          typeof p.title === "string" &&
          categories.some(c => c.id === p.type)
        )
        .sort((a, b) => b.year - a.year);

      render();
    })
    .catch(error => {
      console.error(error);
      count.textContent = "";
      results.textContent = t.error;
    });

})();
