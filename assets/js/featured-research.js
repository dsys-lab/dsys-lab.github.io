/* =========================================================
   DSYS Lab - Featured Research
   Trilingual Research Topic Directory

   Data:
   /assets/data/featured-research.json
   /assets/data/publications.json
   /assets/data/projects.json

   ========================================================= */

(() => {
  "use strict";

  const root = document.getElementById("featured-research-app");

  if (!root) return;

  const LANGUAGES = ["en", "ja", "zh"];

  const lang = LANGUAGES.includes(root.dataset.lang)
    ? root.dataset.lang
    : "en";

  const DATA_URLS = {
    featured: "/assets/data/featured-research.json",
    publications: "/assets/data/publications.json",
    projects: "/assets/data/projects.json"
  };

  const TEXT = {
    en: {
      loading: "Loading featured research...",
      error: "Unable to load featured research.",
      empty: "Featured research topics will be introduced progressively.",
      readMore: "Read More",
      regions: "Research Areas & Case Studies",
      publications: "Related Publications",
      projects: "Related Projects",
      publicationList: "View Publications",
      projectList: "View Projects",
      year: "Year"
    },

    ja: {
      loading: "研究テーマを読み込み中...",
      error: "研究テーマを読み込めませんでした。",
      empty: "主な研究テーマについて、準備が整い次第ご紹介します。",
      readMore: "詳しく見る",
      regions: "主な研究対象地域・事例",
      publications: "関連研究業績",
      projects: "関連研究プロジェクト",
      publicationList: "研究業績一覧を見る",
      projectList: "研究プロジェクト一覧を見る",
      year: "発表年"
    },

    zh: {
      loading: "正在加载研究专题...",
      error: "无法加载研究专题数据。",
      empty: "代表性研究专题将在整理完成后陆续发布。",
      readMore: "了解更多",
      regions: "主要研究区域与案例",
      publications: "相关学术成果",
      projects: "相关研究项目",
      publicationList: "查看学术成果",
      projectList: "查看研究项目",
      year: "发表年份"
    }
  };

  const t = TEXT[lang];

  let topics = [];
  let publications = [];
  let projects = [];
  let emptyMessage = t.empty;

  /* -------------------------------------------------------
     Utilities
     ------------------------------------------------------- */

  function localized(value) {
    if (typeof value === "string") {
      return value;
    }

    if (!value || typeof value !== "object") {
      return "";
    }

    const current = value[lang];

    if (
      typeof current === "string" &&
      current.trim()
    ) {
      return current;
    }

    const english = value.en;

    if (
      typeof english === "string" &&
      english.trim()
    ) {
      return english;
    }

    return "";
  }

  function localizedArray(value) {
    if (Array.isArray(value)) {
      return value.filter(item =>
        typeof item === "string" && item.trim()
      );
    }

    if (!value || typeof value !== "object") {
      return [];
    }

    const current = value[lang];

    if (Array.isArray(current) && current.length) {
      return localizedArray(current);
    }

    return localizedArray(value.en);
  }

  function createElement(tag, className = "", text = null) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== null && text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  function safeUrl(value) {
    const raw = localized(value);

    if (!raw || typeof raw !== "string") {
      return null;
    }

    try {
      const url = new URL(raw, window.location.origin);

      if (!["http:", "https:"].includes(url.protocol)) {
        return null;
      }

      return url;
    } catch {
      return null;
    }
  }

  function createLink(label, url, className = "") {
    if (!url || !label) return null;

    const anchor = createElement(
      "a",
      className,
      label
    );

    anchor.href = url.href;

    if (url.origin !== window.location.origin) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }

    return anchor;
  }

  function appendIf(parent, child) {
    if (child) {
      parent.appendChild(child);
    }
  }

  function listPageUrl(type) {
    if (type === "publications") {
      return "/" + lang + "/publications/";
    }

    return "/" + lang + "/projects/";
  }

  /* -------------------------------------------------------
     Topic image
     ------------------------------------------------------- */

  function createTopicImage(topic, article) {
    const url = safeUrl(topic.image);

    if (!url) return null;

    const wrapper = createElement(
      "div",
      "featured-research-image"
    );

    const image = document.createElement("img");

    image.src = url.href;
    image.alt = localized(topic.title);
    image.loading = "lazy";

    image.addEventListener("error", () => {
      wrapper.remove();
      article.classList.remove("has-image");
    });

    wrapper.appendChild(image);
    article.classList.add("has-image");

    return wrapper;
  }

/* -------------------------------------------------------
   Keywords
   ------------------------------------------------------- */

function createKeywords(topic) {
  const keywords = localizedArray(topic.keywords);

  if (!keywords.length) return null;

  const wrapper = createElement(
    "div",
    "featured-research-keywords"
  );

  keywords.forEach(keyword => {
    wrapper.appendChild(
      createElement(
        "span",
        "featured-research-keyword",
        keyword
      )
    );
  });

  return wrapper;
}
   
  /* -------------------------------------------------------
     Research regions
     ------------------------------------------------------- */

  function createRegions(topic) {
    const regions = localizedArray(topic.regions);

    if (!regions.length) return null;

    const wrapper = createElement(
      "div",
      "featured-research-regions"
    );

    wrapper.appendChild(
      createElement(
        "strong",
        "featured-research-field-label",
        t.regions
      )
    );

    const list = createElement(
      "div",
      "featured-research-region-list"
    );

    regions.forEach(region => {
      list.appendChild(
        createElement(
          "span",
          "featured-research-region",
          region
        )
      );
    });

    wrapper.appendChild(list);

    return wrapper;
  }

  /* -------------------------------------------------------
     Read More
     ------------------------------------------------------- */

  function createReadMore(topic) {
    if (!topic.detail || !topic.detail.url) {
      return null;
    }

    const url = safeUrl(topic.detail.url);

    if (!url) return null;

    const allowedTypes = ["page", "pdf", "external"];

    if (
      topic.detail.type &&
      !allowedTypes.includes(topic.detail.type)
    ) {
      return null;
    }

    const link = createLink(
      t.readMore,
      url,
      "featured-research-read-more"
    );

    if (link && topic.detail.type === "pdf") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    return link;
  }

  /* -------------------------------------------------------
     Publication lookup
     ------------------------------------------------------- */

  function findPublication(id) {
    return publications.find(item =>
      item &&
      String(item.id) === String(id)
    );
  }

  function publicationTitle(item) {
    return localized(item.title) ||
      localized(item.name);
  }

  function publicationUrl(item) {
    const candidates = [
      item.url,
      item.link,
      item.website
    ];

    for (const candidate of candidates) {
      const url = safeUrl(candidate);
      if (url) return url;
    }

    if (
      typeof item.doi === "string" &&
      item.doi.trim()
    ) {
      const doi = item.doi.trim()
        .replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "")
        .replace(/^doi:\s*/i, "");

      return safeUrl(
        "https://doi.org/" + encodeURI(doi)
      );
    }

    return null;
  }

  function createPublicationEntry(item) {
    const li = createElement(
      "li",
      "featured-research-related-item"
    );

    const title = publicationTitle(item);

    if (!title) return null;

    const year = item.year
      ? String(item.year)
      : "";

    const label = year
      ? title + " (" + year + ")"
      : title;

    const url = publicationUrl(item);

    if (url) {
      appendIf(
        li,
        createLink(label, url)
      );
    } else {
      li.appendChild(
        createElement("span", "", label)
      );
    }

    return li;
  }

  /* -------------------------------------------------------
     Project lookup
     ------------------------------------------------------- */

  function findProject(id) {
    return projects.find(item =>
      item &&
      String(item.id) === String(id) &&
      item.status !== "hidden"
    );
  }

  function projectUrl(item) {
    if (Array.isArray(item.links)) {
      for (const link of item.links) {
        if (!link) continue;

        const url = safeUrl(link.url);

        if (url) return url;
      }
    }

    return safeUrl(listPageUrl("projects"));
  }

  function createProjectEntry(item) {
    const title = localized(item.title);

    if (!title) return null;

    const li = createElement(
      "li",
      "featured-research-related-item"
    );

    const start = item.period?.start
      ? String(item.period.start)
      : "";

    const end = item.period?.end
      ? String(item.period.end)
      : "";

    let period = "";

    if (start && end) {
      period = start + "–" + end;
    } else if (start) {
      period = start;
    }

    const label = period
      ? title + " (" + period + ")"
      : title;

    appendIf(
      li,
      createLink(
        label,
        projectUrl(item)
      )
    );

    return li;
  }

  /* -------------------------------------------------------
     Related items accordion
     ------------------------------------------------------- */

  function createRelatedDetails(
    ids,
    type
  ) {
    if (!Array.isArray(ids) || !ids.length) {
      return null;
    }

    const isPublications = type === "publications";

    const list = createElement(
      "ul",
      "featured-research-related-list"
    );

    const uniqueIds = [...new Set(ids.map(String))];

    uniqueIds.forEach(id => {
      const item = isPublications
        ? findPublication(id)
        : findProject(id);

      if (!item) return;

      const entry = isPublications
        ? createPublicationEntry(item)
        : createProjectEntry(item);

      appendIf(list, entry);
    });

    if (!list.children.length) {
      return null;
    }

    const details = createElement(
      "details",
      "featured-research-details"
    );

    const label = isPublications
      ? t.publications
      : t.projects;

    const summary = createElement(
      "summary",
      "",
      label + " (" + list.children.length + ")"
    );

    details.appendChild(summary);
    details.appendChild(list);

    const footer = createElement(
      "div",
      "featured-research-related-footer"
    );

    const footerLabel = isPublications
      ? t.publicationList
      : t.projectList;

    const footerLink = createLink(
      footerLabel,
      safeUrl(listPageUrl(type)),
      "featured-research-list-link"
    );

    appendIf(footer, footerLink);
    details.appendChild(footer);

    return details;
  }

  /* -------------------------------------------------------
     Topic card
     ------------------------------------------------------- */

  function createTopicCard(topic) {
    const article = createElement(
      "article",
      "featured-research-card"
    );

    article.id = "topic-" + topic.id;

    const image = createTopicImage(topic, article);

    appendIf(article, image);

    const content = createElement(
      "div",
      "featured-research-content"
    );

    const title = localized(topic.title);

    content.appendChild(
      createElement(
        "h3",
        "featured-research-title",
        title
      )
    );

    const subtitle = localized(topic.subtitle);

    if (subtitle) {
      content.appendChild(
        createElement(
          "p",
          "featured-research-subtitle",
          subtitle
        )
      );
    }

appendIf(
  content,
  createKeywords(topic)
);
     
    const summary = localized(topic.summary);

    if (summary) {
      content.appendChild(
        createElement(
          "p",
          "featured-research-summary",
          summary
        )
      );
    }

    appendIf(
      content,
      createRegions(topic)
    );

    appendIf(
      content,
      createReadMore(topic)
    );

    const related = createElement(
      "div",
      "featured-research-related"
    );

    appendIf(
      related,
      createRelatedDetails(
        topic.relatedPublications,
        "publications"
      )
    );

    appendIf(
      related,
      createRelatedDetails(
        topic.relatedProjects,
        "projects"
      )
    );

    if (related.children.length) {
      content.appendChild(related);
    }

    article.appendChild(content);

    return article;
  }

  /* -------------------------------------------------------
     Sorting
     ------------------------------------------------------- */

  function topicOrder(topic) {
    const value = Number(topic.order);

    return Number.isFinite(value)
      ? value
      : 999;
  }

  function sortTopics(items) {
    return [...items].sort((a, b) => {
      const difference =
        topicOrder(a) - topicOrder(b);

      if (difference !== 0) {
        return difference;
      }

      return localized(a.title).localeCompare(
        localized(b.title)
      );
    });
  }

  /* -------------------------------------------------------
     Rendering
     ------------------------------------------------------- */

  function render() {
    root.replaceChildren();

    const published = sortTopics(
      topics.filter(topic =>
        topic &&
        topic.status === "published" &&
        typeof topic.id === "string" &&
        localized(topic.title)
      )
    );

    if (!published.length) {
      root.textContent = emptyMessage;
      return;
    }

    published.forEach(topic => {
      root.appendChild(
        createTopicCard(topic)
      );
    });
  }

  /* -------------------------------------------------------
     Data loading
     ------------------------------------------------------- */

  async function fetchJSON(url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        "Failed to load " + url +
        ": " + response.status
      );
    }

    return response.json();
  }

  async function loadOptionalData(url, key) {
    try {
      const data = await fetchJSON(url);

      return Array.isArray(data?.[key])
        ? data[key]
        : [];
    } catch (error) {
      console.warn(
        "DSYS Lab Featured Research:",
        "Optional data unavailable:",
        url,
        error
      );

      return [];
    }
  }

  async function initialize() {
    root.textContent = t.loading;

    try {
      const data = await fetchJSON(
        DATA_URLS.featured
      );

      if (
        !data ||
        !Array.isArray(data.topics)
      ) {
        throw new Error(
          "Invalid featured-research.json structure"
        );
      }

      topics = data.topics;

      if (data.settings?.emptyMessage) {
        emptyMessage =
          localized(data.settings.emptyMessage) ||
          t.empty;
      }

      const [pubData, projectData] =
        await Promise.all([
          loadOptionalData(
            DATA_URLS.publications,
            "publications"
          ),
          loadOptionalData(
            DATA_URLS.projects,
            "projects"
          )
        ]);

      publications = pubData;
      projects = projectData;

      render();

    } catch (error) {
      console.error(
        "DSYS Lab Featured Research:",
        error
      );

      root.textContent = t.error;
    }
  }

  initialize();

})();
