/* =========================================================
   DSYS Lab - Projects
   Trilingual Dynamic Project Directory
   ========================================================= */

(() => {
  "use strict";

  const root = document.getElementById("projects-app");
  if (!root) return;

  const lang = ["en", "ja", "zh"].includes(root.dataset.lang)
    ? root.dataset.lang
    : "en";

  const DATA_URL = "/assets/data/projects.json";

  const TEXT = {
    en: {
      allCategories: "All Categories",
      allTypes: "All Project Types",
      allStatuses: "All Statuses",
      ongoing: "Ongoing Projects",
      completed: "Completed Projects",
      planned: "Planned Projects",
      empty: "Research project information will be added as it becomes available.",
      noResults: "No projects match your selection.",
      loading: "Loading projects...",
      error: "Unable to load project data.",
      period: "Period",
      methods: "Research Methods",
      funding: "Funding",
      collaborators: "Collaborators",
      team: "Project Team", roles: {principal_investigator:"Principal Investigator",co_investigator:"Co-Investigator",research_collaborator:"Research Collaborator",contributor:"Contributor"},
      links: "Related Links",
      present: "Present",
      unspecified: "Not specified"
    },

    ja: {
      allCategories: "すべての研究分野",
      allTypes: "すべてのプロジェクト種別",
      allStatuses: "すべての進捗状況",
      ongoing: "進行中のプロジェクト",
      completed: "完了したプロジェクト",
      planned: "計画中のプロジェクト",
      empty: "研究プロジェクトの情報は、準備が整い次第掲載します。",
      noResults: "該当するプロジェクトはありません。",
      loading: "プロジェクト情報を読み込み中...",
      error: "プロジェクト情報を読み込めませんでした。",
      period: "研究期間",
      methods: "研究手法",
      funding: "研究資金",
      collaborators: "共同研究機関",
      team: "研究体制", roles: {principal_investigator:"研究代表者",co_investigator:"研究分担者",research_collaborator:"研究協力者",contributor:"参加者"},
      links: "関連リンク",
      present: "現在",
      unspecified: "未設定"
    },

    zh: {
      allCategories: "全部研究类别",
      allTypes: "全部项目类型",
      allStatuses: "全部项目状态",
      ongoing: "正在开展的项目",
      completed: "已完成的项目",
      planned: "计划中的项目",
      empty: "研究项目信息将在整理完成后陆续发布。",
      noResults: "没有符合条件的研究项目。",
      loading: "正在加载研究项目...",
      error: "无法加载研究项目数据。",
      period: "研究期间",
      methods: "研究方法",
      funding: "科研经费",
      collaborators: "合作机构",
      team: "项目团队", roles: {principal_investigator:"项目负责人",co_investigator:"共同研究者",research_collaborator:"研究协作者",contributor:"参与成员"},
      links: "相关链接",
      present: "至今",
      unspecified: "未设置"
    }
  };

  const CATEGORIES = [
    {
      id: "urban-regional",
      en: "Urban and Regional Dynamics",
      ja: "都市・地域ダイナミクス",
      zh: "城市与区域动态"
    },
    {
      id: "circular-systems",
      en: "Circular Resource and Energy Systems",
      ja: "循環型資源・エネルギーシステム",
      zh: "循环型资源与能源系统"
    },
    {
      id: "technology-policy",
      en: "Technology and Policy Assessment",
      ja: "技術・政策評価",
      zh: "技术与政策评价"
    }
  ];

  const TYPES = [
    {
      id: "funded-project",
      en: "Funded Research Project",
      ja: "外部資金による研究プロジェクト",
      zh: "资助科研项目"
    },
    {
      id: "research-initiative",
      en: "Research Initiative",
      ja: "研究イニシアティブ",
      zh: "研究计划"
    },
    {
      id: "case-study",
      en: "Case Study",
      ja: "ケーススタディ",
      zh: "案例研究"
    }
  ];

  const STATUSES = [
    {
      id: "ongoing",
      label: "ongoing"
    },
    {
      id: "completed",
      label: "completed"
    },
    {
      id: "planned",
      label: "planned"
    }
  ];

  const t = TEXT[lang];

  const categoryFilter = root.querySelector("#projects-category");
  const typeFilter = root.querySelector("#projects-type");
  const statusFilter = root.querySelector("#projects-status");
  const results = root.querySelector("#projects-results");

  if (
    !categoryFilter ||
    !typeFilter ||
    !statusFilter ||
    !results
  ) {
    console.error("DSYS Lab Projects: Required HTML elements missing.");
    return;
  }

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

    return value[lang] || value.en || "";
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

    if (typeof raw !== "string" || !raw.trim()) {
      return null;
    }

    try {
      const url = new URL(raw, window.location.origin);

      if (!["http:", "https:"].includes(url.protocol)) {
        return null;
      }

      return url.href;
    } catch {
      return null;
    }
  }

  function getLabel(collection, id) {
    const item = collection.find(entry => entry.id === id);

    return item ? item[lang] : id;
  }

  function addOption(select, value, label) {
    const option = document.createElement("option");

    option.value = value;
    option.textContent = label;

    select.appendChild(option);
  }

  function appendText(parent, tag, className, value) {
    const text = localized(value);

    if (!text) return null;

    const element = createElement(tag, className, text);
    parent.appendChild(element);

    return element;
  }

  /* -------------------------------------------------------
     Initialize filters
     ------------------------------------------------------- */

  addOption(categoryFilter, "all", t.allCategories);

  CATEGORIES.forEach(category => {
    addOption(
      categoryFilter,
      category.id,
      category[lang]
    );
  });

  addOption(typeFilter, "all", t.allTypes);

  TYPES.forEach(type => {
    addOption(
      typeFilter,
      type.id,
      type[lang]
    );
  });

  addOption(statusFilter, "all", t.allStatuses);

  STATUSES.forEach(status => {
    addOption(
      statusFilter,
      status.id,
      t[status.label]
    );
  });

  /* -------------------------------------------------------
     Project period
     ------------------------------------------------------- */

  function formatPeriod(period, status) {
    if (!period || typeof period !== "object") {
      return "";
    }

    const start = String(period.start || "").trim();
    const end = String(period.end || "").trim();

    if (!start && !end) {
      return "";
    }

    if (start && end) {
      return start + "–" + end;
    }

    if (start && status === "ongoing") {
      return start + "–" + t.present;
    }

    if (start) {
      return start;
    }

    return end;
  }

  /* -------------------------------------------------------
     Project image
     ------------------------------------------------------- */

  function createImage(project, article) {
    const url = safeUrl(project.image);

    if (!url) return null;

    const wrapper = createElement(
      "div",
      "project-image"
    );

    const image = document.createElement("img");

    image.src = url;
    image.alt = localized(project.title);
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
     Research methods
     ------------------------------------------------------- */

  function createMethods(project) {
    const methods =
      project.methods?.[lang] ||
      project.methods?.en;

    if (!Array.isArray(methods) || !methods.length) {
      return null;
    }

    const wrapper = createElement(
      "div",
      "project-methods"
    );

    wrapper.appendChild(
      createElement(
        "strong",
        "project-field-label",
        t.methods
      )
    );

    const tags = createElement(
      "div",
      "project-tags"
    );

    methods.forEach(method => {
      if (
        typeof method !== "string" ||
        !method.trim()
      ) {
        return;
      }

      tags.appendChild(
        createElement(
          "span",
          "project-tag",
          method
        )
      );
    });

    if (!tags.children.length) {
      return null;
    }

    wrapper.appendChild(tags);

    return wrapper;
  }

  /* -------------------------------------------------------
     Funding
     ------------------------------------------------------- */

  function createFunding(project) {
    if (!project.funding) return null;

    const funder = localized(project.funding.funder);
    const program = localized(project.funding.program);
    const grantNumber = project.funding.grantNumber || "";

    const values = [funder, program, grantNumber]
      .filter(Boolean);

    if (!values.length) return null;

    const wrapper = createElement(
      "div",
      "project-detail"
    );

    wrapper.appendChild(
      createElement(
        "strong",
        "project-field-label",
        t.funding
      )
    );

    wrapper.appendChild(
      createElement(
        "p",
        "",
        values.join(" · ")
      )
    );

    return wrapper;
  }

  /* -------------------------------------------------------
     Collaborators
     ------------------------------------------------------- */

  function createCollaborators(project) {
    if (
      !Array.isArray(project.collaborators) ||
      !project.collaborators.length
    ) {
      return null;
    }

    const names = project.collaborators
      .map(localized)
      .filter(Boolean);

    if (!names.length) return null;

    const wrapper = createElement(
      "div",
      "project-detail"
    );

    wrapper.appendChild(
      createElement(
        "strong",
        "project-field-label",
        t.collaborators
      )
    );

    wrapper.appendChild(
      createElement(
        "p",
        "",
        names.join(" · ")
      )
    );

    return wrapper;
  }

  /* Team members are project-specific; never infer them from the lab PI. */
  function createTeam(project) {
    if (!Array.isArray(project.team) || !project.team.length) return null;
    const order = {principal_investigator:0, co_investigator:1, research_collaborator:2, contributor:3};
    const members = project.team.filter(m => m && localized(m.name).trim())
      .sort((a,b) => (order[a.role] ?? 9) - (order[b.role] ?? 9));
    if (!members.length) return null;
    const wrapper = createElement("div", "project-detail project-team");
    wrapper.appendChild(createElement("strong", "project-field-label", t.team));
    const list = createElement("div", "project-team-list");
    members.forEach(member => {
      const isPI = member.role === "principal_investigator";
      const line = createElement("div", isPI ? "project-team-member is-pi" : "project-team-member");
      line.appendChild(createElement(isPI ? "strong" : "span", "project-team-name", localized(member.name)));
      const role = t.roles[member.role] || localized(member.roleLabel);
      if (role) line.appendChild(createElement("span", "project-team-role", role));
      list.appendChild(line);
    });
    wrapper.appendChild(list);
    return wrapper;
  }

  /* -------------------------------------------------------
     External links
     ------------------------------------------------------- */

  function createLinks(project) {
    if (!Array.isArray(project.links)) {
      return null;
    }

    const wrapper = createElement(
      "div",
      "project-links"
    );

    project.links.forEach(link => {
      const raw = typeof link === "string" ? link : link?.url;
      const url = safeUrl(raw);
      if (!url) return;
      const label = typeof link === "string"
        ? (new URL(url).hostname.includes("kaken.nii.ac.jp") ? "KAKEN" : new URL(url).hostname)
        : (localized(link.label) || new URL(url).hostname);
      const anchor = createElement("a", "project-link", label);
      anchor.href = url;
      if (new URL(url).origin !== window.location.origin) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }
      wrapper.appendChild(anchor);
    });
    return wrapper.children.length
      ? wrapper
      : null;
  }

  /* -------------------------------------------------------
     Project card
     ------------------------------------------------------- */

  function createProjectCard(project) {
    const article = createElement(
      "article",
      "project-card"
    );

    const image = createImage(project, article);

    if (image) {
      article.appendChild(image);
    }

    const content = createElement(
      "div",
      "project-content"
    );

    const meta = createElement(
      "div",
      "project-meta"
    );

    meta.appendChild(
      createElement(
        "span",
        "project-category",
        getLabel(CATEGORIES, project.category)
      )
    );

    meta.appendChild(
      createElement(
        "span",
        "project-type",
        getLabel(TYPES, project.type)
      )
    );

    const period = formatPeriod(
      project.period,
      project.status
    );

    if (period) {
      meta.appendChild(
        createElement(
          "span",
          "project-period",
          period
        )
      );
    }

    content.appendChild(meta);

    appendText(
      content,
      "h3",
      "project-title",
      project.title
    );

    appendText(
      content,
      "p",
      "project-summary",
      project.summary
    );

    const methods = createMethods(project);
    if (methods) content.appendChild(methods);

    const team = createTeam(project);
    if (team) content.appendChild(team);
    const funding = createFunding(project);
    if (funding) content.appendChild(funding);

    const collaborators = createCollaborators(project);
    if (collaborators) {
      content.appendChild(collaborators);
    }

    const links = createLinks(project);
    if (links) content.appendChild(links);

    article.appendChild(content);

    return article;
  }

  /* -------------------------------------------------------
     Sorting
     ------------------------------------------------------- */

  function projectPriority(project) {
    const value = Number(project.priority);

    return Number.isFinite(value)
      ? value
      : 999;
  }

  function projectStartYear(project) {
    const year = Number(project.period?.start);

    return Number.isInteger(year) &&
      year >= 1900 &&
      year <= 2200
        ? year
        : 0;
  }

  function sortProjects(items) {
    return [...items].sort((a, b) => {
      const priorityDiff =
        projectPriority(a) - projectPriority(b);

      if (priorityDiff !== 0) {
        return priorityDiff;
      }

      const yearDiff =
        projectStartYear(b) - projectStartYear(a);

      if (yearDiff !== 0) {
        return yearDiff;
      }

      return localized(a.title).localeCompare(
        localized(b.title)
      );
    });
  }

  /* -------------------------------------------------------
     Filtering
     ------------------------------------------------------- */

  function matchesFilters(project) {
    if (
      categoryFilter.value !== "all" &&
      project.category !== categoryFilter.value
    ) {
      return false;
    }

    if (
      typeFilter.value !== "all" &&
      project.type !== typeFilter.value
    ) {
      return false;
    }

    if (
      statusFilter.value !== "all" &&
      project.status !== statusFilter.value
    ) {
      return false;
    }

    return true;
  }

  /* -------------------------------------------------------
     Rendering
     ------------------------------------------------------- */

  function render() {
    results.replaceChildren();

    if (!projects.length) {
      results.textContent = emptyMessage;
      return;
    }

    const filtered = projects.filter(matchesFilters);

    if (!filtered.length) {
      results.textContent = t.noResults;
      return;
    }

    STATUSES.forEach(status => {
      const items = sortProjects(
        filtered.filter(
          project => project.status === status.id
        )
      );

      if (!items.length) return;

      const section = createElement(
        "section",
        "projects-group"
      );

      section.appendChild(
        createElement(
          "h2",
          "projects-group-title",
          t[status.label]
        )
      );

      const list = createElement(
        "div",
        "projects-list"
      );

      items.forEach(project => {
        list.appendChild(
          createProjectCard(project)
        );
      });

      section.appendChild(list);
      results.appendChild(section);
    });
  }

  /* -------------------------------------------------------
     Events
     ------------------------------------------------------- */

  categoryFilter.addEventListener("change", render);
  typeFilter.addEventListener("change", render);
  statusFilter.addEventListener("change", render);

  /* -------------------------------------------------------
     Load JSON
     ------------------------------------------------------- */

  results.textContent = t.loading;

  fetch(DATA_URL)
    .then(response => {
      if (!response.ok) {
        throw new Error(
          "Failed to load projects.json: " +
          response.status
        );
      }

      return response.json();
    })
    .then(data => {
      if (!data || !Array.isArray(data.projects)) {
        throw new Error(
          "Invalid projects.json structure"
        );
      }

      if (data.settings?.emptyMessage) {
        emptyMessage =
          localized(data.settings.emptyMessage) ||
          t.empty;
      }

      projects = data.projects.filter(project => {
        return (
          project &&
          typeof project.id === "string" &&
          project.status !== "hidden" &&
          STATUSES.some(
            status => status.id === project.status
          ) &&
          CATEGORIES.some(
            category => category.id === project.category
          ) &&
          TYPES.some(
            type => type.id === project.type
          ) &&
          localized(project.title)
        );
      });

      render();
    })
    .catch(error => {
      console.error(
        "DSYS Lab Projects:",
        error
      );

      results.textContent = t.error;
    });

})();
