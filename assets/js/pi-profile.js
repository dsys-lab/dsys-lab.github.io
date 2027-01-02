/* DSYS Lab: expandable PI profile, localized academic societies */
(() => {
  const lang = document.body.dataset.lang || document.documentElement.lang?.slice(0,2) || 'en';
  const L = ({en,ja,zh}) => ({en,ja,zh})[lang] || en;
  const labels = {
    education:L({en:'Education',ja:'学歴',zh:'教育经历'}),
    appointments:L({en:'Academic & Research Appointments',ja:'研究・職歴',zh:'学术与研究经历'}),
    awards:L({en:'Selected Awards',ja:'主な受賞歴',zh:'代表性获奖'}),
    societies:L({en:'Academic Societies & Professional Engagement',ja:'関連学会・学術活動',zh:'相关学会与学术活动'}),
    teaching:L({en:'Teaching & Mentoring',ja:'教育・研究指導',zh:'教学与指导'}),
    projects:L({en:'Selected Projects',ja:'主な研究プロジェクト',zh:'代表性研究项目'}),
    publications:L({en:'Selected Publications',ja:'主な研究業績',zh:'代表性学术成果'}),
    more:L({en:'More About the PI',ja:'PIの詳細を見る',zh:'了解研究室负责人'})
  };
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=String(text);return n;};
  const text=(item)=> typeof item==='string'?item:(item?.[lang]||item?.en||'');
  const section=(body,title,items,render)=>{
    if(!Array.isArray(items)||!items.length)return;
    const box=el('section','pi-detail-section');box.append(el('h4','',title));
    const ul=el('ul','pi-detail-list');items.forEach(item=>{const li=render(item);if(li)ul.append(li);});
    if(ul.children.length){box.append(ul);body.append(box);}
  };
  async function start(){
    const res=await fetch('/assets/data/pi-profile.json',{cache:'no-cache'});
    if(!res.ok)return;
    const data=await res.json();
    let installed=false;
    function install(){
      if(installed)return;
      const card=document.querySelector('.member-card-pi');
      if(!card)return;
      const content=card.querySelector('.member-content')||card;
      const details=el('details','pi-details');
      details.append(el('summary','',labels.more));
      const body=el('div','pi-details-body');
      details.append(body);
      const dated=item=>{const li=el('li');if(item.period)li.append(document.createTextNode(item.period+' · '));li.append(document.createTextNode(text(item)));return li;};
      section(body,labels.education,data.education,dated);
      section(body,labels.appointments,data.appointments,dated);
      section(body,labels.awards,data.awards,dated);
      section(body,labels.societies,data.academicSocieties,item=>{
        const name=text(item);if(!name)return null;
        const abbr=typeof item==='object'&&item.abbr?` (${item.abbr})`:'';
        return el('li','',name+abbr);
      });
      const teaching=data.teaching;
      if(Array.isArray(teaching?.groups)){
        const box=el('section','pi-detail-section pi-teaching-section');box.append(el('h4','',labels.teaching));
        teaching.groups.forEach(group=>{
          if(!Array.isArray(group.courses)||!group.courses.length)return;
          const g=el('div','pi-course-group');g.append(el('h5','pi-course-group-title',text(group.label)));
          const ul=el('ul','pi-detail-list pi-course-list');group.courses.forEach(course=>{if(text(course))ul.append(el('li','',text(course)));});
          g.append(ul);box.append(g);
        });
        if(box.querySelector('.pi-course-group'))body.append(box);
      }else if(text(teaching)){const box=el('section','pi-detail-section');box.append(el('h4','',labels.teaching),el('p','',text(teaching)));body.append(box);}
      const linked=(title,ids,path)=>section(body,title,ids,id=>{
        const li=el('li');const a=el('a','',String(id));a.href=`/${lang}/${path}/`;li.append(a);return li;
      });
      linked(labels.projects,data.selectedProjects,'projects');
      linked(labels.publications,data.selectedPublications,'publications');
      const links=content.querySelector('.member-links, .member-social-links, .member-external-links');
      if(links)links.before(details);else content.append(details);
      installed=true;
    }
    install();if(!installed){const obs=new MutationObserver(()=>{install();if(installed)obs.disconnect();});obs.observe(document.body,{childList:true,subtree:true});setTimeout(()=>obs.disconnect(),15000);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>start().catch(console.error));else start().catch(console.error);
})();
