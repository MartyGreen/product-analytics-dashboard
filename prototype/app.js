/* Product Analytics Dashboard — Prototype */

/* ── Scanline Bar Plugin (Figma DataGate style) ───── */
var scanlineBarPlugin = {
  id: 'scanlineBar',
  beforeDatasetDraw: function(chart, args) {
    var meta = args.meta;
    var ds = chart.data.datasets[args.index];
    if (!ds.scanline) return;
    args.cancelable = true;
    var ctx = chart.ctx;
    var yAxis = chart.scales.y;
    var stripeH = ds.scanlineStripe || 3.5;
    var gap = ds.scanlineGap || 0.5;
    var step = stripeH + gap;
    var markerW = ds.scanlineMarkerWidth || 4;

    meta.data.forEach(function(bar, i) {
      var x = bar.x;
      var w = bar.width || 28;
      var yTop = bar.y;
      var yBottom = yAxis.getPixelForValue(0);
      var barH = yBottom - yTop;
      if (barH <= 0) return;

      var baseColor = ds.scanlineColor || '#C8C8C8';
      if (Array.isArray(ds.scanlineColor)) baseColor = ds.scanlineColor[i] || '#C8C8C8';

      var markerColor = ds.scanlineMarker || '#191919';
      if (Array.isArray(ds.scanlineMarker)) markerColor = ds.scanlineMarker[i] || '#191919';

      /* stripes */
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - w / 2, yTop, w, barH);
      ctx.clip();

      var y = yTop;
      while (y < yBottom) {
        var sh = Math.min(stripeH, yBottom - y);
        ctx.fillStyle = baseColor;
        ctx.fillRect(x - w / 2, y, w, sh);
        y += step;
      }
      ctx.restore();

      /* centre marker line */
      ctx.save();
      ctx.fillStyle = markerColor;
      var mx = x - markerW / 2;
      ctx.fillRect(mx, yTop, markerW, barH);
      ctx.restore();
    });
    return false; /* skip default draw */
  }
};
Chart.register(scanlineBarPlugin);

/* ── Glossary / Tooltips ──────────────────────────── */
var GLOSSARY = {
  'DAU':{short:'Активных за день',full:'Daily Active Users — сколько уникальных людей зашли в продукт за один день. Это главный пульс продукта: растёт — значит людям нужен, падает — что-то пошло не так.'},
  'MAU':{short:'Активных за месяц',full:'Monthly Active Users — уникальные пользователи за 30 дней. Показывает общий размер живой аудитории.'},
  'Churn':{short:'Уход пользователей',full:'Churn Rate — какой процент пользователей перестал пользоваться продуктом за месяц. Больше 5% — повод для тревоги.'},
  'Retention':{short:'Возвращаемость',full:'Доля пользователей, которые вернулись через N дней после первого визита. Retention D1=42% значит: из 100 новичков 42 вернулись на следующий день. Главный показатель полезности продукта.'},
  'ARPU':{short:'Средний чек',full:'Average Revenue Per User — сколько денег в среднем приносит один пользователь за месяц. Выручка ÷ кол-во активных.'},
  'LTV':{short:'Ценность клиента',full:'Lifetime Value — сколько денег клиент принесёт за всё время. Формула: средний чек × маржа ÷ churn. Если LTV=$300, каждый клиент «стоит» $300.'},
  'CAC':{short:'Стоимость привлечения',full:'Customer Acquisition Cost — сколько стоит привлечь одного нового клиента. Правило: LTV должен быть минимум в 3 раза больше CAC.'},
  'LTV/CAC':{short:'Окупаемость',full:'Соотношение ценности клиента к стоимости привлечения. LTV/CAC=25x — каждый вложенный доллар возвращает 25. Меньше 3x — бизнес убыточный.'},
  'RICE':{short:'Метод приоритизации',full:'Reach × Impact × Confidence ÷ Effort. Чем выше скор — тем важнее фича. Помогает объективно сравнивать идеи вместо споров.'},
  'Конверсия':{short:'Доля действий',full:'Процент людей, которые выполнили целевое действие. Из 100 посетителей 8 купили — конверсия 8%. Каждый +1% = заметный рост выручки.'},
  'Воронка':{short:'Путь пользователя',full:'Шаги от первого визита до покупки. На каждом шаге часть уходит. Задача — найти и расширить узкие места.'},
  'MRR':{short:'Месячная выручка',full:'Monthly Recurring Revenue — регулярный ежемесячный доход от подписок. Главная метрика SaaS-бизнеса.'},
  'Маржа':{short:'Сколько остаётся',full:'Какой % от выручки остаётся после прямых расходов. Маржа 70% = из $100 выручки $70 — прибыль.'},
  'NPS':{short:'Лояльность',full:'Net Promoter Score — индекс лояльности клиентов. Хороший NPS > 50.'},
  'Guardrails':{short:'Ограничители',full:'«Красные линии», которые нельзя ухудшить при запуске фичи. Защищают от вреда.'},
  'Quick win':{short:'Быстрая победа',full:'Фича с высоким эффектом и маленькими затратами — идеальный кандидат для ближайшего спринта.'},
  'CustDev':{short:'Исследование клиентов',full:'Разговоры с реальными пользователями. 5 интервью за 2 дня могут сэкономить месяцы неправильной разработки.'},
  'Trade-off':{short:'Компромисс',full:'Улучшение одного ухудшает другое. Быстрее → больше багов. Качественнее → дольше. Важно выбирать осознанно.'},
  'Безубыточность':{short:'Точка окупаемости',full:'Количество клиентов, при котором доходы покрывают расходы. После этой точки — чистая прибыль.'},
  'JTBD':{short:'Задача клиента',full:'Jobs To Be Done — фокус на задаче, а не на функции. «Людям нужна не дрель, а дырка в стене».'},
  'Adoption':{short:'Начали пользоваться',full:'Какой % пользователей начал использовать новую функцию. 15% за месяц — хорошо. <5% — фича не нужна или её не нашли.'},
  'Фича-флаг':{short:'Включение по частям',full:'Механизм включения функции для части пользователей (напр. 10%). Если что-то не так — выключаешь одной кнопкой.'},
  'Payback':{short:'Срок окупаемости',full:'За сколько месяцев вернутся деньги на привлечение клиента. Payback=2мес — на 3-й месяц чистая прибыль.'},
  'Cost of Delay':{short:'Цена промедления',full:'Сколько денег и пользователей теряется каждую неделю, пока фича не реализована. Лучший аргумент для приоритизации, когда все фичи «срочные».'},
  'Pre-Mortem':{short:'Предсмертный анализ',full:'Мысленный эксперимент: представляем, что фича провалилась через 3 месяца и ищем наиболее вероятные причины. Развивает критическое мышление и помогает заранее закрыть риски.'}
};

function tip(term){
  var g=GLOSSARY[term]; if(!g) return '';
  return ' <span class="tip-trigger" data-term="'+term+'">ℹ️</span>';
}
function tipWrap(term,text){
  var g=GLOSSARY[term]; if(!g) return text;
  return '<span class="tip-inline" data-term="'+term+'">'+text+' <span class="tip-icon">ℹ️</span></span>';
}

document.addEventListener('mouseover',function(e){
  var tr=e.target.closest('[data-term]'); if(!tr) return;
  var existing=document.querySelector('.tip-popup'); if(existing) existing.remove();
  var term=tr.getAttribute('data-term'),g=GLOSSARY[term]; if(!g) return;
  var pop=document.createElement('div'); pop.className='tip-popup';
  pop.innerHTML='<div class="tip-title">'+term+'</div><div class="tip-short">'+g.short+'</div><div class="tip-full">'+g.full+'</div>';
  document.body.appendChild(pop);
  var r=tr.getBoundingClientRect();
  pop.style.left=Math.min(r.left,window.innerWidth-340)+'px';
  pop.style.top=(r.bottom+8)+'px';
  tr._tipPop=pop;
});
document.addEventListener('mouseout',function(e){
  var tr=e.target.closest('[data-term]');
  if(tr&&tr._tipPop){tr._tipPop.remove();tr._tipPop=null;}
});
var DAYS_30 = Array.from({length:30},function(_,i){
  var d=new Date(); d.setDate(d.getDate()-29+i);
  return d.toLocaleDateString('ru',{day:'numeric',month:'short'});
});
function randArr(b,v,n){n=n||30;return Array.from({length:n},function(){return Math.round(b+((Math.random()-0.4)*v));});}
var DATA = {
  alpha:{dau:randArr(12400,1200),mau:89200,revenue:142500,arpu:22,retention:[100,42,38,35,31,28,25],
    funnel:{steps:['Визит','Регистрация','Активация','Покупка','Повтор'],vals:[100,35,22,8,3.2]},cac:12,churn:5,margin:68,
    releases:[
      {day:5,  key:'ALPHA-342',  name:'Новый онбординг',         type:'feature'},
      {day:12, key:'ALPHA-389',  name:'Пуш-уведомления',         type:'feature'},
      {day:18, key:'ALPHA-401',  name:'Исправлен баг оплаты',    type:'bugfix'},
      {day:24, key:'ALPHA-415',  name:'Редизайн профиля',        type:'feature'}
    ]},
  beta:{dau:randArr(8100,900),mau:61400,revenue:98700,arpu:18,retention:[100,38,33,29,25,22,19],
    funnel:{steps:['Визит','Регистрация','Активация','Покупка','Повтор'],vals:[100,28,16,5,1.8]},cac:15,churn:7,margin:62,
    releases:[
      {day:3,  key:'BETA-128',   name:'Быстрая регистрация',     type:'feature'},
      {day:10, key:'BETA-145',   name:'Интеграция с Telegram',   type:'feature'},
      {day:20, key:'BETA-162',   name:'Оптимизация загрузки',    type:'improvement'},
      {day:27, key:'BETA-170',   name:'Программа лояльности',    type:'feature'}
    ]},
  gamma:{dau:randArr(15800,1800),mau:112000,revenue:210300,arpu:28,retention:[100,48,44,40,37,34,31],
    funnel:{steps:['Визит','Регистрация','Активация','Покупка','Повтор'],vals:[100,40,28,12,5.1]},cac:10,churn:4,margin:72,
    releases:[
      {day:4,  key:'GAMMA-501',  name:'AI-рекомендации',         type:'feature'},
      {day:9,  key:'GAMMA-518',  name:'Мобильное приложение v2', type:'feature'},
      {day:15, key:'GAMMA-530',  name:'Исправлен поиск',         type:'bugfix'},
      {day:22, key:'GAMMA-542',  name:'Подписки и тарифы',       type:'feature'},
      {day:28, key:'GAMMA-558',  name:'Аналитика для клиентов',  type:'feature'}
    ]}
};
var METRICS_CATALOG = [
  {name:'Активных сегодня',desc:'Сколько людей заходили сегодня',cat:'Вовлечённость',val:'12 450',chg:'+3.2%',up:true},
  {name:'Активных за неделю',desc:'Уникальные пользователи за 7 дней',cat:'Вовлечённость',val:'34 200',chg:'+2.1%',up:true},
  {name:'Активных за месяц',desc:'Уникальные пользователи за 30 дней',cat:'Вовлечённость',val:'89 200',chg:'+1.8%',up:true},
  {name:'Время в продукте',desc:'Сколько минут в среднем проводят за сессию',cat:'Вовлечённость',val:'4м 32с',chg:'+5.4%',up:true},
  {name:'Вернулись на 2-й день',desc:'Доля тех, кто пришёл снова на следующий день',cat:'Возвраты',val:'42%',chg:'-1.2%',up:false},
  {name:'Вернулись через неделю',desc:'Доля тех, кто вернулся через 7 дней',cat:'Возвраты',val:'28%',chg:'+0.5%',up:true},
  {name:'Выручка за месяц',desc:'Регулярный доход за последний месяц',cat:'Деньги',val:'$142 500',chg:'+5.1%',up:true},
  {name:'Средний чек',desc:'Сколько в среднем приносит один пользователь',cat:'Деньги',val:'$22',chg:'+2.3%',up:true},
  {name:'Ценность клиента',desc:'Сколько клиент принесёт за всё время',cat:'Деньги',val:'$298',chg:'+4.1%',up:true},
  {name:'Стоимость привлечения',desc:'Сколько стоит привлечь одного нового клиента',cat:'Экономика',val:'$12',chg:'-3.0%',up:true},
  {name:'Окупаемость привлечения',desc:'Во сколько раз клиент ценнее, чем стоит привлечь',cat:'Экономика',val:'24.8x',chg:'+7.2%',up:true},
  {name:'Уход пользователей',desc:'Доля ушедших за месяц',cat:'Возвраты',val:'5%',chg:'+0.3%',up:false},
  {name:'Конверсия в покупку',desc:'Из всех посетителей — сколько купили',cat:'Воронка',val:'8%',chg:'+1.1%',up:true},
  {name:'Активация',desc:'Из зарегистрированных — сколько начали пользоваться',cat:'Воронка',val:'62.8%',chg:'+2.4%',up:true}
];
var charts = {};
var currentTeam = 'alpha';
var titles = {onboarding:'Huginn — AI-аналитика для продуктовых команд',dashboard:'Обзор',explorer:'Каталог метрик',modeling:'Экономика продукта',
  funnel:'Симулятор воронки',compare:'Сравнение команд',chat:'AI-помощник',feature:'Оценка фичи',glossary:'Словарь терминов'};

document.getElementById('sideNav').addEventListener('click', function(e){
  var btn=e.target.closest('button'); if(!btn)return; showPage(btn.dataset.page,btn);
});
document.getElementById('teamSelector').addEventListener('change', function(e){
  currentTeam=['alpha','beta','gamma'][e.target.selectedIndex];
  var a=document.querySelector('#sideNav button.active'); if(a)showPage(a.dataset.page,a);
});
document.getElementById('periodSelect').addEventListener('change', function(){
  var a=document.querySelector('#sideNav button.active'); if(a)showPage(a.dataset.page,a);
});

function showPage(page,btn){
  if(btn){document.querySelectorAll('#sideNav button').forEach(function(b){b.classList.remove('active');});btn.classList.add('active');}
  else{document.querySelectorAll('#sideNav button').forEach(function(b){b.classList.toggle('active',b.dataset.page===page);});}
  document.getElementById('pageTitle').textContent=titles[page]||page;
  Object.values(charts).forEach(function(c){c.destroy();}); charts={};
  var el=document.getElementById('content');
  var r={onboarding:renderOnboarding,dashboard:renderDashboard,explorer:renderExplorer,modeling:renderModeling,funnel:renderFunnel,compare:renderCompare,chat:renderChat,feature:renderFeature,glossary:renderGlossary};
  (r[page]||r.dashboard)(el);
}

function releaseAnnotations(releases){
  if(!releases||!releases.length)return {};
  var anns={};
  releases.forEach(function(r,i){
    var col=r.type==='bugfix'?'#D84D4D':r.type==='improvement'?'#3F9180':'#835DE1';
    anns['rel'+i]={type:'line',xMin:r.day-1,xMax:r.day-1,
      borderColor:col,borderWidth:1.5,borderDash:[4,3],
      label:{display:true,content:r.name,position:'start',backgroundColor:col,color:'#fff',
        font:{size:9,weight:'600'},padding:{x:5,y:2},borderRadius:4,yAdjust:-4-((i%3)*16)}};
  });
  return anns;
}

function chartOpts(releases){
  var opts={responsive:true,maintainAspectRatio:false,
    scales:{x:{grid:{display:false},ticks:{font:{size:10},maxTicksLimit:10}},y:{grid:{display:false},ticks:{font:{size:10},color:'#949494'}}},
    plugins:{legend:{labels:{font:{size:11}}}}};
  if(releases&&releases.length){
    opts.plugins.annotation={annotations:releaseAnnotations(releases)};
  }
  return opts;
}

function chartOptsTarget(releases,targetVal,targetLabel){
  var opts=chartOpts(releases);
  if(!opts.plugins.annotation) opts.plugins.annotation={annotations:{}};
  opts.plugins.annotation.annotations.target={
    type:'line',yMin:targetVal,yMax:targetVal,
    borderColor:'#9A7811',borderWidth:1.5,borderDash:[6,4],
    label:{display:true,content:targetLabel+' '+Math.round(targetVal).toLocaleString(),
      position:'end',backgroundColor:'#9A7811',color:'#fff',
      font:{size:9,weight:'600'},padding:{x:6,y:2},borderRadius:4}
  };
  return opts;
}

function kpiCard(label,value,change,inverse,sparkData,link){
  var up=inverse?(parseFloat(change)<0):(parseFloat(change)>=0);
  var ar=parseFloat(change)>=0?'↑':'↓';
  var spark='';
  if(sparkData&&sparkData.length){
    var mn=Math.min.apply(null,sparkData),mx=Math.max.apply(null,sparkData);
    var pts=sparkData.map(function(v,i){var x=i/(sparkData.length-1)*100;var y=100-((v-mn)/(mx-mn||1)*100);return x+','+y;}).join(' ');
    spark='<svg class="sparkline" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline fill="none" stroke="'+(up?'var(--success)':'var(--error)')+'" stroke-width="2" points="'+pts+'"/></svg>';
  }
  var onclick=link?' onclick="showPage(\''+link+'\',null)" style="cursor:pointer"':'';
  return '<div class="kpi-card"'+onclick+'><div class="label">'+label+'</div><div class="kpi-main"><div class="value">'+value+'</div>'+spark+'</div><div class="change '+(up?'up':'down')+'">'+ar+' '+Math.abs(parseFloat(change))+'% <span class="vs">vs пред. период</span></div></div>';
}

function rc(l,v,c){return '<div class="result-card '+c+'"><div class="rlabel">'+l+'</div><div class="rvalue">'+v+'</div></div>';}

function renderFunnelVis(id,f){
  var el=document.getElementById(id),h='';
  for(var i=0;i<f.steps.length;i++){
    var hh=f.vals[i]/100*140;
    h+='<div class="funnel-step"><div class="funnel-pct">'+f.vals[i]+'%</div><div class="funnel-bar" style="height:'+hh+'px;opacity:'+(1-i*0.15)+'"></div><div class="funnel-label">'+f.steps[i]+'</div></div>';
    if(i<f.steps.length-1)h+='<div style="align-self:center;color:#949494;margin-bottom:30px">→</div>';
  }
  el.innerHTML=h;
}

function slider(id,label,val,min,max,step){
  return '<div class="param-group"><label>'+label+' <span>'+val+'</span></label><input type="range" id="'+id+'" value="'+val+'" min="'+min+'" max="'+max+'" step="'+step+'"></div>';
}


function getPeriodDays(){
  var sel=document.getElementById('periodSelect');
  if(!sel) return 30;
  var v=sel.selectedIndex;
  return v===0?7:v===1?30:v===2?90:30;
}

function renderDashboard(el){
  var pd=getPeriodDays();
  var t=DATA[currentTeam];
  var dauFull=t.dau; if(pd<30) dauFull=t.dau.slice(-pd); else if(pd>30) dauFull=randArr(t.dau[0],1200,pd);
  var dayLabels=Array.from({length:dauFull.length},function(_,i){
    var d=new Date(); d.setDate(d.getDate()-(dauFull.length-1)+i);
    return d.toLocaleDateString('ru',{day:'numeric',month:'short'});
  });
  var dl=dauFull[dauFull.length-1],dp=dauFull[Math.max(0,dauFull.length-8)],dc=((dl-dp)/dp*100).toFixed(1);
  var dauSpark=t.dau.slice(-14),revSpark=randArr(t.revenue/30,t.revenue/30*0.1,14),churnSpark=randArr(t.churn,1,14);
  /* Alerts */
  var alerts=[];
  var retD7=t.retention[2];
  if(retD7<30) alerts.push({type:'warn',text:'Retention D7 снизился до '+retD7+'% — ниже нормы (30%). Возможно, новые пользователи не находят ценность.',link:'funnel'});
  if(parseFloat(dc)<0) alerts.push({type:'bad',text:'Активные пользователи падают: '+dc+'% за неделю. Проверь, не было ли сбоев после последнего релиза.',link:'compare'});
  if(t.churn>=6) alerts.push({type:'warn',text:'Уход пользователей '+t.churn+'% — выше здорового уровня (5%). Это стоит '+Math.round(t.mau*t.churn/100*t.arpu)+'$/мес потерянной выручки.',link:'modeling'});
  var lastRel=t.releases[t.releases.length-1]; var relDay=lastRel?lastRel.day:0;
  if(relDay>=25){
    var dauBefore=t.dau[relDay-3]||t.dau[20],dauAfter=t.dau[relDay+1]||t.dau[27],relDelta=((dauAfter-dauBefore)/dauBefore*100).toFixed(1);
    if(parseFloat(relDelta)>3) alerts.push({type:'good',text:'После «'+lastRel.name+'» активность выросла на '+relDelta+'%. Похоже, зашло!',link:'dashboard'});
    else if(parseFloat(relDelta)<-2) alerts.push({type:'warn',text:'После «'+lastRel.name+'» активность просела на '+Math.abs(relDelta)+'%. Стоит разобраться.',link:'dashboard'});
  }
  if(alerts.length===0) alerts.push({type:'good',text:'Всё в порядке — метрики в пределах нормы. Так держать!',link:'dashboard'});
  var alertsHTML='<div class="alerts-block">';
  alerts.forEach(function(a){
    alertsHTML+='<div class="alert-card '+a.type+'" onclick="showPage(\''+a.link+'\',null)"><div class="alert-icon">'+(a.type==='bad'?'🚨':a.type==='warn'?'⚠️':'✅')+'</div><div class="alert-text">'+a.text+'</div><div class="alert-arrow">→</div></div>';
  });
  alertsHTML+='</div>';
  el.innerHTML=alertsHTML+'<div class="kpi-row">'+
    kpiCard(tipWrap('DAU','Активных сегодня'),dl.toLocaleString('ru'),dc,false,dauSpark,'explorer')+
    kpiCard(tipWrap('MAU','Активных за месяц'),t.mau.toLocaleString('ru'),'+1.8',false,null,'explorer')+
    kpiCard(tipWrap('MRR','Выручка'),'$'+t.revenue.toLocaleString('en'),'+5.1',false,revSpark,'modeling')+
    kpiCard(tipWrap('ARPU','Средний чек'),'$'+t.arpu,'+2.3',false,null,'modeling')+
    kpiCard(tipWrap('Churn','Уходят'),t.churn+'%','+0.3',true,churnSpark,'funnel')+
    '</div>'+
    '<div class="chart-grid"><div class="chart-widget"><h3>'+tipWrap('DAU','Активные пользователи за месяц')+'</h3><canvas id="cDAU"></canvas><div class="release-legend" id="relLegend"></div></div>'+
    '<div class="chart-widget"><h3>'+tipWrap('Retention','Возвращаемость по дням')+'</h3><canvas id="cRet"></canvas></div>'+
    '<div class="chart-widget chart-full"><h3>'+tipWrap('Воронка','Путь пользователя: от визита до повторной покупки')+'</h3><div class="funnel-vis" id="funnelVis"></div></div>'+
    '<div class="chart-widget"><h3>'+tipWrap('MRR','Динамика выручки')+'</h3><canvas id="cRev"></canvas></div>'+
    '<div class="chart-widget"><h3>Новые пользователи</h3><canvas id="cNew"></canvas></div></div>';
  charts.dau=new Chart(document.getElementById('cDAU'),{type:'line',data:{labels:dayLabels,datasets:[{label:'Активных',data:dauFull,borderColor:'#835DE1',backgroundColor:'rgba(131,93,225,.08)',fill:true,tension:.3,pointRadius:1}]},options:chartOptsTarget(t.releases,dl*1.15,'Цель Q1')});
  var rl=document.getElementById('relLegend');
  if(rl&&t.releases){
    var lh='<div class="release-legend-title">Релизы на графике:</div>';
    t.releases.forEach(function(r){
      var col=r.type==='bugfix'?'#D84D4D':r.type==='improvement'?'#3F9180':'#835DE1';
      var typeLabel=r.type==='bugfix'?'Баг-фикс':r.type==='improvement'?'Улучшение':'Фича';
      lh+='<div class="release-legend-item"><span class="release-dot" style="background:'+col+'"></span><span class="release-key">'+r.key+'</span>'+r.name+' <span class="release-type">('+typeLabel+')</span></div>';
    });
    rl.innerHTML=lh;
  }
  charts.ret=new Chart(document.getElementById('cRet'),{type:'bar',data:{labels:['Старт','День 1','День 7','День 14','День 21','День 28','День 35'],datasets:[{label:'Вернулись (%)',data:t.retention,scanline:true,scanlineColor:t.retention.map(function(v){return v>30?'rgba(131,93,225,.18)':v>20?'rgba(165,123,236,.15)':'rgba(216,77,77,.18)';}),scanlineMarker:t.retention.map(function(v){return v>30?'#835DE1':v>20?'#A57BEC':'#D84D4D';}),backgroundColor:'transparent',borderWidth:0}]},options:Object.assign({},chartOpts(),{plugins:{legend:{display:false}}})});
  renderFunnelVis('funnelVis',t.funnel);
  charts.rev=new Chart(document.getElementById('cRev'),{type:'line',data:{labels:dayLabels,datasets:[{label:'Выручка/день',data:randArr(t.revenue/30,t.revenue/30*0.1,dauFull.length),borderColor:'#3F9180',backgroundColor:'rgba(63,145,128,.08)',fill:true,tension:.3,pointRadius:1}]},options:chartOptsTarget(t.releases,t.revenue/30*1.1,'Цель')});
  charts.newu=new Chart(document.getElementById('cNew'),{type:'bar',data:{labels:dayLabels,datasets:[{label:'Новых',data:randArr(420,80,dauFull.length),scanline:true,scanlineColor:'rgba(131,93,225,.15)',scanlineMarker:'#A57BEC',backgroundColor:'transparent',borderWidth:0}]},options:Object.assign({},chartOpts(),{plugins:{legend:{display:false}}})});
}

function renderExplorer(el){
  var cats=[];METRICS_CATALOG.forEach(function(m){if(cats.indexOf(m.cat)===-1)cats.push(m.cat);});
  var btns=cats.map(function(c){return '<button class="mi-tag" style="cursor:pointer;padding:4px 10px;font-size:12px" onclick="filterMetrics(\''+c+'\')">'+c+'</button>';}).join('');
  el.innerHTML='<div style="margin-bottom:14px;display:flex;gap:8px;flex-wrap:wrap"><input type="text" placeholder="Поиск метрики..." id="metricSearch" style="padding:6px 12px;border:1px solid #E1E1E1;border-radius:8px;font-size:13px;width:260px">'+btns+'<button class="mi-tag" style="cursor:pointer;padding:4px 10px;font-size:12px;background:#191919;color:#fff" onclick="filterMetrics(\'\')">Все</button></div><div class="metric-list" id="metricList"></div>';
  renderMetricList('');
  document.getElementById('metricSearch').addEventListener('input',function(e){renderMetricList(e.target.value);});
}

function filterMetrics(cat){renderMetricList('',cat);}

function renderMetricList(q,cat){
  var list=document.getElementById('metricList');if(!list)return;cat=cat||'';var h='';
  METRICS_CATALOG.forEach(function(m){
    if((!q||m.name.toLowerCase().indexOf(q.toLowerCase())!==-1||m.desc.toLowerCase().indexOf(q.toLowerCase())!==-1)&&(!cat||m.cat===cat)){
      h+='<div class="metric-item"><div><span class="mi-tag">'+m.cat+'</span></div><div class="mi-name">'+m.name+'</div><div class="mi-desc">'+m.desc+'</div><div class="mi-val">'+m.val+' <span class="mi-change '+(m.up?'up':'down')+'">'+m.chg+'</span></div></div>';
    }
  });
  list.innerHTML=h;
}


function renderModeling(el){
  var t=DATA[currentTeam];
  el.innerHTML='<div class="model-layout"><div class="panel"><div class="section-title">Настройки</div>'+slider('mARPU',tipWrap('ARPU','Средний чек ($)'),t.arpu,5,60,1)+slider('mCAC',tipWrap('CAC','Стоимость привлечения ($)'),t.cac,3,50,1)+slider('mChurn',tipWrap('Churn','Уходят за месяц (%)'),t.churn,1,20,0.5)+slider('mMargin',tipWrap('Маржа','Маржа (%)'),t.margin,30,90,1)+slider('mFixed','Постоянные расходы ($K/мес)',50,10,200,5)+'<div style="margin-top:12px;font-size:11px;color:#949494">Двигай ползунки — результат пересчитывается сразу</div></div><div class="panel"><div class="section-title">Результат</div><div id="modelVerdict"></div><div class="result-cards" id="modelCards"></div><div class="chart-widget" style="border:none;padding:0"><h3>'+tipWrap('Churn','Как меняется окупаемость при разном уровне ухода')+'</h3><canvas id="cSens" style="max-height:220px"></canvas></div><div class="chart-widget" style="border:none;padding:0;margin-top:16px"><h3>'+tipWrap('Payback','Когда окупится привлечение клиента')+'</h3><canvas id="cPay" style="max-height:180px"></canvas></div></div></div>';
  document.querySelectorAll('.model-layout input[type=range]').forEach(function(inp){
    inp.addEventListener('input',function(){inp.closest('.param-group').querySelector('span').textContent=inp.value;recalcModel();});
  });
  recalcModel();
}

function recalcModel(){
  var gv=function(id){return parseFloat(document.getElementById(id).value);};
  var arpu=gv('mARPU'),cac=gv('mCAC'),churn=gv('mChurn')/100,margin=gv('mMargin')/100,fk=gv('mFixed')*1000;
  var ltv=arpu*margin/churn,ratio=ltv/cac,payback=cac/(arpu*margin),be=Math.ceil(fk/(arpu*margin-cac*churn));
  var cls=ratio>=3?'good':ratio>=1.5?'warn':'bad';
  var msg={good:'✅ Отлично! Привлечение клиентов окупается с запасом',warn:'⚠️ На грани — стоит снизить расходы на привлечение',bad:'🚨 Не окупается — нужно менять подход'};
  document.getElementById('modelVerdict').innerHTML='<div class="verdict '+cls+'">'+msg[cls]+' (в '+ratio.toFixed(1)+' раз)</div>';
  document.getElementById('modelCards').innerHTML=rc(tipWrap('LTV','Ценность клиента'),'$'+ltv.toFixed(0),cls)+rc(tipWrap('LTV/CAC','Окупаемость привлечения'),'в '+ratio.toFixed(1)+' раз',cls)+rc(tipWrap('Payback','Когда вернётся'),payback.toFixed(1)+' мес',payback<6?'good':payback<12?'warn':'bad')+rc(tipWrap('Безубыточность','Безубыточность'),be>0?be+' клиентов':'∞',be>0&&be<10000?'good':'warn');
  if(charts.sens)charts.sens.destroy();
  var cr=[2,3,4,5,6,7,8,10,12,15],lc=cr.map(function(c){return arpu*margin/(c/100)/cac;});
  charts.sens=new Chart(document.getElementById('cSens'),{type:'line',data:{labels:cr.map(function(c){return c+'%';}),datasets:[{label:'Окупаемость',data:lc,borderColor:'#835DE1',tension:.3,pointRadius:3},{label:'Минимум для здоровья (3x)',data:cr.map(function(){return 3;}),borderColor:'#D84D4D',borderDash:[5,5],pointRadius:0}]},options:chartOpts()});
  if(charts.payb)charts.payb.destroy();
  var mo=Array.from({length:18},function(_,i){return i+1;}),cv=mo.map(function(m){return m*arpu*margin;});
  charts.payb=new Chart(document.getElementById('cPay'),{type:'bar',data:{labels:mo.map(function(m){return 'Мес '+m;}),datasets:[{data:cv,scanline:true,scanlineColor:cv.map(function(v){return v>=cac?'rgba(63,145,128,.15)':'rgba(131,93,225,.15)';}),scanlineMarker:cv.map(function(v){return v>=cac?'#3F9180':'#A57BEC';}),backgroundColor:'transparent',borderWidth:0}]},options:Object.assign({},chartOpts(),{plugins:{legend:{display:false}}})});
}


function renderFunnel(el){
  var t=DATA[currentTeam],steps=t.funnel.steps,bv=t.funnel.vals.slice(),sh='';
  for(var i=1;i<steps.length;i++){
    sh+='<div class="fs-step"><div class="step-name">'+steps[i-1]+' → '+steps[i]+'</div>';
    sh+='<div class="param-group"><label>Конверсия <span>'+bv[i]+'%</span></label>';
    sh+='<input type="range" class="fConv" data-idx="'+i+'" value="'+bv[i]+'" min="0.5" max="'+Math.min(bv[i]*3,100)+'" step="0.5"></div></div>';
  }
  el.innerHTML='<div class="funnel-sim-layout"><div class="panel"><div class="section-title">Настройки воронки</div><div class="param-group"><label>Посетителей в день <span>1000</span></label><input type="range" id="fTraffic" value="1000" min="100" max="10000" step="100"></div>'+sh+'<div style="font-size:11px;color:#949494;margin-top:8px">Меняй проценты — смотри, как это повлияет на деньги</div></div><div class="panel"><div class="section-title">Прогноз</div><div class="result-cards" id="funnelResults"></div><div class="chart-widget" style="border:none;padding:0"><h3>'+tipWrap('Конверсия','Сейчас и что будет если…')+'</h3><canvas id="cFC" style="max-height:240px"></canvas></div><div class="chart-widget" style="border:none;padding:0;margin-top:16px"><h3>'+tipWrap('MRR','Как изменится выручка')+'</h3><canvas id="cFR" style="max-height:180px"></canvas></div></div></div>';
  el.querySelectorAll('input[type=range]').forEach(function(inp){
    inp.addEventListener('input',function(){
      inp.closest('.param-group').querySelector('span').textContent=inp.value;
      recalcFunnel(bv);
    });
  });
  recalcFunnel(bv);
}

function recalcFunnel(bv){
  var tr=parseFloat(document.getElementById('fTraffic').value),nv=[100],t=DATA[currentTeam];
  document.querySelectorAll('.fConv').forEach(function(inp){nv.push(parseFloat(inp.value));});
  var bP=Math.round(tr*bv[3]/100),nP=Math.round(tr*(nv[3]||0)/100);
  var bR=bP*t.arpu,nR=nP*t.arpu,d=(nR-bR)*30;
  document.getElementById('funnelResults').innerHTML=rc(tipWrap('Конверсия','Покупок сейчас/день'),bP,'good')+rc('Покупок по сценарию/день',nP,nP>=bP?'good':'bad')+rc('Выручка/день','$'+nR,nR>=bR?'good':'warn')+rc('Разница за месяц','$'+(d>=0?'+':'')+d,d>=0?'good':'bad');
  if(charts.fcomp)charts.fcomp.destroy();
  charts.fcomp=new Chart(document.getElementById('cFC'),{type:'bar',data:{labels:t.funnel.steps,datasets:[{label:'Сейчас',data:bv,scanline:true,scanlineColor:'rgba(131,93,225,.15)',scanlineMarker:'#835DE1',backgroundColor:'transparent',borderWidth:0},{label:'Если изменить',data:nv,scanline:true,scanlineColor:'rgba(63,145,128,.15)',scanlineMarker:'#3F9180',backgroundColor:'transparent',borderWidth:0}]},options:chartOpts()});
  if(charts.frev)charts.frev.destroy();
  var days=Array.from({length:30},function(_,i){return 'День '+(i+1);});
  charts.frev=new Chart(document.getElementById('cFR'),{type:'line',data:{labels:days,datasets:[{label:'Как сейчас',data:days.map(function(){return bR;}),borderColor:'#949494',borderDash:[4,4],pointRadius:0},{label:'Если изменить',data:days.map(function(){return nR;}),borderColor:'#3F9180',pointRadius:0}]},options:chartOpts()});
}


function renderCompare(el){
  el.innerHTML='<div class="compare-header"><span style="font-size:13px;font-weight:600">Сравнить:</span><select id="cmpA"><option value="alpha" selected>Alpha</option><option value="beta">Beta</option><option value="gamma">Gamma</option></select><span>vs</span><select id="cmpB"><option value="alpha">Alpha</option><option value="beta" selected>Beta</option><option value="gamma">Gamma</option></select><button onclick="recalcCompare()" style="padding:8px 16px;background:#835DE1;color:#fff;border:none;border-radius:12px;cursor:pointer;font-size:12px;font-weight:600">Сравнить</button></div><div id="cmpOut"></div>';
  recalcCompare();
}

function cmpKpi(l,va,vb,na,nb,p,inv){
  p=p||'';
  var bt=inv?(va<vb):(va>vb);
  var f=function(v){return p+(typeof v==='number'?v.toLocaleString():v);};
  return '<div class="kpi-card"><div class="label">'+l+'</div><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><div><div style="font-size:11px;color:#5E5E5E">'+na+'</div><div style="font-size:20px;font-weight:800;color:'+(bt?'#3F9180':'#D84D4D')+'">'+f(va)+'</div></div><div style="font-size:16px;color:#949494">vs</div><div><div style="font-size:11px;color:#5E5E5E">'+nb+'</div><div style="font-size:20px;font-weight:800;color:'+(!bt?'#3F9180':'#D84D4D')+'">'+f(vb)+'</div></div></div></div>';
}

function recalcCompare(){
  var a=DATA[document.getElementById('cmpA').value],b=DATA[document.getElementById('cmpB').value];
  var na=document.getElementById('cmpA').selectedOptions[0].text,nb=document.getElementById('cmpB').selectedOptions[0].text;
  var el=document.getElementById('cmpOut');
  el.innerHTML='<div class="kpi-row">'+cmpKpi(tipWrap('DAU','Активных сегодня'),a.dau[29],b.dau[29],na,nb)+cmpKpi(tipWrap('MAU','За месяц'),a.mau,b.mau,na,nb)+cmpKpi(tipWrap('MRR','Выручка'),a.revenue,b.revenue,na,nb,'$')+cmpKpi(tipWrap('ARPU','Средний чек'),a.arpu,b.arpu,na,nb,'$')+cmpKpi(tipWrap('Churn','Уходят'),a.churn,b.churn,na,nb,'',true)+'</div><div class="compare-grid"><div class="chart-widget"><h3>'+tipWrap('DAU','Активные пользователи')+'</h3><canvas id="cCD"></canvas></div><div class="chart-widget"><h3>'+tipWrap('Retention','Возвращаемость')+'</h3><canvas id="cCR"></canvas></div><div class="chart-widget"><h3>'+tipWrap('Воронка','Воронка: '+na)+'</h3><div class="funnel-vis" id="fCA"></div></div><div class="chart-widget"><h3>'+tipWrap('Воронка','Воронка: '+nb)+'</h3><div class="funnel-vis" id="fCB"></div></div></div>';
  if(charts.cmpD)charts.cmpD.destroy();
  if(charts.cmpR)charts.cmpR.destroy();
  var cmpReleases=(a.releases||[]).concat(b.releases||[]);
  charts.cmpD=new Chart(document.getElementById('cCD'),{type:'line',data:{labels:DAYS_30,datasets:[{label:na,data:a.dau,borderColor:'#835DE1',tension:.3,pointRadius:1},{label:nb,data:b.dau,borderColor:'#A57BEC',tension:.3,pointRadius:1}]},options:chartOpts(cmpReleases)});
  charts.cmpR=new Chart(document.getElementById('cCR'),{type:'line',data:{labels:['Старт','День 1','День 7','День 14','День 21','День 28','День 35'],datasets:[{label:na,data:a.retention,borderColor:'#835DE1',tension:.3},{label:nb,data:b.retention,borderColor:'#A57BEC',tension:.3}]},options:chartOpts()});
  renderFunnelVis('fCA',a.funnel);
  renderFunnelVis('fCB',b.funnel);
}


var CHAT_RESP={
  'dau':{t:'За последний месяц в среднем заходили ~12 450 человек в день. Рост +3.2% за неделю. Больше всего людей в среду-четверг.',ch:'line'},
  'активн':{t:'За последний месяц в среднем заходили ~12 450 человек в день. Рост +3.2% за неделю. Больше всего людей в среду-четверг.',ch:'line'},
  'сколько':{t:'За последний месяц в среднем заходили ~12 450 человек в день. Рост +3.2% за неделю. Больше всего людей в среду-четверг.',ch:'line'},
  'сравни':{t:'Alpha — 12 450 активных (+3.2%), Beta — 8 100 (+5.8%). Beta пока меньше, но растёт быстрее.',ch:'cmp'},
  'юнит':{t:'Один клиент за всё время приносит $299. Привлечение стоит $12. То есть каждый клиент окупается в 25 раз — это отлично! Деньги возвращаются за 0.8 месяца.',ch:null},
  'эконом':{t:'Один клиент за всё время приносит $299. Привлечение стоит $12. То есть каждый клиент окупается в 25 раз — это отлично! Деньги возвращаются за 0.8 месяца.',ch:null},
  'акци':{t:'Если запустить акцию −20% на 14 дней: ожидаем +18-25% к продажам и +340 новых клиентов. Выручка сначала просядет на $4.2K, но потом отобьётся и даст +$12.8K за квартал.',ch:'promo'},
  'retention':{t:'На следующий день возвращаются 42% — это хорошо. Через неделю — 28%, чуть ниже нормы (30%). Через месяц — 18%. Стоит попробовать улучшить первый опыт новых пользователей.',ch:'ret'},
  'возвращ':{t:'На следующий день возвращаются 42% — это хорошо. Через неделю — 28%, чуть ниже нормы (30%). Через месяц — 18%. Стоит попробовать улучшить первый опыт новых пользователей.',ch:'ret'},
  'возврат':{t:'На следующий день возвращаются 42% — это хорошо. Через неделю — 28%, чуть ниже нормы (30%). Через месяц — 18%. Стоит попробовать улучшить первый опыт новых пользователей.',ch:'ret'}
};

function renderChat(el){
  el.innerHTML='<div class="chat-container"><div class="chat-messages" id="chatMsgs"><div class="chat-msg bot"><div class="sender">AI-помощник</div><div class="bubble">Привет! Спроси меня о чём угодно: сколько пользователей, как дела с выручкой, стоит ли запускать акцию — разберёмся вместе.</div><div class="chat-suggestions"><button onclick="sendChat(\'Сколько активных?\')">Активные</button><button onclick="sendChat(\'Сравни команды\')">Сравнение</button><button onclick="sendChat(\'Юнит-экономика\')">Экономика</button><button onclick="sendChat(\'Акция -20%\')">Акция</button><button onclick="sendChat(\'Кто возвращается?\')">Возвраты</button></div></div></div><div class="chat-input-row"><input type="text" id="chatInput" placeholder="Спроси что угодно про продукт…"><button onclick="sendChat()">Отправить</button></div></div>';
  document.getElementById('chatInput').addEventListener('keydown',function(e){if(e.key==='Enter')sendChat();});
}

function sendChat(text){
  var inp=document.getElementById('chatInput'),msg=text||(inp&&inp.value.trim());
  if(!msg)return; if(inp)inp.value='';
  var ms=document.getElementById('chatMsgs');
  ms.innerHTML+='<div class="chat-msg user"><div class="sender">Вы</div><div class="bubble">'+msg+'</div></div>';
  var key=null,ks=Object.keys(CHAT_RESP);
  for(var i=0;i<ks.length;i++){if(msg.toLowerCase().indexOf(ks[i])!==-1){key=ks[i];break;}}
  var r=key?CHAT_RESP[key]:{t:'В полной версии загляну в базу данных. Пока попробуй спросить: сколько активных, возвраты, экономику или акцию.',ch:null};
  var tid='t_'+Date.now();
  ms.innerHTML+='<div class="chat-msg bot" id="'+tid+'"><div class="sender">AI-помощник</div><div class="bubble" style="color:#949494">● ● ● Анализирую...</div></div>';
  ms.scrollTop=ms.scrollHeight;
  setTimeout(function(){
    var te=document.getElementById(tid);if(!te)return;
    var ch='';
    if(r.ch){
      var cid='cc_'+Date.now();
      ch='<div class="chart-in-chat"><canvas id="'+cid+'"></canvas></div>';
      setTimeout(function(){chatChart(cid,r.ch);},60);
    }
    te.innerHTML='<div class="sender">AI-помощник</div><div class="bubble">'+r.t+ch+'</div><div class="chat-suggestions"><button onclick="sendChat(\'Сколько активных?\')">Активные</button><button onclick="sendChat(\'Сравни команды\')">Сравнение</button><button onclick="sendChat(\'Акция -20%\')">Акция</button><button onclick="sendChat(\'Кто возвращается?\')">Возвраты</button></div>';
    ms.scrollTop=ms.scrollHeight;
  },1200);
}


function chatChart(id,type){
  var c=document.getElementById(id);if(!c)return;
  var t=DATA[currentTeam];
  var o={responsive:true,maintainAspectRatio:false,
    scales:{x:{grid:{display:false},ticks:{font:{size:9},maxTicksLimit:8}},y:{grid:{color:'#EEEEEE'},ticks:{font:{size:9}}}},
    plugins:{legend:{labels:{font:{size:10}}}}};
  if(type==='line'){
    new Chart(c,{type:'line',data:{labels:DAYS_30,datasets:[{label:'Активных',data:t.dau,borderColor:'#835DE1',backgroundColor:'#835DE115',fill:true,tension:.3,pointRadius:1}]},options:o});
  } else if(type==='cmp'){
    new Chart(c,{type:'line',data:{labels:DAYS_30,datasets:[{label:'Alpha',data:DATA.alpha.dau,borderColor:'#835DE1',tension:.3,pointRadius:1},{label:'Beta',data:DATA.beta.dau,borderColor:'#A57BEC',tension:.3,pointRadius:1}]},options:o});
  } else if(type==='ret'){
    new Chart(c,{type:'bar',data:{labels:['Старт','День 1','День 7','День 14','День 21','День 28','День 35'],datasets:[{data:t.retention,scanline:true,scanlineColor:t.retention.map(function(v){return v>30?'rgba(131,93,225,.18)':v>20?'rgba(165,123,236,.15)':'rgba(216,77,77,.18)';}),scanlineMarker:t.retention.map(function(v){return v>30?'#835DE1':v>20?'#A57BEC':'#D84D4D';}),backgroundColor:'transparent',borderWidth:0}]},options:Object.assign({},o,{plugins:{legend:{display:false}}})});
  } else if(type==='promo'){
    var b=Array.from({length:14},function(){return t.revenue/30;});
    var p=b.map(function(v,i){return v*(i<3?0.85:1.15);});
    new Chart(c,{type:'line',data:{labels:Array.from({length:14},function(_,i){return 'День '+(i+1);}),datasets:[{label:'Без акции',data:b,borderColor:'#949494',borderDash:[4,4],pointRadius:0},{label:'С акцией',data:p,borderColor:'#3F9180',pointRadius:1,tension:.3}]},options:o});
  }
}

/* ── Feature Evaluation: History Data ──────────── */
var HIST_FEATURES = [
  {name:'Автодополнение SQL',effort:3,impact:72,reach:60,confidence:80,result:'success'},
  {name:'Экспорт в PDF',effort:1.5,impact:30,reach:45,confidence:90,result:'success'},
  {name:'Дашборд аналитики',effort:8,impact:85,reach:70,confidence:65,result:'success'},
  {name:'Версионирование запросов',effort:5,impact:40,reach:25,confidence:50,result:'mixed'},
  {name:'Шаблоны запросов',effort:2,impact:55,reach:35,confidence:70,result:'mixed'},
  {name:'Коллаборативная сессия',effort:12,impact:60,reach:20,confidence:30,result:'failed'},
  {name:'Интеграция с Slack',effort:4,impact:35,reach:50,confidence:75,result:'success'},
  {name:'AI-подсказки',effort:6,impact:90,reach:80,confidence:45,result:'success'},
  {name:'Мобильное приложение',effort:14,impact:50,reach:30,confidence:40,result:'mixed'},
  {name:'Горячие клавиши',effort:0.5,impact:20,reach:15,confidence:95,result:'success'},
  {name:'Импорт из Google Sheets',effort:3,impact:45,reach:40,confidence:60,result:'mixed'},
  {name:'Ролевая модель доступа',effort:7,impact:65,reach:55,confidence:70,result:'success'}
];
var GUARDRAILS_BY_TYPE = {
  'Скорость / производительность':['P99 Latency ≤ +50мс','Время ответа API < 200мс','CPU ≤ +10%'],
  'Новая функция':['Adoption > 15% за месяц','NPS не снижается','Тикеты в поддержку ≤ текущего'],
  'Улучшение UX':['Task Success Rate +5%','Время до цели уменьшится','Кликов до цели не больше'],
  'Монетизация':['ARPU не снижается','Churn ≤ +0.5%','Conversion ≥ текущей']
};
var READINESS_CHECKS = [
  {id:'ck_design',label:'Дизайн согласован и передан'},
  {id:'ck_api',label:'API-контракт описан'},
  {id:'ck_flags',label:'Фича-флаги настроены'},
  {id:'ck_metrics',label:'Метрики заведены в аналитику'},
  {id:'ck_rollback',label:'План отката прописан'},
  {id:'ck_docs',label:'Документация обновлена'},
  {id:'ck_tests',label:'Тесты написаны (покрытие ≥80%)'}
];

function featureHTML(){
  var left=
    '<div class="panel fe-p"><div class="section-title">Контекст фичи</div>'+
    '<div class="fe-field"><label>'+tipWrap('JTBD','Проблема / JTBD')+'</label>'+
    '<textarea id="feJtbd" rows="2" placeholder="Аналитики тратят 30 мин на базовый запрос сверки выручки"></textarea>'+
    '<div class="fe-hint" id="feJtbdH"></div></div>'+
    '<div class="fe-field"><label>Решение</label>'+
    '<textarea id="feSol" rows="2" placeholder="Шаблоны запросов с автоподстановкой параметров"></textarea>'+
    '<div class="fe-hint" id="feSolH"></div></div>'+
    '<button class="fe-validate" onclick="validatePitch()">✦ Проверить формулировку</button></div>'+

    '<div class="panel fe-p"><div class="section-title">'+tipWrap('RICE','Приоритет — RICE + Trade-offs')+'</div>'+
    slider('feReach','Охват пользователей (%)',30,1,100,1)+
    slider('feImpact','Влияние на метрику',1,0.25,3,0.25)+
    slider('feConf','Уверенность в оценке (%)',50,10,100,5)+
    '<div class="fe-hint" id="feConfH"></div>'+
    slider('feEffort','Затраты (чел-недели)',4,0.5,20,0.5)+
    '<div class="fe-divider"></div>'+
    slider('feTTM','Скорость ↔ Качество',50,0,100,5)+
    '<div class="fe-tl"><span>'+tipWrap('Trade-off','Быстрее в прод')+'</span><span>Больше тестов</span></div>'+
    slider('feComp','Нагрузка на БД',30,0,100,5)+
    '<div class="fe-tl"><span>Лёгкая</span><span>Тяжёлая</span></div></div>'+

    '<div class="panel fe-p"><div class="section-title">Метрика успеха</div>'+
    '<div class="fe-field"><label>Целевая метрика</label>'+
    '<select id="feTgt"><option value="">Выбери…</option><option>WAU</option><option>Конверсия в покупку</option>'+
    '<option>Время до первой ценности</option><option>MRR</option><option>Retention D7</option><option>NPS</option></select></div>'+
    '<div class="fe-field"><label>Тип фичи</label>'+
    '<select id="feType" onchange="updateGuardrails()"><option value="">Выбери…</option>'+
    '<option>Новая функция</option><option>Улучшение UX</option>'+
    '<option>Скорость / производительность</option><option>Монетизация</option></select></div>'+
    '<div id="feGR"></div>'+
    '<div class="section-title" style="margin-top:20px">'+tipWrap('Guardrails','Чек-лист готовности')+'</div>'+
    '<div id="feCL"></div><div class="fe-ready" id="feReady"></div></div>';

  var right=
    '<div class="panel fe-p"><div class="section-title">'+tipWrap('RICE','RICE Score')+'</div>'+
    '<div class="fe-score-row"><div class="fe-score-big" id="feScore">—</div>'+
    '<div class="fe-score-formula" id="feFormula"></div></div>'+
    '<div class="fe-verdict" id="feVerd"></div></div>'+

    '<div class="panel fe-p"><div class="section-title">Баланс фичи</div>'+
    '<div class="fe-radar-wrap"><canvas id="cRadar"></canvas></div></div>'+

    '<div class="panel fe-p"><div class="section-title">'+tipWrap('Cost of Delay','💸 Стоимость бездействия')+'</div>'+
    '<div class="fe-cod" id="feCOD"></div></div>'+

    '<div class="panel fe-p"><div class="section-title">AI: «Адвокат дьявола»</div>'+
    '<div class="fe-ai" id="feAI">Двигай ползунки — я буду комментировать.</div></div>'+

    '<div class="panel fe-p"><div class="section-title">☠️ Pre-Mortem</div>'+
    '<p class="fe-pm-desc">Представим: прошло 3 месяца после релиза, фича провалилась. Почему?</p>'+
    '<div class="fe-ai" id="fePM">Заполни параметры — появятся сценарии провала.</div>'+
    '<button class="fe-premortem-btn" onclick="runPreMortem()">☠️ Запустить Pre-Mortem</button></div>'+

    '<div class="panel fe-p"><div class="section-title">'+tipWrap('Quick win','Где фича среди уже сделанных?')+'</div>'+
    '<div class="fe-scatter-wrap"><canvas id="cScatter"></canvas></div>'+
    '<div class="fe-scatter-leg">'+
    '<span><span class="fe-dot" style="background:#3F9180"></span>Успех</span>'+
    '<span><span class="fe-dot" style="background:#9A7811"></span>Частично</span>'+
    '<span><span class="fe-dot" style="background:#D84D4D"></span>Провал</span>'+
    '<span><span class="fe-dot fe-pulse" style="background:#835DE1"></span>Новая</span>'+
    '</div></div>'+

    '<div class="panel fe-p"><div class="section-title">📒 Плейбук «Если — То»</div>'+
    '<p class="fe-pm-desc">Автоматические действия на основе рисков фичи</p>'+
    '<div class="fe-playbook" id="fePlaybook"></div></div>'+

    '<div class="panel fe-p"><button class="fe-export" onclick="copyFeatureSummary()">📋 Скопировать саммари</button>'+
    '<div class="fe-export-hint" id="feCopied"></div></div>';

  return '<div class="fe-layout"><div class="fe-left">'+left+'</div><div class="fe-right">'+right+'</div></div>';
}

function renderFeature(el){
  el.innerHTML=featureHTML();
  var clh='';
  READINESS_CHECKS.forEach(function(c){
    clh+='<label class="fe-ck"><input type="checkbox" id="'+c.id+'" onchange="updateReadiness()"><span>'+c.label+'</span></label>';
  });
  document.getElementById('feCL').innerHTML=clh;
  updateReadiness();
  el.querySelectorAll('.fe-p input[type=range]').forEach(function(inp){
    inp.addEventListener('input',function(){
      inp.closest('.param-group').querySelector('span').textContent=inp.value;
      recalcFeature();
    });
  });
  recalcFeature();
}

function recalcFeature(){
  var gv=function(id){return parseFloat(document.getElementById(id).value);};
  var reach=gv('feReach'),impact=gv('feImpact'),conf=gv('feConf'),effort=gv('feEffort');
  var ttm=gv('feTTM'),comp=gv('feComp');
  var rice=(reach*impact*(conf/100))/effort;
  var techDebt=ttm<30?0.85:ttm>70?1.1:1;
  rice=rice*techDebt;
  var rr=Math.round(rice*10)/10;
  document.getElementById('feScore').textContent=rr;
  document.getElementById('feFormula').innerHTML=
    '<span>'+reach+'</span> × <span>'+impact+'</span> × <span>'+(conf/100).toFixed(2)+'</span> ÷ <span>'+effort+'</span>'+(techDebt!==1?' × <span style="color:'+(techDebt>1?'var(--success)':'var(--error)')+'">'+techDebt+'</span>':'');
  var cls=rice>=10?'good':rice>=4?'warn':'bad';
  var msgs={good:'🟢 Высокий приоритет — стоит брать в работу',warn:'🟡 Средний — нужна валидация гипотезы',bad:'🔴 Низкий — пересмотри параметры или отложи'};
  var vd=document.getElementById('feVerd');
  vd.className='fe-verdict '+cls; vd.textContent=msgs[cls];

  /* Radar */
  if(charts.radar)charts.radar.destroy();
  charts.radar=new Chart(document.getElementById('cRadar'),{type:'radar',
    data:{labels:['Охват','Влияние','Уверенность','Доступность','Лёгкость'],
      datasets:[{data:[reach/20,impact/0.6,conf/20,(20-effort)/4,(100-comp)/20],
        backgroundColor:'rgba(131,93,225,.15)',borderColor:'#835DE1',borderWidth:2,
        pointBackgroundColor:'#835DE1',pointRadius:4}]},
    options:{responsive:true,maintainAspectRatio:false,
      scales:{r:{min:0,max:5,ticks:{stepSize:1,font:{size:9},backdropColor:'transparent'},
        grid:{color:'#E1E1E1'},angleLines:{color:'#E1E1E1'},
        pointLabels:{font:{size:11,weight:'600'},color:'#191919'}}},
      plugins:{legend:{display:false}}}});

  /* AI */
  var ai=[];
  if(conf>80) ai.push('⚠️ Уверенность выше 80% — есть данные CustDev или A/B? Похожие фичи показывали adoption 12-30%. Без данных лучше снизить до 50-60%.');
  if(conf<30) ai.push('📉 Низкая уверенность. Проведи 5 интервью — 2 дня работы сэкономят недели разработки.');
  if(effort>=10&&impact<=1) ai.push('🚨 Дорого и слабое влияние. За '+effort+' недель можно сделать 3-4 мелких улучшения с большим эффектом.');
  if(effort<=2&&impact>=2) ai.push('🎯 Дёшево и мощно — sweet spot! Проверь, не занижены ли затраты.');
  if(reach<20) ai.push('📊 Охват <20% — фича для узкой аудитории. Это те, кто приносит выручку?');
  if(reach>80&&conf<60) ai.push('🤔 Охват '+reach+'%, уверенность '+conf+'%. Рискованно — начни с 10-20% через фича-флаг.');
  if(comp>70) ai.push('💾 Высокая нагрузка на БД — проконсультируйся с DBA. Может понадобиться кэш или read-replica.');
  if(ttm<25) ai.push('⏩ Сдвиг к скорости — вырастет тех. долг. Заложи спринт на рефакторинг после запуска.');
  if(ttm>75) ai.push('🧪 Много тестов — хорошо для инфры, но для UI-эксперимента быстрый прототип иногда ценнее.');
  if(rice>=10&&effort<=3) ai.push('🏆 Quick win! Высокий скор при низких затратах — бери в ближайший спринт.');
  var similar=HIST_FEATURES.filter(function(f){return Math.abs(f.effort-effort)<3&&Math.abs(f.impact-impact*30)<25;});
  if(similar.length>0){
    var ac=Math.round(similar.reduce(function(s,f){return s+f.confidence;},0)/similar.length);
    var nm=similar.map(function(f){return '«'+f.name+'»';}).join(', ');
    ai.push('📋 Похожие фичи: '+nm+'. Средняя уверенность была '+ac+'%'+(ac<conf?' — ты оптимистичнее.':'.'));
  }
  if(!ai.length) ai.push('💡 Параметры сбалансированы. Покрути ползунки — появятся рекомендации.');
  document.getElementById('feAI').innerHTML=ai.map(function(m){return '<div class="fe-ai-msg">'+m+'</div>';}).join('');

  var ch=document.getElementById('feConfH');
  if(conf>80){ch.innerHTML='⚠️ Высокая уверенность требует подтверждения';ch.className='fe-hint warn';}
  else if(conf<30){ch.innerHTML='Рекомендуется исследование';ch.className='fe-hint info';}
  else{ch.innerHTML='';ch.className='fe-hint';}

  /* Scatter */
  if(charts.scatter)charts.scatter.destroy();
  var cm={success:'#3F9180',mixed:'#9A7811',failed:'#D84D4D'};
  charts.scatter=new Chart(document.getElementById('cScatter'),{type:'bubble',
    data:{datasets:[
      {label:'Исторические',data:HIST_FEATURES.map(function(f){return {x:f.effort,y:f.impact,r:6};}),
        backgroundColor:HIST_FEATURES.map(function(f){return cm[f.result]+'99';}),
        borderColor:HIST_FEATURES.map(function(f){return cm[f.result];}),borderWidth:1.5},
      {label:'Новая фича',data:[{x:effort,y:impact*30,r:12}],
        backgroundColor:'rgba(131,93,225,.3)',borderColor:'#835DE1',borderWidth:2.5}
    ]},
    options:{responsive:true,maintainAspectRatio:false,
      scales:{x:{title:{display:true,text:'Затраты (нед)',font:{size:11,weight:'600'}},grid:{color:'#EEE'},min:0,max:20},
        y:{title:{display:true,text:'Влияние',font:{size:11,weight:'600'}},grid:{color:'#EEE'},min:0,max:100}},
      plugins:{legend:{display:false},
        tooltip:{callbacks:{label:function(ctx){
          if(ctx.datasetIndex===0){var f=HIST_FEATURES[ctx.dataIndex];return f.name+' ('+f.effort+' нед, impact '+f.impact+')';}
          return 'Новая ('+effort+' нед, impact '+Math.round(impact*30)+')';}}},
        annotation:{annotations:{
          qH:{type:'line',yMin:50,yMax:50,borderColor:'#E1E1E1',borderWidth:1,borderDash:[4,4]},
          qV:{type:'line',xMin:5,xMax:5,borderColor:'#E1E1E1',borderWidth:1,borderDash:[4,4]},
          lTL:{type:'label',xValue:1.5,yValue:92,content:'💎 Quick wins',font:{size:10},color:'#3F9180'},
          lTR:{type:'label',xValue:14,yValue:92,content:'🏗 Большие ставки',font:{size:10},color:'#835DE1'},
          lBL:{type:'label',xValue:1.5,yValue:8,content:'🤷 Мелочи',font:{size:10},color:'#949494'},
          lBR:{type:'label',xValue:14,yValue:8,content:'⚠️ Дорого и мало',font:{size:10},color:'#D84D4D'}
        }}}}});
  recalcCOD();
  recalcPlaybook();
}

function validatePitch(){
  var jtbd=(document.getElementById('feJtbd').value||'').trim();
  var sol=(document.getElementById('feSol').value||'').trim();
  var hJ=document.getElementById('feJtbdH'),hS=document.getElementById('feSolH');
  if(!jtbd){hJ.innerHTML='⚠️ Опиши проблему — без неё не оценить ценность';hJ.className='fe-hint warn';}
  else if(jtbd.length<20){hJ.innerHTML='⚠️ Коротко. Кто страдает, сколько теряет?';hJ.className='fe-hint warn';}
  else if(!/тратят|теряют|не могут|сложно|долго|ошибк|жалуются|уходят|падает|сниж/i.test(jtbd)){
    hJ.innerHTML='💡 Опиши через потерю: времени, денег, пользователей';hJ.className='fe-hint info';
  } else {hJ.innerHTML='✅ Хорошая формулировка — видна боль';hJ.className='fe-hint good';}
  if(!sol){hS.innerHTML='';hS.className='fe-hint';}
  else if(sol.length<10){hS.innerHTML='⚠️ Подробнее — что изменится для пользователя?';hS.className='fe-hint warn';}
  else {hS.innerHTML='✅ Решение сформулировано';hS.className='fe-hint good';}
}

function updateGuardrails(){
  var t=document.getElementById('feType').value,c=document.getElementById('feGR');
  if(!t||!GUARDRAILS_BY_TYPE[t]){c.innerHTML='';return;}
  c.innerHTML='<div class="fe-gr-title">Ограничители (guardrails):</div>'+
    GUARDRAILS_BY_TYPE[t].map(function(g){return '<div class="fe-gr-item">🛡 '+g+'</div>';}).join('');
  recalcPlaybook();
}

function updateReadiness(){
  var total=READINESS_CHECKS.length,done=0;
  READINESS_CHECKS.forEach(function(c){var e=document.getElementById(c.id);if(e&&e.checked)done++;});
  var pct=Math.round(done/total*100),cls=pct>=100?'good':pct>=60?'warn':'bad';
  var el=document.getElementById('feReady');
  if(el) el.innerHTML='<div class="fe-rbar"><div class="fe-rfill '+cls+'" style="width:'+pct+'%"></div></div>'+
    '<div class="fe-rtext">Готовность: '+done+'/'+total+' ('+pct+'%)'+(pct>=100?' — можно запускать!':'')+'</div>';
}

/* ── Cost of Delay ─────────────────────────────── */
function recalcCOD(){
  var el=document.getElementById('feCOD'); if(!el) return;
  var gv=function(id){return parseFloat(document.getElementById(id).value);};
  var t=DATA[currentTeam];
  var reach=gv('feReach'),impact=gv('feImpact'),effort=gv('feEffort');
  var usersAffected=Math.round(t.mau*reach/100);
  var impactMult=impact/3;
  var weeklyLoss=Math.round(usersAffected*t.arpu*impactMult*0.1);
  var devWeeks=effort;
  var totalDelayCost=weeklyLoss*devWeeks;
  var monthlyLoss=weeklyLoss*4;
  var usersLostWeek=Math.round(usersAffected*t.churn/100*0.25*(1+impactMult));
  var cls=weeklyLoss>5000?'bad':weeklyLoss>1000?'warn':'good';

  /* formula explanation */
  var h='<div class="fe-cod-formula">';
  h+='<div class="fe-cod-formula-title">Как считается</div>';
  h+='<div class="fe-cod-step"><span class="fe-cod-num">1</span> <strong>Затронутые пользователи</strong> = MAU × Охват = '+t.mau.toLocaleString()+' × '+reach+'% = <strong>'+usersAffected.toLocaleString()+'</strong></div>';
  h+='<div class="fe-cod-step"><span class="fe-cod-num">2</span> <strong>Коэффициент влияния</strong> = Влияние ÷ 3 = '+impact+' ÷ 3 = <strong>'+(impactMult).toFixed(2)+'</strong> <span class="fe-cod-why">(нормализуем шкалу 0.25–3 → 0–1)</span></div>';
  h+='<div class="fe-cod-step"><span class="fe-cod-num">3</span> <strong>Потери/нед</strong> = Пользователи × ARPU × Влияние × 10% = '+usersAffected.toLocaleString()+' × $'+t.arpu+' × '+(impactMult).toFixed(2)+' × 0.1 = <strong>$'+weeklyLoss.toLocaleString()+'</strong> <span class="fe-cod-why">(10% — доля выручки, зависящая от одной фичи)</span></div>';
  h+='<div class="fe-cod-step"><span class="fe-cod-num">4</span> <strong>Уходят/нед</strong> = Пользователи × Churn × ¼ × (1 + Влияние) = '+usersAffected.toLocaleString()+' × '+t.churn+'% × 0.25 × '+(1+impactMult).toFixed(2)+' = <strong>'+usersLostWeek.toLocaleString()+'</strong> <span class="fe-cod-why">(¼ churn = недельная доля; отсутствие фичи усиливает отток)</span></div>';
  h+='<div class="fe-cod-step"><span class="fe-cod-num">5</span> <strong>Цена ожидания</strong> = Потери/нед × Недели разработки = $'+weeklyLoss.toLocaleString()+' × '+devWeeks+' = <strong>$'+totalDelayCost.toLocaleString()+'</strong></div>';
  h+='</div>';

  h+='<div class="fe-cod-grid">';
  h+='<div class="fe-cod-card '+cls+'"><div class="fe-cod-val">$'+weeklyLoss.toLocaleString()+'</div><div class="fe-cod-label">Теряем в неделю</div></div>';
  h+='<div class="fe-cod-card '+(monthlyLoss>20000?'bad':'warn')+'"><div class="fe-cod-val">$'+monthlyLoss.toLocaleString()+'</div><div class="fe-cod-label">Теряем в месяц</div></div>';
  h+='<div class="fe-cod-card warn"><div class="fe-cod-val">'+usersLostWeek.toLocaleString()+'</div><div class="fe-cod-label">Пользователей уходят/нед</div></div>';
  h+='<div class="fe-cod-card '+(totalDelayCost>50000?'bad':'warn')+'"><div class="fe-cod-val">$'+totalDelayCost.toLocaleString()+'</div><div class="fe-cod-label">Цена '+devWeeks+' нед. ожидания</div></div>';
  h+='</div>';
  h+='<div class="fe-cod-bar"><div class="fe-cod-timeline">';
  for(var w=1;w<=Math.min(Math.ceil(devWeeks),12);w++){
    var pct2=Math.min(w/Math.min(Math.ceil(devWeeks),12)*100,100);
    h+='<div class="fe-cod-week" style="width:'+(100/Math.min(Math.ceil(devWeeks),12))+'%"><div class="fe-cod-wbar" style="height:'+pct2+'%"></div><div class="fe-cod-wlabel">'+w+'н</div></div>';
  }
  h+='</div></div>';
  h+='<div class="fe-cod-insight">';
  if(weeklyLoss>5000) h+='🚨 Каждая неделя промедления стоит <strong>$'+weeklyLoss.toLocaleString()+'</strong>. При '+devWeeks+' неделях разработки потеряем <strong>$'+totalDelayCost.toLocaleString()+'</strong>.';
  else if(weeklyLoss>1000) h+='⚠️ Потери ощутимы — <strong>$'+weeklyLoss.toLocaleString()+'/нед</strong>. Стоит приоритизировать.';
  else h+='💡 Потери невелики (<strong>$'+weeklyLoss.toLocaleString()+'/нед</strong>). Можно планировать без спешки.';
  h+='</div>';
  el.innerHTML=h;
}

/* ── Pre-Mortem ────────────────────────────────── */
var PRE_MORTEM_RISKS={
  lowConf:['Гипотеза не подтвердилась: пользователи вели себя не так, как мы думали. CustDev на 5 людях не репрезентативен.','A/B тест показал нейтральный результат. Мы не заложили время на итерации после запуска.','Оценка была основана на мнении стейкхолдеров, а не на данных. Adoption оказался в 3 раза ниже прогноза.'],
  heavyDB:['Запрос оказался слишком тяжёлым для пиковой нагрузки. P99 Latency вырос с 200мс до 2.5с.','Read-replica не справилась: лаг репликации привёл к неконсистентным данным. Пользователи потеряли доверие.','DBA обнаружил full table scan на 50M строк только после деплоя. Откат занял 6 часов.'],
  fastShip:['Запустили без тестов — баг в проде в первый день. Hotfix ушёл 3 дня. Пользователи запомнили «сырость».','Тех. долг накопился: следующие 2 фичи заняли x2 по времени из-за костылей.','Юристы заблокировали доступ к данным через неделю — не прошли compliance review.'],
  bigEffort:['Скоуп разросся на 40% к середине проекта. Дедлайн сдвинулся на 2 месяца.','Ключевой разработчик ушёл на 3-й неделе. Новый вникал 2 недели. Знания не были документированы.','За время разработки конкурент выпустил аналог. Наш вариант устарел до релиза.'],
  narrowReach:['Фича работает, но ей пользуются 47 человек. ROI не оправдывает затраты на поддержку.','Узкая аудитория оказалась не теми, кто платит. Влияние на MRR — нулевое.','Power-users довольны, но массовый пользователь не понимает зачем это. Adoption = 2%.'],
  noMetrics:['Никто не заложил метрики до запуска. Через 3 месяца не можем доказать, что фича работает.','Целевая метрика выросла, но оказалось — это сезонность. Решение продолжать было ошибкой.','Guardrails не настроены: NPS просел на 12 пунктов, но заметили только через 6 недель.']
};

function runPreMortem(){
  var el=document.getElementById('fePM'); if(!el) return;
  var gv=function(id){return parseFloat(document.getElementById(id).value);};
  var conf=gv('feConf'),comp=gv('feComp'),ttm=gv('feTTM'),effort=gv('feEffort'),reach=gv('feReach');
  var tgt=document.getElementById('feTgt').value;
  var risks=[];
  if(conf<50) risks.push({cat:'Низкая уверенность',why:'Уверенность = '+conf+'% (порог: 50%). Без подтверждённых данных каждая вторая гипотеза проваливается.',items:PRE_MORTEM_RISKS.lowConf,sev:'high'});
  if(comp>60) risks.push({cat:'Нагрузка на БД',why:'Нагрузка = '+comp+'/100 (порог: 60). Тяжёлые запросы — #1 причина деградации после релиза.',items:PRE_MORTEM_RISKS.heavyDB,sev:'high'});
  if(ttm<30) risks.push({cat:'Скорость без качества',why:'TTM = '+ttm+'/100 (порог: 30). Сдвиг к скорости повышает вероятность багов и tech debt.',items:PRE_MORTEM_RISKS.fastShip,sev:'mid'});
  if(effort>=8) risks.push({cat:'Большой скоуп',why:'Затраты = '+effort+' нед (порог: 8). Проекты > 2 мес. вдвое чаще уходят в scope creep.',items:PRE_MORTEM_RISKS.bigEffort,sev:'mid'});
  if(reach<20) risks.push({cat:'Узкий охват',why:'Охват = '+reach+'% (порог: 20%). Фича для <20% пользователей редко окупает затраты.',items:PRE_MORTEM_RISKS.narrowReach,sev:'low'});
  if(!tgt) risks.push({cat:'Нет метрики успеха',why:'Целевая метрика не выбрана. Без метрики невозможно понять, сработала ли фича.',items:PRE_MORTEM_RISKS.noMetrics,sev:'high'});
  if(!risks.length){
    el.innerHTML='<div class="fe-ai-msg" style="border-left-color:var(--success)">✅ Параметры выглядят здоровыми. Основные risk-зоны покрыты. Но помни: главный риск — тот, о котором мы не подумали.</div>';
    return;
  }
  var sevIcon={high:'🔴',mid:'🟡',low:'🟢'};
  var d=new Date(Date.now()+90*86400000);
  var h='<div class="fe-pm-scenario">📅 <strong>Дата:</strong> '+d.toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'})+'<br>📌 <strong>Статус:</strong> Фича провалилась. Вот наиболее вероятные причины:</div>';
  risks.forEach(function(r){
    var pick=r.items[Math.floor(Math.random()*r.items.length)];
    h+='<div class="fe-pm-risk"><div class="fe-pm-sev">'+sevIcon[r.sev]+'</div><div><div class="fe-pm-cat">'+r.cat+'</div><div class="fe-pm-why">'+r.why+'</div><div class="fe-pm-text">'+pick+'</div></div></div>';
  });
  h+='<div class="fe-pm-action">💡 <strong>Что делать:</strong> Для каждого риска выше определите mitigation plan до начала разработки.</div>';
  el.innerHTML=h;
}

/* ── If-Then Playbook ──────────────────────────── */
function recalcPlaybook(){
  var el=document.getElementById('fePlaybook'); if(!el) return;
  var gv=function(id){return parseFloat(document.getElementById(id).value);};
  var conf=gv('feConf'),comp=gv('feComp'),ttm=gv('feTTM'),effort=gv('feEffort'),reach=gv('feReach');
  var ftype=document.getElementById('feType').value;
  var tgt=document.getElementById('feTgt').value;
  var plays=[];
  if(comp>60) plays.push({cond:'Нагрузка на БД > 60%',why:'Текущее значение: '+comp+'/100. При нагрузке выше 60 растёт риск деградации — нужны превентивные меры.',icon:'🗄',actions:['DevOps: мониторинг P99 Latency в день релиза','DBA: ревью всех новых запросов до мержа','Backend: подготовить read-replica / кэш-слой','QA: нагрузочное тестирование на x2 от пика']});
  if(ttm<30) plays.push({cond:'Сдвиг к скорости (TTM < 30)',why:'Текущее значение: '+ttm+'/100. Быстрый запуск требует страховки от технического долга.',icon:'⚡',actions:['Tech Lead: спринт рефакторинга после релиза','QA: smoke-тесты на критический путь','PM: определить MVP-скоуп — что точно НЕ входит','Legal: быстрый compliance-чек до деплоя']});
  if(conf<40) plays.push({cond:'Низкая уверенность (< 40%)',why:'Текущее значение: '+conf+'%. Без валидации высок риск разработки ненужного — сначала данные.',icon:'🔬',actions:['UX Research: 5 интервью с целевыми пользователями','PM: запустить fake door test на 1 неделю','Analytics: настроить воронку для измерения interest','НЕ начинать разработку до получения данных']});
  if(effort>=10) plays.push({cond:'Крупная фича (≥ 10 недель)',why:'Текущее значение: '+effort+' нед. Крупные проекты требуют фазирования и risk management.',icon:'🏗',actions:['PM: разбить на фазы — MVP → v1 → v2','Team Lead: назначить backup на ключевые роли','PM: еженедельный check-in с метрикой прогресса','Architecture: ADR до старта']});
  if(reach>60&&conf>70) plays.push({cond:'Широкий охват + высокая уверенность',why:'Охват '+reach+'%, уверенность '+conf+'%. Масштабный запуск — нужен план постепенного rollout.',icon:'🚀',actions:['PM: rollout-план (10% → 50% → 100%)','Support: обновить FAQ и шаблоны ответов','Marketing: анонс в release notes','Analytics: A/B тест с контрольной группой']});
  if(!tgt) plays.push({cond:'Метрика успеха не выбрана',why:'Без целевой метрики невозможно оценить результат. Определите критерии до старта.',icon:'📊',actions:['PM: определить North Star Metric для фичи','Analytics: завести события ДО разработки','Team: success + fail criteria','PM: checkpoint через 2 недели после запуска']});
  if(ftype==='Монетизация') plays.push({cond:'Тип: Монетизация',why:'Фичи, влияющие на деньги, требуют особой осторожности — ошибка может стоить доверия.',icon:'💰',actions:['Finance: прогноз влияния на ARPU и MRR','Support: мониторинг тикетов о ценообразовании','PM: A/B тест перед массовым rollout','Legal: проверка тарифной политики']});
  if(!plays.length){
    el.innerHTML='<div class="fe-pb-empty">Параметры сбалансированы — специальных действий не требуется. Покрути ползунки для рекомендаций.</div>';
    return;
  }
  var h='';
  plays.forEach(function(p){
    h+='<div class="fe-pb-block"><div class="fe-pb-cond">'+p.icon+' <strong>Если:</strong> '+p.cond+'</div><div class="fe-pb-why">'+p.why+'</div><div class="fe-pb-then"><strong>То:</strong></div><ul class="fe-pb-actions">';
    p.actions.forEach(function(a){ h+='<li>'+a+'</li>'; });
    h+='</ul></div>';
  });
  el.innerHTML=h;
}

function copyFeatureSummary(){
  var gv=function(id){var e=document.getElementById(id);return e?e.value:'';};
  var rice=document.getElementById('feScore').textContent;
  var verdict=document.getElementById('feVerd').textContent;
  var jtbd=gv('feJtbd')||'(не заполнено)';
  var sol=gv('feSol')||'(не заполнено)';
  var target=gv('feTgt')||'(не выбрана)';
  var ftype=gv('feType')||'(не выбран)';
  var ai=document.getElementById('feAI');
  var aiText=ai?ai.innerText:'';
  var total=READINESS_CHECKS.length,done=0;
  READINESS_CHECKS.forEach(function(c){var e=document.getElementById(c.id);if(e&&e.checked)done++;});

  var txt='## Оценка фичи\n\n'+
    '**Проблема:** '+jtbd+'\n'+
    '**Решение:** '+sol+'\n\n'+
    '### RICE Score: '+rice+'\n'+
    '- Охват: '+gv('feReach')+'%\n'+
    '- Влияние: '+gv('feImpact')+'\n'+
    '- Уверенность: '+gv('feConf')+'%\n'+
    '- Затраты: '+gv('feEffort')+' чел-недель\n\n'+
    '**Вердикт:** '+verdict+'\n\n'+
    '### Trade-offs\n'+
    '- Скорость ↔ Качество: '+gv('feTTM')+'/100\n'+
    '- Нагрузка на БД: '+gv('feComp')+'/100\n\n'+
    '### Метрика успеха\n'+
    '- Целевая: '+target+'\n'+
    '- Тип фичи: '+ftype+'\n'+
    '- Готовность: '+done+'/'+total+'\n\n'+
    '### AI-анализ\n'+aiText+'\n';

  var codEl=document.getElementById('feCOD');
  if(codEl) txt+='\n### Стоимость бездействия\n'+codEl.innerText+'\n';
  var pmEl=document.getElementById('fePM');
  if(pmEl&&pmEl.innerText.indexOf('Заполни')===-1) txt+='\n### Pre-Mortem\n'+pmEl.innerText+'\n';
  var pbEl=document.getElementById('fePlaybook');
  if(pbEl&&pbEl.innerText) txt+='\n### Плейбук «Если — То»\n'+pbEl.innerText+'\n';


  if(navigator.clipboard){
    navigator.clipboard.writeText(txt).then(function(){
      var h=document.getElementById('feCopied');
      if(h){h.textContent='✅ Скопировано в буфер обмена!';h.className='fe-export-hint good';
        setTimeout(function(){h.textContent='';h.className='fe-export-hint';},3000);}
    });
  }
}

function renderOnboarding(el){
  var logoSvg='<svg width="48" height="48" viewBox="0 0 33 33" fill="none"><defs><clipPath id="ob-cl"><rect width="33" height="33" fill="white"/></clipPath><mask id="ob-ms" fill="white"><path d="M27.961 4.63C33.28 9.77 34.4 17.61 31.26 23.89C29.87 29.39 32.97 32.4 32.99 32.43C32.97 32.4 29.84 29.42 24.4 30.99C18.23 34.35 10.36 33.5 5.04 28.37C-0.31 23.21-1.42 15.3 1.79 9.01C3.11 3.57 0.02 0.59 0.02 0.59C0.02 0.59 3.11 3.57 8.5 2.06C14.68-1.36 22.61-0.53 27.96 4.63Z"/></mask></defs><g clip-path="url(#ob-cl)"><path d="M27.961 4.63C33.28 9.77 34.4 17.61 31.26 23.89C29.87 29.39 32.97 32.4 32.99 32.43C32.97 32.4 29.84 29.42 24.4 30.99C18.23 34.35 10.36 33.5 5.04 28.37C-0.31 23.21-1.42 15.3 1.79 9.01C3.11 3.57 0.02 0.59 0.02 0.59C0.02 0.59 3.11 3.57 8.5 2.06C14.68-1.36 22.61-0.53 27.96 4.63Z" stroke-width="14" stroke="black" mask="url(#ob-ms)" fill="none"/><circle cx="16.5" cy="16.5" r="7.67" fill="#191919"/><ellipse cx="3.7" cy="2.3" rx="3.7" ry="2.3" transform="matrix(-0.927 0.375 0.375 0.927 17.34 8.84)" fill="white"/></g></svg>';
  var h='<div class="ob-hero">'+
    '<div class="ob-hero-logo">'+logoSvg+'</div>'+
    '<h2 class="ob-hero-title">Huginn</h2>'+
    '<p class="ob-hero-sub">AI-платформа продуктовой аналитики для команд Точки</p>'+
    '<p class="ob-hero-desc">Единое окно для метрик, экономики, воронок и оценки фич — с подсказками на понятном языке и AI-помощником.</p>'+
    '<button class="ob-cta" onclick="showPage(\'dashboard\',null)">Перейти к дашборду →</button>'+
  '</div>';
  h+='<div class="ob-section-title">Что умеет Huginn</div><div class="ob-grid">';
  var caps=[
    ['◉','Обзор','dashboard','KPI-карточки с мини-графиками, алерты о проблемах, DAU/MAU/MRR/Churn — всё на одном экране.'],
    ['⬡','Каталог метрик','explorer','48 продуктовых метрик с динамикой и тегами. Быстрый поиск по категориям.'],
    ['△','Экономика','modeling','Покрутите ARPU, CAC, Churn — мгновенно увидите LTV, Payback, точку безубыточности.'],
    ['▽','Воронка','funnel','Визуальный симулятор конверсий. Меняете конверсию — видите сколько клиентов дойдёт до оплаты.'],
    ['◫','Сравнение','compare','Сравните команды по всем KPI и графикам бок о бок.'],
    ['◎','AI-помощник','chat','Задайте вопрос на русском — получите ответ с графиком и рекомендациями.'],
    ['◆','Оценка фичи','feature','RICE-калькулятор, Radar Chart, AI-критик, guardrails и чек-лист готовности.'],
    ['📖','Словарь','glossary','23 термина простым языком. Тултипы ℹ️ рядом с каждым термином.']
  ];
  caps.forEach(function(c){
    h+='<div class="ob-card" onclick="showPage(\''+c[2]+'\',null)"><div class="ob-card-icon">'+c[0]+'</div><div class="ob-card-title">'+c[1]+'</div><div class="ob-card-desc">'+c[3]+'</div></div>';
  });
  h+='</div>';
  el.innerHTML=h+renderOnboardingBottom();
}

function renderOnboardingBottom(){
  return '<div class="ob-section-title">Для кого</div><div class="ob-audience">'+
    '<div class="ob-audience-item"><span class="ob-audience-emoji">🎯</span><div><strong>Product Manager</strong><br>Решения на данных, а не интуиции. Видите проблемы до того, как они станут критичными.</div></div>'+
    '<div class="ob-audience-item"><span class="ob-audience-emoji">📊</span><div><strong>Аналитик</strong><br>Единый дашборд вместо десятка SQL-запросов. Все метрики с визуализацией.</div></div>'+
    '<div class="ob-audience-item"><span class="ob-audience-emoji">🚀</span><div><strong>Руководитель</strong><br>Быстрый срез по командам. Сравнение, тренды, алерты — без погружения в детали.</div></div>'+
  '</div>'+
  '<div class="ob-section-title">Почему Huginn</div><div class="ob-why">'+
    '<div class="ob-why-item"><div class="ob-why-num">1</div><div><strong>Понятный язык</strong> — все термины объяснены по-русски</div></div>'+
    '<div class="ob-why-item"><div class="ob-why-num">2</div><div><strong>AI внутри</strong> — вопросы и ответы с графиками</div></div>'+
    '<div class="ob-why-item"><div class="ob-why-num">3</div><div><strong>Мгновенные алерты</strong> — аномалии находятся автоматически</div></div>'+
    '<div class="ob-why-item"><div class="ob-why-num">4</div><div><strong>Единое окно</strong> — метрики, экономика, воронки, A/B, фичи</div></div>'+
    '<div class="ob-why-item"><div class="ob-why-num">5</div><div><strong>Дизайн Точки</strong> — токены и компоненты дизайн-системы</div></div>'+
  '</div>'+
  '<div class="ob-footer"><button class="ob-cta" onclick="showPage(\'dashboard\',null)">Начать работу →</button>'+
  '<p class="ob-footer-note">Huginn — ворон Одина, олицетворение мысли. Видит всё, знает всё, подсказывает вовремя.</p></div>';
}

function renderGlossary(el){
  var h='<div class="glossary-intro">Здесь собраны все термины, которые встречаются в дашборде. Наведи на иконку '+
    '<span class="tip-trigger" data-term="DAU">ℹ️</span> рядом с любым термином на других страницах — появится подсказка.</div>'+
    '<div class="glossary-search"><input type="text" id="glossaryQ" placeholder="Поиск термина…"></div>'+
    '<div class="glossary-grid" id="glossaryList"></div>';
  el.innerHTML=h;
  renderGlossaryList('');
  document.getElementById('glossaryQ').addEventListener('input',function(e){renderGlossaryList(e.target.value);});
}

function renderGlossaryList(q){
  var el=document.getElementById('glossaryList'); if(!el) return;
  var h='';
  Object.keys(GLOSSARY).forEach(function(term){
    var g=GLOSSARY[term];
    if(q && term.toLowerCase().indexOf(q.toLowerCase())===-1 && g.short.toLowerCase().indexOf(q.toLowerCase())===-1 && g.full.toLowerCase().indexOf(q.toLowerCase())===-1) return;
    h+='<div class="glossary-card"><div class="glossary-term">'+term+'</div><div class="glossary-short">'+g.short+'</div><div class="glossary-full">'+g.full+'</div></div>';
  });
  if(!h) h='<div style="color:var(--ink-tertiary);font-size:13px;padding:20px">Ничего не найдено</div>';
  el.innerHTML=h;
}

showPage('onboarding',document.querySelector('#sideNav button.active'));

