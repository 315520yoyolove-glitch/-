const schedule = {
  Mon: [
    {time:'18:00 - 19:30', title:'入門基礎(Hip-Hop)', style:'Hip-Hop', teacher:'老師A'},
    {time:'19:40 - 21:00', title:'Popping 進階', style:'Popping', teacher:'老師B'}
  ],
  Tue: [
    {time:'18:30 - 20:00', title:'Jazz 動作語彙', style:'Jazz', teacher:'老師C'}
  ],
  Wed: [
    {time:'17:30 - 19:00', title:'Locking 基礎', style:'Locking', teacher:'老師D'}
  ],
  Thu: [
    {time:'19:00 - 21:00', title:'編舞工作坊', style:'Urban', teacher:'老師E'}
  ],
  Fri: [
    {time:'18:00 - 20:00', title:'綜合排練', style:'All', teacher:'社長'}
  ]
}

const genres = [
  {key:'Hip-Hop', desc:'節奏感強，重視 groove 與律動。建議穿著：寬鬆上衣、運動鞋。'},
  {key:'Jazz', desc:'線條與延展性為主，注重表情。建議穿著：貼身上衣、彈性褲。'},
  {key:'Popping', desc:'肌肉控制與節拍切分，視覺效果強。建議穿著：貼身手臂露出或短袖。'},
  {key:'Locking', desc:'誇張動作與節奏點，適合舞台表演。建議穿著：色彩鮮明的配件。'}
]

function $(s){return document.querySelector(s)}
function $all(s){return Array.from(document.querySelectorAll(s))}

function renderSchedule(day){
  const list = schedule[day]||[]
  const container = $('#daySchedule')
  container.innerHTML = ''
  if(!list.length){container.innerHTML='<p class="muted">今日無課程</p>';return}
  list.forEach(c=>{
    const card = document.createElement('div');card.className='class-card'
    card.innerHTML = `<div class="class-time">${c.time}</div><div class="class-title">${c.title}</div><div class="class-style">${c.style} • ${c.teacher}</div>`
    container.appendChild(card)
  })
}

function renderGenres(){
  const gWrap = $('#genres')
  gWrap.innerHTML=''
  genres.forEach(g=>{
    const btn = document.createElement('button');btn.className='genre';btn.textContent=g.key
    btn.addEventListener('click',()=>showGenre(g))
    gWrap.appendChild(btn)
  })
}

function showGenre(g){
  const d = $('#genreDetail')
  d.classList.remove('hidden')
  d.innerHTML = `<strong>${g.key}</strong><p>${g.desc}</p>`
}

function initDayTabs(){
  const buttons = $all('.day-btn')
  buttons.forEach(btn=>{
    btn.addEventListener('click',()=>{
      buttons.forEach(b=>b.classList.remove('active'))
      btn.classList.add('active')
      renderSchedule(btn.dataset.day)
    })
  })
  // default select today-like
  buttons[0].click()
}

function initTheme(){
  const toggle = $('#themeToggle')
  const current = localStorage.getItem('site-theme')
  if(current==='light') document.body.classList.add('light')
  toggle.addEventListener('click',()=>{
    document.body.classList.toggle('light')
    const isLight = document.body.classList.contains('light')
    localStorage.setItem('site-theme', isLight? 'light':'dark')
    toggle.textContent = isLight? '☀️':'🌙'
  })
}

document.addEventListener('DOMContentLoaded',()=>{
  initDayTabs()
  renderGenres()
  initTheme()
})
