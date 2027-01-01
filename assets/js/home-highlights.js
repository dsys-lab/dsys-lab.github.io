/* Home highlights: uses existing shared project and publication data. */
(() => {
  'use strict';
  const featured = document.getElementById('home-featured-list');
  const publications = document.getElementById('home-publications-list');
  if (!featured || !publications) return;
  const lang = ['en','ja','zh'].includes(featured.dataset.lang) ? featured.dataset.lang : 'en';
  const local = value => typeof value === 'string' ? value : (value && (value[lang] || value.en)) || '';
  const el = (tag, cls, text) => { const x=document.createElement(tag); if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x; };
  // Curated homepage labels. Full project details remain in projects.json.
  const highlights = [
    { id: 'project-0002', title: {en:'Urban Renewal & Building Decarbonization',ja:'都市更新と建築物の脱炭素化',zh:'城市更新与建筑脱碳'}, summary: {en:'Exploring how building-stock renewal and spatial planning can support low-carbon urban transitions.',ja:'建築ストックの更新と空間計画を通じた都市の低炭素化を探ります。',zh:'探索建筑存量更新与空间规划如何支持城市低碳转型。'} },
    { id: 'project-0003', title: {en:'Regional Heat & Energy Networks',ja:'地域熱・エネルギーネットワーク',zh:'区域热能与能源网络'}, summary: {en:'Designing spatially optimized networks that connect unused heat resources with regional demand.',ja:'未利用熱資源と地域の熱需要を結ぶネットワークの空間最適化を研究します。',zh:'设计连接未利用热资源与区域需求的空间优化网络。'} },
    { id: 'project-0004', title: {en:'Circular Automotive Batteries',ja:'車載電池の資源循環',zh:'车用动力电池资源循环'}, summary: {en:'Assessing battery material circularity through integrated modeling and sustainability evaluation.',ja:'統合モデリングと持続可能性評価によって車載電池の資源循環を検討します。',zh:'通过综合建模与可持续性评价分析动力电池材料循环。'} }
  ];
  const formatAuthors = authors => {
    if (!Array.isArray(authors) || !authors.length) return '';
    return authors.length > 2 ? `${authors[0]} et al.` : authors.join(', ');
  };
  fetch('/assets/data/projects.json').then(r=>{if(!r.ok)throw Error('projects');return r.json();}).then(data=>{
    if(!Array.isArray(data.projects))throw Error('projects schema');
    highlights.filter(h=>data.projects.some(p=>p.id===h.id)).forEach(h=>{
      const a=el('a','home-featured-card');a.href=`/${lang}/projects/`;
      a.append(el('h3','',local(h.title)),el('p','',local(h.summary)));
      featured.append(a);
    });
    if(!featured.children.length)featured.closest('section').hidden=true;
  }).catch(e=>{console.error('Home projects:',e);featured.closest('section').hidden=true;});
  fetch('/assets/data/publications.json').then(r=>{if(!r.ok)throw Error('publications');return r.json();}).then(data=>{
    if(!Array.isArray(data.publications))throw Error('publications schema');
    const items=data.publications.filter(p=>p.type==='journal-peer-reviewed' && p.peerReviewed===true && Number.isInteger(p.year) && p.title)
      .sort((a,b)=>b.year-a.year || String(b.id).localeCompare(String(a.id),undefined,{numeric:true})).slice(0,3);
    items.forEach(p=>{
      const article=el('article','home-publication-item');
      const h=el('h3');const link=el('a','',p.title);const target=p.doi||p.url;
      link.href=target || `/${lang}/publications/`;
      if(target){link.target='_blank';link.rel='noopener noreferrer';}
      h.append(link);article.append(h);
      article.append(el('p','home-publication-meta',`${formatAuthors(p.authors)} · ${p.venue||''} · ${p.year}`));
      publications.append(article);
    });
    if(!items.length)publications.closest('section').hidden=true;
  }).catch(e=>{console.error('Home publications:',e);publications.closest('section').hidden=true;});
})();
