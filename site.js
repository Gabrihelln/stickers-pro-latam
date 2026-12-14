// ====== CONFIGURACIÓN ======
const CHECKOUT = { basico: "https://pay.hotmart.com/K108946204J?checkoutMode=10", completo: "https://pay.hotmart.com/L108948883O?checkoutMode=10" }; // Gabriel envía los links

const BENEFICIOS = [
  ["✨","Historias más bonitas","Una apariencia profesional y elegante que refleja el valor de tu trabajo."],
  ["👀","Retén la atención","Elementos que hacen que las personas se detengan y lean lo que tienes para decir."],
  ["💬","Más interacción","Stickers estratégicos que generan clics, respuestas e interacciones reales."],
  ["⚡","Contenido rápido","No pierdas más tiempo intentando crear. Copia, pega y publica en segundos."]
];
const ORGANIZACION = [
  "60 nichos: ventas, belleza, comida, moda, hogar, rutina, fe, salud y más",
  "Cada sticker en 2 versiones: sin borde y con borde punteado",
  "5 estilos de letra diferentes para cada frase",
  "+500 trazos, flechas, círculos y marcos sueltos para editar tus fotos",
  "PNG transparente: funciona en Instagram y WhatsApp, Android y iPhone"
];
const BONOS = [
  ["bono-1.jpg","Bono 01:","+1.600 Fechas Especiales","Año Nuevo, San Valentín, Día de la Mujer, de la Madre, del Padre, Black Friday, cumpleaños y vuelta a clases.","US$ 9"],
  ["bono-2.jpg","Bono 02:","Sombras y Mockups","300 sombras de luz, sombras de piso, efectos y marcos (celular, polaroid, arco) para que tus productos se vean profesionales.","US$ 9"],
  ["bono-3.jpg","Bono 03:","English Vibes","+1.600 stickers en inglés para quien ama mezclar idiomas: good vibes, self love, business, fitness y más.","US$ 9"],
  ["bono-4.jpg","Bono 04:","400 Capas + 30 Fondos","Capas para tus Destacados en 5 colores y fondos listos para tus Historias y Estados.","US$ 7"]
];
const LISTA_BASICO = ["+24.000 stickers en 60 nichos","+500 trazos y flechas","Con y sin borde, 5 estilos","Acceso de por vida e inmediato","7 días de garantía"];
const LISTA_COMPLETO = ["+24.000 stickers en 60 nichos","+500 trazos y flechas","Con y sin borde, 5 estilos","Acceso de por vida e inmediato"];
const LISTA_BONOS = ["+1.600 Fechas Especiales","Sombras y Mockups","English Vibes (+1.600 en inglés)","400 Capas + 30 Fondos"];
const FAQ = [
  ["¿Cómo recibo el material?","Después del pago recibes en tu correo el acceso a la carpeta con todos los stickers, separados por nicho. Puedes descargar solo lo que necesitas."],
  ["¿Funciona en iPhone y Android?","Sí. Son imágenes PNG con fondo transparente: las guardas en tu galería y las pegas en tus Historias de Instagram o Estados de WhatsApp."],
  ["¿Necesito alguna app de pago?","No. Solo necesitas Instagram o WhatsApp. Si quieres, puedes usarlos también en Canva o CapCut."],
  ["¿El pago es seguro?","Sí. El pago se procesa en una plataforma segura y tus datos están protegidos."],
  ["¿Tengo garantía?","Sí. Tienes 7 días para probar. Si no te gusta, pides el reembolso y te devolvemos el 100%."]
];
// ====== RENDER ======
const $=s=>document.querySelector(s);
$("#beneficios").innerHTML=BENEFICIOS.map(([i,t,d])=>`<div class="card"><div class="ic">${i}</div><h4>${t}</h4><p>${d}</p></div>`).join("");
$("#organizacion").innerHTML=ORGANIZACION.map(x=>`<li>${x}</li>`).join("");
$("#bonos").innerHTML=BONOS.map(([img,k,t,d,p])=>`<div class="bono"><img src="assets/${img}" alt="${t}"><div><b>${k}</b><h4>${t}</h4><p>${d}</p><p class="old"><s>${p}</s><strong>GRATIS en el Plan Completo</strong></p></div></div>`).join("");
$("#lista-basico").innerHTML=LISTA_BASICO.map(x=>`<li>${x}</li>`).join("");
$("#lista-completo").innerHTML=LISTA_COMPLETO.map(x=>`<li><b>${x}</b></li>`).join("");
$("#lista-bonos").innerHTML=LISTA_BONOS.map(x=>`<li>${x}</li>`).join("");
$("#faq").innerHTML=FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("");
document.querySelectorAll("[data-plan]").forEach(a=>{const u=CHECKOUT[a.dataset.plan];if(u)a.href=u;else a.addEventListener("click",e=>{e.preventDefault();alert("Checkout aún no configurado");});
  a.addEventListener("click",()=>{if(window.fbq){fbq("trackCustom","CliqueCheckout",{plano:a.dataset.plan});fbq("track","InitiateCheckout",{content_name:"Stickers Pro "+a.dataset.plan,currency:"USD",value:a.dataset.plan==="completo"?6.90:3.90});}});});
// carrusel
const track=$("#track"),dots=$("#dots"),N=21;
track.innerHTML=Array.from({length:N},(_,i)=>`<img src="assets/story-${String(i+1).padStart(2,"0")}.jpg" alt="Muestra ${i+1}" loading="lazy">`).join("");
dots.innerHTML=Array.from({length:N},()=>"<i></i>").join("");
const imgs=[...track.children],ds=[...dots.children];let cur=4,pausa=0,tScroll;
function marca(i){cur=i;imgs.forEach((im,k)=>im.classList.toggle("on",k===cur));ds.forEach((d,k)=>d.classList.toggle("on",k===cur));}
function go(i,suave=true){marca((i+N)%N);const im=imgs[cur];
  track.scrollTo({left:im.offsetLeft-track.clientWidth/2+im.offsetWidth/2,behavior:suave?"smooth":"auto"});}
function maisPerto(){const c=track.scrollLeft+track.clientWidth/2;let m=0,d=1e9;
  imgs.forEach((im,k)=>{const x=Math.abs(im.offsetLeft+im.offsetWidth/2-c);if(x<d){d=x;m=k;}});return m;}
function interage(){pausa=Date.now()+6000;}
track.addEventListener("scroll",()=>{clearTimeout(tScroll);tScroll=setTimeout(()=>{const k=maisPerto();if(k!==cur)marca(k);},120);},{passive:true});
["pointerdown","touchstart","wheel"].forEach(ev=>track.addEventListener(ev,interage,{passive:true}));
$(".prev").onclick=()=>{interage();go(cur-1);};$(".next").onclick=()=>{interage();go(cur+1);};
imgs.forEach((im,k)=>im.onclick=()=>{interage();go(k);});
setInterval(()=>{if(Date.now()>pausa&&!document.hidden)go(cur+1);},3500);go(cur,false);
