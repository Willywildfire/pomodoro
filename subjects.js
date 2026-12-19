const school = (() => {
  const key='pomodoro_cozy_subjects_v1', $=id=>document.getElementById(id)
  const box=$('subjects'), page=box.querySelector('article'), pick=$('subjectPick'), toast=box.querySelector('output')
  const colors=['#ffb6bf','#90d3b4','#a3ccf0','#f5cd79','#c7b3ed','#ffa882','#80d7dc','#ddbda7']
  const states=['Pendent','A mitges','Dominat']
  const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
  const safe=url=>{try{return ['http:','https:'].includes(new URL(url).protocol)}catch{return false}}
  let db={items:[],selected:''}, current=null, archived=false, week=false, timeout
  function save(){
    try{localStorage.setItem(key,JSON.stringify(db))}
    catch{alert("No s'han pogut desar les assignatures. Exporta una còpia de seguretat.")}
  }
  function restore(data){
    if(!Array.isArray(data.items)||!data.items.every(s=>typeof s.name==='string' && typeof s.id==='string' &&
      Array.isArray(s.topics)&&s.topics.every(t=>typeof t.group==='string'&&typeof t.name==='string'&&states[t.state]) &&
      Array.isArray(s.links)&&s.links.every(l=>safe(l.url))&&Array.isArray(s.log)&&s.log.every(x=>Number.isFinite(x.time)&&Number.isFinite(x.min))))throw Error('Assignatures no vàlides')
    db=data
    refresh()
    save()
  }
  function refresh(){
    pick.replaceChildren(new Option('Sense assignatura',''))
    for(const s of db.items)if(!s.archived)pick.add(new Option(s.name,s.id))
    pick.add(new Option('＋ Nova assignatura','+'))
    pick.value=db.selected
    if(pick.selectedIndex<0) pick.selectedIndex=0
    pick.style.borderColor=colors[db.items.find(s=>s.id===pick.value)?.color]||'#e3d9c1'
  }
  function stamp(msg){
    toast.textContent='✿  '+msg
    clearTimeout(timeout)
    timeout=setTimeout(()=>toast.textContent='',3000)
  }
  function duration(n){return n<60?n+' min':Math.floor(n/60)+' h'+(n%60?' '+n%60+' min':'')}
  function stats(s,weekly=false){
    const start=new Date()
    start.setHours(0,0,0,0)
    start.setDate(start.getDate()-(start.getDay()+6)%7)
    const entries=weekly?s.log.filter(x=>x.time>=+start):s.log
    const min=entries.reduce((a,x)=>a+x.min,0), n=entries.length
    return {min,label:duration(min)+' · '+n+' pomodoro'+(n===1?'':'s')}
  }
  function credit(min,time){
    const s=db.items.find(x=>x.id===db.selected&&!x.archived)
    if(!s)return
    s.log.push({min:Number(min),time})
    save()
    if(box.open){
      if(!current && !$('newSubject'))list()
      else if(current===s) $('record').innerHTML=record(s)
      stamp(s.name+' · +'+min+' min')
    }
  }
  function exam(s){
    if(!s.date)return ''
    const now=new Date(), days=Math.round((Date.parse(s.date)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/86400000)
    const when=days===0?'avui':days===1?'demà':days>1?'en '+days+' dies':'ja ha passat'
    return '<small>◷ '+esc(s.event||'Examen')+' · '+when+'</small>'
  }
  function progress(s){
    const n=s.topics.length,k=s.topics.filter(t=>t.state===2).length
    return '<div class="track"><i style="width:'+100*k/(n||1)+'%"></i></div>'+k+' / '+n+' temes dominats'+(n&&n===k?'  🌸':'')
  }
  const action=(a,label,cls='')=>`<button type="button" class="${cls}" data-act="${a}" aria-label="${({edit:"Edita el tema",remove:"Elimina el tema",unlink:"Elimina l’enllaç"})[a]||esc(label.replace(/<[^>]*>/g," "))}">${label}</button>`
  function list(){
    current=null
    $('backList').hidden=true
    const items=db.items.filter(x=>!!x.archived===archived)
    const rows=items.map(s=>({...stats(s,week),s,c:colors[s.color]||colors[0]}))
    const total=rows.reduce((a,b)=>a+b.min,0)
    page.innerHTML=`
      <div class="row"><h1>Les meves assignatures</h1>${action('new','＋ Nova assignatura','primary')}</div>
      <section><div class="row"><h2>${duration(total)} d’estudi</h2><div class="switch">${action('total','Total',week?'':'on')}${action('week','Aquesta setmana',week?'on':'')}</div></div>
      <div class="track split">${rows.map(r=>`<i style="background:${r.c};width:${100*r.min/(total||1)}%" title="${esc(r.s.name)}"></i>`).join('')}</div>
      <div class="legend">${rows.filter(r=>r.min).map(r=>`<span><b style="color:${r.c}">●</b> ${esc(r.s.name)} · ${Math.round(100*r.min/total)}%</span>`).join('')||'Els blocs d’estudi completats apareixeran aquí.'}</div></section>
      <div class="row"><h2>${archived?'Arxivades':'En curs'} · ${items.length}</h2>${action('archiveView',archived?'Veure actives':'Arxivades ('+db.items.filter(x=>x.archived).length+')')}</div>
      <div class="cards">${rows.map(({s,c,label})=>`<button class="sheet" style="--tone:${c}" data-act="open" data-index="${db.items.indexOf(s)}">
      <strong><em>${esc(Array.from(s.name)[0])}</em>${esc(s.name)}</strong>
      ${label}${progress(s)}${exam(s)}</button>`).join('')}</div>
      ${items.length?'':archived?'<section>Encara no hi ha assignatures arxivades.</section>':`<section class="empty"><img src="icon-192.png?v=19" width="104" alt=""><h2>Què vols estudiar?</h2><p>Crea la primera assignatura per organitzar el temari i comptar els pomodoros.</p>${action('new','＋ Crea una assignatura','primary')}</section>`}`
  }
  function palette(i){
    return '<div class="palette">'+colors.map((c,j)=>`<label style="background:${c}"><input type="radio" name="color" value="${j}" aria-label="${['Rosa','Menta','Blau','Groc','Lila','Préssec','Turquesa','Sorra'][j]}" ${i===j?'checked':''}><span>✓</span></label>`).join('')+'</div>'
  }
  function create(){
    $('backList').hidden=false
    page.innerHTML=`<section><form id="newSubject"><h1>Nova assignatura</h1><label>Nom<input required pattern=".*\\S.*" maxlength="60" name="title" placeholder="Ex. Història de l’art"></label>Color${palette(db.items.length%colors.length)}<button class="primary">Crea i selecciona</button></form></section>`
    page.querySelector('input').focus()
  }
  function record(s){
    const {min,label}=stats(s), goal=Math.round(s.goal*60)
    return '<strong>'+label+'</strong><p>Aquesta setmana · '+stats(s,true).label+'</p>'+(goal?'<div class="track"><i style="width:'+Math.min(100,100*min/goal)+'%"></i></div>'+(goal<=min?'🌸 Objectiu assolit!':'Et falten '+duration(goal-min)):'')+exam(s)
  }
  function topics(s){
    const groups=new Set(s.topics.map(t=>t.group))
    $('groups').innerHTML=Array.from(groups,g=>`<option value="${esc(g)}"></option>`).join('')
    $('topics').innerHTML=progress(s)+Array.from(groups,g=>`<h3>${esc(g||'General')}</h3>`+s.topics.map((t,i)=>t.group!==g?'':`<div class="topic" data-i="${i}">${action('cycle',`<span>${esc(t.name)}</span><small>${['○','◐','✿'][t.state]} ${states[t.state]}</small>`,'level l'+t.state)}${action('edit','✎')}${action('remove','×')}</div>`).join('')).join('')
  }
  function detail(s){
    current=s
    $('backList').hidden=false
    const field=(k,title,attrs='')=>`<label>${title}<input data-field="${k}" value="${esc(s[k]||'')}" ${attrs}></label>`
    page.innerHTML=`<div class="row"><h1 id="subjectTitle">${esc(s.name)}</h1>${s.archived?'':action('study','▶ Estudiar això','primary')}</div>
    <div class="columns"><div>
    <section style="--tone:${colors[s.color]||colors[0]}" class="sheet"><div id="record">${record(s)}</div>
    ${field('goal','Objectiu total en hores','type="number" min="0" max="9999" step="0.25"')}
    <div class="pair">${field('event','Pròxima fita','placeholder="Examen" maxlength="60"')}${field('date','Data','type="date"')}</div></section>
    <section><h2>Temari</h2><p>Toca un tema per canviar-ne l’estat.</p><div id="topics"></div>
    <form id="addTopic"><input name="group" list="groups" placeholder="Grup (p. ex. Parcial 1)" maxlength="60"><datalist id="groups"></datalist>
    <input required name="title" placeholder="Nom del tema" maxlength="160"><button>＋ Afegeix tema</button></form></section></div>
    <div><section><label><h2>Què entra / Notes</h2><textarea rows="7" data-field="notes" placeholder="Temes, criteris d’avaluació, recordatoris…">${esc(s.notes||'')}</textarea></label></section>
    <section><h2>Enllaços ràpids</h2><div id="links"></div><form id="addLink"><input name="title" placeholder="Títol (opcional)" maxlength="80"><input name="url" required type="url" pattern="https?://.+" placeholder="https://…"><button>＋ Afegeix enllaç</button></form></section>
    <section>${field('name','Nom de l’assignatura','maxlength="60"')}${palette(s.color)}${action('archive',s.archived?'Recupera l’assignatura':'Arxiva l’assignatura')}</section></div></div>`
    topics(s)
    links(s)
  }
  function links(s){
    $('links').innerHTML=s.links.map((l,i)=>`<div class="topic" data-i="${i}"><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.name||l.url)} ↗</a>${action('unlink','×')}</div>`).join('')
  }
  page.oninput=e=>{
    const f=e.target,k=f.dataset.field
    if(!current)return
    if(f.name==='color'){
      current.color=Number(f.value)
      page.querySelector('.sheet').style.setProperty('--tone',colors[current.color])
    }else if(k){
      if(k==='name'){
        if(!f.value.trim())return
        $('subjectTitle').textContent=f.value
      }
      current[k]=k==='goal'?Math.max(0,Number(f.value)):f.value
      if(['goal','event','date'].includes(k))$('record').innerHTML=record(current)
    }else return
    save()
    if(k==='name'||f.name==='color')refresh()
  }
  page.onchange=e=>{if(e.target.dataset.field==='name')e.target.value=current.name}
  page.onsubmit=e=>{
    e.preventDefault()
    const form=e.target, data=new FormData(form), name=data.get('title').trim()
    if(form.id==='newSubject'&&name){
      const s={name,color:Number(data.get('color')),id:Date.now().toString(),topics:[],links:[],log:[]}
      db.items.push(s)
      db.selected=s.id
      archived=false
      refresh()
      detail(s)
    }else if(form.id==='addTopic'&&name){
      current.topics.push({name,group:data.get('group').trim(),state:0})
      topics(current)
      form.elements.title.value=''
      form.elements.title.focus()
    }else if(form.id==='addLink'&&safe(data.get('url'))){
      current.links.push({name,url:data.get('url')})
      links(current)
      form.reset()
    }
    save()
  }
  page.onclick=e=>{
    const b=e.target.closest('[data-act]')
    if(!b)return
    const s=current,i=Number(b.parentElement.dataset.i),t=s?.topics[i]
    switch(b.dataset.act){
      case 'new': create();break
      case 'open': detail(db.items[b.dataset.index]);box.scrollTop=0;break
      case 'week':case 'total':week=b.dataset.act==='week';list();break
      case 'archiveView':archived=!archived;list();break
      case 'study':db.selected=s.id;box.close();break
      case 'archive':
        s.archived=!s.archived
        if(db.selected===s.id)db.selected=''
        archived=false
        list()
        stamp(s.archived?'Assignatura arxivada':'Assignatura recuperada')
        break
      case 'cycle':
        t.state=(t.state+1)%3
        if(t.state===2)stamp('Tema dominat!')
        topics(s);break
      case 'edit':{
        const name=prompt('Nom del tema',t.name)?.trim()
        if(!name)return
        const group=prompt('Grup',t.group)
        if(group===null)return
        Object.assign(t,{name,group:group.trim()})
        topics(s);break
      }
      case 'remove':if(confirm('Vols eliminar «'+t.name+'»?'))s.topics.splice(i,1);topics(s);break
      case 'unlink':s.links.splice(i,1);links(s);break
    }
    save()
    refresh()
  }
  $('library').onclick=()=>{archived=false;list();box.showModal();box.scrollTop=0}
  $('mini').onclick=()=>box.close()
  $('backList').onclick=()=>{list();box.scrollTop=0}
  pick.onchange=()=>{
    if(pick.value==='+'){refresh();current=null;box.showModal();create();return}
    db.selected=pick.value
    save()
    refresh()
  }
  refresh()
  try{const raw=localStorage.getItem(key);if(raw)restore(JSON.parse(raw))}catch{alert("No s'han pogut llegir les assignatures.")}
  return {data:()=>db,restore,credit,clock(time,mode){$('mini').textContent='← '+(mode==='estudio'?'Estudi':'Descans')+' · '+time}}
})()

