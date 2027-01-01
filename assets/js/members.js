/* =========================================================
   DSYS Lab - Members
   Trilingual member directory
   ========================================================= */

(() => {
  "use strict";

  const root = document.getElementById("members-app");
  if (!root) return;

  const lang = ["en", "ja", "zh"].includes(root.dataset.lang)
    ? root.dataset.lang
    : "en";

  const DATA_URL = "/assets/data/members.json";

  const TEXT = {
    en: {
      pi: "Principal Investigator",
      researchStaff: "Academic & Research Staff",
      students: "Students",
      visitingStudents: "Visiting Students",
      visitors: "Visiting Researchers & Affiliates",
      profile: "View Profile",
      cv: "View CV",
      support: "Administrative & Technical Support",
      alumni: "Alumni",
      researchAreas: "Research Areas",
      researchTopic: "Research Topic",
      comingSoon: "New Members Coming Soon",
      loading: "Loading member information...",
      error: "Unable to load member information.",
      empty: "Member information will be updated soon."
    },

    ja: {
      pi: "研究室主宰者",
      researchStaff: "教員・研究スタッフ",
      students: "学生",
      visitingStudents: "訪問学生",
      visitors: "客員研究者・連携メンバー",
      profile: "プロフィールを見る",
      cv: "CVを見る",
      support: "事務・技術支援スタッフ",
      alumni: "修了生・元メンバー",
      researchAreas: "主な研究分野",
      researchTopic: "研究テーマ",
      comingSoon: "新メンバーを迎える予定です",
      loading: "メンバー情報を読み込み中...",
      error: "メンバー情報を読み込めませんでした。",
      empty: "メンバー情報は今後更新予定です。"
    },

    zh: {
      pi: "研究室负责人",
      researchStaff: "教职与科研人员",
      students: "学生成员",
      visitingStudents: "访问学生",
      visitors: "访问研究人员与合作成员",
      profile: "查看个人主页",
      cv: "查看简历",
      support: "行政与技术支持人员",
      alumni: "毕业及离任成员",
      researchAreas: "主要研究领域",
      researchTopic: "研究课题",
      comingSoon: "新成员即将加入",
      loading: "正在加载成员信息...",
      error: "无法加载成员信息。",
      empty: "成员信息将陆续更新。"
    }
  };

  const t = TEXT[lang];

  const GROUPS = [
    { id: "pi", label: "pi" },
    { id: "research-staff", label: "researchStaff" },
    { id: "students", label: "students" },
    { id: "visiting-students", label: "visitingStudents" },
    { id: "visitors", label: "visitors" },
    { id: "support", label: "support" }
  ];

  const GROUP_IDS = new Set(GROUPS.map(group => group.id));

  const LINK_LABELS = {
    "Official Profile": {
      en: "Official Profile",
      ja: "研究者情報",
      zh: "官方研究者信息"
    },
    "Personal Website": {
      en: "Personal Website",
      ja: "個人ウェブサイト",
      zh: "个人网站"
    },
    "Website": {
      en: "Website",
      ja: "ウェブサイト",
      zh: "网站"
    }
  };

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

  function displayName(member) {
    const english = member.name?.en || "";
    const japanese = member.name?.ja || "";

    if (english && japanese) {
      return english + " / " + japanese;
    }

    return english || japanese;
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

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined && text !== null) {
      element.textContent = text;
    }

    return element;
  }

  function createText(tag, className, value) {
    const text = localized(value);

    if (!text) return null;

    return createElement(tag, className, text);
  }

  function appendIf(parent, child) {
    if (child) {
      parent.appendChild(child);
    }
  }

  /* -------------------------------------------------------
     Photo
     ------------------------------------------------------- */

  function createPhoto(member, isPI = false) {
    const wrapper = createElement(
      "div",
      isPI ? "member-photo member-photo-pi" : "member-photo"
    );

    const url = safeUrl(member.photo);

    if (url) {
      const image = document.createElement("img");

      image.src = url;
      image.alt = displayName(member);
      image.loading = "lazy";

      image.addEventListener("error", () => {
        image.remove();
        showPhotoPlaceholder(wrapper);
      });

      wrapper.appendChild(image);
    } else {
      showPhotoPlaceholder(wrapper);
    }

    return wrapper;
  }

  function showPhotoPlaceholder(wrapper) {
    if (wrapper.querySelector(".member-photo-placeholder")) {
      return;
    }

    const placeholder = createElement(
      "div",
      "member-photo-placeholder",
      "DSYS"
    );

    wrapper.appendChild(placeholder);
  }

  /* -------------------------------------------------------
     Links
     ------------------------------------------------------- */

  function createLinks(member) {
    if (!Array.isArray(member.links)) {
      return null;
    }

    const container = createElement(
      "div",
      "member-links"
    );

    member.links.forEach(link => {
      if (!link || !link.label) return;

      const url = safeUrl(link.url);
      if (!url) return;

      const label =
        typeof link.label === "string"
          ? (LINK_LABELS[link.label]?.[lang] || link.label)
          : localized(link.label);

      if (!label) return;

      const anchor = createElement(
        "a",
        "member-link",
        label
      );

      anchor.href = url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";

      container.appendChild(anchor);
    });

    return container.children.length > 0
      ? container
      : null;
  }

  /* -------------------------------------------------------
     Research areas
     ------------------------------------------------------- */

  function createResearchAreas(member) {
    const areas = member.researchAreas?.[lang] ||
      member.researchAreas?.en;

    if (!Array.isArray(areas) || areas.length === 0) {
      return null;
    }

    const wrapper = createElement(
      "div",
      "member-research-areas"
    );

    const label = createElement(
      "h3",
      "member-field-label",
      t.researchAreas
    );

    wrapper.appendChild(label);

    const tags = createElement(
      "div",
      "member-tags"
    );

    areas.forEach(area => {
      if (typeof area !== "string" || !area.trim()) {
        return;
      }

      tags.appendChild(
        createElement("span", "member-tag", area)
      );
    });

    if (!tags.children.length) return null;

    wrapper.appendChild(tags);

    return wrapper;
  }

  /* -------------------------------------------------------
     PI card
     ------------------------------------------------------- */

  function createPICard(member) {
    const card = createElement(
      "article",
      "member-card member-card-pi"
    );

    card.appendChild(createPhoto(member, true));

    const content = createElement(
      "div",
      "member-content"
    );

    appendIf(
      content,
      createText("h3", "member-name", displayName(member))
    );

    appendIf(
      content,
      createText("p", "member-position", member.position)
    );

    appendIf(
      content,
      createText("p", "member-affiliation", member.affiliation)
    );

    appendIf(
      content,
      createResearchAreas(member)
    );

    appendIf(
      content,
      createText("p", "member-bio", member.bio)
    );

    appendIf(
      content,
      createLinks(member)
    );

    card.appendChild(content);

    return card;
  }

  /* -------------------------------------------------------
     Regular member card
     ------------------------------------------------------- */

  function createMemberCard(member) {
    const card = createElement(
      "article",
      "member-card member-card-regular"
    );

    card.appendChild(createPhoto(member));

    const content = createElement(
      "div",
      "member-content"
    );

    appendIf(
      content,
      createText("h3", "member-name", displayName(member))
    );

    appendIf(
      content,
      createText("p", "member-position", member.position)
    );

    appendIf(
      content,
      createText("p", "member-affiliation", member.affiliation)
    );

    const topic = localized(member.researchTopic);

    if (topic) {
      const topicBox = createElement(
        "div",
        "member-topic"
      );

      topicBox.appendChild(
        createElement(
          "strong",
          "",
          t.researchTopic
        )
      );

      topicBox.appendChild(
        createElement("p", "", topic)
      );

      content.appendChild(topicBox);
    }

    appendIf(
      content,
      createLinks(member)
    );

    card.appendChild(content);

    return card;
  }

  /* -------------------------------------------------------
     Section
     ------------------------------------------------------- */

  function createSection(title, members, isPI = false) {
    if (!members.length) return null;

    const section = createElement(
      "section",
      "members-group"
    );

    section.appendChild(
      createElement("h2", "members-group-title", title)
    );

    const grid = createElement(
      "div",
      isPI ? "members-pi-grid" : "members-grid"
    );

    members.forEach(member => {
      grid.appendChild(
        isPI
          ? createPICard(member)
          : createMemberCard(member)
      );
    });

    section.appendChild(grid);

    return section;
  }

  /* -------------------------------------------------------
     Coming Soon
     ------------------------------------------------------- */

  function createComingSoon(settings) {
    if (!settings || settings.showComingSoon !== true) {
      return null;
    }

    const message = localized(settings.comingSoon);

    if (!message) return null;

    const section = createElement(
      "section",
      "members-coming-soon"
    );

    section.appendChild(
      createElement(
        "h2",
        "",
        t.comingSoon
      )
    );

    section.appendChild(
      createElement("p", "", message)
    );

    return section;
  }

  /* -------------------------------------------------------
     Sort
     ------------------------------------------------------- */

  function sortMembers(members) {
    return [...members].sort((a, b) => {
      const orderA = Number.isFinite(Number(a.order))
        ? Number(a.order)
        : 999;

      const orderB = Number.isFinite(Number(b.order))
        ? Number(b.order)
        : 999;

      if (orderA !== orderB) {
        return orderA - orderB;
      }

      return displayName(a).localeCompare(displayName(b));
    });
  }

  /* -------------------------------------------------------
     Render
     ------------------------------------------------------- */

  function render(data) {
    root.replaceChildren();

    const members = Array.isArray(data.members)
      ? data.members.filter(member =>
          member &&
          typeof member === "object" &&
          typeof member.id === "string" &&
          member.name &&
          GROUP_IDS.has(member.group) &&
          ["current", "alumni", "hidden"].includes(member.status)
        )
      : [];

    const current = sortMembers(
      members.filter(member => member.status === "current")
    );

    const alumni = sortMembers(
      members.filter(member => member.status === "alumni")
    );

    const piMembers = current.filter(
      member => member.group === "pi"
    );

    appendIf(
      root,
      createSection(t.pi, piMembers, true)
    );

    GROUPS.filter(group => group.id !== "pi")
      .forEach(group => {
        const groupMembers = current.filter(
          member => member.group === group.id
        );

        appendIf(
          root,
          createSection(
            t[group.label],
            groupMembers
          )
        );
      });

    appendIf(
      root,
      createComingSoon(data.settings)
    );

    appendIf(
      root,
      createSection(t.alumni, alumni)
    );

    if (!root.children.length) {
      root.textContent = t.empty;
    }
  }

  /* -------------------------------------------------------
     Load JSON
     ------------------------------------------------------- */

  root.textContent = t.loading;

  fetch(DATA_URL)
    .then(response => {
      if (!response.ok) {
        throw new Error(
          "Failed to load members.json: " + response.status
        );
      }

      return response.json();
    })
    .then(data => {
      if (
        !data ||
        !Array.isArray(data.members)
      ) {
        throw new Error("Invalid members.json structure");
      }

      render(data);
    })
    .catch(error => {
      console.error("DSYS Lab Members:", error);
      root.textContent = t.error;
    });

})();
