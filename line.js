const $=s=>document.querySelector(s)
const dialog=$('#lead')
const need=$('#need')
function explain(){
 const tips={
  audit:'Выберем цель для вашей рекламы и обсудим, сколько можно платить за обращение.',
  free:'За два рабочих дня проверим кампании и подготовим рекомендации.',
  launch:'Обсудим задачу, регионы и план запуска.',
  plan:'Обсудим задачи и предложим условия ведения рекламы.',
  analytics:'Обсудим, как связать данные Директа и Метрики с продажами в вашей CRM.',
  personal:'Уточним ваши задачи и подготовим персональное предложение.'
 }
 $('#info').textContent=tips[need.value]
}
need.onchange=explain
document.querySelectorAll('[data-brief]').forEach(btn=>btn.onclick=()=>{
 need.value=btn.dataset.brief
 explain()
 $('#comment').value=''
 extra=''
 dialog.showModal()
})
$('#close').onclick=()=>dialog.close()
$('#request').onsubmit=e=>{
 e.preventDefault()
 const topic={
  audit:'Хочу обсудить продвижение проекта.',
  free:'Хочу заказать бесплатный аудит рекламы.',
  launch:'Хочу запустить рекламу с нуля.',
  plan:'Хочу оставить заявку на ведение рекламы.',
  analytics:'Хочу настроить сквозную аналитику.',
  personal:'Хочу получить персональное предложение.'
 }[need.value]
 const region=$('#region').value.trim(),subject=$('#subject').value.trim()
 if(!subject){$('#subject').value='';$('#subject').reportValidity();return}
 const draft=['Здравствуйте, Ксения! '+topic,'Проект — '+subject,region?'Регион — '+region:'',$('#comment').value.trim(),extra]
 window.open('https://t.me/iig_kmitrofanova?text='+encodeURIComponent(draft.filter(Boolean).join('\n')),'_blank','noopener,noreferrer')
}


let extra=''
const questions={
 live:[
 ['Формы и звонки с рекламы попадают в отчёт?', 'Учёт обращений','Отправьте тестовую заявку и позвоните с рекламной страницы. Проверьте в Метрике и CRM, что видны оба обращения и источник каждого.','Сверьте число обращений в отчёте с CRM за неделю. Исключите повторные звонки и спам.'],
 ['Вы знаете, сколько можете платить за заявку?', 'Цена заявки','Умножьте доход с продажи после переменных затрат на долю заявок, которые покупают. Учтите и расходы на ведение рекламы.','Пересчитайте предельную цену заявки отдельно по товарам с разной маржой.'],
 ['За последний месяц вы проверяли, по каким фразам приходят люди?', 'Поисковые запросы','Откройте отчёт по запросам в Директе. Найдите фразы с расходом без целевых обращений. Исключите заведомо неподходящие запросы.','Сравните долю целевых обращений по брендовым и общим запросам.'],
 ['Объявление ведёт на страницу именно того товара или услуги, о которых в нём говорится?', 'Страница перехода','Откройте самые дорогие объявления с телефона. Проверьте, легко ли найти обещанное предложение, цену и способ связи.','Проверьте конверсию страниц на мобильных устройствах отдельно от компьютеров.'],
 ['В отчёте видно, какие заявки отдел продаж считает целевыми?', 'Качество заявок','Договоритесь с отделом продаж о признаках целевого обращения. Проставьте статусы в CRM и сравните стоимость целевой заявки по каналам.','Проверьте причины отказов в CRM и прослушайте несколько звонков по самым затратным кампаниям.'],
 ['Можно связать оплаченную сделку с конкретной кампанией?', 'Продажи','Сохраняйте метки и идентификатор перехода в CRM. Для начала сопоставьте последние десять сделок с источниками.','Сравните доход от оплаченных заказов с расходами по каждой кампании за полный цикл сделки.']
 ],
 start:[
 ['Вы выбрали один товар или услугу для первого запуска?', 'Первое предложение','Выберите предложение с понятной маржой, доступным запасом и быстрым ответом на заявку.','Запишите в одном предложении причину, по которой клиент выберет этот продукт.'],
 ['Знаете доход с одного заказа после переменных затрат?', 'Экономика заказа','Вычтите из среднего чека закупку, доставку и другие затраты на заказ. Это верхняя граница расходов на привлечение покупателя.','Посчитайте, сколько оплаченных заказов покроют тестовый бюджет и ведение.'],
 ['Известно, в каких регионах есть спрос?', 'Спрос','Сравните коммерческие запросы по регионам в Вордстате. Начните с города, где можете быстро выполнить заказ.','Разделите регионы с разной ценой доставки и сроками выполнения заказа.'],
 ['На сайте можно оставить заявку с телефона?', 'Посадочная страница','Добавьте на страницу конкретное предложение, условия, номер телефона и короткую форму. Проверьте её с телефона.','Откройте форму с мобильного интернета и проверьте, что после отправки понятно, когда ждать ответ.'],
 ['Настроен учёт обращений из рекламы?', 'Аналитика','До запуска настройте цели на успешную отправку формы и звонки. Проверьте передачу источника на тестовом обращении.','Отправьте тестовую заявку с метками кампании и найдите их в карточке обращения.'],
 ['Назначен человек, который будет отвечать на заявки?', 'Обработка заявок','Назначьте ответственного за обращения и согласуйте, что делать с пропущенными звонками.','Договоритесь, как сотрудник отметит в CRM причину отказа и сумму оплаты.']
 ]
}
const quiz=$('#quiz'), answers=$('#answers'), findings=$('#findings')
let branch,values,index,plan
function startQuiz(type){
 branch=type
 values=[]
 index=0
 if(!quiz.open)quiz.showModal()
 showStep()
}
document.querySelectorAll('[data-quiz]').forEach(btn=>btn.onclick=()=>startQuiz(btn.dataset.quiz))
function showStep(){
 const list=questions[branch]
 const done=index===list.length
 $('#back').style.visibility=index?'visible':'hidden'
 $('#counter').textContent=done?'Ваша проверка':(branch==='live'?'Кампания':'Запуск')+' · '+(index+1)+' из 6'
 $('#progress').value=index
 answers.replaceChildren()
 findings.hidden=!done
 if(done)finish(list)
 else{
   $('#qtitle').textContent=list[index][0]
   ;['Да','Нет','Пока не знаю'].forEach((label,k)=>{
     const btn=document.createElement('button')
     btn.textContent=label
     btn.setAttribute('aria-pressed',String(values[index]===k))
     btn.onclick=()=>{values[index]=k;index++;showStep()}
     answers.append(btn)
   })
 }
 quiz.scrollTop=0
 $('#qtitle').focus({preventScroll:true})
}
function finish(list){
 const ok=values.filter(x=>x===0).length
 $('#qtitle').textContent='Подтверждено '+ok+' из 6'
 $('#explain').textContent='По вашим ответам. '+(ok===6?'Базовые условия выполнены. Вот три проверки для следующего этапа.':'Сначала проверьте пункты, где ответили «Нет» или «Пока не знаю».')
 const priority=branch==='live'?[0,1,4,5,2,3]:[0,1,2,3,4,5]
 const chosen=[...priority.filter(i=>values[i]!==0),...priority.slice().reverse().filter(i=>values[i]===0)].slice(0,3)
 $('#actions').replaceChildren()
 plan=(branch==='live'?'Действующая реклама':'Новый запуск')+' · '+$('#qtitle').textContent
 chosen.forEach(i=>{
   const item=document.createElement('li')
   const title=document.createElement('strong')
   title.textContent=list[i][1]
   const advice=list[i][values[i]===0?3:2]
   item.append(title,document.createTextNode(advice))
   $('#actions').append(item)
   plan+='\n\n'+title.textContent+' — '+advice
 })
 $('#talk').firstChild.textContent=branch==='live'?'Запросить аудит ':'Обсудить запуск '
}
$('#back').onclick=()=>{if(index){index--;showStep()}}
$('#again').onclick=()=>startQuiz(branch)
$('#exit').onclick=()=>quiz.close()
$('#copyPlan').onclick=()=>{
 const link=document.createElement('a')
 const url=URL.createObjectURL(new Blob(['\ufeffIIG Agency\n'+plan],{type:'text/plain;charset=utf-8'}))
 link.href=url
 link.download='IIG-plan.txt'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(url),20000)
}
$('#talk').onclick=()=>{
 quiz.close()
 extra=plan
 need.value=branch==='live'?'audit':'launch'
 $('#comment').value=''
 explain()
 $('#info').textContent+=' В черновик сообщения войдут три рекомендации.'
 dialog.showModal()
}
need.addEventListener('change',()=>{extra=''})
document.querySelectorAll('dialog').forEach(el=>el.onclick=e=>{
 const b=el.getBoundingClientRect()
 if(e.target===el&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))el.close()
})

;(() => {
 const header = document.querySelector('.site-header')
 if (!header) return
 const toggle = header.querySelector('.nav-toggle')
 const mobile = window.matchMedia('(max-width: 800px)')
 const isOpen = () => toggle.getAttribute('aria-expanded') === 'true'
 function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
 }
 const targets = [...header.querySelectorAll('nav a[href^="#"]')].map(link => ({
  link, section: document.getElementById(link.hash === '#why' ? 'approach' : link.hash.slice(1))
 }))
 let current
 function syncBar() {
  const edge = header.getBoundingClientRect().bottom + 48
  const onLastScreen = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  let next = null
  for (const {link, section} of targets) {
   if (section.getBoundingClientRect().top <= edge || onLastScreen) next = link
  }
  header.classList.toggle('is-scrolled', window.scrollY > 6)
  if (next === current) return
  current?.removeAttribute('aria-current')
  current = next
  current?.setAttribute('aria-current', 'location')
 }
 toggle.addEventListener('click', () => setMenu(!isOpen()))
 document.addEventListener('click', e => {
  if (isOpen() && !toggle.contains(e.target)) setMenu(false)
 })
 document.addEventListener('focusin', e => {
  if (isOpen() && !header.contains(e.target)) setMenu(false)
 })
 document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && isOpen()) {
   setMenu(false)
   toggle.focus()
  }
 })
 mobile.addEventListener('change', () => setMenu(false))
 window.addEventListener('scroll', syncBar, {passive: true})
 window.addEventListener('pageshow', syncBar)
 window.addEventListener('resize', syncBar)
 syncBar()
 header.classList.add('is-ready')
})()

document.querySelectorAll('.carousel').forEach(section=>{
 const rail=section.querySelector('.rail')
 const toggle=section.querySelector('.show-more')
 const title=section.querySelector('h2')
 const [back,next]=section.querySelectorAll('.turns button')
 const count=rail.children.length
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const metrics=()=>{
  const style=getComputedStyle(rail)
  const rows=Number(style.getPropertyValue('--rows'))||1
  const gap=parseFloat(style.columnGap)
  const stride=rail.firstElementChild.getBoundingClientRect().width+gap
  const first=Math.round(rail.scrollLeft/stride)
  const size=Math.round((rail.clientWidth+gap)/stride)
  return {first,size,stride,last:Math.ceil(count/rows)-size}
 }
 let position=0
 function advance(dir){
  const {first,size,stride,last}=metrics()
  const target=dir>0?(first>=last?0:Math.min(last,(Math.floor(first/size)+1)*size)):(first<=0?last:Math.floor((first-1)/size)*size)
  rail.scrollTo({left:target*stride,behavior:reduce.matches?'instant':'smooth'})
 }
 back.onclick=()=>advance(-1)
 next.onclick=()=>advance(1)
 rail.addEventListener('keydown',e=>{
  if(section.classList.contains('expanded')||!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  advance(e.key==='ArrowRight'?1:-1)
 })
 if(!toggle)return
 const label=toggle.querySelector('span')
 const expandLabel=label.textContent
 function expand(open){
  if(open)position=metrics().first
  section.classList.toggle('expanded',open)
  toggle.setAttribute('aria-expanded',String(open))
  label.textContent=open?'Свернуть кейсы':expandLabel
  rail.tabIndex=open?-1:0
  if(!open)rail.scrollLeft=position*metrics().stride
  title.focus({preventScroll:true})
  section.scrollIntoView({block:'start',behavior:'instant'})
 }
 toggle.onclick=()=>expand(!section.classList.contains('expanded'))
 section.querySelector('.collapse-gallery').onclick=()=>expand(false)
})
