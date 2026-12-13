import { portfolioData } from './data.js';

const UI_STRINGS = {
  zh: {
    navAbout: '关于',
    navOss: '开源贡献',
    navProjects: '项目',
    navSkills: '技术栈',
    navExp: '经历与荣誉',
    forumLabel: '地瓜论坛',
    aboutHeading: '关于我',
    ossHeading: '核心开源贡献',
    projectsHeading: '代表项目',
    skillsHeading: '技术栈',
    expHeading: '经历与荣誉',
    writingPrefix: '技术分享',
    langBtn: 'EN',
    updatedPrefix: '更新于'
  },
  en: {
    navAbout: 'About',
    navOss: 'Open Source',
    navProjects: 'Projects',
    navSkills: 'Tech Stack',
    navExp: 'Experience',
    forumLabel: 'Forum',
    aboutHeading: 'About',
    ossHeading: 'Highlighted Contribution',
    projectsHeading: 'Selected Projects',
    skillsHeading: 'Tech Stack',
    expHeading: 'Experience & Honors',
    writingPrefix: 'Writing',
    langBtn: '中文',
    updatedPrefix: 'Updated'
  }
};

let currentLang = getInitialLang();

function getInitialLang() {
  try {
    const saved = localStorage.getItem('maxma615-lang');
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {}
  return navigator.language && navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'zh';
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('maxma615-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {}
  return null;
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'light' || theme === 'dark') {
    root.setAttribute('data-theme', theme);
  } else {
    root.removeAttribute('data-theme');
  }
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    const isDark =
      theme === 'dark' ||
      (!theme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    btn.textContent = isDark ? '☀' : '☾';
  }
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function render(lang) {
  const dict = UI_STRINGS[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    if (dict[key]) node.textContent = dict[key];
  });

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.textContent = dict.langBtn;

  const { profile, featuredContribution, projects, skills, experience, awards, writing, asOf } = portfolioData;

  document.getElementById('profile-name').textContent = profile.name;
  document.getElementById('profile-role').textContent = profile.role[lang];
  document.getElementById('profile-company').textContent = profile.company[lang];
  document.getElementById('profile-education').textContent = profile.education[lang];
  document.getElementById('profile-location').textContent = profile.location[lang];

  const aboutBody = document.getElementById('about-body');
  aboutBody.replaceChildren(...profile.about[lang].map((text) => el('p', '', text)));

  // Featured Upstream Contribution
  const ossContainer = document.getElementById('oss-card');
  const ossCard = el('article', 'oss-highlight');
  const ossTop = el('div', 'oss-top');
  const ossTitleRow = el('div', 'oss-title-row');
  ossTitleRow.append(
    el('span', 'status-badge', featuredContribution.status),
    el('h3', 'oss-title', featuredContribution.title[lang])
  );
  const ossLink = el('a', 'oss-repo', `${featuredContribution.repo} ↗`);
  ossLink.href = featuredContribution.url;
  ossLink.target = '_blank';
  ossLink.rel = 'noreferrer';
  ossTop.append(ossTitleRow, ossLink);

  const ossTags = el('div', 'tag-row');
  featuredContribution.tags.forEach((tag) => ossTags.append(el('span', 'tag', tag)));

  ossCard.append(ossTop, el('p', 'oss-summary', featuredContribution.summary[lang]), ossTags);
  ossContainer.replaceChildren(ossCard);

  // Selected Projects
  const projectsList = document.getElementById('projects-list');
  projectsList.replaceChildren(
    ...projects.map((project) => {
      const card = el('article', 'project-card');
      const head = el('div', 'project-head');
      const nameWrap = el('div', 'project-name-wrap');
      nameWrap.append(
        el('h3', 'project-title', project.title),
        el('span', 'role-chip', project.role[lang])
      );

      const linksWrap = el('div', 'project-links');
      project.links.forEach((item) => {
        const a = el('a', '', `${item.label} ↗`);
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noreferrer';
        linksWrap.append(a);
      });
      head.append(nameWrap, linksWrap);

      const tagRow = el('div', 'tag-row');
      project.tags.forEach((tag) => tagRow.append(el('span', 'tag', tag)));

      card.append(head, el('p', 'project-desc', project.description[lang]), tagRow);
      return card;
    })
  );

  // Tech Stack
  const skillsList = document.getElementById('skills-list');
  skillsList.replaceChildren(
    ...skills.map((group) => {
      const row = el('div', 'skill-row');
      const tags = el('div', 'tag-row');
      group.items.forEach((item) => tags.append(el('span', 'tag', item)));
      row.append(el('div', 'skill-cat', group.category[lang]), tags);
      return row;
    })
  );

  // Experience
  const expList = document.getElementById('experience-list');
  expList.replaceChildren(
    ...experience.map((item) => {
      const li = el('li', 'timeline-item');
      const head = el('div', 'timeline-head');
      const titleWrap = el('div');
      titleWrap.append(
        el('span', 'timeline-org', item.org[lang]),
        el('span', 'timeline-role', ` · ${item.role[lang]}`)
      );
      head.append(titleWrap, el('span', 'timeline-period', item.period[lang]));
      li.append(head, el('p', 'timeline-summary', item.summary[lang]));
      return li;
    })
  );

  // Awards
  const awardsList = document.getElementById('awards-list');
  awardsList.replaceChildren(
    ...awards.map((award) => {
      const card = el('div', 'award-card');
      card.append(
        el('div', 'award-date', award.date),
        el('div', 'award-event', award.event[lang]),
        el('div', 'award-result', award.result[lang])
      );
      return card;
    })
  );

  // Writing
  const writingList = document.getElementById('writing-list');
  writingList.replaceChildren(
    ...writing.map((post) => {
      const row = el('div', 'writing-item');
      const link = el('a', '', `${dict.writingPrefix}：${post.title[lang]} ↗`);
      link.href = post.url;
      link.target = '_blank';
      link.rel = 'noreferrer';
      row.append(link, el('span', 'writing-meta', `${post.date} · ${post.platform[lang]}`));
      return row;
    })
  );

  document.getElementById('current-year').textContent = String(new Date().getFullYear());
  document.getElementById('as-of-text').textContent = `${dict.updatedPrefix} ${asOf}`;
}

function init() {
  applyTheme(getInitialTheme());
  render(currentLang);

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    currentLang = currentLang === 'zh' ? 'en' : 'zh';
    try {
      localStorage.setItem('maxma615-lang', currentLang);
    } catch {}
    render(currentLang);
  });

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const root = document.documentElement;
    const explicit = root.getAttribute('data-theme');
    const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentlyDark = explicit ? explicit === 'dark' : systemDark;
    const next = currentlyDark ? 'light' : 'dark';
    try {
      localStorage.setItem('maxma615-theme', next);
    } catch {}
    applyTheme(next);
  });
}

init();
