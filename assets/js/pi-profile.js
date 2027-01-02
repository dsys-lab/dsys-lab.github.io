/* DSYS Lab: optional expandable PI details. Load after members.js. */
(() => {
  'use strict';
  const root = document.getElementById('members-app');
  if (!root) return;
  const lang = ['en','ja','zh'].includes(root.dataset.lang) ? root.dataset.lang : 'en';
  const labels = {
    en: {more:'More About the PI',education:'Education',appointments:'Academic & Research Appointments',awards:'Selected Awards',societies:'Academic Societies & Professional Engagement',teaching:'Teaching & Mentoring',projects:'Selected Projects',publications:'Selected Publications',allProjects:'View All Projects',allPublications:'View All Publications'},
    ja: {more:'PIの詳細を見る',education:'学歴',appointments:'研究・職歴',awards:'主な受賞歴',societies:'関連学会・学術活動',teaching:'教育・研究指導',projects:'主な研究プロジェクト',publications:'主な研究業績',allProjects:'すべてのプロジェクト',allPublications:'すべての研究業績'},
    zh: {more:'了解研究室负责人',education:'教育经历',appointments:'学术与研究经历',awards:'代表性获奖',societies:'相关学会与学术活动',teaching:'教学与指导',projects:'代表性研究项目',publications:'代表性学术成果',allProjects:'查看全部项目',allPublications:'查看全部成果'}
  }[lang];
  const text = x => typeof x === 'string' ? x : (x?.[lang] || x?.en || '');
  const el = (tag, cls, value) => { const n=document.createElement(tag); if(cls)n.className=cls; if(value)n.textContent=value; return n; };
  function section(title, entries) {
    if (!entries?.length) return null;
    const box=el('section','pi-detail-section'); box.append(el('h4','',title));
    const ul=el('ul','pi-detail-list');
    entries.forEach(entry => {
      const li=el('li');
      if(entry.period) li.append(el('span','pi-detail-period',entry.period+' · '));
      li.append(document.createTextNode(text(entry)));
      ul.append(li);
    });
    box.append(ul); return box;
  }
  async function selected(data, key, url, label, allLabel, page) {
    const ids=data[key]; if(!Array.isArray(ids)||!ids.length)return null;
    try {
      const response=await fetch(url); if(!response.ok)return null;
      const raw=await response.json();
      const records=Array.isArray(raw)?raw:(raw.projects||raw.publications||raw.items||[]);
      const matches=ids.map(id=>records.find(x=>String(x.id)===String(id))).filter(Boolean);
      if(!matches.length)return null;
      const box=el('section','pi-detail-section'); box.append(el('h4','',label));
      const ul=el('ul','pi-detail-list');
      matches.forEach(item=>{ const li=el('li'); li.textContent=text(item.title)||String(item.id); ul.append(li); });
      box.append(ul);
      const a=el('a','pi-detail-more',allLabel+' →'); a.href=`/${lang}/${page}/`; box.append(a);
      return box;
    } catch {return null;}
  }
  async function insert() {
    const card=root.querySelector('.member-card-pi');
    if(!card || card.querySelector('.pi-details'))return;
    const response=await fetch('/assets/data/pi-profile.json'); if(!response.ok)return;
    const data=await response.json(); if(data.memberId!=='yi-dou')return;
    const details=el('details','pi-details');
    details.append(el('summary','pi-details-summary',labels.more));
    const body=el('div','pi-details-body');
    [section(labels.education,data.education),section(labels.appointments,data.appointments),section(labels.awards,data.awards)].filter(Boolean).forEach(x=>body.append(x));
    if (Array.isArray(data.academicSocieties) && data.academicSocieties.length) {
      const box=el('section','pi-detail-section pi-societies-section');
      box.append(el('h4','',labels.societies));
      const list=el('ul','pi-detail-list pi-societies-list');
      data.academicSocieties.forEach(name => {
        if (typeof name === 'string' && name.trim()) list.append(el('li','',name.trim()));
      });
      if (list.children.length) { box.append(list); body.append(box); }
    }
    if (Array.isArray(data.teaching?.groups)) {
      const box=el('section','pi-detail-section pi-teaching-section');
      box.append(el('h4','',labels.teaching));
      data.teaching.groups.forEach(group => {
        if (!Array.isArray(group.courses) || !group.courses.length) return;
        const groupBox=el('div','pi-course-group');
        groupBox.append(el('h5','pi-course-group-title',text(group.label)));
        const ul=el('ul','pi-detail-list pi-course-list');
        group.courses.forEach(course => { if (typeof course === 'string' && course.trim()) ul.append(el('li','',course)); });
        groupBox.append(ul); box.append(groupBox);
      });
      if (box.querySelector('.pi-course-group')) body.append(box);
    } else if (text(data.teaching)) {
      const box=el('section','pi-detail-section');
      box.append(el('h4','',labels.teaching),el('p','',text(data.teaching)));
      body.append(box);
    }
    const projects=await selected(data,'selectedProjects','/assets/data/projects.json',labels.projects,labels.allProjects,'projects');
    const publications=await selected(data,'selectedPublications','/assets/data/publications.json',labels.publications,labels.allPublications,'publications');
    if(projects)body.append(projects);if(publications)body.append(publications);
    details.append(body);
    const content=card.querySelector('.member-content'); if(!content)return;
    const links=content.querySelector('.member-links');
    if(links)content.insertBefore(details,links);else content.append(details);
    observer.disconnect();
  }
  const observer=new MutationObserver(()=>{if(root.querySelector('.member-card-pi'))insert().catch(console.error);});
  observer.observe(root,{childList:true,subtree:true});
  if(root.querySelector('.member-card-pi'))insert().catch(console.error);
})();
