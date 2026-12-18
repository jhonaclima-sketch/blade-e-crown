
(function(){
"use strict";
var WHATS = "5542999999999"; /* número de exemplo — trocar pelo real */

/* ---------- dados ---------- */
var STYLES = [
 {id:"skin-fade", name:"Skin Fade", price:55, img:"skin-fade.jpg",
  desc:"Laterais que somem na pele e topo com textura. O queridinho da casa: moderno, marcante e combina com barba cheia ou por fazer.",
  meta:["Manutenção: <b>2–3 semanas</b>","Tempo na cadeira: <b>40 min</b>","Combina com: <b>barba cheia</b>"]},
 {id:"quiff", name:"Quiff", price:60, img:"quiff.webp",
  desc:"Topo alto penteado para trás, com volume e presença. Clássico com atitude — o corte de quem entra na sala e todo mundo nota.",
  meta:["Manutenção: <b>3–4 semanas</b>","Tempo na cadeira: <b>45 min</b>","Finalização: <b>pomada matte</b>"]},
 {id:"crew-cut", name:"Crew Cut", price:50, img:"crew-cut.jpg",
  desc:"Curto, limpo e zero esforço no dia a dia. Laterais baixas, topo uniforme e aquele ar de quem acordou pronto.",
  meta:["Manutenção: <b>3 semanas</b>","Tempo na cadeira: <b>30 min</b>","Dia a dia: <b>sem produto</b>"]}
];
var SERVICES = [
 {id:"corte", name:"Corte", price:55, time:40, desc:"Máquina e tesoura no seu estilo — skin fade, quiff, crew cut ou o clássico social.",
  items:["Consulta de estilo","Lavagem + finalização","Contorno na navalha"]},
 {id:"barba", name:"Barba na Navalha", price:40, time:30, desc:"O ritual clássico: toalha quente, espuma, lâmina aberta e óleo finalizador.",
  items:["Toalha quente","Desenho e alinhamento","Óleo e balm finalizadores"]},
 {id:"ritual", name:"Ritual Completo", price:85, time:70, featured:true, desc:"Corte + barba + toalha quente. Você senta uma pessoa e levanta outra.",
  items:["Corte completo","Barba na navalha","Massagem capilar","Bebida por conta da casa"]},
 {id:"sobrancelha", name:"Sobrancelha", price:20, time:10, desc:"Limpeza e desenho na navalha, sem tirar o ar masculino.",
  items:["Desenho na navalha","Alinhamento natural"]},
 {id:"pigmentacao", name:"Pigmentação", price:35, time:20, desc:"Disfarce de falhas e reforço do contorno com pigmento temporário.",
  items:["Aplicação precisa","Efeito natural por até 7 dias"]},
 {id:"infantil", name:"Corte Infantil", price:40, time:35, desc:"Para os pequenos reis, a partir de 8 anos, com paciência em dobro.",
  items:["Corte na tesoura e máquina","Certificado de primeiro corte"]}
];
var BARBERS = [
 {id:"rafa", name:"Rafa “Lâmina”", role:"Fundador · fades e desenhos", img:"barbeiro1.jpg",
  bio:"12 anos de máquina na mão. Se o degradê tem nome, ele já fez — e inventou dois."},
 {id:"diego", name:"Diego Prado", role:"Clássicos e navalha", img:"barbeiro2.png",
  bio:"Especialista no ritual antigo: toalha quente, navalha aberta e conversa boa."},
 {id:"qualquer", name:"Primeiro disponível", role:"Sem preferência", img:"maquina.jpg",
  bio:"Quem estiver livre primeiro te atende — padrão Blade & Crown garantido."}
];
var TIMES = ["09:00","09:45","10:30","11:15","13:00","13:45","14:30","15:15","16:00","16:45","17:30","18:15","19:00"];

var state = {style:"skin-fade", service:"ritual", barber:"qualquer", day:null, time:null};

/* ---------- abertura ---------- */
var intro = document.getElementById("intro");
var title = document.getElementById("intro-title");
title.innerHTML = title.textContent.split("").map(function(ch,i){
  if(ch==="\n") return "<br>";
  return "<span style='animation-delay:"+(0.35+i*0.055)+"s'>"+(ch===" "?"&nbsp;":ch)+"</span>";
}).join("");
var introTimers = [];
function playIntro(){
  intro.classList.remove("unwrap","open","done");
  document.body.style.overflow = "hidden";
  introTimers.forEach(clearTimeout); introTimers = [];
  introTimers.push(setTimeout(function(){ intro.classList.add("unwrap"); }, 1500));
  introTimers.push(setTimeout(function(){ intro.classList.add("open"); }, 1920));
  introTimers.push(setTimeout(endIntro, 2950));
}
function endIntro(){
  intro.classList.add("done");
  document.body.style.overflow = "";
  document.querySelectorAll(".hero .reveal").forEach(function(el,i){
    setTimeout(function(){ el.classList.add("in"); }, i*130);
  });
  startCounters();
}
document.getElementById("skip").addEventListener("click", function(){
  introTimers.forEach(clearTimeout);
  intro.classList.add("open"); setTimeout(endIntro, 650);
});
document.getElementById("replay").addEventListener("click", function(){
  window.scrollTo({top:0,behavior:"smooth"}); setTimeout(playIntro, 450);
});
playIntro();
setTimeout(function(){ if(!intro.classList.contains('done')) endIntro(); }, 5200);

/* ---------- contadores ---------- */
var counted = false;
function startCounters(){
  if(counted) return; counted = true;
  document.querySelectorAll("[data-count]").forEach(function(el){
    var target = +el.dataset.count, suffix = el.dataset.suffix || "", t0 = null;
    function step(t){
      if(!t0) t0 = t;
      var p = Math.min((t-t0)/1600, 1), e = 1-Math.pow(1-p,3);
      el.textContent = Math.round(target*e).toLocaleString("pt-BR") + suffix;
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ---------- marquee ---------- */
(function(){
  var words = ["Skin Fade","Quiff","Crew Cut","Barba na Navalha","Toalha Quente","Ritual Completo","Clube da Coroa"];
  var half = words.map(function(w){ return "<span>"+w+" <i>✂</i></span>"; }).join("");
  document.getElementById("marquee").innerHTML = half + half;
})();

/* ---------- seletor de estilos ---------- */
var styleBtns = document.getElementById("style-btns");
STYLES.forEach(function(s){
  var b = document.createElement("button");
  b.type = "button"; b.className = "style-btn" + (s.id===state.style ? " on" : "");
  b.setAttribute("role","tab"); b.dataset.style = s.id;
  b.innerHTML = "<img src='"+s.img+"' alt=''><span><b>"+s.name+"</b><small>R$ "+s.price+" · toque para ver</small></span><span class='go'>→</span>";
  b.addEventListener("click", function(){ setStyle(s.id, true); });
  styleBtns.appendChild(b);
});
var autoTimer = setInterval(autoStyle, 4200);
function autoStyle(){
  var i = STYLES.findIndex(function(s){ return s.id===state.style; });
  setStyle(STYLES[(i+1)%STYLES.length].id, false);
}
function setStyle(id, manual){
  state.style = id;
  if(manual){ clearInterval(autoTimer); }
  var s = STYLES.find(function(x){ return x.id===id; });
  document.querySelectorAll("[data-style-img]").forEach(function(img){
    img.classList.toggle("on", img.dataset.styleImg===id);
  });
  document.querySelectorAll(".style-btn").forEach(function(b){
    b.classList.toggle("on", b.dataset.style===id);
  });
  document.getElementById("stage-name").textContent = s.name;
  document.getElementById("stage-price").textContent = "R$ " + s.price;
  document.getElementById("style-desc").textContent = s.desc;
  document.getElementById("style-meta").innerHTML =
    s.meta.map(function(m){ return "<span class='chip'>"+m+"</span>"; }).join("");
  syncPills("book-styles", "style"); updateSummary();
}
document.getElementById("want-style").addEventListener("click", function(){
  document.getElementById("reserva").scrollIntoView({behavior:"smooth"});
});

/* inclinação 3D da foto, como a cabeça do reel */
var stage = document.getElementById("stage");
function tilt(x, y){
  stage.style.transform = "rotateY("+(x*10)+"deg) rotateX("+(-y*8)+"deg)";
}
stage.addEventListener("pointermove", function(e){
  var r = stage.getBoundingClientRect();
  tilt((e.clientX-r.left)/r.width - .5, (e.clientY-r.top)/r.height - .5);
});
stage.addEventListener("pointerleave", function(){ stage.style.transform = ""; });
if(window.DeviceOrientationEvent){
  window.addEventListener("deviceorientation", function(e){
    if(e.gamma==null) return;
    var r = stage.getBoundingClientRect();
    if(r.bottom < 0 || r.top > innerHeight) return;
    tilt(Math.max(-.5, Math.min(.5, e.gamma/60)), Math.max(-.5, Math.min(.5, (e.beta-45)/60)));
  });
}

/* ---------- serviços ---------- */
var svcGrid = document.getElementById("svc-grid");
SERVICES.forEach(function(s){
  var card = document.createElement("article");
  card.className = "svc reveal" + (s.featured ? " featured" : "");
  card.innerHTML =
    (s.featured ? "<span class='badge'>Mais pedido</span>" : "") +
    "<h3>"+s.name+"</h3><p class='desc'>"+s.desc+"</p><ul>" +
    s.items.map(function(i){ return "<li>"+i+"</li>"; }).join("") + "</ul>" +
    "<div class='foot'><span class='price'><small>R$</small> "+s.price+"</span><span class='time'>"+s.time+" min</span></div>" +
    "<button class='btn "+(s.featured?"btn-red":"btn-ghost")+" pick' type='button'>Reservar este</button>";
  card.querySelector(".pick").addEventListener("click", function(){
    state.service = s.id; syncPills("book-services","service"); updateSummary();
    document.getElementById("reserva").scrollIntoView({behavior:"smooth"});
  });
  svcGrid.appendChild(card);
});

/* ---------- barbeiros ---------- */
var barberGrid = document.getElementById("barber-grid");
BARBERS.forEach(function(b){
  var card = document.createElement("button");
  card.type = "button"; card.className = "barber reveal" + (b.id===state.barber ? " on" : "");
  card.dataset.barber = b.id;
  card.innerHTML = "<span class='ph'><img src='"+b.img+"' alt='Foto de "+b.name+"'></span>" +
    "<span class='bd' style='display:block'><span class='role'>"+b.role+"</span><h3>"+b.name+"</h3>" +
    "<p>"+b.bio+"</p><span class='sel'>"+(b.id===state.barber?"✓ Selecionado":"Toque para escolher")+"</span></span>";
  card.addEventListener("click", function(){ setBarber(b.id); });
  barberGrid.appendChild(card);
});
function setBarber(id){
  state.barber = id;
  document.querySelectorAll(".barber").forEach(function(c){
    var on = c.dataset.barber===id;
    c.classList.toggle("on", on);
    c.querySelector(".sel").textContent = on ? "✓ Selecionado" : "Toque para escolher";
  });
  syncPills("book-barbers","barber"); updateSummary();
}

/* ---------- reserva: pílulas ---------- */
function buildPills(elId, items, key, labelFn){
  var box = document.getElementById(elId);
  items.forEach(function(it){
    var b = document.createElement("button");
    b.type = "button"; b.className = "pill"; b.dataset.val = it.id;
    b.innerHTML = labelFn(it);
    b.addEventListener("click", function(){
      if(key==="style") setStyle(it.id, true);
      else if(key==="barber") setBarber(it.id);
      else { state[key] = it.id; syncPills(elId, key); updateSummary(); }
    });
    box.appendChild(b);
  });
  syncPills(elId, key);
}
function syncPills(elId, key){
  document.querySelectorAll("#"+elId+" .pill").forEach(function(p){
    p.classList.toggle("on", p.dataset.val===state[key]);
  });
}
buildPills("book-services", SERVICES, "service", function(s){ return s.name+" <small>· R$ "+s.price+"</small>"; });
buildPills("book-styles", STYLES.concat([{id:"outro",name:"Outro / a decidir"}]), "style",
  function(s){ return s.name; });
buildPills("book-barbers", BARBERS, "barber", function(b){ return b.name; });

/* dias: próximos 7, fechado dom/seg */
var dayNames = ["dom","seg","ter","qua","qui","sex","sáb"];
var daysBox = document.getElementById("book-days");
var today = new Date(); today.setHours(0,0,0,0);
var firstDayBtn = null;
for(var d=0; d<7; d++){
  (function(offset){
    var date = new Date(today.getTime() + offset*86400000);
    var closed = date.getDay()===0 || date.getDay()===1;
    var b = document.createElement("button");
    b.type = "button"; b.className = "day"; b.disabled = closed;
    b.innerHTML = "<small>"+(offset===0?"hoje":dayNames[date.getDay()])+"</small><b>"+date.getDate()+"</b>" +
      (closed ? "<small>fechado</small>" : "<small>"+(date.getMonth()+1)+"</small>");
    b.addEventListener("click", function(){
      state.day = date; state.time = null;
      daysBox.querySelectorAll(".day").forEach(function(x){ x.classList.remove("on"); });
      b.classList.add("on"); buildTimes(); updateSummary();
    });
    daysBox.appendChild(b);
    if(!firstDayBtn && !closed){ firstDayBtn = b; }
  })(d);
}
if(firstDayBtn) firstDayBtn.click();
function buildTimes(){
  var box = document.getElementById("book-times"); box.innerHTML = "";
  var now = new Date();
  var isToday = state.day && state.day.getTime()===today.getTime();
  var saturday = state.day && state.day.getDay()===6;
  TIMES.forEach(function(t){
    if(saturday && t > "17:30") return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "time"; b.textContent = t;
    if(isToday){
      var parts = t.split(":"), slot = new Date(today.getTime());
      slot.setHours(+parts[0], +parts[1], 0, 0);
      if(slot <= now) b.disabled = true;
    }
    /* alguns horários "ocupados" de forma estável por dia, para parecer agenda real */
    if(state.day && !b.disabled){
      var seed = (state.day.getDate()*3 + parseInt(t.slice(0,2),10)*2 + parseInt(t.slice(3),10)/15) % 4;
      if(seed===0) b.disabled = true;
    }
    b.addEventListener("click", function(){
      state.time = t;
      box.querySelectorAll(".time").forEach(function(x){ x.classList.remove("on"); });
      b.classList.add("on"); updateSummary();
    });
    box.appendChild(b);
  });
}

/* ---------- resumo + WhatsApp ---------- */
function fmtDay(date){
  return date.toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"});
}
function updateSummary(){
  var svc = SERVICES.find(function(s){ return s.id===state.service; });
  var sty = STYLES.find(function(s){ return s.id===state.style; });
  var bar = BARBERS.find(function(b){ return b.id===state.barber; });
  document.getElementById("sum-service").textContent = svc ? svc.name : "—";
  document.getElementById("sum-style").textContent = sty ? sty.name : "Outro / a decidir";
  document.getElementById("sum-barber").textContent = bar ? bar.name : "—";
  document.getElementById("sum-when").textContent =
    state.day ? fmtDay(state.day) + (state.time ? " · " + state.time : " · escolha o horário") : "—";
  document.getElementById("sum-time").textContent = svc ? svc.time + " min" : "—";
  document.getElementById("sum-total").textContent = svc ? "R$ " + svc.price : "R$ 0";
}
document.getElementById("send-wa").addEventListener("click", function(){
  var err = document.getElementById("book-err");
  var nome = document.getElementById("nome").value.trim();
  var obs = document.getElementById("obs").value.trim();
  if(!state.day || !state.time || !nome){
    err.textContent = !nome ? "Conta pra gente seu nome para segurar a cadeira. 🙂"
      : "Escolha o dia e o horário para fechar a reserva.";
    err.classList.add("show");
    if(!nome) document.getElementById("nome").focus();
    return;
  }
  err.classList.remove("show");
  var svc = SERVICES.find(function(s){ return s.id===state.service; });
  var sty = STYLES.find(function(s){ return s.id===state.style; });
  var bar = BARBERS.find(function(b){ return b.id===state.barber; });
  var msg = "Olá, Blade & Crown! ✂️ Quero reservar:\n" +
    "• Nome: " + nome + "\n" +
    "• Serviço: " + svc.name + " (R$ " + svc.price + ")\n" +
    "• Estilo: " + (sty ? sty.name : "Outro / a decidir na cadeira") + "\n" +
    "• Barbeiro: " + bar.name + "\n" +
    "• Quando: " + fmtDay(state.day) + " às " + state.time +
    (obs ? "\n• Obs.: " + obs : "") +
    "\nPode confirmar? Obrigado!";
  window.open("https://wa.me/" + WHATS + "?text=" + encodeURIComponent(msg), "_blank");
});
document.getElementById("wa-float").href =
  "https://wa.me/" + WHATS + "?text=" + encodeURIComponent("Olá, Blade & Crown! Quero agendar um horário. ✂️");

/* ---------- scroll: nav, reveal, parallax ---------- */
var nav = document.getElementById("nav");
var pxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
var ticking = false;
function onScroll(){
  nav.classList.toggle("scrolled", window.scrollY > 40);
  if(!ticking){
    ticking = true;
    requestAnimationFrame(function(){
      pxEls.forEach(function(el){
        var r = el.getBoundingClientRect();
        if(r.bottom < 0 || r.top > innerHeight) return;
        var off = (r.top + r.height/2 - innerHeight/2) * parseFloat(el.dataset.parallax);
        el.style.transform = "translateY(" + (-off).toFixed(1) + "px)";
      });
      ticking = false;
    });
  }
}
window.addEventListener("scroll", onScroll, {passive:true});
onScroll();
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
  });
},{threshold:.06,rootMargin:'0px 0px 28% 0px'});
document.querySelectorAll(".reveal").forEach(function(el){
  if(!el.closest(".hero")) io.observe(el);
});
setStyle(state.style, false);
updateSummary();
})();
