(() => {
  'use strict';
  const root = document.getElementById('home-announcements');
  if (!root) return;
  const lang = ['en','ja','zh'].includes(root.dataset.lang) ? root.dataset.lang : 'en';
  const labels = {
    en: {heading:'Important Announcements', all:'All News'},
    ja: {heading:'重要なお知らせ', all:'ニュース一覧'},
    zh: {heading:'重要通知', all:'查看全部新闻'}
  }[lang];
  const parseDay = value => {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [y,m,d] = value.split('-').map(Number);
    const date = new Date(y,m-1,d);
    return date.getFullYear()===y && date.getMonth()===m-1 && date.getDate()===d ? date : null;
  };
  const local = value => typeof value === 'string' ? value : (value && (value[lang] || value.en)) || '';
  const today = new Date(); today.setHours(0,0,0,0);
  fetch('/assets/data/news.json')
    .then(r => { if (!r.ok) throw Error('News data unavailable'); return r.json(); })
    .then(data => {
      if (!Array.isArray(data.news)) return;
      const items = data.news.filter(item =>
        item && item.pin && item.pin.enabled === true && item.pin.homepage === true &&
        parseDay(item.pin.until) && parseDay(item.pin.until) >= today &&
        parseDay(item.date) && local(item.title)
      ).sort((a,b) => b.date.localeCompare(a.date)).slice(0,2);
      if (!items.length) return;
      const container = document.createElement('div'); container.className='container';
      const heading = document.createElement('h2'); heading.textContent=labels.heading;
      const list = document.createElement('ul'); list.className='home-announcements-list';
      items.forEach(item => {
        const li=document.createElement('li');
        const date=document.createElement('time'); date.dateTime=item.date; date.textContent=item.date;
        const link=document.createElement('a'); link.href=`/${lang}/news/`; link.textContent=local(item.title);
        li.append(date,link); list.appendChild(li);
      });
      const more=document.createElement('a'); more.className='home-announcements-more'; more.href=`/${lang}/news/`; more.textContent=labels.all+' →';
      container.append(heading,list,more); root.replaceChildren(container); root.hidden=false;
    })
    .catch(error => console.warn('Home announcements:',error));
})();
