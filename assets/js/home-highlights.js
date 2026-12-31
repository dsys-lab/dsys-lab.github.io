/* Home highlights: uses existing shared project and publication data. */
(() => {
  'use strict';
  const featured = document.getElementById('home-featured-list');
  const publications = document.getElementById('home-publications-list');
  if (!featured || !publications) return;
  const lang = ['en','ja','zh'].includes(featured.dataset.lang) ? featured.dataset.lang : 'en';
  const local = value => typeof value === 'string' ? value : (value && (value[lang] || value.en)) || '';
  const el = (tag, cls, text) => { const x=document.createElement(tag); if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x; };
  const selectedIds = ['project-0002','project-0003','project-0004'];
  fetch('/assets/data/projects.json').then(r=>{if(!r.ok)throw Error('projects');return r.json();}).then(data=>{
    if(!Array.isArray(data.projects))throw Error('projects schema');
    selectedIds.map(id=>data.projects.find(p=>p.id===id)).filter(Boolean).forEach(p=>{
      const a=el('a','home-featured-card');a.href=`/${lang}/projects/`;
      a.append(el('h3','',local(p.title)),el('p','',local(p.summary)));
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
      article.append(el('p','home-publication-meta',`${(p.authors||[]).join(', ')} · ${p.venue||''} · ${p.year}`));
      publications.append(article);
    });
    if(!items.length)publications.closest('section').hidden=true;
  }).catch(e=>{console.error('Home publications:',e);publications.closest('section').hidden=true;});
})();
