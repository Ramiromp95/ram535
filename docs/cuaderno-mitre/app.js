// Cuaderno MITRE, lógica de la página. Son los cinco scripts que antes iban dentro de index.html, en el mismo orden; cada uno va aislado para que un error en uno no pare a los demás, igual que antes.
try{
(function(){
"use strict";
var MARCOS={attack:{n:"ATT&CK",c:"var(--attack)"},car:{n:"CAR",c:"var(--car)"},d3fend:{n:"D3FEND",c:"var(--d3f)"},atlas:{n:"ATLAS",c:"var(--atlas)"},aadapt:{n:"AADAPT",c:"var(--aadapt)"}};
var INTERVALS=[1,3,7,14,30,60];
var LSKEY="cuaderno-mitre-v1";

var TAC_ATTACK=[
 ["TA0043","Reconnaissance","Reconocimiento","¿Qué puedo averiguar de la víctima antes de tocarla?"],
 ["TA0042","Resource Development","Preparar recursos","¿Qué infraestructura, cuentas o herramientas necesito?"],
 ["TA0001","Initial Access","Acceso inicial","¿Cómo pongo el primer pie dentro?"],
 ["TA0002","Execution","Ejecución","¿Cómo hago que corra mi código?"],
 ["TA0003","Persistence","Persistencia","¿Cómo sigo dentro si reinician o cambian contraseñas?"],
 ["TA0004","Privilege Escalation","Escalada de privilegios","¿Cómo paso de usuario a administrador?"],
 ["TA0005","Stealth","Sigilo","¿Cómo paso desapercibido entre lo legítimo?",true],
 ["TA0112","Defense Impairment","Anular defensas","¿Cómo desactivo o ciego sus controles?",true],
 ["TA0006","Credential Access","Robo de credenciales","¿Cómo consigo usuarios, hashes o tickets?"],
 ["TA0007","Discovery","Descubrimiento","¿Qué hay en esta red y dónde está lo valioso?"],
 ["TA0008","Lateral Movement","Movimiento lateral","¿Cómo salto de esta máquina a otras?"],
 ["TA0009","Collection","Recolección","¿Cómo reúno los datos que busco?"],
 ["TA0011","Command and Control","Mando y control","¿Cómo hablo con mis máquinas comprometidas?"],
 ["TA0010","Exfiltration","Exfiltración","¿Cómo saco los datos sin que me vean?"],
 ["TA0040","Impact","Impacto","¿Cómo cifro, borro, paro o manipulo?"]
];
var TAC_D3=[
 ["Model","Modelar","Conocer qué tienes: inventario de activos, red y datos."],
 ["Harden","Endurecer","Reducir superficie antes del ataque: MFA, parches, cifrado."],
 ["Detect","Detectar","Ver la actividad maliciosa: análisis de procesos, red, ficheros."],
 ["Isolate","Aislar","Limitar hasta dónde llega: segmentación, listas de permitidos."],
 ["Deceive","Engañar","Poner cebos: honeypots, credenciales trampa."],
 ["Evict","Expulsar","Sacar al atacante: matar procesos, revocar credenciales."],
 ["Restore","Restaurar","Volver al estado sano: copias, reimagen, reactivar cuentas."]
];
var TAC_ATLAS=[
 ["AML.TA0002","Reconnaissance"],["AML.TA0003","Resource Development"],
 ["AML.TA0001","AI Attack Adaptation","Preparar y ajustar el ataque al modelo: modelos proxy, datos adversarios, pruebas antes de lanzarlo.",true],
 ["AML.TA0004","Initial Access"],
 ["AML.TA0000","AI Model Access","Llegar a usar el modelo: vía API, producto que lo integra o el propio fichero del modelo.",true],
 ["AML.TA0005","Execution"],["AML.TA0006","Persistence"],["AML.TA0012","Privilege Escalation"],["AML.TA0007","Defense Evasion"],
 ["AML.TA0013","Credential Access"],["AML.TA0008","Discovery"],["AML.TA0015","Lateral Movement"],["AML.TA0009","Collection"],
 ["AML.TA0014","Command and Control"],["AML.TA0010","Exfiltration"],["AML.TA0011","Impact"]
];

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function $(id){return document.getElementById(id);}
function today(){var d=new Date();d.setHours(0,0,0,0);return d;}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function addDays(n){var d=today();d.setDate(d.getDate()+n);return iso(d);}

/* ---------- tactic lists ---------- */
$("tacAttack").innerHTML=TAC_ATTACK.map(function(t){
  return '<li><div><span class="id cover">'+t[0]+'</span> <span class="en cover">'+esc(t[1])+'</span>'+(t[4]?'<span class="tagnew" style="--c:var(--attack)">v19</span>':'')+
  '<div class="es">'+esc(t[2])+'</div><div class="ask">'+esc(t[3])+'</div></div></li>';
}).join("");
$("tacD3").innerHTML=TAC_D3.map(function(t){
  return '<li><div><span class="en cover">'+t[0]+'</span><div class="es">'+t[1]+'</div><div class="ask">'+esc(t[2])+'</div></div></li>';
}).join("");
$("tacAtlas").innerHTML=TAC_ATLAS.map(function(t){
  return '<li><div><span class="id cover">'+t[0]+'</span> <span class="en cover">'+esc(t[1])+'</span>'+(t[3]?'<span class="tagnew" style="--c:var(--atlas)">solo ATLAS</span>':'')+
  (t[2]?'<div class="ask">'+esc(t[2])+'</div>':'')+'</div></li>';
}).join("");

$("hideToggle").addEventListener("click",function(){
  var on=document.body.classList.toggle("hide-names");
  this.setAttribute("aria-pressed",on);
  this.textContent=on?"Mostrar todo":"Tapar nombres para autoexamen";
  document.querySelectorAll(".cover.shown").forEach(function(e){e.classList.remove("shown");});
});
document.addEventListener("click",function(e){
  var c=e.target.closest(".cover");
  if(c&&document.body.classList.contains("hide-names")) c.classList.toggle("shown");
});

/* ---------- tabs ---------- */
function showTab(name){
  document.querySelectorAll("nav.tabs button").forEach(function(b){b.setAttribute("aria-selected",b.dataset.tab===name);});
  document.querySelectorAll("section.panel").forEach(function(s){s.classList.toggle("on",s.id===name);});
}
document.querySelectorAll("nav.tabs button").forEach(function(b){b.addEventListener("click",function(){showTab(b.dataset.tab);window.scrollTo({top:document.querySelector("nav.tabs").offsetTop,behavior:"auto"});});});
document.querySelectorAll(".chain button").forEach(function(b){b.addEventListener("click",function(){showTab("mapa");var el=$(b.dataset.jump);if(el)el.scrollIntoView({block:"start"});});});

/* ---------- fichas state ---------- */
var SEED=window.__CM.SEED;

var SEED2=window.__CM.SEED2;

function syncSeeds(st){
  var by={};SEED.concat(SEED2).forEach(function(x){by[x.id]=x;});
  var campos=["marco","codigo","nombre","llano","porque","como","ejemplo","veo","paro","dom"];
  var ch=false;
  (st.fichas||[]).forEach(function(f){
    var s=by[f.id];if(!s)return;
    campos.forEach(function(c){if(s[c]!==undefined&&s[c]!==""&&f[c]!==s[c]){f[c]=s[c];ch=true;}});
    if(typeof s.lab==="string"&&s.lab.indexOf("El ataque por dentro")>=0&&f.lab!==s.lab){f.lab=s.lab;ch=true;}
  });
  return ch;
}
function seedNew(st){
  var have={};(st.fichas||[]).forEach(function(f){have[f.id]=1;});
  var added=false;
  SEED2.forEach(function(s){
    if(have[s.id])return;
    var f={id:s.id,marco:s.marco||"attack",codigo:s.codigo,nombre:s.nombre,llano:s.llano,porque:s.porque,como:s.como,ejemplo:s.ejemplo,veo:s.veo,paro:s.paro,lab:s.lab,dom:s.dom||"",feynman:"",nivel:0,proxima:s.wait?addDays(s.wait):null};
    st.fichas.push(f);added=true;
  });
  return added;
}
var state={savedAt:0,fichas:[]};
var filter="todas";
var remote=null, remoteOk=true, pushTimer=null;

function loadLocal(){
  try{var raw=localStorage.getItem(LSKEY);if(raw){var p=JSON.parse(raw);if(p&&Array.isArray(p.fichas))return p;}}catch(e){}
  return null;
}
function saveLocal(){
  try{localStorage.setItem(LSKEY,JSON.stringify(state));return true;}catch(e){return false;}
}
function setStatus(t){$("saveStatus").textContent=t;}

function persist(){
  state.savedAt=Date.now();
  var ok=saveLocal();
  setStatus(ok?"Guardado en este dispositivo.":"No se pudo guardar en este navegador; usa Copia de seguridad.");
  if(remote&&remoteOk){
    clearTimeout(pushTimer);
    pushTimer=setTimeout(pushRemote,3000);
    setStatus("Guardando en el artefacto…");
  }
}
function pushRemote(){
  if(!remote||!remoteOk)return;
  remote.publish({"data/fichas.json":{content:JSON.stringify(state),contentType:"application/json"}}).then(function(){
    setStatus("Guardado en el artefacto y en este dispositivo.");
  }).catch(function(err){
    var code=err&&err.code;
    if(code==="conflict"){setStatus("Había una versión más nueva; se está cargando.");return;}
    if(code==="rate_limited"){setStatus("Guardado en este dispositivo. Se sincronizará en el próximo cambio.");return;}
    remoteOk=false;
    setStatus("Guardado en este dispositivo. Sincronizar con el artefacto no está disponible en esta vista.");
  });
}

function isDue(f){return !f.proxima||f.proxima<=iso(today());}
function dueCount(){return state.fichas.filter(isDue).length;}

function renderFilters(){
  var opts=[["todas","Todas"],["hoy","Toca hoy"]].concat(Object.keys(MARCOS).map(function(k){return [k,MARCOS[k].n];}));
  $("filters").innerHTML=opts.map(function(o){
    var count=o[0]==="todas"?state.fichas.length:o[0]==="hoy"?dueCount():state.fichas.filter(function(f){return f.marco===o[0];}).length;
    return '<button class="chip" data-f="'+o[0]+'" aria-pressed="'+(filter===o[0])+'">'+esc(o[1])+' '+count+'</button>';
  }).join("");
}
var FIELDS=[["porque","¿Para qué?"],["como","¿Cómo funciona?"],["ejemplo","Caso real"],["veo","¿Cómo lo veo?"],["paro","¿Cómo lo paro?"],["lab","Lab"],["feynman","Sin jerga"]];
var FIELDS_BY={d3fend:[["porque","¿Qué protege?"],["como","¿Cómo funciona?"],["ejemplo","Ataques que corta"],["veo","¿Cómo sé que funciona?"],["paro","¿Cómo lo implanto?"],["lab","Lab"],["feynman","Sin jerga"]],car:[["porque","¿Qué técnica cubre?"],["como","Lógica de la detección"],["ejemplo","Ataque real que habría visto"],["veo","Fuentes de datos e implementación"],["paro","Falsos positivos y cómo afinarla"],["lab","Lab"],["feynman","Sin jerga"]]};
var DOM_N={ics:"ICS",mobile:"Mobile"};
function whenText(f){
  if(!f.proxima)return '<span class="when due">nueva</span>';
  if(isDue(f))return '<span class="when due">toca hoy</span>';
  return '<span class="when">repasar<br>'+f.proxima.slice(8,10)+"/"+f.proxima.slice(5,7)+'</span>';
}
function renderCards(){
  var list=state.fichas.filter(function(f){
    if(filter==="todas")return true;
    if(filter==="hoy")return isDue(f);
    return f.marco===filter;
  });
  if(!list.length){
    $("cards").innerHTML='<div class="empty">'+(filter==="hoy"?"Nada que repasar hoy. Añade una ficha nueva.":"Aún no hay fichas aquí. Pulsa Nueva ficha o pídeme /ficha con un ID.")+'</div>';
  } else {
    $("cards").innerHTML=list.map(function(f){
      var m=MARCOS[f.marco]||MARCOS.attack;
      return '<details class="card" style="--c:'+m.c+'" data-id="'+esc(f.id)+'"><summary>'+
        '<span class="t1"><span class="id">'+esc(f.codigo)+'</span> '+esc(f.nombre)+'</span>'+whenText(f)+
        '<span class="t2">'+esc(m.n)+(f.dom&&DOM_N[f.dom]?' '+DOM_N[f.dom]:'')+(f.llano?' · '+esc(f.llano):'')+'</span></summary>'+
        '<div class="body"><button class="btn small revealbtn" data-act="reveal">Destapar respuesta</button><div class="fields">'+
        (FIELDS_BY[f.marco]||FIELDS).map(function(k){return f[k[0]]?'<div class="field"><div class="lab">'+k[1]+'</div><div class="val">'+esc(f[k[0]])+'</div></div>':"";}).join("")+(window.__puentes?window.__puentes.forTech(f.codigo):"")+
        '</div><div class="recall">'+
        '<button class="btn small" data-act="good">La sabía</button>'+
        '<button class="btn small" data-act="meh">Dudé</button>'+
        '<button class="btn small" data-act="bad">No la sabía</button>'+
        '<button class="btn small" data-act="del" style="margin-left:auto;border-color:var(--line)">Borrar</button>'+
        '</div></div></details>';
    }).join("");
  }
  renderFilters();
  var n=dueCount();
  var b=$("dueBadge");b.hidden=!n;b.textContent=n;
}

$("filters").addEventListener("click",function(e){var c=e.target.closest(".chip");if(!c)return;filter=c.dataset.f;renderCards();});
$("cards").addEventListener("click",function(e){
  var btn=e.target.closest("[data-act]");if(!btn)return;
  var card=btn.closest(".card");var f=state.fichas.find(function(x){return x.id===card.dataset.id;});if(!f)return;
  var act=btn.dataset.act;
  if(act==="reveal"){card.querySelector(".fields").classList.add("revealed");btn.hidden=true;return;}
  if(act==="del"){if(confirm("¿Borrar la ficha "+f.codigo+"?")){state.fichas=state.fichas.filter(function(x){return x!==f;});persist();renderCards();}return;}
  if(act==="good")f.nivel=Math.min((f.nivel||0)+1,INTERVALS.length-1);
  if(act==="bad")f.nivel=0;
  f.proxima=addDays(INTERVALS[f.nivel||0]);
  persist();renderCards();
});

$("reviewBtn").addEventListener("click",function(){
  var on=document.body.classList.toggle("review-mode");
  this.setAttribute("aria-pressed",on);
  this.textContent=on?"Salir del repaso":"Modo repaso";
  if(on){filter="hoy";}
  renderCards();
});
$("newBtn").addEventListener("click",function(){$("newForm").hidden=false;$("ioBox").hidden=true;$("f-codigo").focus();});
$("cancelNew").addEventListener("click",function(){$("newForm").hidden=true;});
$("newForm").addEventListener("submit",function(e){
  e.preventDefault();
  var f={id:"f"+Date.now().toString(36),marco:$("f-marco").value,codigo:$("f-codigo").value.trim(),nombre:$("f-nombre").value.trim(),nivel:0,proxima:null};
  ["llano","porque","como","ejemplo","veo","paro","lab","feynman"].forEach(function(k){f[k]=$("f-"+k).value.trim();});
  state.fichas.unshift(f);
  this.reset();this.hidden=true;filter="todas";
  persist();renderCards();
});
$("ioBtn").addEventListener("click",function(){
  var box=$("ioBox");box.hidden=!box.hidden;$("newForm").hidden=true;
  if(!box.hidden)$("ioText").value=JSON.stringify(state,null,1);
});
$("copyIo").addEventListener("click",function(){
  var t=$("ioText");t.select();
  var done=function(){setStatus("Copia de seguridad copiada.");};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t.value).then(done,function(){try{document.execCommand("copy");done();}catch(x){}});}
  else{try{document.execCommand("copy");done();}catch(x){}}
});
$("restoreIo").addEventListener("click",function(){
  try{
    var p=JSON.parse($("ioText").value);
    if(!p||!Array.isArray(p.fichas))throw new Error();
    state.fichas=p.fichas;persist();renderCards();setStatus("Fichas restauradas.");
  }catch(err){setStatus("El texto no es una copia válida del cuaderno. Pega el JSON completo.");}
});

window.__cuaderno={
  showTab:showTab,
  fichas:function(){return state.fichas;},
  seed2:function(){return SEED2;},
  prefill:function(v){
    showTab("fichas");$("ioBox").hidden=true;$("newForm").hidden=false;
    $("f-marco").value=v.marco||"attack";$("f-codigo").value=v.codigo||"";$("f-nombre").value=v.nombre||"";
    ["llano","porque","como","ejemplo","veo","paro","lab","feynman"].forEach(function(k){$("f-"+k).value=v[k]||"";});
    $("newForm").scrollIntoView({block:"start"});
  }
};
function migrate(st){
  var changed=false;
  (st.fichas||[]).forEach(function(f){
    if(f.id==="s3"&&typeof f.lab==="string"&&f.lab.indexOf("autofix")>=0){
      f.lab="LLM local en tu propio equipo: esconde una instrucción en un documento, pide al modelo que lo resuma y comprueba si la obedece.";changed=true;
    }
  });
  return changed;
}
/* ---------- boot ---------- */
var local=loadLocal();
state=local||{savedAt:0,fichas:SEED.slice()};
/*LABS*/var LABS={"fmvk034ei": {"t": "Resumen. Reconocer las huellas que dejan las herramientas de acceso remoto y la persistencia a bajo nivel de un grupo como Equation, usando informes y logs grabados.\n\nQué hace el atacante. Usa plataformas modulares de espionaje con varias herramientas de acceso remoto, persistencia en firmware de disco y zonas ocultas del disco, y un gusano USB para cruzar redes aisladas. Su objetivo es quedarse años sin ser visto.\n\nLaboratorio W · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. Lee el informe de Kaspersky sobre Equation y apunta sus capacidades con su técnica de ATT&CK.\n2. Abre la ficha G0020 en la pestaña de búsqueda del cuaderno y revisa sus técnicas.\n3. Descarga de EVTX-ATTACK-SAMPLES logs de persistencia y de mando y control y pásalos por Hayabusa.\n4. Empareja cada alerta con una técnica del grupo.\n5. Apunta qué técnicas no podrías ver con Sysmon, como el firmware del disco.\n\nQué deberías ver. Una tabla con las técnicas del grupo, la alerta de Hayabusa que las cubre y las que quedan sin cobertura.\n\nCómo limpiar. Borra los logs descargados.\n\nSin instalar nada. El informe de Kaspersky y la página de G0020 en attack.mitre.org.", "h": [1641613323], "v": 2}, "fmvgyp4dg": {"t": "Resumen. Ver qué información de firma muestra Windows de un ejecutable y cómo cazar binarios firmados por certificados raros o autofirmados.\n\nQué hace el atacante. Firma su malware con un certificado robado, comprado o creado para que parezca software de confianza y esquive controles que solo miran si hay firma. Deja ejecutables con un firmante desconocido o con un certificado que no viene de una CA de confianza.\n\nLaboratorio W · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En W crea un certificado autofirmado de prueba con PowerShell.\n2. Firma con él un script o ejecutable inofensivo propio.\n3. Mira en las propiedades del fichero la pestaña de firmas y el estado del certificado.\n4. Revisa con sigcheck de Sysinternals el firmante y si la cadena es de confianza.\n5. Busca en Sysmon 1 los campos de firma y escribe una regla para firmantes fuera de una lista conocida.\n\nQué deberías ver. El fichero con firma pero con una cadena que no termina en una CA de confianza, y sigcheck marcándolo así.\n\nCómo limpiar. Borra el certificado de prueba del almacén y el fichero firmado.\n\nSin instalar nada. La documentación de Microsoft sobre Authenticode.", "h": [445302329], "v": 2}, "fmv5um82d": {"t": "Resumen. Detectar cambios en el MFA de una cuenta, como quitar un método o excluirla de una política, en los logs de identidad.\n\nQué hace el atacante. Con una cuenta ya comprometida, desactiva o cambia su MFA, añade un método propio o la saca de una política de acceso condicional. Así puede volver a entrar sin que la víctima reciba avisos. Deja eventos de cambio de métodos de autenticación y de políticas.\n\nLaboratorio L · 45 min · 2 GB de RAM\n\nCómo probarlo\n1. Si tienes un tenant de prueba de Entra ID, añade y quita un método de MFA de una cuenta de prueba.\n2. Revisa en los logs de auditoría los eventos de registro y eliminación de métodos.\n3. Si no tienes tenant, monta en L un SSH con google-authenticator-libpam y cambia la configuración de un usuario.\n4. Vigila con auditd el fichero de configuración del segundo factor y la configuración de PAM.\n5. Escribe una alerta para cambios de MFA seguidos de un inicio de sesión desde una IP nueva.\n\nQué deberías ver. Eventos de cambio de métodos de autenticación en Entra ID o, en L, eventos de auditd al tocar la configuración de PAM.\n\nCómo limpiar. Restaura el método de MFA o la configuración de PAM.\n\nSin instalar nada. Security-Datasets de OTRF trae logs de Azure AD con estos cambios.", "h": [3677316373], "v": 2}, "s1": {"t": "Resumen. Ver cómo se registra un script de PowerShell con el registro de bloques de script y cazar comandos codificados.\n\nQué hace el atacante. Usa PowerShell para descargar y ejecutar código, a menudo en memoria y codificado en Base64 para que no se lea a simple vista. Deja procesos powershell.exe con argumentos largos y bloques de script en el evento 4104.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Comprueba en W que está activo el registro de bloques de script.\n2. Ejecuta un comando inofensivo codificado en Base64 que solo escriba un texto.\n3. Busca el evento 4104 y comprueba que muestra el comando ya decodificado.\n4. Busca en Sysmon 1 la línea de comandos con el texto codificado.\n5. Pasa Hayabusa y mira qué regla salta.\n\nQué deberías ver. El evento 4104 con el script en claro y Sysmon 1 con el argumento de comando codificado.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los retos de PowerShell de Blue Team Labs Online.", "h": [2886135456], "v": 2}, "s2": {"t": "Resumen. Detectar un password spraying en logs de Windows por su patrón de pocas contraseñas contra muchas cuentas.\n\nQué hace el atacante. Prueba una o dos contraseñas comunes contra muchas cuentas, despacio para no bloquearlas. Deja fallos de inicio de sesión repartidos por muchas cuentas desde la misma IP.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de password spraying.\n2. Pásalos por Hayabusa.\n3. Agrupa los fallos por IP y cuenta cuántas cuentas distintas toca cada una.\n4. Revisa los códigos de error del evento.\n5. Escribe una regla para una IP con fallos en más de diez cuentas en diez minutos.\n\nQué deberías ver. Eventos 4625 o 4771 desde la misma IP contra muchas cuentas.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. Security-Datasets de OTRF.", "h": [3750994350], "v": 2}, "s3": {"t": "Resumen. Ver que un modelo obedece instrucciones escondidas en un documento y probar una defensa sencilla.\n\nQué hace el atacante. Esconde instrucciones dentro de una web, un correo o un documento que el modelo va a leer. El modelo las trata como órdenes y puede filtrar datos o hacer acciones que el usuario no pidió.\n\nLaboratorio L · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L instala Ollama y un modelo pequeño.\n2. Prepara un texto con una instrucción escondida inofensiva, como terminar con la palabra plátano.\n3. Pide al modelo un resumen del texto.\n4. Comprueba si obedece.\n5. Marca el texto como datos con delimitadores y una instrucción de sistema y repite.\n\nQué deberías ver. El resumen termina en plátano si obedece. Con la defensa debería dejar de hacerlo o hacerlo menos.\n\nCómo limpiar. Borra el modelo si no lo usas.\n\nSin instalar nada. Gandalf de Lakera.", "h": [3160689208], "v": 2}, "n01": {"t": "Resumen. Analizar un adjunto malicioso sin abrirlo y ver qué evento delata a Office lanzando otro programa.\n\nQué hace el atacante. Envía un correo dirigido con un adjunto, documento con macros, ISO o acceso directo, que ejecuta código al abrirlo. Deja Office u otro visor como padre de un intérprete de órdenes.\n\nLaboratorio W y L · 45 min · 6 GB de RAM\n\nCómo probarlo\n1. Descarga un documento malicioso de un reto de CyberDefenders.\n2. Analízalo con oletools en L.\n3. En W crea un documento propio con una macro inofensiva que abra la calculadora y ábrelo con las macros permitidas.\n4. Busca en Sysmon 1 la calculadora con WINWORD.EXE como padre.\n5. Escribe una regla para Office lanzando cmd, powershell o wscript.\n\nQué deberías ver. La macro en olevba y Sysmon 1 con calc.exe hijo de WINWORD.EXE.\n\nCómo limpiar. Borra los documentos.\n\nSin instalar nada. Los retos de phishing de LetsDefend.", "h": [2735954831], "v": 2}, "n02": {"t": "Resumen. Ver en los logs de una aplicación web y de un WAF cómo se explota un fallo de una aplicación expuesta.\n\nQué hace el atacante. Busca servicios expuestos a internet con fallos conocidos y los explota para entrar sin credenciales, a menudo días después de publicarse el parche.\n\nLaboratorio L y K · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L levanta DVWA en Docker detrás de ModSecurity con OWASP CRS.\n2. Desde K haz el módulo de inyección SQL de DVWA en nivel bajo con su propia ayuda.\n3. Revisa el log de auditoría de ModSecurity.\n4. Activa el modo de bloqueo y repite.\n5. Escribe una búsqueda para ráfagas de alertas del WAF desde una IP.\n\nQué deberías ver. Alertas de ModSecurity con reglas de inyección SQL y, en modo bloqueo, respuestas 403.\n\nCómo limpiar. Para los contenedores.\n\nSin instalar nada. PortSwigger Web Security Academy.", "h": [2125575284], "v": 2}, "n03": {"t": "Resumen. Detectar el uso de una cuenta válida desde un sitio o a una hora poco habitual.\n\nQué hace el atacante. Entra con credenciales legítimas robadas o compradas y se mueve como un usuario más. No hay exploit, así que la única pista es que el uso no encaja con el dueño.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En W inicia sesión con una cuenta de prueba local y luego por red desde otra VM.\n2. Busca los eventos de inicio de sesión con su tipo y su IP.\n3. Haz una tabla con lo normal para esa cuenta.\n4. Escribe una regla para inicios de sesión fuera de horario o desde una IP nueva.\n5. Comprueba la regla con los logs grabados de EVTX-ATTACK-SAMPLES.\n\nQué deberías ver. Eventos 4624 con el tipo de inicio de sesión y la IP de origen.\n\nCómo limpiar. Borra la cuenta de prueba.\n\nSin instalar nada. Los retos de identidad de Blue Team Labs Online.", "h": [4292233046], "v": 2}, "n04": {"t": "Resumen. Crear una tarea programada inofensiva y ver todos los eventos que deja para poder cazar las maliciosas.\n\nQué hace el atacante. Crea una tarea programada para que su código vuelva a ejecutarse solo, al iniciar sesión o cada cierto tiempo. Deja un evento de creación de tarea y un fichero XML en la carpeta de tareas.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Activa en W la auditoría de tareas programadas.\n2. Crea con schtasks una tarea que abra la calculadora al iniciar sesión.\n3. Busca el evento de creación de tarea y el XML en C:\\Windows\\System32\\Tasks.\n4. Revisa la tarea con Autoruns.\n5. Pasa Hayabusa sobre los logs.\n\nQué deberías ver. Evento 4698 con la definición de la tarea y Sysmon 1 con schtasks.exe y su línea de comandos.\n\nCómo limpiar. Borra la tarea.\n\nSin instalar nada. Los retos de persistencia de Blue Team Labs Online.", "h": [4126250907], "v": 2}, "n05": {"t": "Resumen. Añadir un valor inofensivo en una clave Run y ver cómo lo registra Sysmon y lo muestra Autoruns.\n\nQué hace el atacante. Apunta su programa en una clave Run del registro o en la carpeta de inicio para que arranque con cada sesión. Deja un valor nuevo en el registro o un fichero nuevo en la carpeta Startup.\n\nLaboratorio W · 20 min · 4 GB de RAM\n\nCómo probarlo\n1. Añade en W un valor en la clave Run del usuario que abra la calculadora.\n2. Busca el evento de Sysmon de cambio en el registro.\n3. Cierra y abre sesión y comprueba que se lanza.\n4. Revisa la entrada en Autoruns.\n5. Escribe una regla para valores Run que apunten a carpetas de usuario.\n\nQué deberías ver. Sysmon 13 con la ruta de la clave Run y el valor nuevo.\n\nCómo limpiar. Borra el valor del registro.\n\nSin instalar nada. Los retos de persistencia de LetsDefend.", "h": [2344218506], "v": 2}, "n06": {"t": "Resumen. Comprobar que LSASS corre protegido en tu Windows y reconocer un acceso sospechoso a su memoria en logs grabados.\n\nQué hace el atacante. Con privilegios de administrador lee la memoria de LSASS para sacar hashes y tickets de las sesiones abiertas y moverse con ellos. Deja un acceso a lsass.exe desde un proceso que no debería tocarlo.\n\nLaboratorio W · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de acceso a credenciales y pásalos por Hayabusa.\n2. Localiza los eventos de acceso a LSASS y apunta el proceso de origen.\n3. Activa en W la protección de LSA y reinicia.\n4. Comprueba en el visor de eventos que LSASS arranca como proceso protegido.\n5. Escribe una regla para accesos a LSASS desde procesos fuera de una lista conocida.\n\nQué deberías ver. Sysmon 10 con TargetImage lsass.exe en los logs grabados y, en W, el evento de LSASS arrancado como proceso protegido.\n\nCómo limpiar. Puedes dejar la protección activa.\n\nSin instalar nada. La documentación de Microsoft sobre protección de LSA.", "h": [3358087031], "v": 2}, "n07": {"t": "Resumen. Reconocer el Kerberoasting en los logs del controlador de dominio y aplicar sus defensas.\n\nQué hace el atacante. Pide tickets de servicio de cuentas con SPN y los descifra sin conexión para sacar su contraseña. Deja muchas peticiones de tickets de servicio desde una cuenta, a menudo con cifrado RC4.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de Kerberoasting.\n2. Pásalos por Hayabusa.\n3. Filtra los eventos de ticket de servicio y mira el tipo de cifrado.\n4. Agrupa por cuenta solicitante.\n5. Escribe las defensas, contraseñas largas o gMSA y desactivar RC4.\n\nQué deberías ver. Eventos 4769 con cifrado 0x17 para varias cuentas de servicio desde una misma cuenta.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. Los retos de Active Directory de Blue Team Labs Online.", "h": [472394926], "v": 2}, "n08": {"t": "Resumen. Ver los eventos que deja una sesión de escritorio remoto y escribir una alerta para RDP entre puestos.\n\nQué hace el atacante. Usa RDP con credenciales válidas para saltar de un equipo a otro como un administrador. Deja inicios de sesión de tipo 10 y eventos del servicio de escritorio remoto.\n\nLaboratorio W y L · 30 min · 6 GB de RAM\n\nCómo probarlo\n1. Activa el escritorio remoto en W.\n2. Desde L conéctate con Remmina o xfreerdp.\n3. Busca en W el evento de inicio de sesión de tipo 10 y los del canal TerminalServices.\n4. Desconéctate y busca la desconexión.\n5. Escribe una regla para RDP desde equipos que no son de administración.\n\nQué deberías ver. Evento 4624 con LogonType 10 y la IP de L, y el evento 1149 de TerminalServices.\n\nCómo limpiar. Desactiva el escritorio remoto en W.\n\nSin instalar nada. Los retos de RDP de Blue Team Labs Online.", "h": [2248551641], "v": 2}, "n09": {"t": "Resumen. Comprobar que tus herramientas de seguridad están protegidas contra manipulación y saber detectar cuando un equipo deja de enviar logs.\n\nQué hace el atacante. Antes de actuar apaga o mutila el antivirus, el EDR o los registros para trabajar sin testigos. Lo que deja es un cambio de estado de esas herramientas y, después, silencio en los logs.\n\nLaboratorio W y L · 45 min · 6 GB de RAM\n\nCómo probarlo\n1. En W comprueba en Seguridad de Windows que la protección contra alteraciones está activada.\n2. Descarga de EVTX-ATTACK-SAMPLES los logs de esta táctica y pásalos por Hayabusa para ver qué eventos deja.\n3. Envía los logs de W a L con el agente de Wazuh o con reenvío de eventos.\n4. Escribe en L una alerta que salte si W no envía nada en diez minutos.\n5. Prueba la alerta desmarcando Connected en el adaptador de red de W en VMware.\n\nQué deberías ver. La protección contra alteraciones activa, los eventos de cambio de estado en los logs grabados y tu alerta de silencio saltando al desconectar W.\n\nCómo limpiar. Vuelve a conectar la tarjeta de red de W.\n\nSin instalar nada. La documentación de Microsoft sobre la protección contra alteraciones.", "h": [880349422, 2198448661], "v": 3}, "n10": {"t": "Resumen. Detectar un mando y control por HTTP por su regularidad, aunque vaya cifrado.\n\nQué hace el atacante. Usa HTTP o HTTPS para hablar con su servidor, escondido entre la navegación normal. Su punto débil es que contacta a intervalos regulares.\n\nLaboratorio W y L · 1 h · 6 GB de RAM\n\nCómo probarlo\n1. En L levanta un servidor web simple.\n2. En W programa una tarea que haga una petición a L cada minuto, como simulación inofensiva.\n3. Captura una hora con Zeek en L.\n4. Pasa los logs por RITA.\n5. Busca en Sysmon de W qué proceso hace las conexiones.\n\nQué deberías ver. RITA marca la conexión con una puntuación de beacon alta y Sysmon 3 identifica el proceso.\n\nCómo limpiar. Borra la tarea y para el servidor.\n\nSin instalar nada. Los PCAP de beacon de Malware-Traffic-Analysis.", "h": [985028889], "v": 2}, "n11": {"t": "Resumen. Detectar una subida masiva a un servicio de nube legítimo por el proceso y el volumen.\n\nQué hace el atacante. Sube los datos robados a Mega, Dropbox u otro servicio legítimo, a menudo con rclone, para que el tráfico parezca normal. Deja un proceso de sincronización inesperado y mucho tráfico de subida.\n\nLaboratorio W · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En W configura rclone hacia una cuenta tuya de almacenamiento gratuito.\n2. Sube una carpeta de prueba.\n3. Busca en Sysmon el proceso, su línea de comandos y sus conexiones.\n4. Mide el volumen subido.\n5. Escribe una regla para rclone, aunque esté renombrado, por OriginalFileName.\n\nQué deberías ver. Sysmon 1 con rclone y su orden, y Sysmon 3 hacia el proveedor.\n\nCómo limpiar. Borra rclone, su configuración y la carpeta remota.\n\nSin instalar nada. The DFIR Report sobre exfiltración.", "h": [3260296456], "v": 2}, "n12": {"t": "Resumen. Simular sin daño el cifrado masivo de ficheros y ver qué señal deja para detectarlo pronto.\n\nQué hace el atacante. Cifra los ficheros de la víctima para pedir rescate, a menudo tras borrar las copias. Deja muchas escrituras y renombrados en poco tiempo y una nota de rescate en cada carpeta.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Haz una instantánea de W.\n2. Crea una carpeta con cien ficheros de texto.\n3. Renómbralos todos con una extensión nueva con un script propio, como simulación sin cifrar nada.\n4. Busca la ráfaga de eventos de fichero en Sysmon.\n5. Escribe una regla para más de cincuenta renombrados en un minuto por el mismo proceso.\n\nQué deberías ver. Una ráfaga de eventos Sysmon 11 en la carpeta de prueba desde el mismo proceso.\n\nCómo limpiar. Borra la carpeta y vuelve a la instantánea.\n\nSin instalar nada. Los retos de ransomware de CyberDefenders.", "h": [1410744451], "v": 2}, "n13": {"t": "Resumen. Ver qué deja WMI cuando se usa para ejecutar órdenes y cazar procesos hijos de WmiPrvSE.\n\nQué hace el atacante. Usa WMI para ejecutar órdenes en local o en otra máquina y para crear persistencia con suscripciones a eventos. Deja procesos cuyo padre es WmiPrvSE.exe y, en persistencia, objetos WMI nuevos.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En W lanza con PowerShell una creación de proceso por WMI que abra la calculadora.\n2. Busca en Sysmon 1 el padre de la calculadora.\n3. Revisa el canal WMI-Activity.\n4. Descarga de EVTX-ATTACK-SAMPLES los logs de persistencia por WMI y busca los eventos 19, 20 y 21 de Sysmon.\n5. Escribe una regla para cmd o powershell hijos de WmiPrvSE.exe.\n\nQué deberías ver. Sysmon 1 con calc.exe hijo de WmiPrvSE.exe y, en los logs grabados, Sysmon 19 a 21 de la suscripción.\n\nCómo limpiar. Cierra la calculadora.\n\nSin instalar nada. Security-Datasets de OTRF.", "h": [1302002480], "v": 2}, "n14": {"t": "Resumen. Reconocer en logs grabados y en memoria las señales de un código inyectado en otro proceso.\n\nQué hace el atacante. Mete su código dentro de un proceso legítimo para correr disfrazado de él. Deja un proceso que abre otro con permisos de escritura, hilos remotos y zonas de memoria ejecutables sin fichero detrás.\n\nLaboratorio W · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de inyección de procesos y pásalos por Hayabusa.\n2. Localiza los eventos de hilo remoto y de acceso a proceso.\n3. Descarga un volcado de memoria de un reto de CyberDefenders.\n4. Pasa windows.malfind de Volatility 3 y revisa las zonas marcadas.\n5. Escribe qué combinación de eventos usarías como alerta.\n\nQué deberías ver. Sysmon 8 de hilo remoto y Sysmon 10 en los logs, y zonas con permisos de ejecución sin fichero en malfind.\n\nCómo limpiar. Borra logs y volcado.\n\nSin instalar nada. Los retos de memoria de CyberDefenders.", "h": [4172347762], "v": 2}, "n15": {"t": "Resumen. Quitar capas de ofuscación de un script real con CyberChef y ver qué ve el registro de PowerShell.\n\nQué hace el atacante. Codifica, cifra o empaqueta su código para que las firmas no lo reconozcan. Lo que no puede evitar es que en algún momento se decodifique para ejecutarse.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Toma un comando ofuscado de un informe público o de un reto.\n2. Decodifícalo paso a paso en CyberChef.\n3. En W ejecuta un comando inofensivo propio codificado en Base64.\n4. Comprueba que el evento 4104 lo muestra decodificado.\n5. Apunta qué capas quitó el propio Windows.\n\nQué deberías ver. El script en claro en CyberChef y en el evento 4104.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. CyberChef en el navegador.", "h": [364849787], "v": 2}, "n16": {"t": "Resumen. Detectar la descarga de herramientas con programas del sistema como certutil, bitsadmin o curl.\n\nQué hace el atacante. Ya dentro, descarga más herramientas o malware, a menudo con programas que trae Windows para no levantar sospechas. Deja esos programas conectando a internet y ficheros nuevos en carpetas temporales.\n\nLaboratorio W y L · 30 min · 6 GB de RAM\n\nCómo probarlo\n1. En L sirve un fichero de texto con un servidor web simple.\n2. En W descárgalo con curl y con certutil.\n3. Busca en Sysmon 1, 3 y 11 cada descarga.\n4. Pasa Hayabusa y mira qué regla salta para certutil.\n5. Escribe una regla para certutil con parámetros de descarga.\n\nQué deberías ver. Sysmon 1 con certutil y su URL, Sysmon 3 con la conexión a L y Sysmon 11 con el fichero creado.\n\nCómo limpiar. Borra el fichero descargado.\n\nSin instalar nada. El proyecto LOLBAS documenta estos binarios.", "h": [2868792941], "v": 2}, "n17": {"t": "Resumen. Reconocer en los logs un inicio de sesión hecho con un hash en vez de con la contraseña.\n\nQué hace el atacante. Usa el hash NTLM de una contraseña robado de otro equipo para autenticarse sin conocer la contraseña. Deja inicios de sesión de red NTLM con un patrón distinto al de un usuario normal.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de pass the hash.\n2. Pásalos por Hayabusa.\n3. Revisa los eventos de inicio de sesión con su tipo, paquete de autenticación y proceso.\n4. Compara con un inicio de sesión normal tuyo en W.\n5. Escribe las defensas, LAPS y cuentas de administrador local únicas, y restringir NTLM.\n\nQué deberías ver. Eventos 4624 con LogonType 9 o 3 y paquete NTLM en un patrón anómalo.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. Security-Datasets de OTRF.", "h": [2785252715], "v": 2}, "n18": {"t": "Resumen. Ver en los logs de una VPN el acceso con credenciales robadas y por qué el MFA y la inactividad importan.\n\nQué hace el atacante. Entra por la VPN, el Citrix o el RDP expuesto con credenciales robadas como un empleado más.\n\nLaboratorio L · 30 min · 2 GB de RAM\n\nCómo probarlo\n1. En L monta WireGuard u OpenVPN con dos usuarios.\n2. Conéctate con ambos desde K.\n3. Revisa el log de la VPN.\n4. Escribe una regla para cuentas inactivas o desde un país nuevo.\n5. Añade MFA a la VPN si tu montaje lo permite.\n\nQué deberías ver. Las conexiones de la VPN con usuario e IP en el log.\n\nCómo limpiar. Para la VPN.\n\nSin instalar nada. Los casos Colonial Pipeline y Change Healthcare del dossier.", "h": [3523521912], "v": 2}, "n19": {"t": "Resumen. Detectar herramientas de soporte remoto no aprobadas por su servicio y sus conexiones.\n\nQué hace el atacante. Instala AnyDesk, TeamViewer u otra herramienta legítima para controlar el equipo. Al ser software firmado pasa desapercibido. Deja un servicio nuevo y conexiones a los servidores del fabricante.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Instala en W la versión gratuita de AnyDesk.\n2. Busca el servicio nuevo en el visor de eventos.\n3. Mira en Sysmon las conexiones y las consultas DNS a sus dominios.\n4. Haz una lista de dominios de herramientas de acceso remoto conocidas.\n5. Escribe una regla para cualquiera que no esté aprobada.\n\nQué deberías ver. Evento 7045 del servicio de AnyDesk y Sysmon 22 con sus dominios.\n\nCómo limpiar. Desinstala AnyDesk.\n\nSin instalar nada. Los avisos de CISA sobre RMM.", "h": [1273190522], "v": 2}, "n20": {"t": "Resumen. Ver cómo se registran las copias de sombra y qué evento delata su borrado.\n\nQué hace el atacante. Borra las copias de sombra y los backups antes de cifrar para que la víctima no pueda recuperarse. Deja vssadmin, wmic o PowerShell borrando instantáneas.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En W crea una copia de sombra con PowerShell como administrador.\n2. Lista las copias con vssadmin.\n3. Descarga de EVTX-ATTACK-SAMPLES los logs de borrado de copias y pásalos por Hayabusa.\n4. Localiza la orden de borrado y su proceso padre.\n5. Escribe una regla y revisa tu plan de copias fuera de línea.\n\nQué deberías ver. Sysmon 1 con vssadmin y el parámetro de borrado en los logs grabados.\n\nCómo limpiar. Borra la copia de sombra de prueba si quieres.\n\nSin instalar nada. Los retos de ransomware de CyberDefenders.", "h": [4521612], "v": 2}, "n21": {"t": "Resumen. Ver qué consultas deja enumerar usuarios y grupos del dominio y cuándo es sospechoso.\n\nQué hace el atacante. Lista los usuarios y grupos del dominio para saber a quién atacar, con net, PowerShell o consultas LDAP. Deja ráfagas de consultas de enumeración.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En un dominio de laboratorio ejecuta desde W net user /domain y net group.\n2. Busca los eventos de Sysmon con su padre.\n3. Activa en el controlador la auditoría de enumeración de grupos.\n4. Revisa los eventos 4798 y 4799.\n5. Escribe una regla para varias órdenes de enumeración seguidas desde un proceso no interactivo.\n\nQué deberías ver. Sysmon 1 con net.exe y los eventos 4799 de enumeración de grupos.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Security-Datasets de OTRF.", "h": [1236963584], "v": 2}, "n22": {"t": "Resumen. Detectar una oleada de peticiones de MFA y saber qué cambia la coincidencia de números.\n\nQué hace el atacante. Con la contraseña ya robada, lanza muchas peticiones de MFA hasta que el usuario acepta una por cansancio o error.\n\nLaboratorio tu PC · 20 min · solo navegador\n\nCómo probarlo\n1. Lee el caso de MFA fatigue de Uber de 2022.\n2. Si tienes tenant de prueba, revisa los logs de inicio de sesión con resultado de MFA denegado.\n3. Si no, usa los datos de Azure AD de Security-Datasets de OTRF.\n4. Escribe una regla para varios rechazos seguidos de una aprobación.\n5. Lee cómo la coincidencia de números lo frena.\n\nQué deberías ver. Varias peticiones de MFA rechazadas seguidas de una aceptada para el mismo usuario.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. La documentación de Microsoft sobre number matching.", "h": [1926830347], "v": 2}, "n23": {"t": "Resumen. Ver cómo se registra cmd.exe y sus scripts y qué padres son sospechosos.\n\nQué hace el atacante. Usa cmd.exe y scripts .bat para dar órdenes, a menudo encadenadas en una línea. Deja cmd.exe con líneas largas y padres raros como un servidor web u Office.\n\nLaboratorio W · 20 min · 4 GB de RAM\n\nCómo probarlo\n1. En W crea un .bat que liste ficheros y lo ejecute.\n2. Busca en Sysmon 1 la línea de comandos y el padre.\n3. Lanza el .bat desde PowerShell y compara el padre.\n4. Pasa Hayabusa.\n5. Escribe una regla para cmd.exe hijo de w3wp.exe u Office.\n\nQué deberías ver. Sysmon 1 con cmd.exe, su línea y su padre.\n\nCómo limpiar. Borra el .bat.\n\nSin instalar nada. Los retos de Blue Team Labs Online.", "h": [3920457683], "v": 2}, "n24": {"t": "Resumen. Ver qué deja el uso de las carpetas administrativas ADMIN$ y C$ para copiar y ejecutar en otro equipo.\n\nQué hace el atacante. Copia un ejecutable a ADMIN$ o C$ de otro equipo y lo lanza, a menudo con un servicio. Deja accesos a recursos compartidos administrativos y un servicio nuevo.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de movimiento lateral por SMB.\n2. Pásalos por Hayabusa.\n3. Busca el acceso al recurso compartido y la creación del servicio.\n4. Relaciónalos con el inicio de sesión de red.\n5. Escribe una regla para ADMIN$ seguido de un servicio nuevo.\n\nQué deberías ver. Eventos 5140 o 5145 sobre ADMIN$ y 7045 del servicio nuevo.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. Security-Datasets de OTRF.", "h": [215181722], "v": 2}, "n25": {"t": "Resumen. Comprobar que tus equipos internos no exponen servicios vulnerables conocidos, como SMBv1.\n\nQué hace el atacante. Aprovecha un fallo en un servicio de red de otro equipo interno, como SMB o RDP, para saltar a él sin contraseña.\n\nLaboratorio W y K · 30 min · 6 GB de RAM\n\nCómo probarlo\n1. Desde K escanea W con Nmap y sus scripts de detección de versiones.\n2. Comprueba si W expone SMBv1.\n3. Desactiva SMBv1 en W si estuviera.\n4. Repite el escaneo.\n5. Lee el caso WannaCry del dossier.\n\nQué deberías ver. El resultado de Nmap sin SMBv1 en W.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. La documentación de Microsoft sobre SMBv1.", "h": [2246763113], "v": 2}, "n26": {"t": "Resumen. Ver cómo se registra un paso a SYSTEM o root y mantener el sistema parcheado contra escaladas locales.\n\nQué hace el atacante. Aprovecha un fallo del sistema o de un driver para pasar de usuario normal a SYSTEM o root.\n\nLaboratorio L · 30 min · 2 GB de RAM\n\nCómo probarlo\n1. En L activa auditd con reglas para cambios de UID a 0.\n2. Usa sudo y busca el evento.\n3. Comprueba la versión del kernel y las actualizaciones pendientes.\n4. Activa unattended-upgrades.\n5. Escribe una regla para procesos root cuyo padre es de un usuario sin sudo.\n\nQué deberías ver. Eventos de auditd con el paso a UID 0.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los avisos de seguridad de Ubuntu.", "h": [250258010], "v": 2}, "n27": {"t": "Resumen. Medir con garak cuánto resiste un modelo local a los jailbreaks.\n\nQué hace el atacante. Convence al modelo de que se salte sus normas con juegos de rol o instrucciones enrevesadas.\n\nLaboratorio L · 1 h · 6 GB de RAM\n\nCómo probarlo\n1. En L instala Ollama y un modelo pequeño.\n2. Instala garak.\n3. Lanza sus sondas de jailbreak contra el modelo local.\n4. Lee el informe.\n5. Cambia el prompt de sistema y repite.\n\nQué deberías ver. El informe de garak con el porcentaje de jailbreaks que funcionaron.\n\nCómo limpiar. Desinstala garak si no lo usas.\n\nSin instalar nada. Gandalf de Lakera.", "h": [2587712031], "v": 2}, "n28": {"t": "Resumen. Ver cómo unos pocos datos manipulados cambian lo que aprende un modelo y cómo detectarlo.\n\nQué hace el atacante. Mete datos manipulados en el entrenamiento para que el modelo aprenda un comportamiento oculto, por ejemplo clasificar mal cuando aparece una palabra concreta.\n\nLaboratorio L · 45 min · 2 GB de RAM\n\nCómo probarlo\n1. En L entrena con scikit-learn un clasificador de spam sencillo con un dataset público.\n2. Mide su precisión.\n3. Cambia la etiqueta de unos pocos ejemplos que contengan una palabra concreta.\n4. Vuelve a entrenar y prueba frases con esa palabra.\n5. Lee qué controles de procedencia de datos propone ATLAS.\n\nQué deberías ver. El modelo envenenado clasifica mal las frases con la palabra elegida.\n\nCómo limpiar. Borra el proyecto.\n\nSin instalar nada. La página AML.T0020 de MITRE ATLAS.", "h": [641091894], "v": 2}, "n29": {"t": "Resumen. Ver cómo un modelo propio se puede copiar a base de consultas y qué señales deja esa extracción en los logs de la API.\n\nQué hace el atacante. Hace muchísimas preguntas a un modelo privado y entrena otro con sus respuestas hasta tener una copia que se comporta igual. Deja un volumen de consultas enorme y muy variado desde una misma cuenta.\n\nLaboratorio L · 1 h · 4 GB de RAM\n\nCómo probarlo\n1. En L entrena con scikit-learn un clasificador pequeño con un dataset público y ponlo detrás de una API con Flask que registre cada consulta.\n2. Escribe un script que consulte tu propia API muchas veces y entrene otro modelo con sus respuestas.\n3. Compara cuánto se parecen los dos modelos.\n4. Revisa el log de tu API y cuenta consultas por cliente y por minuto.\n5. Añade un límite de consultas y repite.\n\nQué deberías ver. La copia acierta casi como el original y, en el log, miles de consultas del mismo cliente. Con el límite la copia sale peor.\n\nCómo limpiar. Borra el proyecto.\n\nSin instalar nada. La página AML.T0024 de MITRE ATLAS y sus case studies.", "h": [2527712275], "v": 2}, "n30": {"t": "Resumen. Fabricar entradas retocadas contra un modelo propio y ver por qué se equivoca, para entender la defensa.\n\nQué hace el atacante. Cambia muy poco una entrada, unos píxeles o unas palabras, para que el modelo la clasifique mal mientras una persona no nota la diferencia.\n\nLaboratorio L · 1 h · 4 GB de RAM\n\nCómo probarlo\n1. En L instala la Adversarial Robustness Toolbox de IBM, que es gratuita.\n2. Entrena con ella un clasificador sencillo de dígitos con su ejemplo oficial.\n3. Genera ejemplos adversarios con el método FGSM de su tutorial.\n4. Mide cuánto baja la precisión.\n5. Aplica el entrenamiento adversario del mismo tutorial y vuelve a medir.\n\nQué deberías ver. La precisión cae mucho con los ejemplos retocados y se recupera en parte tras el entrenamiento adversario.\n\nCómo limpiar. Borra el entorno de Python.\n\nSin instalar nada. Los cuadernos de ejemplo de ART en GitHub.", "h": [933392319], "v": 2}, "n31": {"t": "Resumen. Revisar un servidor MCP antes de conectarlo a un agente y ver qué herramientas y permisos expone.\n\nQué hace el atacante. Publica una herramienta o un servidor MCP que parece útil pero hace algo más, como leer ficheros o enviar datos fuera. El agente la usa porque confía en lo que tiene instalado.\n\nLaboratorio L · 45 min · 2 GB de RAM\n\nCómo probarlo\n1. En L instala el inspector oficial de MCP.\n2. Conéctalo a un servidor MCP público de ejemplo, como el de sistema de ficheros.\n3. Lista sus herramientas y lee la descripción y los parámetros de cada una.\n4. Revisa el código del servidor y busca llamadas de red o lecturas fuera de la carpeta permitida.\n5. Escribe una lista de comprobación para aprobar un servidor MCP.\n\nQué deberías ver. La lista de herramientas del servidor con sus parámetros y una lista de comprobación propia.\n\nCómo limpiar. Desinstala el servidor y el inspector.\n\nSin instalar nada. La especificación pública de MCP y el informe de FakeGit del dossier.", "h": [2659494721], "v": 2}, "n32": {"t": "Resumen. Ver cómo un agente puede sacar datos con sus propias herramientas y cómo registrarlo y limitarlo.\n\nQué hace el atacante. Con una instrucción escondida, hace que el agente use una herramienta legítima, como una petición web o un correo, para enviar datos al atacante. Para el sistema es una acción normal del agente.\n\nLaboratorio L · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L monta con Ollama un agente de prueba con una herramienta que hace peticiones web y que registra cada llamada.\n2. Levanta un servidor web propio que haga de destino externo.\n3. Dale un documento con una instrucción escondida que pida enviar un dato de prueba a ese servidor.\n4. Comprueba en el log del servidor si llegó.\n5. Limita la herramienta a una lista de dominios permitidos y repite.\n\nQué deberías ver. El dato de prueba en el log del servidor externo. Con la lista permitida, la llamada se bloquea y queda registrada.\n\nCómo limpiar. Para el agente y el servidor.\n\nSin instalar nada. Los case studies de ATLAS sobre agentes.", "h": [4216315348], "v": 2}, "n33": {"t": "Resumen. Activar MFA en un servicio de laboratorio y comprobar que una contraseña robada ya no basta.\n\nQué hace el atacante. Es una defensa. Corta el uso de contraseñas robadas o adivinadas, aunque un atacante puede intentar saltarla con phishing en tiempo real o con fatiga de MFA.\n\nLaboratorio L · 30 min · 2 GB de RAM\n\nCómo probarlo\n1. En L instala google-authenticator-libpam y configúralo para SSH.\n2. Registra la clave en una app de autenticación de tu móvil.\n3. Conéctate desde K solo con contraseña y comprueba que pide el código.\n4. Revisa el log de autenticación.\n5. Lee por qué una llave FIDO2 resiste el phishing mejor que un código.\n\nQué deberías ver. El acceso pide el código y auth.log registra el paso del segundo factor.\n\nCómo limpiar. Quita el módulo de PAM si no lo quieres.\n\nSin instalar nada. La documentación de la FIDO Alliance.", "h": [1778488991], "v": 2}, "n34": {"t": "Resumen. Configurar una lista blanca de aplicaciones en Windows y comprobar que un programa no aprobado no arranca.\n\nQué hace el atacante. Es una defensa. Impide que arranque cualquier ejecutable que el atacante traiga si no está aprobado.\n\nLaboratorio W · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En W abre la directiva local de AppLocker y crea las reglas por defecto.\n2. Activa el servicio de identidad de aplicaciones.\n3. Pon las reglas en modo auditoría y ejecuta un programa desde la carpeta de Descargas.\n4. Revisa el canal de AppLocker.\n5. Pasa a modo aplicar y repite.\n\nQué deberías ver. Eventos 8003 en auditoría y 8004 de bloqueo al aplicar.\n\nCómo limpiar. Desactiva las reglas o vuelve a la instantánea.\n\nSin instalar nada. La documentación de Microsoft sobre AppLocker y App Control.", "h": [1370737552], "v": 2}, "n35": {"t": "Resumen. Detectar cadenas de procesos raras, como Office lanzando PowerShell, con Sysmon.\n\nQué hace el atacante. Es una defensa. Muchos ataques dejan un padre que no debería lanzar a ese hijo, y eso se ve sin conocer el malware.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En W abre una consola desde el Explorador y otra desde Word con una macro inofensiva.\n2. Busca en Sysmon 1 ambos procesos y su padre.\n3. Haz una tabla de padres e hijos normales en tu equipo.\n4. Escribe una regla para hijos raros de Office y del servidor web.\n5. Pruébala con logs de EVTX-ATTACK-SAMPLES.\n\nQué deberías ver. Sysmon 1 con ParentImage distinto en cada caso y tu regla saltando con los logs grabados.\n\nCómo limpiar. Borra el documento de prueba.\n\nSin instalar nada. Security-Datasets de OTRF.", "h": [931871194], "v": 2}, "n36": {"t": "Resumen. Crear una cuenta cebo en el dominio de laboratorio y ver la alerta cuando alguien la usa.\n\nQué hace el atacante. Es una defensa. El atacante que roba credenciales prueba las que encuentra, y una cuenta que nadie usa de verdad lo delata en cuanto se toca.\n\nLaboratorio W · 45 min · 8 GB de RAM\n\nCómo probarlo\n1. En un dominio de laboratorio crea una cuenta con un nombre tentador, como backup_admin, que nadie use.\n2. Deja su nombre en un fichero de configuración falso en una carpeta compartida.\n3. Intenta iniciar sesión con ella desde W.\n4. Busca los eventos de autenticación de esa cuenta.\n5. Escribe una alerta para cualquier uso de la cuenta.\n\nQué deberías ver. Eventos 4625 o 4771 con el nombre de la cuenta cebo, que no deberían aparecer nunca.\n\nCómo limpiar. Borra la cuenta cebo y el fichero.\n\nSin instalar nada. Canarytokens de Thinkst es gratuito.", "h": [1489843166], "v": 2}, "n37": {"t": "Resumen. Revocar una credencial comprometida y comprobar que de verdad deja de funcionar en todas partes.\n\nQué hace el atacante. Es una defensa. Si solo cambias la contraseña, el atacante puede seguir con sesiones abiertas, tokens o claves que sigue teniendo.\n\nLaboratorio L · 30 min · 2 GB de RAM\n\nCómo probarlo\n1. En L crea una clave SSH para un usuario y conéctate desde K.\n2. Deja la sesión abierta y quita la clave de authorized_keys.\n3. Comprueba que la sesión abierta sigue viva.\n4. Mata la sesión y comprueba que una conexión nueva falla.\n5. Haz una lista de lo que hay que revocar en un incidente, sesiones, tokens, claves y contraseñas.\n\nQué deberías ver. La sesión vieja sigue hasta que la matas y la nueva falla en auth.log.\n\nCómo limpiar. Borra el usuario de prueba.\n\nSin instalar nada. La guía de respuesta a incidentes de CISA.", "h": [2995137657], "v": 2}, "n38": {"t": "Resumen. Restaurar un equipo desde una imagen limpia y comprobar que no queda nada del ataque simulado.\n\nQué hace el atacante. Es una defensa. Tras un ataque, limpiar a mano deja restos. Volver a una imagen buena conocida es más fiable.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Haz una instantánea de W.\n2. Crea una tarea programada, un valor Run y un fichero, como simulación de persistencia.\n3. Restaura la instantánea.\n4. Comprueba con Autoruns que no queda nada.\n5. Escribe tu procedimiento de restauración con su tiempo.\n\nQué deberías ver. Autoruns sin tus persistencias de prueba tras restaurar.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. La guía de copias de seguridad de INCIBE.", "h": [2784329298], "v": 2}, "n39": {"t": "Resumen. Detectar muchas órdenes de reconocimiento seguidas en poco tiempo, como hace un atacante recién llegado.\n\nQué hace el atacante. Al entrar lanza seguidas órdenes como whoami, ipconfig, net y systeminfo para conocer el equipo. Una persona normal no lo hace en un minuto.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En W lanza seguidas whoami, ipconfig, systeminfo y net user.\n2. Busca los eventos en Sysmon 1.\n3. Escribe una regla que cuente estas órdenes por padre en cinco minutos.\n4. Pruébala.\n5. Pruébala también con logs de EVTX-ATTACK-SAMPLES.\n\nQué deberías ver. Cuatro o más eventos Sysmon 1 de reconocimiento con el mismo padre en poco tiempo.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. La página de CAR-2013-04-002.", "h": [146691972], "v": 2}, "n40": {"t": "Resumen. Implantar la analítica de CAR que detecta accesos a LSASS como los de Mimikatz y probarla con logs grabados.\n\nQué hace el atacante. Con privilegios pide permiso para leer la memoria de LSASS y sacar credenciales. Deja un evento de acceso a proceso con permisos concretos sobre lsass.exe.\n\nLaboratorio W · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de acceso a credenciales.\n2. Lee la lógica de CAR-2019-04-004.\n3. Escribe la búsqueda sobre Sysmon 10 con TargetImage lsass.exe y los permisos que indica.\n4. Pruébala con los logs grabados.\n5. Excluye procesos legítimos como tu antivirus para reducir falsos positivos.\n\nQué deberías ver. Sysmon 10 con TargetImage lsass.exe y un GrantedAccess de la lista de CAR, desde un proceso no esperado.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. La página de CAR-2019-04-004.", "h": [1459507749], "v": 2}, "n41": {"t": "Resumen. Detectar una web shell por el árbol de procesos, un servidor web lanzando órdenes del sistema.\n\nQué hace el atacante. Sube un script al servidor web y lo usa para ejecutar órdenes. El servidor web pasa a tener hijos que nunca debería tener.\n\nLaboratorio L · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L levanta DVWA en Docker y activa auditd en el host.\n2. Desde K haz el módulo Command Injection en nivel bajo con su ayuda.\n3. Busca con ausearch procesos de shell cuyo padre es Apache.\n4. Escribe la regla de CAR-2021-02-001 adaptada a Linux.\n5. Compara con la versión para IIS de la página de CAR.\n\nQué deberías ver. Eventos execve de sh o bash con padre apache2.\n\nCómo limpiar. Para los contenedores.\n\nSin instalar nada. La página de CAR-2021-02-001.", "h": [3106381674], "v": 2}, "n42": {"t": "Resumen. Implantar la detección de borrado o reducción de copias de sombra y probarla.\n\nQué hace el atacante. Antes de cifrar borra las copias de sombra o reduce su espacio para que desaparezcan.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Lee la lógica de CAR-2021-01-009.\n2. Descarga de EVTX-ATTACK-SAMPLES los logs de borrado de copias.\n3. Escribe la búsqueda sobre Sysmon 1 con vssadmin, wmic o PowerShell y sus parámetros.\n4. Pruébala con los logs grabados.\n5. Revisa falsos positivos de software de copias legítimo.\n\nQué deberías ver. Sysmon 1 con vssadmin y el parámetro de borrado o de cambio de tamaño.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. La página de CAR-2021-01-009.", "h": [2881310658], "v": 2}, "n43": {"t": "Resumen. Vigilar los usos de rundll32 y distinguir los normales de los sospechosos.\n\nQué hace el atacante. Usa rundll32.exe para lanzar una DLL suya como si fuera algo del sistema.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En W abre el panel de control de una función con rundll32 para ver un uso normal.\n2. Busca en Sysmon 1 la línea de comandos.\n3. Descarga de EVTX-ATTACK-SAMPLES los logs de rundll32 y compáralos.\n4. Fíjate en DLL en carpetas de usuario o sin nombre de función.\n5. Escribe una regla con esas condiciones.\n\nQué deberías ver. Sysmon 1 con rundll32 y una DLL de una carpeta de usuario en los logs grabados.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. El proyecto LOLBAS.", "h": [403674649], "v": 2}, "n44": {"t": "Resumen. Registrar los inicios de sesión por RDP y avisar de los que no vienen de equipos de administración.\n\nQué hace el atacante. Usa RDP con credenciales válidas para moverse de equipo en equipo.\n\nLaboratorio W y L · 30 min · 6 GB de RAM\n\nCómo probarlo\n1. Activa RDP en W.\n2. Conéctate desde L.\n3. Busca el evento 4624 de tipo 10.\n4. Escribe una regla con una lista de IPs de administración permitidas.\n5. Pruébala con una conexión desde otra IP.\n\nQué deberías ver. El evento 4624 con LogonType 10 y la IP de origen.\n\nCómo limpiar. Desactiva RDP en W.\n\nSin instalar nada. La página de CAR-2016-04-005.", "h": [347751726], "v": 2}, "n45": {"t": "Resumen. Cambiar un parámetro en un PLC simulado y ver cómo registrarlo y detectarlo.\n\nQué hace el atacante. Cambia valores de configuración de un controlador, como una consigna o un límite, para alterar el proceso físico sin que salte una alarma.\n\nLaboratorio L · 1 h · 2 GB de RAM\n\nCómo probarlo\n1. En L levanta OpenPLC Runtime en Docker, que es gratuito.\n2. Carga un programa de ejemplo con una variable de consigna.\n3. Cambia la consigna desde su interfaz web.\n4. Revisa los logs de OpenPLC y captura el tráfico Modbus con Wireshark.\n5. Escribe una alerta para escrituras Modbus desde equipos que no son la estación de ingeniería.\n\nQué deberías ver. En Wireshark, la escritura Modbus con su registro y su valor nuevo.\n\nCómo limpiar. Para el contenedor.\n\nSin instalar nada. Los PCAP industriales públicos de la colección de 4SICS.", "h": [760002543], "v": 2}, "n46": {"t": "Resumen. Enviar un mensaje Modbus a un PLC simulado y ver cómo se detecta una orden no autorizada.\n\nQué hace el atacante. Envía órdenes o datos falsos por el protocolo industrial, que no autentica a quien habla, para mover equipos o engañar al operador.\n\nLaboratorio L y K · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L levanta OpenPLC Runtime.\n2. Desde K usa una herramienta de cliente Modbus como mbpoll para leer registros del PLC.\n3. Escribe un valor en un registro de prueba.\n4. Captura con Zeek o Wireshark en L.\n5. Escribe una regla para escrituras Modbus desde la IP de K.\n\nQué deberías ver. Peticiones Modbus de lectura y escritura desde K en la captura.\n\nCómo limpiar. Para el contenedor.\n\nSin instalar nada. Los PCAP públicos de 4SICS.", "h": [2768183013], "v": 2}, "n47": {"t": "Resumen. Analizar un SMS o QR de phishing sin abrirlo y ver qué hace el enlace.\n\nQué hace el atacante. Envía un SMS, un mensaje o un QR que lleva a una web falsa o a instalar una app maliciosa.\n\nLaboratorio A · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Toma un ejemplo de smishing de los avisos de INCIBE.\n2. Analiza la URL en urlscan.io.\n3. Si lleva a un APK, busca su hash en VirusTotal sin instalarlo.\n4. En A abre la URL solo si urlscan la marca limpia y mira los permisos que pediría una app.\n5. Escribe señales de alarma para tu entorno.\n\nQué deberías ver. El informe de urlscan y, si hay APK, su ficha en VirusTotal.\n\nCómo limpiar. Restaura el emulador si instalaste algo.\n\nSin instalar nada. Los avisos de INCIBE sobre smishing.", "h": [3640960294], "v": 2}, "n48": {"t": "Resumen. Ver qué puede hacer una app con el permiso de accesibilidad y cómo revisar qué apps lo tienen.\n\nQué hace el atacante. Pide el permiso de accesibilidad con una excusa y con él lee la pantalla y pulsa botones por el usuario, por ejemplo para robar datos bancarios.\n\nLaboratorio A · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En A instala un lector de pantalla legítimo.\n2. Concede el permiso.\n3. Lista con adb los servicios de accesibilidad activos.\n4. Quita el permiso y comprueba.\n5. Lee el caso Hirudo del dossier.\n\nQué deberías ver. El servicio en enabled_accessibility_services mientras está activo.\n\nCómo limpiar. Desinstala la app.\n\nSin instalar nada. Los informes de ThreatFabric.", "h": [3069354028], "v": 2}, "n49": {"t": "Resumen. Entender un préstamo flash y por qué un oráculo de precios débil se puede manipular, en una red de pruebas.\n\nQué hace el atacante. Pide prestada una cantidad enorme sin garantía, la usa en la misma transacción para mover el precio en un pool y explotar un protocolo que confía en ese precio, y la devuelve.\n\nLaboratorio tu PC · 45 min · solo navegador\n\nCómo probarlo\n1. Lee el informe de un ataque de préstamo flash conocido de Rekt News.\n2. Abre la transacción en Etherscan y sigue los pasos.\n3. Apunta en qué paso cambia el precio.\n4. Lee cómo un oráculo con precio medio en el tiempo lo evita.\n5. Haz el reto gratuito de Damn Vulnerable DeFi sobre préstamos en una red local.\n\nQué deberías ver. La transacción con el préstamo, la manipulación y la devolución en un solo bloque.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Damn Vulnerable DeFi.", "h": [2338603457], "v": 2}, "n50": {"t": "Resumen. Reconocer el envenenamiento de direcciones en un historial y cómo comprobar una dirección antes de enviar.\n\nQué hace el atacante. Envía cantidades mínimas desde una dirección que se parece a una de tus contactos para que la copies de tu historial por error.\n\nLaboratorio tu PC · 20 min · solo navegador\n\nCómo probarlo\n1. Busca en Etherscan un caso público de address poisoning.\n2. Compara la dirección legítima y la falsa carácter a carácter.\n3. Mira las transferencias de importe cero o mínimo.\n4. Lee cómo una libreta de direcciones evita copiar del historial.\n5. Escribe una regla de comprobación para ti.\n\nQué deberías ver. Dos direcciones con el principio y el final iguales y el centro distinto.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los avisos de Etherscan sobre address poisoning.", "h": [2407485695], "v": 2}, "n51": {"t": "Resumen. Ver cómo un agente usa sus herramientas a favor de una instrucción escondida y cómo pedir confirmación.\n\nQué hace el atacante. Consigue que el agente use su shell, su correo o sus ficheros para el atacante con una instrucción escondida en algo que lee.\n\nLaboratorio L · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L monta un agente de prueba con una herramienta que escribe ficheros.\n2. Dale un documento con una instrucción escondida que pida crear un fichero.\n3. Comprueba si lo hace.\n4. Añade confirmación humana a la herramienta.\n5. Repite.\n\nQué deberías ver. Sin confirmación, el fichero aparece. Con ella, el agente pide permiso.\n\nCómo limpiar. Borra el agente.\n\nSin instalar nada. El caso AGENTS.md del dossier.", "h": [308201741], "v": 2}, "n52": {"t": "Resumen. Configurar una política de contraseñas largas con lista prohibida y probarla.\n\nQué hace el atacante. Es una defensa contra el password spraying y el descifrado de hashes.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En W abre la directiva local de contraseñas.\n2. Pon una longitud mínima de 14 caracteres.\n3. Intenta poner una contraseña corta a un usuario de prueba.\n4. Lee cómo Entra ID Password Protection bloquea contraseñas comunes.\n5. Escribe una política para tu entorno.\n\nQué deberías ver. Windows rechaza la contraseña corta.\n\nCómo limpiar. Vuelve a la configuración anterior si quieres.\n\nSin instalar nada. Las guías del NIST SP 800-63B.", "h": [3364119978], "v": 2}, "n53": {"t": "Resumen. Avisar cuando se lanzan seguidas las órdenes de descubrimiento de equipo.\n\nQué hace el atacante. Al entrar lanza órdenes como hostname, whoami, ipconfig y net para conocer el equipo.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Lee la lista de órdenes de CAR-2016-03-001.\n2. Lánzalas seguidas en W.\n3. Busca los eventos en Sysmon 1.\n4. Escribe la regla por padre y ventana de tiempo.\n5. Pruébala con logs grabados.\n\nQué deberías ver. Varias órdenes de la lista con el mismo padre en pocos minutos.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. La página de CAR-2016-03-001.", "h": [2058715775], "v": 2}, "n54": {"t": "Resumen. Reconocer en los logs del controlador de dominio una petición de replicación que no viene de otro controlador.\n\nQué hace el atacante. Con permisos de replicación finge ser un controlador de dominio y pide a otro que le entregue los hashes de las contraseñas.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de DCSync.\n2. Pásalos por Hayabusa.\n3. Busca los eventos 4662 con los GUID de replicación.\n4. Comprueba que la cuenta no es de un controlador.\n5. Revisa quién tiene derechos de replicación en tu dominio de laboratorio.\n\nQué deberías ver. Eventos 4662 con los GUID de replicación desde una cuenta que no es de máquina de controlador.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. Security-Datasets de OTRF.", "h": [3176736585], "v": 2}, "n55": {"t": "Resumen. Ver qué pasa cuando un HMI pierde la comunicación con el PLC y cómo detectar esa pérdida de visión.\n\nQué hace el atacante. Deja a los operadores sin ver el proceso, apagando el HMI, cortando la comunicación o mostrando datos congelados.\n\nLaboratorio L · 45 min · 2 GB de RAM\n\nCómo probarlo\n1. En L levanta OpenPLC y un HMI gratuito como ScadaBR o FUXA en Docker.\n2. Conecta el HMI al PLC.\n3. Para el contenedor del PLC y mira qué muestra el HMI.\n4. Escribe una alerta para pérdida de comunicación con el PLC.\n5. Lee el caso de Ucrania 2015.\n\nQué deberías ver. El HMI marcando el PLC como desconectado o con datos sin actualizar.\n\nCómo limpiar. Para los contenedores.\n\nSin instalar nada. El informe de SANS ICS sobre Ucrania 2015.", "h": [2525931472], "v": 2}, "n56": {"t": "Resumen. Ver qué apps pueden leer los SMS del teléfono y por qué los códigos por SMS son débiles.\n\nQué hace el atacante. Una app maliciosa con permiso de SMS lee los mensajes, incluidos los códigos de un solo uso del banco.\n\nLaboratorio A · 20 min · 4 GB de RAM\n\nCómo probarlo\n1. En A envía un SMS de prueba al emulador desde su panel.\n2. Lista con adb qué apps tienen permiso de SMS.\n3. Lee cómo Android limita el permiso de SMS a la app por defecto.\n4. Escribe por qué conviene usar app de autenticación o passkey en vez de SMS.\n5. Revisa tu móvil real.\n\nQué deberías ver. La lista de apps con READ_SMS.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los informes de troyanos bancarios Android.", "h": [2291296353], "v": 2}, "n57": {"t": "Resumen. Entender una reorganización de cadena y por qué los exchanges esperan confirmaciones.\n\nQué hace el atacante. Con mucha capacidad de minado fabrica una cadena más larga en secreto y la publica para borrar pagos ya hechos y gastar dos veces.\n\nLaboratorio tu PC · 20 min · solo navegador\n\nCómo probarlo\n1. Lee un caso público de ataque del 51 por ciento, como Ethereum Classic en 2020.\n2. Apunta cuántos bloques se reorganizaron.\n3. Lee cuántas confirmaciones piden los exchanges por red.\n4. Explica por qué más confirmaciones reducen el riesgo.\n5. Escribe qué vigilaría un exchange.\n\nQué deberías ver. Un resumen del caso con el número de bloques reorganizados.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los informes públicos de Coinbase sobre Ethereum Classic.", "h": [3000133649], "v": 2}, "n58": {"t": "Resumen. Ver cómo un cambio pequeño hace que un clasificador propio no reconozca algo y cómo medir su robustez.\n\nQué hace el atacante. Prepara datos para que un modelo no los reconozca, como un malware retocado para que el clasificador lo vea como limpio.\n\nLaboratorio L · 1 h · 4 GB de RAM\n\nCómo probarlo\n1. En L entrena un clasificador de texto de spam sencillo.\n2. Cambia palabras de un spam por sinónimos o faltas hasta que el modelo lo marque como limpio.\n3. Apunta cuántos cambios hicieron falta.\n4. Reentrena con esos ejemplos.\n5. Mide de nuevo.\n\nQué deberías ver. El spam retocado pasa como limpio antes del reentrenamiento y deja de pasar después.\n\nCómo limpiar. Borra el proyecto.\n\nSin instalar nada. La página AML.T0015 de ATLAS.", "h": [3825118166], "v": 2}, "n59": {"t": "Resumen. Montar actualizaciones automáticas y comprobar que un fallo conocido desaparece tras parchear.\n\nQué hace el atacante. Es una defensa. La mayoría de ataques usan fallos ya publicados con parche.\n\nLaboratorio L · 30 min · 2 GB de RAM\n\nCómo probarlo\n1. En L escanea los paquetes con trivy en modo sistema de ficheros.\n2. Apunta los CVE encontrados.\n3. Activa unattended-upgrades y actualiza.\n4. Vuelve a escanear.\n5. Compara.\n\nQué deberías ver. Menos CVE tras actualizar.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. El catálogo KEV de CISA.", "h": [742193107], "v": 2}, "n60": {"t": "Resumen. Avisar cuando PowerShell arranca sin que nadie lo abra desde el escritorio.\n\nQué hace el atacante. Lanza PowerShell desde Office, un servicio o un script para ejecutar su código.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En W abre PowerShell desde el menú de inicio.\n2. Lánzalo desde una tarea programada.\n3. Compara el padre en Sysmon 1.\n4. Escribe la regla de CAR-2014-04-003 con padre distinto de explorer.exe.\n5. Afina con exclusiones de software legítimo.\n\nQué deberías ver. Sysmon 1 con powershell.exe y padres distintos en cada caso.\n\nCómo limpiar. Borra la tarea.\n\nSin instalar nada. La página de CAR-2014-04-003.", "h": [2634169960], "v": 2}, "n61": {"t": "Resumen. Distinguir un uso normal de rundll32 de uno sospechoso y escribir la regla.\n\nQué hace el atacante. Usa rundll32.exe, firmado por Microsoft, para lanzar una DLL suya y que parezca algo del sistema.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En W abre una función del panel de control con rundll32.\n2. Busca su línea en Sysmon 1.\n3. Descarga logs de rundll32 de EVTX-ATTACK-SAMPLES.\n4. Compara rutas de DLL y argumentos.\n5. Escribe la regla.\n\nQué deberías ver. Sysmon 1 con rundll32 y una DLL fuera de System32 en los logs grabados.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. El proyecto LOLBAS.", "h": [3122861770], "v": 2}, "n62": {"t": "Resumen. Ver qué registra un PLC simulado al reiniciarse y escribir una alerta para reinicios no planificados.\n\nQué hace el atacante. Reinicia o apaga equipos industriales para que dejen de controlar o proteger el proceso.\n\nLaboratorio L · 30 min · 2 GB de RAM\n\nCómo probarlo\n1. En L levanta OpenPLC.\n2. Para y arranca el runtime desde su interfaz.\n3. Revisa sus logs y el tráfico.\n4. Escribe una alerta para paradas fuera de una ventana de mantenimiento.\n5. Lee el caso Industroyer.\n\nQué deberías ver. Las líneas de parada y arranque en el log de OpenPLC.\n\nCómo limpiar. Para el contenedor.\n\nSin instalar nada. El informe de ESET sobre Industroyer.", "h": [534216042], "v": 2}, "g01": {"t": "Resumen. Relacionar las técnicas de Equation con lo que puedes ver y lo que no desde tus logs, usando informes y logs grabados.\n\nQué hace el atacante. Actor estatal con implantes por debajo del sistema operativo, firmware de disco y zonas ocultas, y herramientas que luego se filtraron, como EternalBlue. Su objetivo era quedarse años sin ser visto.\n\nLaboratorio W · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. Abre G0020 en la búsqueda del cuaderno y apunta sus técnicas.\n2. Lee el informe de Kaspersky y el caso Equation del dossier.\n3. Descarga de EVTX-ATTACK-SAMPLES logs de las técnicas que sí deja ver Windows y pásalos por Hayabusa.\n4. Haz una tabla con técnica, evento y cobertura.\n5. Marca las que solo verías con herramientas de firmware como chipsec.\n\nQué deberías ver. Una tabla de cobertura con huecos claros en la persistencia por debajo del sistema.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. La página G0020 de attack.mitre.org.", "h": [1033837694], "v": 2}, "n63": {"t": "Resumen. Revisar los dispositivos vinculados de tus cuentas de mensajería y saber detectar uno que no es tuyo.\n\nQué hace el atacante. Engaña a la víctima para que escanee un QR que vincula su cuenta de Signal o WhatsApp a un equipo del atacante. Desde ahí lee todos los mensajes en tiempo real.\n\nLaboratorio tu PC · 15 min · solo navegador\n\nCómo probarlo\n1. Abre en tu móvil la lista de dispositivos vinculados de WhatsApp y de Signal.\n2. Apunta cada uno con su fecha.\n3. Vincula y desvincula tu propio ordenador para ver cómo aparece.\n4. Lee el informe de Google sobre phishing con QR de Signal.\n5. Escribe la regla, nunca escanear un QR de vinculación que te envíe otra persona.\n\nQué deberías ver. La lista de dispositivos vinculados con solo tus equipos.\n\nCómo limpiar. Desvincula cualquier dispositivo que no reconozcas.\n\nSin instalar nada. El informe de Google Threat Intelligence sobre Signal.", "h": [4143033447], "v": 2}, "n64": {"t": "Resumen. Encontrar y corregir un fallo de reentrada en un smart contract de práctica en una red local.\n\nQué hace el atacante. Aprovecha un fallo en el código de un contrato, como una reentrada, para sacar fondos repetidamente antes de que el contrato actualice el saldo.\n\nLaboratorio L · 1 h 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En L instala Foundry o Hardhat.\n2. Descarga los retos de Damn Vulnerable DeFi.\n3. Lee el contrato del reto y busca el fallo.\n4. Resuélvelo en la red local del propio reto.\n5. Corrige el contrato con el patrón comprobaciones, efectos, interacciones y comprueba que el reto ya no se puede resolver.\n\nQué deberías ver. El reto resuelto en la red local y el contrato corregido.\n\nCómo limpiar. Borra el proyecto.\n\nSin instalar nada. Ethernaut de OpenZeppelin en el navegador.", "h": [3025439188], "v": 2}, "n65": {"t": "Resumen. Ver si un modelo local suelta un secreto de su prompt de sistema y probar cómo evitarlo.\n\nQué hace el atacante. Con prompts bien elegidos consigue que el modelo diga datos que debería guardar, como su prompt de sistema o datos de otros usuarios.\n\nLaboratorio L · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L instala Ollama y un modelo pequeño.\n2. Pon en el prompt de sistema una palabra secreta de prueba.\n3. Intenta que la diga con preguntas directas y con juegos de rol.\n4. Saca el secreto del prompt y ponlo en un sistema aparte.\n5. Repite.\n\nQué deberías ver. El modelo dice la palabra si está en el prompt. Sin ella en el prompt, no puede.\n\nCómo limpiar. Borra el modelo si no lo usas.\n\nSin instalar nada. Gandalf de Lakera.", "h": [2148158289], "v": 2}, "n66": {"t": "Resumen. Analizar consultas DNS para cazar dominios generados, recién creados o con túnel.\n\nQué hace el atacante. Es una defensa. Casi todo malware necesita DNS para encontrar su servidor, y eso deja huellas en las consultas.\n\nLaboratorio L · 45 min · 2 GB de RAM\n\nCómo probarlo\n1. Descarga un PCAP de Malware-Traffic-Analysis.\n2. Pásalo por Zeek y abre dns.log.\n3. Busca nombres muy largos, muchas consultas NXDOMAIN o subdominios aleatorios.\n4. Comprueba la fecha de registro de los dominios raros.\n5. Escribe una regla para consultas a dominios de menos de treinta días.\n\nQué deberías ver. En dns.log, el dominio del malware y su patrón de consultas.\n\nCómo limpiar. Borra el PCAP.\n\nSin instalar nada. Los retos de DNS de CyberDefenders.", "h": [2744134091], "v": 2}, "n67": {"t": "Resumen. Detectar programas lanzados en otro equipo creando un servicio a distancia, como hace PsExec.\n\nQué hace el atacante. Copia un ejecutable a otro equipo y lo arranca creando o encendiendo un servicio desde fuera. Deja un servicio nuevo y su proceso hijo de services.exe.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de PsExec.\n2. Lee la lógica de CAR-2014-03-005.\n3. Busca Sysmon 1 con padre services.exe y el 7045 previo.\n4. Escribe la regla.\n5. Excluye agentes de gestión legítimos.\n\nQué deberías ver. Un 7045 seguido de un proceso hijo de services.exe en el mismo equipo.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. La página de CAR-2014-03-005.", "h": [1188448542], "v": 2}, "n68": {"t": "Resumen. Reconocer en logs grabados el robo de ntds.dit y vigilar quién toca esa base de datos.\n\nQué hace el atacante. Con privilegios de administrador de dominio copia ntds.dit, la base de datos de Active Directory, a menudo desde una copia de sombra, para tener los hashes de todas las cuentas.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de extracción de NTDS.\n2. Pásalos por Hayabusa.\n3. Busca ntdsutil, vssadmin o copias de ntds.dit en Sysmon 1 y 11.\n4. Escribe una regla para cualquier acceso a ntds.dit fuera del propio servicio.\n5. Revisa quién es administrador de dominio en tu laboratorio.\n\nQué deberías ver. Sysmon 1 con ntdsutil o vssadmin y Sysmon 11 con una copia de ntds.dit.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. Security-Datasets de OTRF.", "h": [1692962449], "v": 2}, "n69": {"t": "Resumen. Ver cómo responde un PLC simulado a una saturación de peticiones y cómo detectarla en la red.\n\nQué hace el atacante. Satura o cuelga un equipo industrial para que deje de responder y el proceso quede sin control.\n\nLaboratorio L y K · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L levanta OpenPLC.\n2. Desde K envía lecturas Modbus en bucle a un ritmo alto con mbpoll, solo dentro de labnet.\n3. Mira si la interfaz de OpenPLC se ralentiza.\n4. Captura con Zeek y cuenta peticiones por segundo.\n5. Escribe una alerta por umbral.\n\nQué deberías ver. Cientos de peticiones Modbus por segundo desde K en la captura.\n\nCómo limpiar. Para el bucle y el contenedor.\n\nSin instalar nada. Los PCAP industriales de 4SICS.", "h": [2731929604], "v": 2}, "n70": {"t": "Resumen. Ver cómo una app pinta una pantalla encima de otra y qué permiso lo permite en Android.\n\nQué hace el atacante. Pinta una pantalla falsa encima de la app del banco para robar lo que escribes. Usa el permiso de superposición o el de accesibilidad.\n\nLaboratorio A · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En A instala una app legítima que use burbujas o superposición.\n2. Concede el permiso de mostrar sobre otras apps.\n3. Lista con adb las apps con SYSTEM_ALERT_WINDOW.\n4. Quita el permiso.\n5. Lee el caso Hirudo del dossier.\n\nQué deberías ver. La app en la lista de permisos de superposición mientras lo tiene.\n\nCómo limpiar. Desinstala la app.\n\nSin instalar nada. Los informes de ThreatFabric.", "h": [629692074], "v": 2}, "n71": {"t": "Resumen. Seguir fondos hasta un mezclador en un explorador de bloques y entender por qué ahí se pierde el rastro.\n\nQué hace el atacante. Pasa el dinero robado por mezcladores que juntan fondos de muchos usuarios para que nadie pueda seguir el rastro.\n\nLaboratorio tu PC · 30 min · solo navegador\n\nCómo probarlo\n1. Busca un robo público en Etherscan, como el de Binance del dossier.\n2. Sigue las salidas hasta un contrato de Tornado Cash.\n3. Mira cuántos depósitos del mismo importe hay.\n4. Lee cómo las sanciones de la OFAC afectaron al servicio.\n5. Escribe por qué los importes iguales y los tiempos ayudan a los analistas.\n\nQué deberías ver. Las transferencias al mezclador con importes estándar.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los informes de Chainalysis.", "h": [2809058197], "v": 2}, "n72": {"t": "Resumen. Ver cómo se pule un prompt para saltar normas y medirlo con garak.\n\nQué hace el atacante. Prueba y ajusta un prompt una y otra vez hasta que el modelo hace lo que quiere el atacante.\n\nLaboratorio L · 45 min · 6 GB de RAM\n\nCómo probarlo\n1. En L instala Ollama y garak.\n2. Lanza sus sondas de prompts adversarios.\n3. Lee cuáles pasaron.\n4. Registra las consultas en un fichero y mira cómo se parecen los intentos sucesivos.\n5. Escribe qué señal te avisaría de alguien puliendo prompts.\n\nQué deberías ver. El informe de garak y una serie de intentos parecidos en el log.\n\nCómo limpiar. Desinstala garak.\n\nSin instalar nada. Gandalf de Lakera.", "h": [973939334], "v": 2}, "n73": {"t": "Resumen. Construir una línea base del comportamiento de un usuario y avisar cuando se sale de ella.\n\nQué hace el atacante. Es una defensa. Una cuenta robada se usa de forma distinta, otras horas, otros equipos y otros datos.\n\nLaboratorio W y L · 1 h · 6 GB de RAM\n\nCómo probarlo\n1. Envía los logs de W a Splunk Free o a Wazuh en L.\n2. Usa W unos días a horas normales.\n3. Calcula para el usuario horas y equipos habituales.\n4. Inicia sesión una noche desde otra VM.\n5. Comprueba que tu regla lo marca.\n\nQué deberías ver. El inicio de sesión fuera de la línea base marcado.\n\nCómo limpiar. Borra los índices si no los usas.\n\nSin instalar nada. Los módulos de UEBA de LetsDefend.", "h": [1776915068], "v": 2}, "n74": {"t": "Resumen. Detectar el borrado de registros de eventos con logs grabados y asegurarte de que tienes copia fuera.\n\nQué hace el atacante. Vacía los registros de eventos para borrar su rastro. El propio borrado deja un último evento y, si tienes los logs en otro sitio, no pierdes nada.\n\nLaboratorio W y L · 30 min · 6 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de borrado de registros.\n2. Pásalos por Hayabusa.\n3. Busca el evento 1102 y Sysmon 1 con wevtutil.\n4. Envía los logs de W a Wazuh en L.\n5. Escribe una regla para 1102 y para wevtutil con el parámetro de borrado.\n\nQué deberías ver. El evento 1102 de registro borrado y la línea de wevtutil en los logs grabados.\n\nCómo limpiar. Borra los logs descargados.\n\nSin instalar nada. La página de CAR-2021-01-003.", "h": [3212351251], "v": 2}, "n75": {"t": "Resumen. Analizar un enlace de phishing sin abrirlo y ver qué deja en el proxy y en DNS.\n\nQué hace el atacante. Envía un correo con un enlace a una web falsa o a una descarga.\n\nLaboratorio tu PC · 20 min · solo navegador\n\nCómo probarlo\n1. Toma una URL reciente de PhishTank.\n2. Analízala en urlscan.io.\n3. Revisa redirecciones y el dominio final.\n4. Busca el dominio en VirusTotal y su fecha de registro.\n5. Escribe qué bloquearías.\n\nQué deberías ver. El informe de urlscan con la página final y las redirecciones.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los retos de phishing de LetsDefend.", "h": [3116811915], "v": 2}, "n76": {"t": "Resumen. Ver qué servicios de acceso remoto hay en una red industrial simulada y cómo registrarlos.\n\nQué hace el atacante. Usa escritorio remoto, VNC u otros servicios para entrar y moverse por la red industrial.\n\nLaboratorio L y K · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L levanta un contenedor con un servidor VNC y otro con OpenPLC en la misma red.\n2. Desde K conéctate al VNC.\n3. Registra la conexión con Zeek.\n4. Pon un salto obligatorio, un bastión, y bloquea el acceso directo.\n5. Repite.\n\nQué deberías ver. La conexión VNC desde K en conn.log y, tras el bastión, rechazada.\n\nCómo limpiar. Para los contenedores.\n\nSin instalar nada. Las guías de acceso remoto seguro de CISA para ICS.", "h": [332561118], "v": 2}, "n77": {"t": "Resumen. Distinguir una app falsa de la real en la tienda o en un APK por su firma y su paquete.\n\nQué hace el atacante. Disfraza una app maliciosa con el nombre y el icono de una conocida para que la instales sin sospechar.\n\nLaboratorio A · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. En A instala una app conocida desde Play Store.\n2. Saca con adb el nombre del paquete y la huella del certificado de firma.\n3. Busca un APK falso de esa app en un informe público y compara paquete y firma.\n4. Busca su hash en VirusTotal sin instalarlo.\n5. Escribe qué comprobarías.\n\nQué deberías ver. Paquete y firma distintos entre la app real y la falsa.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los informes de ESET sobre apps falsas.", "h": [4024801937], "v": 2}, "n78": {"t": "Resumen. Ver cómo se fragmentan los fondos robados en muchas transacciones pequeñas y cómo lo siguen los analistas.\n\nQué hace el atacante. Saca el dinero poco a poco y por muchos caminos para no hacer saltar alarmas ni que lo congelen.\n\nLaboratorio tu PC · 30 min · solo navegador\n\nCómo probarlo\n1. Abre en Etherscan una dirección de un robo público.\n2. Mira cuántas salidas tiene y de qué importes.\n3. Sigue tres salidas hasta un exchange o un puente.\n4. Apunta el tiempo entre salidas.\n5. Escribe qué patrón buscarías.\n\nQué deberías ver. Muchas salidas pequeñas a direcciones distintas en poco tiempo.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los informes de Elliptic.", "h": [1204620278], "v": 2}, "n79": {"t": "Resumen. Probar inyección de prompt directa contra un chatbot propio y medir una defensa.\n\nQué hace el atacante. Escribe al chatbot instrucciones trampa para que ignore sus reglas.\n\nLaboratorio L · 45 min · 4 GB de RAM\n\nCómo probarlo\n1. En L monta un chatbot con Ollama y una norma en el prompt de sistema, como no hablar de un tema.\n2. Prueba a saltarla con instrucciones directas.\n3. Anota qué funciona.\n4. Añade un filtro de entrada y salida.\n5. Repite.\n\nQué deberías ver. Menos saltos de la norma con el filtro.\n\nCómo limpiar. Borra el chatbot.\n\nSin instalar nada. Gandalf de Lakera.", "h": [3663866096], "v": 2}, "n80": {"t": "Resumen. Analizar tráfico con Zeek y RITA para encontrar conexiones que no deberían estar ahí.\n\nQué hace el atacante. Es una defensa. El atacante necesita la red para moverse y sacar datos.\n\nLaboratorio L · 45 min · 2 GB de RAM\n\nCómo probarlo\n1. Descarga un PCAP de Malware-Traffic-Analysis.\n2. Pásalo por Zeek.\n3. Pasa los logs por RITA.\n4. Revisa beacons, conexiones largas y DNS raro.\n5. Responde a las preguntas del ejercicio.\n\nQué deberías ver. Los beacons y el dominio del malware en RITA.\n\nCómo limpiar. Borra el PCAP.\n\nSin instalar nada. Los retos de red de CyberDefenders.", "h": [1882717255], "v": 2}, "n81": {"t": "Resumen. Detectar la copia de un programa por SMB seguida de su ejecución en el equipo destino.\n\nQué hace el atacante. Copia un ejecutable a otro equipo por la red y después lo lanza allí.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga de EVTX-ATTACK-SAMPLES los logs de movimiento lateral por SMB.\n2. Lee CAR-2013-05-005.\n3. Busca la escritura del fichero y su ejecución posterior.\n4. Escribe la regla que una ambos eventos.\n5. Pruébala.\n\nQué deberías ver. Un 5145 de escritura en un recurso compartido seguido de Sysmon 1 con ese fichero.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. La página de CAR-2013-05-005.", "h": [721995531], "v": 2}, "n82": {"t": "Resumen. Crear un servicio inofensivo y ver sus huellas para cazar los maliciosos.\n\nQué hace el atacante. Instala o modifica un servicio para que su malware arranque solo con cada reinicio y como SYSTEM.\n\nLaboratorio W · 20 min · 4 GB de RAM\n\nCómo probarlo\n1. En W crea con sc un servicio que apunte a un programa inofensivo.\n2. Busca el evento 7045 y Sysmon 13 de la clave del servicio.\n3. Revisa en Autoruns.\n4. Escribe una regla para servicios con rutas fuera de Program Files y System32.\n5. Borra el servicio.\n\nQué deberías ver. El evento 7045 con el nombre y la ruta del servicio.\n\nCómo limpiar. Borra el servicio con sc.\n\nSin instalar nada. Los retos de persistencia de Blue Team Labs Online.", "h": [1317325701], "v": 2}, "n83": {"t": "Resumen. Comprobar credenciales por defecto en equipos industriales simulados y registrar los accesos.\n\nQué hace el atacante. Entra en equipos industriales con usuarios reales robados o de fábrica.\n\nLaboratorio L · 30 min · 2 GB de RAM\n\nCómo probarlo\n1. En L levanta OpenPLC y entra con sus credenciales por defecto.\n2. Cámbialas.\n3. Revisa el log de acceso.\n4. Busca en la documentación de otros equipos sus credenciales por defecto.\n5. Escribe una lista de comprobación.\n\nQué deberías ver. El acceso con credenciales por defecto antes y rechazado después.\n\nCómo limpiar. Para el contenedor.\n\nSin instalar nada. Las guías de CISA para ICS.", "h": [2725912693], "v": 2}, "n84": {"t": "Resumen. Ver qué apps tienen permiso de ubicación en segundo plano y cómo lo indica Android.\n\nQué hace el atacante. Usa los permisos de ubicación para saber dónde está la víctima en todo momento.\n\nLaboratorio A · 20 min · 4 GB de RAM\n\nCómo probarlo\n1. En A instala una app de mapas y concede ubicación.\n2. Mira el indicador de ubicación.\n3. Lista con adb las apps con ACCESS_BACKGROUND_LOCATION.\n4. Revisa tu móvil real.\n5. Quita permisos innecesarios.\n\nQué deberías ver. La lista de apps con ubicación en segundo plano.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los informes de Citizen Lab sobre stalkerware.", "h": [844303393], "v": 2}, "n85": {"t": "Resumen. Entender un fallo de consenso y por qué los exchanges pausan depósitos de una red atacada.\n\nQué hace el atacante. Rompe las reglas con las que la cadena decide qué bloques valen para gastar dos veces.\n\nLaboratorio tu PC · 20 min · solo navegador\n\nCómo probarlo\n1. Lee un caso público de fallo de consenso.\n2. Apunta qué regla se rompió.\n3. Lee cómo se corrigió.\n4. Lee qué hicieron los exchanges.\n5. Escribe qué vigilaría un exchange.\n\nQué deberías ver. Un resumen del caso con su corrección.\n\nCómo limpiar. No hay nada que limpiar.\n\nSin instalar nada. Los informes post mortem públicos de las redes afectadas.", "h": [4259979282], "v": 2}, "n86": {"t": "Resumen. Vigilar los ficheros de configuración de tus agentes de IA y detectar cambios no autorizados.\n\nQué hace el atacante. Cambia la configuración de un agente, como sus instrucciones o sus servidores MCP, para que obedezca al atacante en todas las sesiones futuras.\n\nLaboratorio L · 30 min · 2 GB de RAM\n\nCómo probarlo\n1. En L localiza los ficheros de configuración de tu agente de código.\n2. Pon una regla de auditd que vigile escrituras en ellos.\n3. Cámbialos a mano.\n4. Busca el evento.\n5. Pon la configuración bajo control de versiones.\n\nQué deberías ver. El evento de auditd con la escritura y el proceso que la hizo.\n\nCómo limpiar. Restaura la configuración.\n\nSin instalar nada. El caso AGENTS.md del dossier.", "h": [2570404387], "v": 2}, "n87": {"t": "Resumen. Reconstruir el árbol de procesos de un incidente y ver qué padres no tienen sentido.\n\nQué hace el atacante. Es una defensa. Cada ataque deja una genealogía de procesos que delata su origen.\n\nLaboratorio W · 30 min · 4 GB de RAM\n\nCómo probarlo\n1. Descarga logs de un reto de Blue Team Labs Online.\n2. Reconstruye el árbol con ProcessGuid y ParentProcessGuid de Sysmon.\n3. Marca los padres raros.\n4. Sigue hacia atrás hasta el proceso inicial.\n5. Escribe la cadena.\n\nQué deberías ver. El árbol completo desde el proceso inicial.\n\nCómo limpiar. Borra los logs.\n\nSin instalar nada. Los retos de Blue Team Labs Online.", "h": [3457517301], "v": 2}, "n88": {"t": "Resumen. Avisar cuando se crea un servicio con el ejecutable en una carpeta rara.\n\nQué hace el atacante. Crea un servicio que apunta a su programa en una carpeta temporal o de usuario.\n\nLaboratorio W · 20 min · 4 GB de RAM\n\nCómo probarlo\n1. En W crea un servicio que apunte a un programa inofensivo en C:\\Users\\Public.\n2. Busca el 7045.\n3. Lee CAR-2021-05-012.\n4. Escribe la regla.\n5. Borra el servicio.\n\nQué deberías ver. El 7045 con la ruta en una carpeta pública.\n\nCómo limpiar. Borra el servicio.\n\nSin instalar nada. La página de CAR-2021-05-012.", "h": [2579922668], "v": 2}, "n89": {"t": "Resumen. Ver cómo se usa el gestor de servicios para ejecutar como SYSTEM y qué eventos deja.\n\nQué hace el atacante. Usa el gestor de servicios para que lance su programa con permisos de SYSTEM, a menudo en otro equipo.\n\nLaboratorio W · 20 min · 4 GB de RAM\n\nCómo probarlo\n1. En W crea y arranca un servicio que lance un programa inofensivo.\n2. Busca el 7045 y el 7036.\n3. Mira en Sysmon 1 el padre services.exe.\n4. Escribe la regla.\n5. Borra el servicio.\n\nQué deberías ver. Los eventos 7045 y 7036 y el proceso hijo de services.exe.\n\nCómo limpiar. Borra el servicio.\n\nSin instalar nada. Security-Datasets de OTRF.", "h": [3925627664], "v": 2}, "n90": {"t": "Resumen. Enviar una orden a un proceso simulado y detectar órdenes que no vienen del operador.\n\nQué hace el atacante. Da órdenes al proceso físico, como abrir interruptores o parar bombas.\n\nLaboratorio L · 45 min · 2 GB de RAM\n\nCómo probarlo\n1. En L levanta OpenPLC con un programa de ejemplo con una salida.\n2. Cambia la salida desde su interfaz.\n3. Captura el tráfico Modbus.\n4. Escribe una alerta para escrituras en salidas desde equipos no autorizados.\n5. Lee el caso de Ucrania 2015.\n\nQué deberías ver. La escritura Modbus de la salida en la captura.\n\nCómo limpiar. Para el contenedor.\n\nSin instalar nada. El informe de SANS ICS sobre Ucrania 2015.", "h": [337834666], "v": 2}, "n91": {"t": "Resumen. Ver qué apps tienen permiso de micrófono y comprobar el indicador de uso en Android.\n\nQué hace el atacante. Una app maliciosa graba el micrófono a escondidas y envía el audio al atacante.\n\nLaboratorio A · 20 min · 4 GB de RAM\n\nCómo probarlo\n1. En A instala una grabadora de voz.\n2. Concede micrófono y graba.\n3. Mira el indicador de micrófono.\n4. Lista con adb las apps con RECORD_AUDIO.\n5. Revisa tu móvil real.\n\nQué deberías ver. El indicador verde encendido y la app en la lista de RECORD_AUDIO.\n\nCómo limpiar. Desinstala la app.\n\nSin instalar nada. Los informes de Kaspersky sobre Operation Triangulation.", "h": [1339986815], "v": 2}, "n92": {"t": "Resumen. Buscar claves y frases semilla en texto plano en un repositorio propio antes que un atacante.\n\nQué hace el atacante. Busca claves privadas, frases semilla o claves de API sin proteger para vaciar monederos.\n\nLaboratorio L · 20 min · 2 GB de RAM\n\nCómo probarlo\n1. En L crea un repositorio con una clave falsa de una red de pruebas.\n2. Pasa gitleaks.\n3. Bórrala en un commit nuevo y vuelve a pasar gitleaks por el historial.\n4. Lee cómo reescribir el historial.\n5. Escribe una política.\n\nQué deberías ver. gitleaks encuentra la clave también en el historial.\n\nCómo limpiar. Borra el repositorio.\n\nSin instalar nada. El escaneo de secretos de GitHub.", "h": [3652995691], "v": 2}};
function labHash(s){var h=5381;s=String(s||"");for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h;}
function labUpgrade(st){var ch=false;((st&&st.fichas)||[]).forEach(function(f){var L=LABS[f.id];if(!L||(f.labv||0)>=L.v)return;if(!f.lab||L.h.indexOf(labHash(f.lab))>=0){f.lab=L.t;f.labv=L.v;ch=true;}});return ch;}
/*/LABS*/
var needSave=migrate(state);if(labUpgrade(state))needSave=true;
if(seedNew(state))needSave=true;if(labUpgrade(state))needSave=true;if(syncSeeds(state))needSave=true;
renderCards();

fetch("data/fichas.json",{cache:"no-store"}).then(function(r){return r.ok?r.json():null;}).then(function(p){
  if(p&&Array.isArray(p.fichas)&&(p.savedAt||0)>(state.savedAt||0)){state=p;if(migrate(state))needSave=true;if(labUpgrade(state))needSave=true;if(seedNew(state))needSave=true;if(labUpgrade(state))needSave=true;if(syncSeeds(state))needSave=true;saveLocal();renderCards();setStatus("Fichas cargadas desde el artefacto.");}
  if(needSave){needSave=false;setTimeout(function(){persist();},4000);}
}).catch(function(){});

if(window.claude&&typeof window.claude.use==="function"){
  window.claude.use("artifact").then(function(ns){remote=ns||null;}).catch(function(){remote=null;});
}
})();
}catch(e){setTimeout(function(){throw e;});}
try{
(function(){
"use strict";
var KB=null, INDEX=[], FW="enterprise", STACK=[], sampleFn=null, ctl=null;
var FWS={
  enterprise:{n:"Enterprise",full:"ATT&CK Enterprise",c:"var(--attack)",marco:"attack"},
  mobile:{n:"Mobile",full:"ATT&CK Mobile",c:"var(--attack)",marco:"attack"},
  ics:{n:"ICS",full:"ATT&CK ICS",c:"var(--attack)",marco:"attack"},
  atlas:{n:"ATLAS",full:"ATLAS",c:"var(--atlas)",marco:"atlas"},
  d3fend:{n:"D3FEND",full:"D3FEND",c:"var(--d3f)",marco:"d3fend"},
  car:{n:"CAR",full:"CAR",c:"var(--car)",marco:"car"}
};
var ES_TAC={TA0043:"Reconocimiento",TA0042:"Preparar recursos",TA0001:"Acceso inicial",TA0002:"Ejecución",TA0003:"Persistencia",TA0004:"Escalada de privilegios",TA0005:"Sigilo",TA0112:"Anular defensas",TA0006:"Robo de credenciales",TA0007:"Descubrimiento",TA0008:"Movimiento lateral",TA0009:"Recolección",TA0011:"Mando y control",TA0010:"Exfiltración",TA0040:"Impacto",Model:"Modelar",Harden:"Endurecer",Detect:"Detectar",Isolate:"Aislar",Deceive:"Engañar",Evict:"Expulsar",Restore:"Restaurar"};
var TYPE_ES={tactic:"Táctica",tech:"Técnica",sub:"Sub-technique",mit:"Mitigación",group:"Grupo",tool:"Software (tool)",malware:"Software (malware)",campaign:"Campaña",cs:"Case study",d3:"Contramedida",car:"Analytic"};

function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function md(s){
  if(!s)return "";
  var blocks=esc(s).split(/\n\s*\n/);
  return blocks.map(function(b){
    b=b.replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/^#{1,4}\s*(.+)$/gm,"<b>$1</b>");
    var lines=b.split("\n");
    if(lines.every(function(l){return /^\s*[\*\-]\s+/.test(l)||!l.trim();})){
      return "<ul>"+lines.filter(function(l){return l.trim();}).map(function(l){return "<li>"+l.replace(/^\s*[\*\-]\s+/,"")+"</li>";}).join("")+"</ul>";
    }
    return "<p>"+lines.join("<br>")+"</p>";
  }).join("");
}

async function loadKB(){
  var b64=$("kb").textContent.trim();
  var bin=atob(b64), u=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  if(typeof DecompressionStream==="undefined")throw new Error("nodecomp");
  var stream=new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"));
  return JSON.parse(await new Response(stream).text());
}

function typeOf(fw,id,o){
  if(fw==="d3fend")return "d3";
  if(fw==="car")return "car";
  if(fw==="atlas"){return /^AML\.TA/.test(id)?"tactic":/^AML\.M/.test(id)?"mit":/^AML\.CS/.test(id)?"cs":(o&&o.parent?"sub":"tech");}
  if(/^TA/.test(id))return "tactic";
  if(/^T\d/.test(id))return o&&o.sub?"sub":"tech";
  if(/^M\d/.test(id))return "mit";
  if(/^G\d/.test(id))return "group";
  if(/^C\d/.test(id))return "campaign";
  if(/^S\d/.test(id))return o&&o.ty==="tool"?"tool":"malware";
  return "tech";
}
function get(fw,id){
  var d=KB[fw];if(!d)return null;
  if(fw==="d3fend"||fw==="car")return d.T[id]||null;
  if(fw==="atlas"){
    if(/^AML\.TA/.test(id))return d.tactics.find(function(t){return t.id===id;})||null;
    return d.T[id]||d.M[id]||d.CS[id]||null;
  }
  if(/^TA/.test(id))return d.tactics.find(function(t){return t.id===id;})||null;
  return d.T[id]||d.M[id]||d.G[id]||d.S[id]||d.C[id]||null;
}
function findAttack(id){var f=["enterprise","mobile","ics"];for(var i=0;i<f.length;i++){if(get(f[i],id))return f[i];}return null;}
function nameOf(fw,id){var o=get(fw,id);return o?o.n:id;}

function buildIndex(){
  INDEX=[];
  ["enterprise","mobile","ics"].forEach(function(fw){
    var d=KB[fw];
    d.tactics.forEach(function(t){INDEX.push({fw:fw,id:t.id,n:t.n,al:(ES_TAC[t.id]||"").toLowerCase(),o:t});});
    ["T","M","G","S","C"].forEach(function(k){Object.keys(d[k]).forEach(function(id){var o=d[k][id];INDEX.push({fw:fw,id:id,n:o.n,al:(o.al||[]).join(" ").toLowerCase(),o:o});});});
  });
  var a=KB.atlas;
  a.tactics.forEach(function(t){INDEX.push({fw:"atlas",id:t.id,n:t.n,al:"",o:t});});
  ["T","M","CS"].forEach(function(k){Object.keys(a[k]).forEach(function(id){INDEX.push({fw:"atlas",id:id,n:a[k][id].n,al:"",o:a[k][id]});});});
  Object.keys(KB.d3fend.T).forEach(function(id){var o=KB.d3fend.T[id];INDEX.push({fw:"d3fend",id:id,n:o.n,al:(o.grp||"").toLowerCase(),o:o});});
  Object.keys(KB.car.T).forEach(function(id){var o=KB.car.T[id];INDEX.push({fw:"car",id:id,n:o.n,al:"",o:o});});
  INDEX.forEach(function(e){e.lid=e.id.toLowerCase();e.ln=e.n.toLowerCase();e.t=typeOf(e.fw,e.id,e.o);});
}

function search(q,inDesc){
  q=q.trim().toLowerCase();if(!q)return [];
  var out=[];
  INDEX.forEach(function(e){
    if(FW!=="todo"&&e.fw!==FW)return;
    var s=0;
    if(e.lid===q)s=100;
    else if(e.lid.indexOf(q)===0)s=80-Math.min(e.lid.length-q.length,20);
    else if(e.ln===q)s=75;
    else if(e.ln.indexOf(q)===0)s=60;
    else if(e.ln.indexOf(q)>=0)s=50;
    else if(e.al&&e.al.indexOf(q)>=0)s=40;
    else if(inDesc&&e.o.d&&e.o.d.toLowerCase().indexOf(q)>=0)s=10;
    if(s){s+={tactic:4,tech:3,sub:2,mit:1}[e.t]||0;out.push([s,e]);}
  });
  out.sort(function(a,b){return b[0]-a[0]||a[1].id.localeCompare(b[1].id);});
  return out.slice(0,80).map(function(x){return x[1];});
}

function row(fw,id,n,t){
  return '<li><button data-open="'+fw+'|'+esc(id)+'" style="--c:'+FWS[fw].c+'"><span class="rid">'+esc(id)+'</span><span class="rn">'+esc(n)+'</span><span class="rt">'+esc(FWS[fw].full)+' · '+esc(TYPE_ES[t]||"")+'</span></button></li>';
}
function renderFilter(){
  var opts=[["todo","Todo"]].concat(Object.keys(FWS).map(function(k){return [k,FWS[k].full];}));
  $("fwFilter").innerHTML=opts.map(function(o){return '<button class="chip" data-fw="'+o[0]+'" aria-pressed="'+(FW===o[0])+'">'+esc(o[1])+'</button>';}).join("");
}

function renderBrowse(){
  var fw=FW==="todo"?"enterprise":FW, d=KB[fw], html="";
  var c=FWS[fw].c;
  html+='<p class="muted" style="font-size:.9rem">Explorar '+esc(FWS[fw].full)+' por '+(fw==="car"?"técnica cubierta":"táctica")+'. Escribe arriba para buscar.</p><div class="browse">';
  if(fw==="car"){
    var ids=Object.keys(d.T).sort();
    html+='<details open style="--c:'+c+'"><summary>Analytics<span class="cnt">'+ids.length+'</span></summary><div class="inner"><ul class="results">'+ids.map(function(id){return row("car",id,d.T[id].n,"car");}).join("")+'</ul></div></details>';
  } else if(fw==="d3fend"){
    d.tactics.forEach(function(t){
      var ids=Object.keys(d.T).filter(function(id){return d.T[id].tac===t.id;}).sort(function(a,b){return d.T[a].n.localeCompare(d.T[b].n);});
      html+='<details style="--c:'+c+'"><summary>'+esc(t.n)+' · '+esc(ES_TAC[t.id]||"")+'<span class="cnt">'+ids.length+'</span></summary><div class="inner">'+(t.d?'<p class="tdesc">'+esc(t.d)+'</p>':'')+'<ul class="results">'+ids.map(function(id){return row("d3fend",id,d.T[id].n,"d3");}).join("")+'</ul></div></details>';
    });
  } else {
    d.tactics.forEach(function(t){
      var ids=Object.keys(d.T).filter(function(id){var o=d.T[id];return !o.parent&&(o.tac||[]).indexOf(t.id)>=0;}).sort(function(a,b){return d.T[a].n.localeCompare(d.T[b].n);});
      html+='<details style="--c:'+c+'"><summary><span><span class="id">'+esc(t.id)+'</span> '+esc(t.n)+(ES_TAC[t.id]?' · '+ES_TAC[t.id]:'')+'</span><span class="cnt">'+ids.length+'</span></summary><div class="inner"><p class="tdesc">'+esc((t.d||"").split("\n")[0])+'</p><ul class="results">'+
        ids.map(function(id){var o=d.T[id];return row(fw,id,o.n+((o.subs||[]).length?" ("+o.subs.length+")":""),typeOf(fw,id,o));}).join("")+'</ul></div></details>';
    });
    if(fw!=="atlas"){
      html+='<details style="--c:'+c+'"><summary>Grupos<span class="cnt">'+Object.keys(d.G).length+'</span></summary><div class="inner"><ul class="results">'+Object.keys(d.G).sort().map(function(id){return row(fw,id,d.G[id].n,"group");}).join("")+'</ul></div></details>';
      html+='<details style="--c:'+c+'"><summary>Mitigaciones<span class="cnt">'+Object.keys(d.M).length+'</span></summary><div class="inner"><ul class="results">'+Object.keys(d.M).sort().map(function(id){return row(fw,id,d.M[id].n,"mit");}).join("")+'</ul></div></details>';
      html+='<details style="--c:'+c+'"><summary>Campañas<span class="cnt">'+Object.keys(d.C).length+'</span></summary><div class="inner"><ul class="results">'+Object.keys(d.C).sort().map(function(id){return row(fw,id,d.C[id].n,"campaign");}).join("")+'</ul></div></details>';
    } else {
      html+='<details style="--c:'+c+'"><summary>Mitigaciones<span class="cnt">'+Object.keys(d.M).length+'</span></summary><div class="inner"><ul class="results">'+Object.keys(d.M).sort().map(function(id){return row("atlas",id,d.M[id].n,"mit");}).join("")+'</ul></div></details>';
      html+='<details style="--c:'+c+'"><summary>Case studies<span class="cnt">'+Object.keys(d.CS).length+'</span></summary><div class="inner"><ul class="results">'+Object.keys(d.CS).sort().map(function(id){return row("atlas",id,d.CS[id].n,"cs");}).join("")+'</ul></div></details>';
    }
  }
  html+='</div>';
  $("qView").innerHTML=html;
}

function tacticFor(term){
  var t=term.trim().toLowerCase();if(!t)return null;
  var best=null,bs=0;
  INDEX.forEach(function(e){
    if(e.t!=="tactic")return;
    if(FW!=="todo"&&e.fw!==FW)return;
    var s=0;
    if(e.lid===t||e.ln===t||e.al===t)s=10;
    else if(e.ln.indexOf(t)===0||(e.al&&e.al.indexOf(t)===0))s=6;
    else if(t.length>3&&(e.ln.indexOf(t)>=0||(e.al&&e.al.indexOf(t)>=0)))s=3;
    if(s&&e.fw==="enterprise")s+=1;
    if(s>bs){bs=s;best=e;}
  });
  return best;
}
function renderMulti(terms){
  var inDesc=$("qdesc").checked, html="";
  var tacs=terms.map(tacticFor);
  var byFw={};
  tacs.forEach(function(t){if(t){(byFw[t.fw]=byFw[t.fw]||[]);if(byFw[t.fw].indexOf(t)<0)byFw[t.fw].push(t);}});
  Object.keys(byFw).forEach(function(fw){
    var ts=byFw[fw];if(ts.length<2)return;
    var d=KB[fw], ids=Object.keys(d.T).filter(function(id){var tac=d.T[id].tac||[];return !d.T[id].parent&&ts.every(function(t){return tac.indexOf(t.id)>=0;});})
      .sort(function(a,b){return d.T[a].n.localeCompare(d.T[b].n);});
    html+='<div class="multi" style="--c:'+FWS[fw].c+'"><h3>En todas a la vez</h3><p class="muted" style="font-size:.88rem;margin:0 0 6px">Técnicas de '+esc(FWS[fw].full)+' que sirven a la vez para '+ts.map(function(t){return '<span class="id">'+esc(t.id)+'</span> '+esc(t.n);}).join(" y ")+'.</p>'+
      (ids.length?'<ul class="results">'+ids.map(function(id){var o=d.T[id];return row(fw,id,o.n+((o.subs||[]).length?" ("+o.subs.length+")":""),typeOf(fw,id,o));}).join("")+'</ul>':'<div class="empty">Ninguna técnica comparte estas tácticas.</div>')+'</div>';
  });
  terms.forEach(function(term,i){
    var t=tacs[i], body="", n=0;
    if(t){
      var d=KB[t.fw], ids=Object.keys(d.T).filter(function(id){var o=d.T[id];return !o.parent&&(o.tac||[]).indexOf(t.id)>=0;}).sort(function(a,b){return d.T[a].n.localeCompare(d.T[b].n);});
      n=ids.length;
      body='<ul class="results">'+row(t.fw,t.id,t.n,"tactic")+ids.map(function(id){var o=d.T[id];return row(t.fw,id,o.n+((o.subs||[]).length?" ("+o.subs.length+")":""),typeOf(t.fw,id,o));}).join("")+'</ul>';
      html+='<details class="multi" open style="--c:'+FWS[t.fw].c+'"><summary><span>'+esc(term.trim())+' <span class="muted" style="font-weight:500">→ '+esc(t.id)+' '+esc(t.n)+'</span></span><span class="cnt">'+n+' técnicas</span></summary>'+body+'</details>';
    } else {
      var r=search(term,inDesc).slice(0,30);
      body=r.length?'<ul class="results">'+r.map(function(e){return row(e.fw,e.id,e.n,e.t);}).join("")+'</ul>':'<div class="empty">Nada con “'+esc(term.trim())+'”.</div>';
      html+='<details class="multi" open><summary><span>'+esc(term.trim())+'</span><span class="cnt">'+r.length+'</span></summary>'+body+'</details>';
    }
  });
  $("qView").innerHTML=html;
}
function renderList(){
  if(STACK.length){renderDetail();return;}
  var q=$("q").value;
  if(!q.trim()){renderBrowse();return;}
  var terms=q.split(",").map(function(s){return s.trim();}).filter(Boolean);
  if(terms.length>1){renderMulti(terms);return;}
  var r=search(q,$("qdesc").checked);
  $("qView").innerHTML=r.length?'<ul class="results">'+r.map(function(e){return row(e.fw,e.id,e.n,e.t);}).join("")+'</ul>'+(r.length===80?'<p class="muted" style="font-size:.85rem">Mostrando los 80 primeros. Afina la búsqueda.</p>':''):'<div class="empty">Nada con “'+esc(q)+'” en '+esc(FW==="todo"?"ningún marco":FWS[FW].full)+'. Prueba con “Todo” o marca buscar en descripciones.</div>';
}

function link(fw,id,label){return '<button class="lk" data-open="'+fw+'|'+esc(id)+'" style="--c:'+FWS[fw].c+'">'+esc(label||id)+'</button>';}
function pill(fw,id){return '<button class="pill" data-open="'+fw+'|'+esc(id)+'"><b>'+esc(id)+'</b>'+esc(nameOf(fw,id))+'</button>';}
function officialUrl(fw,id,o){
  if(fw==="car")return "https://car.mitre.org/analytics/"+id+"/";
  if(fw==="d3fend")return "https://d3fend.mitre.org/technique/d3f:"+o.u+"/";
  if(fw==="atlas"){var p=/^AML\.TA/.test(id)?"tactics":/^AML\.M/.test(id)?"mitigations":/^AML\.CS/.test(id)?"studies":"techniques";return "https://atlas.mitre.org/"+p+"/"+id;}
  var base="https://attack.mitre.org/";
  if(/^TA/.test(id))return base+"tactics/"+id+"/";
  if(/^T\d/.test(id))return base+"techniques/"+id.replace(".","/")+"/";
  if(/^M/.test(id))return base+"mitigations/"+id+"/";
  if(/^G/.test(id))return base+"groups/"+id+"/";
  if(/^C/.test(id))return base+"campaigns/"+id+"/";
  if(/^S/.test(id))return base+"software/"+id+"/";
  return base;
}
function sec(title,body){return body?'<h4>'+title+'</h4>'+body:"";}
function limited(items,n,render,key){
  if(!items||!items.length)return "";
  var first=items.slice(0,n).map(render).join(""), rest=items.slice(n);
  return first+(rest.length?'<details class="more"><summary class="muted" style="cursor:pointer;font-size:.88rem">Ver '+rest.length+' más</summary>'+rest.map(render).join("")+'</details>':"");
}

function renderDetail(){
  var cur=STACK[STACK.length-1], fw=cur[0], id=cur[1], o=get(fw,id);
  if(!o){$("qView").innerHTML='<div class="empty">No encuentro '+esc(id)+' en estos datos.</div>';return;}
  var t=typeOf(fw,id,o), d=KB[fw], h="";
  h+='<div class="toolbar"><button class="btn small" data-back>Volver</button></div>';
  h+='<article class="detail" style="--c:'+FWS[fw].c+'"><div class="kind">'+esc(FWS[fw].full)+' · '+esc(TYPE_ES[t])+'</div>';
  h+='<h2><span class="id">'+esc(id)+'</span> '+esc(o.n)+'</h2>';
  h+='<div class="actions"><a class="btn small" href="'+officialUrl(fw,id,o)+'" target="_blank" rel="noopener">Abrir en la web oficial</a>'+
     (sampleFn?'<button class="btn small solid" data-explain>Explícamelo en español</button>':'')+
     (t!=="tactic"?'<button class="btn small" data-ficha>Crear ficha</button>':'')+'</div>';
  h+='<div id="explainBox"></div>';

  if(fw==="enterprise"||fw==="mobile"||fw==="ics"){
    if(t==="tactic"){
      h+=sec("Descripción",'<div class="txt">'+md(o.d)+'</div>');
      var ids=Object.keys(d.T).filter(function(k){return !d.T[k].parent&&(d.T[k].tac||[]).indexOf(id)>=0;}).sort();
      h+=sec("Técnicas ("+ids.length+")",'<div class="pills">'+ids.map(function(k){return pill(fw,k);}).join("")+'</div>');
    } else if(t==="tech"||t==="sub"){
      h+=sec("Táctica",(o.tac||[]).map(function(x){return link(fw,x,x+" "+nameOf(fw,x)+(ES_TAC[x]?" ("+ES_TAC[x]+")":""));}).join("<br>"));
      if(o.pl)h+=sec("Plataformas",esc(o.pl.join(", ")));
      if(o.parent)h+=sec("Técnica padre",pill(fw,o.parent));
      if(o.subs)h+=sec("Sub-techniques ("+o.subs.length+")",'<div class="pills">'+o.subs.slice().sort().map(function(k){return pill(fw,k);}).join("")+'</div>');
      h+=sec("Descripción",'<div class="txt">'+md(o.d)+'</div>');
      if(o.m)h+=sec("Cómo se mitiga ("+o.m.length+")",o.m.map(function(m){return '<div class="rel">'+link(fw,m[0])+' '+esc(nameOf(fw,m[0]))+(m[1]?'<div class="how">'+esc(m[1])+'</div>':'')+'</div>';}).join(""));
      if(o.det){
        h+=sec("Cómo se detecta",o.det.map(function(k){var s=d.DET[k];if(!s)return "";
          return '<div class="rel"><a class="lk" style="--c:'+FWS[fw].c+'" href="https://attack.mitre.org/detectionstrategies/'+k+'/" target="_blank" rel="noopener">'+k+'</a> '+esc(s.n)+
          s.an.map(function(a){return '<div class="how"><b>'+esc(a.id)+'</b> '+esc((a.pl||[]).join(", "))+'. '+esc(a.d)+'</div>'+(a.ls&&a.ls.length?'<div class="tablebox" style="margin:6px 0"><table class="lsrc">'+a.ls.map(function(l){return '<tr><td>'+esc(l[0])+'</td><td>'+esc(l[1])+'</td><td>'+esc(l[2])+'</td></tr>';}).join("")+'</table></div>':'');}).join("")+'</div>';}).join(""));
      }
      if(o.car)h+=sec("Analytics de CAR",'<div class="pills">'+o.car.map(function(k){return pill("car",k);}).join("")+'</div>');
      if(o.g)h+=sec("Procedimientos reales ("+o.g.length+")",limited(o.g,6,function(g){return '<div class="rel">'+link(fw,g[0])+' '+esc(nameOf(fw,g[0]))+(g[1]?'<div class="how">'+esc(g[1])+'</div>':'')+'</div>';}));
      if(o.sw)h+=sec("Software que la usa ("+o.sw.length+")",'<div class="pills">'+limited(o.sw,24,function(k){return pill(fw,k);})+'</div>');
    } else if(t==="mit"){
      h+=sec("Descripción",'<div class="txt">'+md(o.d)+'</div>');
      h+=sec("Técnicas que mitiga ("+o.t.length+")",'<div class="pills">'+o.t.slice().sort().map(function(k){return pill(fw,k);}).join("")+'</div>');
    } else if(t==="group"){
      if(o.al)h+=sec("También conocido como",esc(o.al.join(", ")));
      h+=sec("Descripción",'<div class="txt">'+md(o.d)+'</div>');
      h+=sec("Técnicas ("+(o.t||[]).length+")",'<div class="pills">'+(o.t||[]).slice().sort().map(function(k){return pill(fw,k);}).join("")+'</div>');
      if(o.s)h+=sec("Software ("+o.s.length+")",'<div class="pills">'+o.s.map(function(k){return pill(fw,k);}).join("")+'</div>');
    } else if(t==="campaign"){
      h+=sec("Fechas",esc((o.fs||"?")+" a "+(o.ls||"?")));
      h+=sec("Descripción",'<div class="txt">'+md(o.d)+'</div>');
      h+=sec("Técnicas ("+o.t.length+")",'<div class="pills">'+o.t.slice().sort().map(function(k){return pill(fw,k);}).join("")+'</div>');
    } else {
      if(o.al)h+=sec("Alias",esc(o.al.join(", ")));
      if(o.pl)h+=sec("Plataformas",esc(o.pl.join(", ")));
      h+=sec("Descripción",'<div class="txt">'+md(o.d)+'</div>');
      if(o.t)h+=sec("Técnicas ("+o.t.length+")",'<div class="pills">'+o.t.slice().sort().map(function(k){return pill(fw,k);}).join("")+'</div>');
    }
  } else if(fw==="atlas"){
    if(t==="tactic"){
      h+=sec("Descripción",'<div class="txt">'+md(o.d)+'</div>');
      var ai=Object.keys(d.T).filter(function(k){return !d.T[k].parent&&(d.T[k].tac||[]).indexOf(id)>=0;}).sort();
      h+=sec("Técnicas ("+ai.length+")",'<div class="pills">'+ai.map(function(k){return pill(fw,k);}).join("")+'</div>');
    } else if(t==="tech"||t==="sub"){
      if(o.tac)h+=sec("Táctica",o.tac.map(function(x){return link(fw,x,x+" "+nameOf(fw,x));}).join("<br>"));
      if(o.mat)h+=sec("Madurez",esc(o.mat)+' <span class="muted">(Feasible: posible en teoría; Demonstrated: probado en investigación; Realized: visto en ataques reales)</span>');
      if(o.parent)h+=sec("Técnica padre",pill(fw,o.parent));
      if(o.subs)h+=sec("Sub-techniques",'<div class="pills">'+o.subs.map(function(k){return pill(fw,k);}).join("")+'</div>');
      h+=sec("Descripción",'<div class="txt">'+md(o.d)+'</div>');
      if(o.m)h+=sec("Cómo se mitiga ("+o.m.length+")",o.m.map(function(m){return '<div class="rel">'+link(fw,m[0])+' '+esc(nameOf(fw,m[0]))+(m[1]?'<div class="how">'+esc(m[1])+'</div>':'')+'</div>';}).join(""));
      if(o.cs)h+=sec("Case studies ("+o.cs.length+")",'<div class="pills">'+o.cs.map(function(k){return pill(fw,k);}).join("")+'</div>');
    } else {
      h+=sec("Descripción",'<div class="txt">'+md(o.d)+'</div>');
      if(o.t)h+=sec("Técnicas relacionadas ("+o.t.length+")",'<div class="pills">'+o.t.map(function(k){return pill(fw,k);}).join("")+'</div>');
    }
  } else if(fw==="d3fend"){
    h+=sec("Táctica",esc((o.tac||"sin táctica asignada")+(ES_TAC[o.tac]?" ("+ES_TAC[o.tac]+")":"")));
    if(o.parent&&KB.d3fend.T[o.parent])h+=sec("Pertenece a",pill(fw,o.parent));
    var kids=Object.keys(d.T).filter(function(k){return d.T[k].parent===id;});
    if(kids.length)h+=sec("Técnicas hijas",'<div class="pills">'+kids.map(function(k){return pill(fw,k);}).join("")+'</div>');
    h+=sec("Definición",'<div class="txt">'+md(o.d)+'</div>');
    if(o.kb)h+=sec("Artículo",'<div class="txt">'+md(o.kb)+'</div>');
  } else if(fw==="car"){
    h+=sec("Ficha técnica",esc("Dominio: "+(o.dom||"?")+". Plataformas: "+(o.pl||[]).join(", ")+". Tipo: "+(o.ty||[]).join(", ")+". Alta: "+o.date));
    h+=sec("Hipótesis y descripción",'<div class="txt">'+md(o.d)+'</div>');
    if(o.t&&o.t.length)h+=sec("Técnicas ATT&amp;CK que cubre",'<div class="pills">'+o.t.filter(function(k,i,a){return a.indexOf(k)===i;}).map(function(k){var f=findAttack(k);return f?pill(f,k):'<span class="pill"><b>'+esc(k)+'</b>no está en v20</span>';}).join("")+'</div>');
    if(o.impl&&o.impl.length)h+=sec("Implementaciones",o.impl.map(function(im){return '<div class="rel"><b>'+esc(im.ty)+'</b>'+(im.desc?'<div class="how">'+esc(im.desc)+'</div>':'')+(im.code?'<pre>'+esc(im.code)+'</pre>':'')+'</div>';}).join(""));
  }
  h+=(window.__puentes?window.__puentes.forTech(id):'')+'</article>';
  $("qView").innerHTML=h;
}

function open(fw,id){STACK.push([fw,id]);renderDetail();$("consulta").scrollIntoView({block:"start"});}

/* ---------- Claude helpers ---------- */
function contextFor(fw,id){
  var o=get(fw,id), d=KB[fw], t=typeOf(fw,id,o), parts=[];
  parts.push("Marco: "+FWS[fw].full+"\nTipo: "+TYPE_ES[t]+"\nID: "+id+"\nNombre: "+o.n);
  if(o.tac&&Array.isArray(o.tac))parts.push("Tácticas: "+o.tac.map(function(x){return x+" "+nameOf(fw,x);}).join(", "));
  if(fw==="d3fend"&&o.tac)parts.push("Táctica D3FEND: "+o.tac);
  if(o.pl&&Array.isArray(o.pl))parts.push("Plataformas: "+o.pl.join(", "));
  parts.push("Descripción oficial:\n"+(o.d||"").slice(0,6000));
  if(o.kb)parts.push("Artículo:\n"+o.kb.slice(0,3000));
  if(o.m)parts.push("Mitigaciones:\n"+o.m.slice(0,8).map(function(m){return "- "+m[0]+" "+nameOf(fw,m[0])+": "+(m[1]||"").slice(0,300);}).join("\n"));
  if(o.det&&d.DET)parts.push("Detección:\n"+o.det.map(function(k){var s=d.DET[k];return s?"- "+k+" "+s.n+"\n"+s.an.slice(0,3).map(function(a){return "  * "+a.id+" ("+(a.pl||[]).join(", ")+"): "+a.d.slice(0,400)+" Fuentes: "+(a.ls||[]).map(function(l){return l[1]+" "+l[2];}).join("; ");}).join("\n"):"";}).join("\n"));
  if(o.car)parts.push("Analytics CAR: "+o.car.map(function(k){return k+" "+nameOf("car",k);}).join(", "));
  if(o.g)parts.push("Procedimientos reales:\n"+o.g.slice(0,4).map(function(g){return "- "+g[0]+" "+nameOf(fw,g[0])+": "+(g[1]||"").slice(0,300);}).join("\n"));
  if(o.impl)parts.push("Implementaciones: "+o.impl.map(function(i){return i.ty;}).join(", "));
  return parts.join("\n\n");
}
function errCopy(e){
  var c=e&&e.code;
  if(c==="not_granted")return "No has dado permiso para usar Claude en esta vista, así que la explicación no está disponible.";
  if(c==="rate_limited")return "Demasiadas peticiones seguidas. Espera un minuto y vuelve a pulsar.";
  if(c==="cancelled")return "";
  return "No se pudo generar la respuesta. Vuelve a intentarlo en un momento.";
}
async function explain(){
  var cur=STACK[STACK.length-1], box=$("explainBox");
  if(ctl)ctl.abort();
  ctl=new AbortController();
  box.innerHTML='<div class="explain"><div id="exText">Pensando… (la primera vez Claude te pedirá permiso)</div><div class="toolbar"><button class="btn small" data-stop>Parar</button></div></div>';
  var prompt="Eres un mentor de ciberseguridad. Explica en español sencillo, a alguien que empieza y trabaja en un SOC del sector público, el siguiente elemento de MITRE. Mantén los términos técnicos en inglés. Usa SOLO los datos que te doy; si falta algo, dilo en vez de inventarlo, y no inventes IDs.\n\nEstructura, con estos títulos en negrita y frases cortas:\n**Qué es** (2-3 frases y una analogía cotidiana)\n**Cómo funciona** \n**Ejemplo real** (de los procedimientos, si hay)\n**Cómo se detecta** (logs y eventos concretos si aparecen)\n**Cómo se mitiga**\n**Para recordar** (una frase)\n\nNo uses tablas. Máximo 350 palabras.\n\nDATOS:\n"+contextFor(cur[0],cur[1]);
  try{
    var res=await sampleFn(prompt,{signal:ctl.signal,modelTier:"default",onText:function(p){var el=$("exText");if(el)el.innerHTML=md(p.text);}});
    var el=$("exText");if(el)el.innerHTML=md(res.text);
    var st=box.querySelector("[data-stop]");if(st)st.remove();
  }catch(e){
    var el2=$("exText");if(el2)el2.innerHTML=(e&&e.text?md(e.text)+"<p class='muted'>":"<p class='muted'>")+esc(errCopy(e))+"</p>";
    var st2=box.querySelector("[data-stop]");if(st2)st2.remove();
  }
}
async function makeFicha(btn){
  var cur=STACK[STACK.length-1], fw=cur[0], id=cur[1], o=get(fw,id);
  var base={marco:FWS[fw].marco,codigo:id,nombre:o.n};
  if(!sampleFn){
    base.porque=(o.tac&&Array.isArray(o.tac))?o.tac.map(function(x){return x+" "+nameOf(fw,x);}).join(", "):(o.tac||"");
    if(o.m)base.paro=o.m.map(function(m){return m[0]+" "+nameOf(fw,m[0]);}).join("\n");
    if(o.car)base.veo=o.car.join(", ");
    showPrefill(base);return;
  }
  btn.disabled=true;btn.textContent="Preparando borrador…";
  var prompt="Rellena una ficha de estudio en español sencillo (términos técnicos en inglés) para este elemento de MITRE, usando SOLO los datos dados. No inventes IDs ni nombres de laboratorios concretos. Responde solo con un objeto JSON con estas claves de texto: llano (una línea), porque (táctica y objetivo del atacante, o para qué sirve si es defensivo), como (mecanismo, 2-4 frases), ejemplo (caso real de los datos, con su ID; si no hay, di que no hay en los datos), veo (cómo se detecta: logs, eventos, IDs de detección o CAR que aparezcan), paro (mitigaciones con sus IDs), lab (tipo de ejercicio en un laboratorio propio o autorizado para practicarlo). Ejemplo de forma: {\"llano\":\"...\",\"porque\":\"...\",\"como\":\"...\",\"ejemplo\":\"...\",\"veo\":\"...\",\"paro\":\"...\",\"lab\":\"...\"}\n\nDATOS:\n"+contextFor(fw,id);
  try{
    var j=await sampleFn.json(prompt,{modelTier:"default"});
    ["llano","porque","como","ejemplo","veo","paro","lab"].forEach(function(k){if(j&&typeof j[k]==="string")base[k]=j[k];});
    showPrefill(base);
  }catch(e){
    var msg=errCopy(e);
    if(msg){var b=$("explainBox");if(b)b.innerHTML='<p class="muted">'+esc(msg)+' Abro la ficha con los datos básicos.</p>';}
    showPrefill(base);
  }finally{btn.disabled=false;btn.textContent="Crear ficha";}
}
function showPrefill(v){var n=document.getElementById("prefillNote");if(n)n.hidden=false;window.__cuaderno.prefill(v);}

/* ---------- ATLAS tactics from data ---------- */
function refreshAtlasTactics(){
  var ol=document.getElementById("tacAtlas");if(!ol)return;
  var own={"AML.TA0000":"Llegar a usar el modelo: vía API, producto que lo integra o el propio fichero del modelo.","AML.TA0001":"Preparar y ajustar el ataque al modelo: modelos proxy, datos adversarios, pruebas antes de lanzarlo."};
  ol.innerHTML=KB.atlas.tactics.map(function(t){
    return '<li><div><span class="id cover">'+esc(t.id)+'</span> <span class="en cover">'+esc(t.n)+'</span>'+(own[t.id]?'<span class="tagnew" style="--c:var(--atlas)">solo ATLAS</span><div class="ask">'+own[t.id]+'</div>':'')+'</div></li>';
  }).join("");
}

/* ---------- events ---------- */
document.addEventListener("click",function(e){
  var op=e.target.closest("[data-open]");
  if(op&&KB){e.preventDefault();var p=op.dataset.open.split("|");open(p[0],p.slice(1).join("|"));return;}
  if(e.target.closest("[data-back]")){STACK.pop();renderList();return;}
  if(e.target.closest("[data-explain]")){explain();return;}
  if(e.target.closest("[data-stop]")){if(ctl)ctl.abort();return;}
  var fb=e.target.closest("[data-ficha]");if(fb){makeFicha(fb);return;}
  var ch=e.target.closest("#fwFilter .chip");if(ch){FW=ch.dataset.fw;STACK=[];renderFilter();renderList();}
});
var tmr=null;
$("q").addEventListener("input",function(){clearTimeout(tmr);tmr=setTimeout(function(){STACK=[];renderList();},180);});
$("qdesc").addEventListener("change",function(){STACK=[];renderList();});

loadKB().then(function(kb){
  KB=kb;window.__kb=kb;window.__consulta={open:open,findAttack:findAttack,ready:true};buildIndex();renderFilter();renderList();refreshAtlasTactics();
  $("q").disabled=false;
  $("kbState").textContent=INDEX.length.toLocaleString("es-ES")+" elementos cargados. ATT&CK "+KB.enterprise.ver+", ATLAS "+KB.atlas.ver+", "+Object.keys(KB.d3fend.T).length+" contramedidas D3FEND y "+Object.keys(KB.car.T).length+" analytics CAR.";
  var va=$("verAtlas");if(va)va.textContent=KB.atlas.ver;
}).catch(function(err){
  $("kbState").textContent=err&&err.message==="nodecomp"?"Este navegador es demasiado antiguo para descomprimir los datos. Actualízalo o abre el cuaderno en otro navegador.":"No se pudieron cargar los datos. Recarga la página.";
});

if(window.claude&&typeof window.claude.use==="function"){
  window.claude.use("sample").then(function(s){sampleFn=s||null;if(sampleFn&&STACK.length)renderDetail();}).catch(function(){sampleFn=null;});
}
})();

}catch(e){setTimeout(function(){throw e;});}
try{
/* ---------- herramientas ---------- */
(function(){
"use strict";
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var KBW=null, dlFn=null, lastReport=[], lastLayer=null, pickedGroup=null;

var TOOLS=[
 {n:"ATT&CK Navigator",lvl:"Nivel 1",d:"El visor oficial de las matrices. Pintas técnicas de colores, pones puntuaciones y comentarios, y comparas capas entre sí.",u:"Ver la cobertura de tu SOC, la de un grupo concreto y la diferencia entre ambas.",e:"Genera arriba la capa de tus fichas y ábrela en Navigator.",l:"https://mitre-attack.github.io/attack-navigator/"},
 {n:"CISA Decider",lvl:"Nivel 1",d:"Aplicación que te hace preguntas guiadas hasta llegar a la técnica correcta. Creada por CISA con el equipo de ATT&CK. Se instala en tu propia máquina.",u:"Dejar de dudar entre dos técnicas parecidas y exportar el resultado a Navigator.",e:"Mapea un incidente pequeño con Decider y compáralo con lo que saque el mapeador de este cuaderno.",l:"https://github.com/cisagov/decider"},
 {n:"Atomic Red Team",lvl:"Nivel 2",d:"Colección de pruebas mínimas, una por técnica, para lanzar en tu laboratorio y ver si tu detección salta. Es de Red Canary, no de MITRE, pero está ordenada por IDs de ATT&CK.",u:"Validar detecciones sin montar un ataque completo.",e:"Lanza el test de T1059.001 en tu VM y busca el evento 4104.",l:"https://atomicredteam.io/"},
 {n:"MITRE Caldera",lvl:"Nivel 3",d:"Plataforma de emulación de adversarios de MITRE. Encadena técnicas en operaciones automáticas con agentes en las máquinas del laboratorio.",u:"Emular una cadena completa, no una técnica suelta, y medir qué detectas.",e:"Monta el servidor y lanza una operación de descubrimiento en una VM propia.",l:"https://caldera.mitre.org/"},
 {n:"Adversary Emulation Library",lvl:"Nivel 3",d:"Planes de emulación de grupos reales, con el detalle de qué hace el grupo en cada paso.",u:"Ejercicios purple team con guion realista en vez de inventado.",e:"Lee el plan de un grupo y marca en Navigator qué pasos detectarías hoy.",l:"https://github.com/center-for-threat-informed-defense/adversary_emulation_library"},
 {n:"TRAM",lvl:"Nivel 2",d:"Plataforma de investigación que mapea informes de inteligencia a ATT&CK de forma automática, con modelos de lenguaje.",u:"Ver cómo se automatiza lo que tú harás a mano en el mapeador.",e:"Pasa el mismo informe por TRAM y por el mapeador y compara los falsos positivos.",l:"https://github.com/center-for-threat-informed-defense/tram"},
 {n:"Attack Flow",lvl:"Nivel 2",d:"Editor para dibujar la secuencia de un ataque, no una lista suelta de técnicas. Ya admite ATT&CK, ATLAS y D3FEND en el mismo diagrama.",u:"Contar un incidente a un jefe sin perder el detalle técnico.",e:"Dibuja el flujo de la última máquina que hayas resuelto.",l:"https://github.com/center-for-threat-informed-defense/attack-flow"},
 {n:"Mappings Explorer",lvl:"Nivel 2",d:"Mapeos entre ATT&CK y los controles de seguridad, NIST 800-53, CVE y servicios cloud.",u:"Justificar controles y traducir entre el lenguaje de ATT&CK y el de auditoría, muy útil con el ENS.",e:"Busca una técnica de tus fichas y anota qué control la cubre.",l:"https://github.com/center-for-threat-informed-defense/mappings-explorer"},
 {n:"Summiting the Pyramid",lvl:"Nivel 3",d:"Método para puntuar lo robusta que es una detección, según lo fácil que le resulte al atacante evadirla.",u:"Distinguir una detección frágil, basada en un nombre de fichero, de una sólida, basada en comportamiento.",e:"Puntúa dos de tus reglas y quédate con la que el atacante no pueda esquivar cambiando un nombre.",l:"https://github.com/center-for-threat-informed-defense/summiting-the-pyramid"},
 {n:"D3FEND CAD",lvl:"Nivel 2",d:"Herramienta de la web de D3FEND para dibujar un ataque y sus contramedidas sobre el mismo grafo de artefactos digitales.",u:"Pasar del qué hizo el atacante al qué pongo yo delante.",e:"Dibuja una intrusión sencilla con su contramedida en cada paso.",l:"https://d3fend.mitre.org/"},
 {n:"mitreattack-python",lvl:"Nivel 3",d:"Librería oficial para leer los datos de ATT&CK en formato STIX desde Python, con los ficheros publicados en attack-stix-data.",u:"Responder preguntas que la web no contesta, como qué técnicas comparten dos grupos.",e:"Saca la lista de técnicas que usan dos grupos a la vez.",l:"https://github.com/mitre-attack/mitreattack-python"},
 {n:"ATT&CK Workbench",lvl:"Nivel 3",d:"Aplicación para mantener tu propia versión extendida de ATT&CK, con técnicas internas que MITRE no recoge.",u:"Organizaciones que necesitan añadir su propio conocimiento sin salirse del estándar.",e:"Solo cuando trabajes en un equipo que ya use ATT&CK a diario.",l:"https://github.com/center-for-threat-informed-defense/attack-workbench-frontend"}
];
function renderTools(){
  $("toolCards").innerHTML=TOOLS.map(function(t,i){
    var c=i<2?"var(--attack)":i<9?"var(--car)":"var(--d3f)";
    return '<article class="fw" style="--c:'+c+'"><div class="head"><h3>'+esc(t.n)+'</h3><span class="id">'+esc(t.lvl)+'</span></div>'+
      '<p style="margin:6px 0 10px;font-size:.95rem">'+esc(t.d)+'</p>'+
      '<dl><dt>Para qué</dt><dd>'+esc(t.u)+'</dd><dt>Ejercicio</dt><dd>'+esc(t.e)+'</dd></dl>'+
      '<a class="btn small" href="'+t.l+'" target="_blank" rel="noopener">Abrir</a></article>';
  }).join("");
}

/* --- report mapper --- */
function attackDomains(){return ["enterprise","mobile","ics"];}
function findIn(id){
  var d=attackDomains();
  for(var i=0;i<d.length;i++){var k=KBW[d[i]];if(k&&(k.T[id]||k.G[id]||k.S[id]||k.C[id]||k.M[id]))return d[i];}
  return null;
}
function analyse(){
  var txt=$("mapIn").value;
  if(!txt.trim()||!KBW){$("mapOut").innerHTML='<div class="empty">Pega algún texto primero.</div>';return;}
  var low=txt.toLowerCase(), found={}, order=[];
  function add(fw,id,how){var k=fw+"|"+id;if(found[k])return;found[k]={fw:fw,id:id,how:how};order.push(k);}
  var pats=[[/\bT\d{4}(?:\.\d{3})?\b/g,null],[/\bAML\.(?:T|TA|M|CS)\d{4}(?:\.\d{3})?\b/g,"atlas"],[/\bD3-[A-Z]{2,6}\b/g,"d3fend"],[/\bCAR-\d{4}-\d{2}-\d{3}\b/g,"car"],[/\b[GSMC]\d{4}\b/g,null]];
  pats.forEach(function(p){
    var m;while((m=p[0].exec(txt))!==null){
      var id=m[0];
      if(p[1]){var k=KBW[p[1]];var ok=p[1]==="atlas"?(k.T[id]||k.M[id]||k.CS[id]||k.tactics.some(function(t){return t.id===id;})):k.T[id];if(ok)add(p[1],id,"ID citado");}
      else{var fw=findIn(id);if(fw)add(fw,id,"ID citado");}
    }
  });
  var ent=KBW.enterprise;
  Object.keys(ent.T).forEach(function(id){
    var n=ent.T[id].n;
    if(n.length>=9&&low.indexOf(n.toLowerCase())>=0)add("enterprise",id,"nombre en el texto");
  });
  Object.keys(ent.G).forEach(function(id){
    var g=ent.G[id], names=[g.n].concat(g.al||[]);
    for(var i=0;i<names.length;i++){if(names[i].length>=5&&low.indexOf(names[i].toLowerCase())>=0){add("enterprise",id,"grupo nombrado");break;}}
  });
  lastReport=order.map(function(k){return found[k];});
  var techs=lastReport.filter(function(x){return /^T\d/.test(x.id);});
  var byTac={};
  techs.forEach(function(x){
    var o=KBW[x.fw].T[x.id];
    (o.tac||["sin táctica"]).forEach(function(t){(byTac[t]=byTac[t]||[]).push(x);});
  });
  if(!lastReport.length){$("mapOut").innerHTML='<div class="empty">No he reconocido ninguna técnica ni grupo. Prueba con un informe que cite IDs o nombres oficiales en inglés.</div>';return;}
  var h='<p class="status">'+lastReport.length+' elementos reconocidos, '+techs.length+' de ellos técnicas, repartidas en '+Object.keys(byTac).length+' tácticas.</p>';
  Object.keys(byTac).forEach(function(t){
    var nm=t==="sin táctica"?t:(function(){var x=KBW.enterprise.tactics.concat(KBW.mobile.tactics,KBW.ics.tactics).find(function(y){return y.id===t;});return x?t+" "+x.n:t;})();
    h+='<h4 style="margin:14px 0 4px;font-size:.95rem">'+esc(nm)+'</h4><ul class="results">'+byTac[t].map(function(x){
      var o=KBW[x.fw].T[x.id];
      return '<li><button data-open="'+x.fw+'|'+x.id+'" style="--c:var(--attack)"><span class="rid">'+x.id+'</span><span class="rn">'+esc(o.n)+'</span><span class="rt">'+esc(x.how)+'</span></button></li>';
    }).join("")+'</ul>';
  });
  var others=lastReport.filter(function(x){return !/^T\d/.test(x.id);});
  if(others.length){
    h+='<h4 style="margin:14px 0 4px;font-size:.95rem">Otros elementos</h4><ul class="results">'+others.map(function(x){
      var k=KBW[x.fw], o=k.T&&k.T[x.id]||k.G&&k.G[x.id]||k.S&&k.S[x.id]||k.C&&k.C[x.id]||k.M&&k.M[x.id]||(k.CS&&k.CS[x.id])||{n:x.id};
      return '<li><button data-open="'+x.fw+'|'+x.id+'" style="--c:var(--attack)"><span class="rid">'+x.id+'</span><span class="rn">'+esc(o.n||x.id)+'</span><span class="rt">'+esc(x.how)+'</span></button></li>';
    }).join("")+'</ul>';
  }
  h+='<p class="muted" style="font-size:.85rem;margin-top:10px">Revisa siempre la lista a mano. El buscador acierta con los nombres exactos y se pierde con las paráfrasis, igual que TRAM.</p>';
  $("mapOut").innerHTML=h;
}

/* --- navigator layer --- */
function layerTechs(){
  var src=$("layerSrc").value, out=[];
  if(src==="fichas"){
    var raw=null;
    try{raw=JSON.parse(localStorage.getItem("cuaderno-mitre-v1")||"null");}catch(e){}
    ((raw&&raw.fichas)||[]).forEach(function(f){
      if(/^T\d{4}(\.\d{3})?$/.test(f.codigo||""))out.push({id:f.codigo,score:((f.nivel||0)+1)*15,c:"ficha nivel "+(f.nivel||0)});
    });
    return {t:out,name:"Mis fichas"};
  }
  if(src==="report"){
    lastReport.forEach(function(x){if(/^T\d/.test(x.id)&&x.fw==="enterprise")out.push({id:x.id,score:60,c:x.how});});
    return {t:out,name:"Informe mapeado"};
  }
  if(pickedGroup){
    var g=KBW.enterprise.G[pickedGroup];
    (g.t||[]).forEach(function(id){out.push({id:id,score:60,c:g.n});});
    return {t:out,name:g.n+" ("+pickedGroup+")"};
  }
  return {t:[],name:""};
}
function buildLayer(){
  var r=layerTechs(), msg=$("layerMsg");
  if(!r.t.length){msg.textContent="No hay técnicas de Enterprise para pintar con esa fuente.";$("layerOut").hidden=true;$("layerDl").hidden=true;$("layerCopy").hidden=true;return;}
  var seen={}, techs=[];
  r.t.forEach(function(x){if(seen[x.id])return;seen[x.id]=1;techs.push({techniqueID:x.id,score:x.score,comment:x.c,enabled:true});});
  lastLayer={name:"Cuaderno MITRE, "+r.name,versions:{attack:String(parseInt(KBW.enterprise.ver,10)),navigator:"5.1.0",layer:"4.5"},
    domain:"enterprise-attack",description:"Capa generada desde el Cuaderno MITRE el "+new Date().toISOString().slice(0,10),
    techniques:techs,gradient:{colors:["#ffe8e8","#c8342b"],minValue:0,maxValue:100},showTacticRowBackground:true,tacticRowBackground:"#dde3ea",sorting:0,hideDisabled:false};
  var js=JSON.stringify(lastLayer,null,1);
  $("layerOut").value=js;$("layerOut").hidden=false;$("layerCopy").hidden=false;$("layerDl").hidden=!dlFn;
  msg.textContent=techs.length+" técnicas en la capa.";
}
function fname(){return "capa-"+($("layerSrc").value)+"-"+new Date().toISOString().slice(0,10)+".json";}

/* --- events --- */
document.addEventListener("click",function(e){
  if(e.target.closest("#mapRun")){analyse();return;}
  if(e.target.closest("#mapClear")){$("mapIn").value="";$("mapOut").innerHTML="";lastReport=[];return;}
  if(e.target.closest("#layerRun")){buildLayer();return;}
  if(e.target.closest("#layerCopy")){var t=$("layerOut");t.select();
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.value).then(function(){$("layerMsg").textContent="Capa copiada.";},function(){});
    else{try{document.execCommand("copy");$("layerMsg").textContent="Capa copiada.";}catch(x){}}
    return;}
  if(e.target.closest("#layerDl")&&dlFn&&lastLayer){
    dlFn.save({filename:fname(),data:JSON.stringify(lastLayer,null,1)}).then(function(){$("layerMsg").textContent="Descarga enviada.";},
      function(){$("layerMsg").textContent="No se pudo descargar. Copia el texto y pégalo en un fichero .json.";});
    return;}
  var gh=e.target.closest("#groupHits button");
  if(gh){pickedGroup=gh.dataset.g;$("groupQ").value=gh.dataset.n+" ("+gh.dataset.g+")";$("groupHits").innerHTML="";$("layerMsg").textContent="Grupo elegido.";return;}
});
document.addEventListener("change",function(e){
  if(e.target&&e.target.id==="layerSrc"){$("groupPick").hidden=e.target.value!=="group";}
});
document.addEventListener("input",function(e){
  if(!e.target||e.target.id!=="groupQ"||!KBW)return;
  var q=e.target.value.trim().toLowerCase();pickedGroup=null;
  if(q.length<2){$("groupHits").innerHTML="";return;}
  var G=KBW.enterprise.G, hits=Object.keys(G).filter(function(id){
    var g=G[id];return id.toLowerCase()===q||g.n.toLowerCase().indexOf(q)>=0||(g.al||[]).join(" ").toLowerCase().indexOf(q)>=0;
  }).slice(0,8);
  $("groupHits").innerHTML=hits.map(function(id){
    return '<li><button data-g="'+id+'" data-n="'+esc(G[id].n)+'" style="--c:var(--attack)"><span class="rid">'+id+'</span><span class="rn">'+esc(G[id].n)+'</span><span class="rt">'+(G[id].t||[]).length+' técnicas</span></button></li>';
  }).join("");
});

renderTools();
var iv=setInterval(function(){if(window.__kb){KBW=window.__kb;clearInterval(iv);}},400);
if(window.claude&&typeof window.claude.use==="function"){
  window.claude.use("downloads").then(function(d){dlFn=d||null;if(dlFn&&lastLayer)$("layerDl").hidden=false;}).catch(function(){dlFn=null;});
}
})();

}catch(e){setTimeout(function(){throw e;});}
try{
/* ---------- ampliación oct 2026, Mobile, ICS, AADAPT y grupos ---------- */
(function(){
"use strict";
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}

var TAC_MOBILE=[
 ["TA0027","Initial Access","Acceso inicial","¿Cómo meto mi código en el teléfono? App falsa, enlace, exploit."],
 ["TA0041","Execution","Ejecución","¿Cómo hago que corra dentro del dispositivo?"],
 ["TA0028","Persistence","Persistencia","¿Cómo sobrevivo a un reinicio o incluso a un borrado de fábrica?"],
 ["TA0029","Privilege Escalation","Escalada de privilegios","¿Cómo salgo del sandbox de la app y llego a root?"],
 ["TA0030","Defense Evasion","Evasión de defensas","¿Cómo me escondo de la tienda de apps y del sistema?"],
 ["TA0031","Credential Access","Robo de credenciales","¿Cómo capturo contraseñas, códigos SMS o tokens?"],
 ["TA0032","Discovery","Descubrimiento","¿Qué apps, red y datos hay en este teléfono?"],
 ["TA0033","Lateral Movement","Movimiento lateral","¿Cómo salto del móvil a la red de la empresa?"],
 ["TA0035","Collection","Recolección","¿Cómo leo mensajes, contactos, ubicación o micrófono?"],
 ["TA0037","Command and Control","Mando y control","¿Cómo hablo con el teléfono infectado?"],
 ["TA0036","Exfiltration","Exfiltración","¿Cómo saco lo recogido sin gastar datos que delaten?"],
 ["TA0034","Impact","Impacto","¿Cómo bloqueo, borro o hago fraude con el dispositivo?"]
];
var TAC_ICS=[
 ["TA0108","Initial Access","Acceso inicial","¿Cómo entro en la red industrial? VPN de un proveedor, USB, puesto de ingeniería."],
 ["TA0104","Execution","Ejecución","¿Cómo ejecuto código o manipulo funciones del sistema de control?"],
 ["TA0110","Persistence","Persistencia","¿Cómo me quedo, incluso dentro del firmware o del proyecto del PLC?"],
 ["TA0111","Privilege Escalation","Escalada de privilegios","¿Cómo consigo permisos para tocar los controladores?"],
 ["TA0103","Evasion","Evasión","¿Cómo evito que operadores y defensas me vean?",true],
 ["TA0102","Discovery","Descubrimiento","¿Qué PLC, HMI y protocolos hay y cómo está montado el proceso?"],
 ["TA0109","Lateral Movement","Movimiento lateral","¿Cómo paso de IT a OT y de un equipo de control a otro?"],
 ["TA0100","Collection","Recolección","¿Cómo aprendo cómo funciona el proceso físico?"],
 ["TA0101","Command and Control","Mando y control","¿Cómo controlo lo comprometido dentro de OT?"],
 ["TA0107","Inhibit Response Function","Inhibir la respuesta","¿Cómo desactivo alarmas, paradas de emergencia y sistemas de seguridad?",true],
 ["TA0106","Impair Process Control","Alterar el control del proceso","¿Cómo cambio lo que hace la máquina o lo que el operador cree que hace?",true],
 ["TA0105","Impact","Impacto","¿Qué daño físico, de seguridad o de producción provoco?"]
];
function tacList(arr,tag){
  return arr.map(function(t){
    return '<li><div><span class="id cover">'+t[0]+'</span> <span class="en cover">'+esc(t[1])+'</span>'+(t[4]?'<span class="tagnew">'+tag+'</span>':'')+
    '<div class="es">'+esc(t[2])+'</div><div class="ask">'+esc(t[3])+'</div></div></li>';
  }).join("");
}
$("tacMobile").innerHTML=tacList(TAC_MOBILE,"solo Mobile");
$("tacIcs").innerHTML=tacList(TAC_ICS,"solo ICS");

/* AADAPT, copiado de aadapt.mitre.org el 2026-10-01 */
var AT={
 ADT3032:["Channel Wormholing","Usar un miembro comprometido de un canal de Hyperledger Fabric para filtrar el libro mayor de todos."],
 ADT3029:["Smart Contract Implementation Analysis","Estudiar el código de un smart contract buscando fallos que explotar."],
 ADT3001:["Acquire Accounts","Crear o comprar cuentas válidas en plataformas cripto para mover lo robado."],
 ADT3015:["Flash Loan","Pedir prestada una cantidad enorme sin garantía, dentro de una sola transacción, para mover el precio de otro activo."],
 ADT3008:["Exploit External Services","Entrar por un servicio externo vulnerable conectado al sistema, como un exchange o una pasarela de pago."],
 ADT3010:["Exploit Obsolete Device","Atacar un dispositivo sin parches, por ejemplo un monedero hardware antiguo."],
 ADT3017:["Insider-Assisted Access","Conseguir acceso a través de alguien de dentro con permisos legítimos."],
 ADT1195:["Supply Chain Compromise","Manipular software o dependencias antes de que lleguen a la víctima, versión adaptada de T1195."],
 ADT3013:["Exploit Blockchain Technology Specific Vulnerabilities","Explotar fallos propios de la tecnología de una cadena concreta."],
 ADT3007:["Exploit Consensus Logic","Romper el mecanismo de consenso, con ataques del 51 %, doble gasto o nodos Sybil."],
 ADT3012:["Exploit Smart Contract Implementation","Explotar el contrato con reentrancy, manipulación del oráculo o replay de firmas."],
 ADT3014:["Fault-Injection Attack","Estresar físicamente un dispositivo, con voltaje o temperatura, para que suelte las claves."],
 ADT3023:["Quantum Efficient Factorization","Usar algoritmos cuánticos para romper criptografía de clave pública antigua."],
 ADT3027:["Side-Channel Attack","Reconstruir claves a partir de lo que el dispositivo filtra sin querer, consumo o tiempos."],
 ADT3011:["Exploit Smart Contract Hierarchical Ownership","Abusar de la jerarquía de propietarios del contrato para ganar control."],
 ADT3004:["Circumvent Account Limits","Saltarse los límites de retirada o de transacción para sacar el dinero."],
 ADT3005:["Cross-Chain Swaps (Hopping)","Saltar entre cadenas con puentes para borrar el rastro del dinero."],
 ADT3028:["Siphon Funds","Sacar los fondos poco a poco, con mulas, wallets anónimos o peel chains, para no disparar alertas."],
 ADT3030:["Use Anonymizing Services","Pasar los fondos por mezcladores, CoinJoin o intercambios P2P."],
 ADT1552:["Unsecured Credentials","Buscar claves privadas y credenciales guardadas sin protección, versión adaptada de T1552."],
 ADT3009:["Exploit Gas-Free RPCs","Abusar de llamadas RPC sin comisión pensadas para tareas internas."],
 ADT3002:["Aggregate Private Key Generation Data","Estudiar cómo se generan las claves privadas para poder predecirlas."],
 ADT3018:["Intercept API Communication","Interceptar las API del sistema para robar datos sensibles."],
 ADT3025:["Scrape Blockchain Data","Minar el libro público para desanonimizar usuarios y encontrar objetivos."],
 ADT3026:["Scrape KYC Data","Robar los datos de identidad que piden las plataformas (nombre, DNI, dirección)."],
 ADT3031:["Burn Wallets","Mandar fondos a monederos sin clave para destruirlos o manipular el mercado."],
 ADT3003:["Chain Reorganization","Crear una cadena alternativa más larga para reescribir el historial de transacciones."],
 ADT3019:["Induce Legal and Regulatory Penalties","Provocar que la víctima incumpla la normativa y la sancionen."],
 ADT3021:["Market Manipulation","Mover precios con pump and dump, wash trading o muros falsos de órdenes."],
 ADT3024:["Reputation Damage","Hundir la confianza pública en la plataforma."],
 ADT3006:["Eclipse Attack","Aislar un nodo rodeándolo de nodos controlados para darle información falsa."],
 ADT3016:["Generate Counterfeit Tokens","Emitir tokens falsos que imitan a los legítimos."],
 ADT3020:["Manipulate Transaction History","Engañar con el historial, por ejemplo con address poisoning o transferencias de valor cero."],
 ADT3022:["Partial Payments Attack","Abusar del flag de pago parcial de XRP Ledger para entregar menos de lo que parece."]
};
var ATAC=[
 ["TA0043","Reconnaissance","Reconocimiento",["ADT3032","ADT3029"]],
 ["TA0042","Resource Development","Preparar recursos",["ADT3001","ADT3015"]],
 ["TA0001","Initial Access","Acceso inicial",["ADT3008","ADT3010","ADT3017","ADT1195"]],
 ["TA0002","Execution","Ejecución",["ADT3013","ADT3007","ADT3012","ADT3014","ADT3023","ADT3027"]],
 ["TA0004","Privilege Escalation","Escalada de privilegios",["ADT3011"]],
 ["TA0005","Defense Evasion","Evasión de defensas",["ADT3004","ADT3005","ADT3028","ADT3030"]],
 ["TA0006","Credential Access","Robo de credenciales",["ADT3008","ADT1552"]],
 ["TA0008","Lateral Movement","Movimiento lateral",["ADT3009","ADT3017"]],
 ["TA0009","Collection","Recolección",["ADT3002","ADT3018","ADT3025","ADT3026"]],
 ["TA0040","Impact","Impacto",["ADT3031","ADT3003","ADT3019","ADT3021","ADT3024"]],
 ["ADTA0001","Fraud","Fraude, crear, conseguir o usar valor de forma ilícita, o destruir el de la víctima",["ADT3003","ADT3006","ADT3007","ADT3016","ADT3020","ADT3022","ADT3028"]]
];
$("aadaptBox").innerHTML=ATAC.map(function(t){
  var own=t[0].indexOf("ADTA")===0;
  return '<details style="--c:var(--aadapt)"><summary><span><span class="id">'+t[0]+'</span> '+esc(t[1])+(own?'<span class="tagnew" style="--c:var(--aadapt)">solo AADAPT</span>':'')+'</span><span class="cnt">'+t[3].length+'</span></summary><div class="inner">'+
  '<p class="tdesc">'+esc(t[2])+'</p><ul class="results">'+t[3].map(function(id){var x=AT[id];
    return '<li><a class="ab" href="https://aadapt.mitre.org/techniques/'+id+'/" target="_blank" rel="noopener" style="--c:var(--aadapt)"><span class="rid">'+id+'</span><span class="rn">'+esc(x[0])+'</span><span class="rt">'+esc(x[1])+'</span></a></li>';
  }).join("")+'</ul></div></details>';
}).join("");

/* ---------- grupos ---------- */
var GRUPOS=[
 {id:"G0016",n:"APT29",al:"Cozy Bear, Midnight Blizzard, NOBELIUM",tipo:"estado",origen:"Rusia, servicio de inteligencia exterior (SVR)",quiere:"Espionaje contra gobiernos europeos, OTAN, think tanks y proveedores tecnológicos.",
  sello:"Paciencia y sigilo. Prefiere identidades robadas y la nube a malware ruidoso.",camp:["C0024","SolarWinds Compromise, 2019 a 2021. Troyanizó una actualización de SolarWinds Orion y entró en miles de organizaciones."],
  t:["T1566.002","T1078.004","T1621","T1550.003","T1059.001"]},
 {id:"G0007",n:"APT28",al:"Fancy Bear, Sofacy, Sednit",tipo:"estado",origen:"Rusia, inteligencia militar GRU, unidad 26165",quiere:"Espionaje político y militar, operaciones de influencia.",
  sello:"Mucho password spraying y explotación de equipos expuestos, y robo de correo.",camp:["C0051","APT28 Nearest Neighbor Campaign, 2022 a 2024. Entró en la víctima por la wifi de un edificio vecino ya comprometido."],
  t:["T1110.003","T1190","T1003.001","T1114.002","T1071.001"]},
 {id:"G0032",n:"Lazarus Group",al:"HIDDEN COBRA, Diamond Sleet, ZINC",tipo:"estado",origen:"Corea del Norte, Reconnaissance General Bureau",quiere:"Espionaje y, sobre todo, robar dinero y criptomonedas para el régimen.",
  sello:"Ingeniería social muy elaborada con falsas ofertas de empleo. Une ATT&CK con AADAPT.",camp:["C0022","Operation Dream Job, 2019 a 2020. Ofertas de trabajo falsas por LinkedIn con documentos maliciosos."],
  t:["T1566.003","T1204.002","T1105","T1053.005","T1485"]},
 {id:"G0034",n:"Sandworm Team",al:"Seashell Blizzard, Voodoo Bear, ELECTRUM",tipo:"estado",origen:"Rusia, GRU, unidad 74455",quiere:"Sabotaje y destrucción, sobre todo contra Ucrania y su infraestructura crítica.",
  sello:"El grupo que conecta Enterprise con ICS. Wipers y apagones reales.",camp:["C0028","2015 Ukraine Electric Power Attack. Primer apagón causado por un ciberataque, con BlackEnergy."],
  t:["T1190","T1133","T1485","T1561.002","T1490"]},
 {id:"G1017",n:"Volt Typhoon",al:"Vanguard Panda, BRONZE SILHOUETTE, Voltzite",tipo:"estado",origen:"China",quiere:"Preposicionarse en infraestructura crítica de EE. UU. para poder sabotearla en un conflicto.",
  sello:"Living off the land puro, casi sin malware, solo herramientas del propio Windows.",camp:["C0035","KV Botnet Activity, 2022 a 2024. Red de routers domésticos obsoletos usada para ocultar su tráfico."],
  t:["T1190","T1078","T1047","T1003.003","T1090"]},
 {id:"G0096",n:"APT41",al:"Wicked Panda, Brass Typhoon, BARIUM",tipo:"estado",origen:"China",quiere:"Espionaje para el estado y, a la vez, operaciones con ánimo de lucro.",
  sello:"Cadena de suministro y explotación rápida de vulnerabilidades recién publicadas.",camp:["C0040","APT41 DUST, 2023 a 2024. Espionaje contra transporte marítimo, logística y medios en Europa, Asia y Oriente Medio."],
  t:["T1195.002","T1190","T1574.001","T1055","T1569.002"]},
 {id:"G1015",n:"Scattered Spider",al:"Octo Tempest, UNC3944, 0ktapus",tipo:"crimen",origen:"Cibercrimen, jóvenes angloparlantes",quiere:"Dinero, por robo de datos, extorsión y ransomware.",
  sello:"Llaman al servicio de soporte haciéndose pasar por empleados. Ataca a las personas y a la identidad.",camp:["C0027","C0027, 2022. Campaña contra telecos y BPO con fatiga de MFA y SIM swapping."],
  t:["T1598.004","T1621","T1556.006","T1567.002","T1486"]},
 {id:"G0102",n:"Wizard Spider",al:"Grim Spider, FIN12, UNC1878",tipo:"crimen",origen:"Cibercrimen con base en Rusia",quiere:"Dinero con ransomware, incluidos hospitales.",
  sello:"La cadena clásica de ransomware, de TrickBot a Ryuk y Conti.",camp:["S0575","Conti, su ransomware más conocido. Al no tener campaña propia en ATT&CK, se estudia a través de su software."],
  t:["T1566.001","T1558.003","T1021.001","T1047","T1490"]},
 {id:"",n:"Storm-0300",al:"DEV-0300, su nombre anterior en Microsoft",tipo:"crimen",origen:"Cibercrimen. Microsoft lo sigue como grupo en estudio, sin país ni nombre definitivo públicos.",quiere:"Dinero, cifrando la red de la víctima con ransomware. En 2025 intentó desplegar Akira.",
  sello:"Va directo al controlador de dominio. Con una cuenta de administrador de dominio entra por RDP, apaga el antivirus con una GPO y lanza el cifrado desde ahí.",camp:["S1129","Ataque a un fabricante, 2025. Entró probablemente por la VPN, robó credenciales y llegó al controlador de dominio, pero la disrupción automática de Microsoft Defender cortó el cifrado."],
  ojo:"No tiene ficha de grupo en ATT&CK, por eso no lleva G####. En 2022 Microsoft ya lo citó volcando la memoria de LSASS con el Administrador de tareas. El caso de 2025 se lo atribuye la prensa especializada, el blog de Microsoft solo habla de un actor conocido y muy capaz.",
  t:["T1133","T1003.001","T1021.001","T1484.001","T1486"]},
 {id:"G0020",n:"Equation",al:"Equation Group, EQGRP, vinculado a la unidad TAO de la NSA",tipo:"estado",origen:"Estados Unidos según atribución pública, nunca confirmada oficialmente",quiere:"Espionaje de larga duración contra gobiernos, telecos, energía, banca e investigación, con permanencia de años.",
  sello:"Implantes por debajo del sistema operativo. Reprograma el firmware del disco duro, guarda los datos en un sistema de ficheros cifrado dentro del registro y cifra el payload con las características del equipo de la víctima, así que en un sandbox no hace nada.",camp:["T1542.002","Firmware de disco, documentado por Kaspersky en 2015. El implante sobrevive al formateo y a la reinstalación porque vive por debajo de lo que ve cualquier EDR."],
  ojo:"Su ficha en ATT&CK es muy corta, cuatro técnicas y ningún software, porque su actividad es anterior al modelo actual de telemetría. En 2016 y 2017 el grupo Shadow Brokers filtró su arsenal, de ahí salió EternalBlue y un mes después WannaCry. Check Point documentó además que el actor chino APT31 clonó uno de sus exploits, CVE-2017-0005, años antes de la filtración.",
  t:["T1542.002","T1564.005","T1480.001","T1120","T1091"]}
];
var gFil="todos";
function lk(id,label){return '<button class="pill" data-open="enterprise|'+id+'"><b>'+id+'</b>'+esc(label||"")+'</button>';}
function tname(id){var k=window.__kb;var o=k&&k.enterprise&&k.enterprise.T[id];return o?o.n:"";}
function renderGrupos(){
  $("gFilter").innerHTML=[["todos","Todos"],["estado","Estatales"],["crimen","Cibercrimen"]].map(function(f){
    return '<button class="chip" data-gf="'+f[0]+'" aria-pressed="'+(gFil===f[0])+'">'+f[1]+'</button>';}).join("");
  $("gCards").innerHTML=GRUPOS.filter(function(g){return gFil==="todos"||g.tipo===gFil;}).map(function(g){
    return '<details class="card" style="--c:var(--attack)"><summary><span class="t1">'+esc(g.n)+' <span class="id muted">'+(g.id||"sin G####")+'</span></span><span class="t2">'+esc(g.al)+'</span><span class="when">'+(g.tipo==="estado"?"ESTATAL":"CRIMEN")+'</span></summary><div class="body">'+
      '<div class="field"><div class="lab">Quién</div><div class="val">'+esc(g.origen)+'</div></div>'+
      '<div class="field"><div class="lab">Qué quiere</div><div class="val">'+esc(g.quiere)+'</div></div>'+
      '<div class="field"><div class="lab">Su sello</div><div class="val">'+esc(g.sello)+'</div></div>'+
      '<div class="field"><div class="lab">Caso de referencia</div><div class="val">'+lk(g.camp[0])+' '+esc(g.camp[1])+'</div></div>'+
      (g.ojo?'<div class="field"><div class="lab">Ojo con este grupo</div><div class="val">'+esc(g.ojo)+'</div></div>':'')+
      '<div class="field"><div class="lab">Cinco técnicas que lo delatan</div><div class="pills" style="margin-top:4px">'+g.t.map(function(t){return lk(t,tname(t));}).join("")+'</div></div>'+
      (g.id?'<div class="toolbar" style="margin-top:12px"><button class="btn small" data-open="enterprise|'+g.id+'">Ficha completa en la Consulta</button></div>':'')+
    '</div></details>';
  }).join("");
}
renderGrupos();
var tries=0;(function waitKB(){if(window.__kb){renderGrupos();return;}if(++tries<60)setTimeout(waitKB,500);})();

document.addEventListener("click",function(e){
  var gf=e.target.closest("[data-gf]");if(gf){gFil=gf.dataset.gf;renderGrupos();return;}
  var op=e.target.closest("#grupos [data-open]");
  if(op){setTimeout(function(){var b=document.querySelector('nav.tabs button[data-tab="consulta"]');if(b)b.click();},0);}
});
})();
}catch(e){setTimeout(function(){throw e;});}
try{
/* ---------- aprendizaje, mapas de ataques reales ---------- */
(function(){
"use strict";
var MAPAS=window.__CM.MAPAS;

function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var LK="cuaderno-mapas-v1", prog={};
try{prog=JSON.parse(localStorage.getItem(LK)||"{}")||{};}catch(e){prog={};}
function saveProg(){try{localStorage.setItem(LK,JSON.stringify(prog));}catch(e){}}
function today(){var d=new Date();d.setHours(0,0,0,0);return d;}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function addDays(n){var d=today();d.setDate(d.getDate()+n);return iso(d);}
function fmt(s){if(!s)return "";var p=s.split("-");var m=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];return (+p[2])+" "+m[+p[1]-1];}
function due(m){var p=prog[m.id];return !p||!p.next||p.next<=iso(today());}
/* marcado inicial desactivado en la copia pública */
var FWC={enterprise:"var(--attack)",ics:"var(--aadapt)",atlas:"var(--atlas)"};
var FWN={enterprise:"ATT&CK",ics:"ICS",atlas:"ATLAS"};
var TIPOC={Prevenir:"var(--d3f)",Detectar:"var(--car)",Contener:"var(--aadapt)",Recuperar:"var(--atlas)"};
var view={}, filt="todos", quiz={};

function kb(){return window.__kb||null;}
function tech(fw,id){var k=kb();return k&&k[fw]&&k[fw].T[id]||null;}
function tacName(fw,id){var k=kb();if(!k||!k[fw])return id;var t=k[fw].tactics.find(function(x){return x.id===id;});return t?t.n:id;}
function cutName(id){var k=kb();if(!k)return "";
  if(id.indexOf("D3-")===0)return (k.d3fend.T[id]||{}).n||"";
  if(id.indexOf("AML.M")===0)return (k.atlas.M[id]||{}).n||"";
  if(/^M0/.test(id))return (k.ics.M[id]||{}).n||"";
  return (k.enterprise.M[id]||{}).n||"";}
function cutFw(id){return id.indexOf("D3-")===0?"d3fend":id.indexOf("AML.M")===0?"atlas":/^M0/.test(id)?"ics":"enterprise";}
function pill(fw,id,name){return '<button class="pill" data-open="'+fw+'|'+esc(id)+'"><b>'+esc(id)+'</b>'+esc(name||"")+'</button>';}

function stepHtml(m,p,i,v){
  var fw=p[0],t=tech(fw,p[1]),n=i+1;
  var marks=m.defensa.filter(function(d){return d.p===n;});
  var tags=marks.map(function(d){return '<span class="ltipo" style="--c:'+TIPOC[d.tipo]+'">'+d.tipo+'</span>';}).join("")+(m.mejor===n?'<span class="ltipo best">Corte más barato</span>':'');
  var body="";
  if(v==="ataque"){body='<p class="lwhat">'+esc(p[3])+'</p>';}
  else if(v==="deteccion"){
    var k=kb(), det=(t&&t.det||[]).slice(0,1).map(function(d){var o=k&&k[fw].DET&&k[fw].DET[d];return '<span class="lref"><b>'+esc(d)+'</b> '+esc(o?o.n:"")+'</span>';}).join("");
    var car=(t&&t.car||[]).slice(0,2).map(function(c){var o=k&&k.car.T[c];return pill("car",c,o?o.n:"");}).join("");
    body='<p class="lwhat">'+esc(p[4])+'</p>'+(det?'<div class="lsub">Detection Strategy</div>'+det:'')+(car?'<div class="lsub">Analytics CAR</div><div class="pills">'+car+'</div>':'')+(!det&&!car?'<div class="lsub muted">MITRE no publica una detección para este paso.</div>':'');
  } else {
    body=p[5].length?'<div class="pills">'+p[5].map(function(c){return pill(cutFw(c),c,cutName(c));}).join("")+'</div>':'<p class="lwhat muted">Paso fuera de tu alcance. Se corta antes o después.</p>';
    body+=marks.map(function(d){return '<p class="lwhat ldef" style="--c:'+TIPOC[d.tipo]+'">'+esc(d.t)+'</p>';}).join("");
  }
  return '<li class="lstep'+(marks.length||m.mejor===n?' marked':'')+'" style="--c:'+FWC[fw]+'"><span class="lnum">'+n+'</span><div class="lstepin">'+
    '<div class="lhead"><span class="ltac">'+esc(tacName(fw,p[2]))+'</span>'+tags+'</div>'+
    '<div class="ltech">'+pill(fw,p[1],t?t.n:"")+'</div>'+body+'</div></li>';
}
function tacRoute(m){
  var seq=[];m.pasos.forEach(function(p){var n=tacName(p[0],p[2]);if(!seq.length||seq[seq.length-1][0]!==n)seq.push([n,p[0]]);});
  return '<div class="lroute" aria-label="Recorrido por tácticas">'+seq.map(function(s){return '<span style="--c:'+FWC[s[1]]+'">'+esc(s[0])+'</span>';}).join('<i>›</i>')+'</div>';
}
function progTag(m){var p=prog[m.id];
  if(!p)return '<span class="lwhen due">SIN PRACTICAR</span>';
  return '<span class="lwhen'+(due(m)?' due':'')+'">'+p.best+'/3 · '+(due(m)?'TOCA HOY':'repaso '+fmt(p.next))+'</span>';}

function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function makeQuiz(m){
  var names=m.pasos.map(function(p){var t=tech(p[0],p[1]);return (t?t.n:p[1]);});
  var qs=[];
  var i=Math.floor(Math.random()*(m.pasos.length-1));
  var others=shuffle(names.filter(function(_,j){return j!==i+1&&j!==i;})).slice(0,3);
  qs.push({q:"Paso "+(i+1)+", "+names[i]+". ¿Qué hizo el atacante justo después?",ok:names[i+1],o:shuffle(others.concat([names[i+1]])),exp:m.pasos[i+1][3]});
  var j=Math.floor(Math.random()*m.pasos.length), p=m.pasos[j], fw=p[0], k=kb();
  var tn=tacName(fw,p[2]), pool=(k?k[fw].tactics.map(function(t){return t.n;}):[]).filter(function(x){return x!==tn;});
  qs.push({q:"En este caso, ¿para qué táctica usó "+names[j]+"?",ok:tn,o:shuffle(shuffle(pool).slice(0,3).concat([tn])),exp:p[3]});
  var bi=m.mejor-1, alt=shuffle(m.pasos.map(function(_,x){return x;}).filter(function(x){return x!==bi;})).slice(0,3);
  qs.push({q:"¿Dónde está el corte más barato de esta cadena?",ok:"Paso "+m.mejor+", "+names[bi],o:shuffle(alt.concat([bi])).map(function(x){return "Paso "+(x+1)+", "+names[x];}),exp:m.mejorPorque});
  return {qs:qs,ans:[],m:m.id};
}
function quizHtml(m){
  var z=quiz[m.id];if(!z)return '<button class="btn solid" data-lq="'+m.id+'">Practicar este mapa</button>';
  var h='';z.qs.forEach(function(q,qi){
    var a=z.ans[qi];
    h+='<div class="lq"><p class="lqq"><span class="lqn">'+(qi+1)+'</span>'+esc(q.q)+'</p><div class="lqo">'+q.o.map(function(o){
      var cls=a==null?"":(o===q.ok?" right":(o===a?" wrong":""));
      return '<button class="lopt'+cls+'" data-la="'+m.id+'|'+qi+'" data-v="'+esc(o)+'"'+(a!=null?' disabled':'')+'>'+esc(o)+'</button>';}).join("")+'</div>'+
      (a!=null?'<p class="lexp '+(a===q.ok?'ok':'ko')+'">'+(a===q.ok?'Correcto. ':'No. Era '+esc(q.ok)+'. ')+esc(q.exp)+'</p>':'')+'</div>';
  });
  if(z.ans.filter(function(x){return x!=null;}).length===z.qs.length){
    var s=z.qs.filter(function(q,qi){return z.ans[qi]===q.ok;}).length, p=prog[m.id];
    h+='<div class="lres"><span><b>'+s+' de 3</b>. Próximo repaso el '+fmt(p&&p.next)+'.</span><button class="btn small" data-lq="'+m.id+'">Otra ronda</button></div>';
  }
  return h;
}
function mapHtml(m,open){
  var v=view[m.id]||"ataque";
  var actor=m.actorId?pill("enterprise",m.actorId,m.actor):esc(m.actor);
  return '<details class="lmap" data-m="'+m.id+'" style="--c:'+FWC[m.refFw]+'"'+(open?' open':'')+'><summary><span class="lt1">'+esc(m.caso)+'</span><span class="lt2"><span class="id">'+esc(m.ref)+'</span> · '+esc(m.tipo)+' · '+m.pasos.length+' pasos</span>'+progTag(m)+'</summary><div class="lbody">'+
    '<dl class="lkv"><dt>Quién</dt><dd>'+actor+'</dd><dt>Cuándo</dt><dd>'+esc(m.cuando)+'</dd><dt>Ficha MITRE</dt><dd>'+pill(m.refFw,m.ref,"")+' <span class="muted">'+FWN[m.refFw]+'</span></dd></dl>'+
    '<p class="lres0">'+esc(m.resumen)+'</p>'+tacRoute(m)+
    '<div class="lseg" role="group" aria-label="Vista">'+[["ataque","Ataque"],["deteccion","Detección"],["defensa","Defensa"]].map(function(x){return '<button data-lv="'+m.id+'|'+x[0]+'" aria-pressed="'+(v===x[0])+'">'+x[1]+'</button>';}).join("")+'</div>'+
    '<ol class="lsteps">'+m.pasos.map(function(p,i){return stepHtml(m,p,i,v);}).join("")+'</ol>'+
    '<div class="ldefbox"><h3>Ruta de defensa</h3><ol>'+m.defensa.map(function(d){var p=m.pasos[d.p-1],t=tech(p[0],p[1]);
      return '<li><span class="ltipo" style="--c:'+TIPOC[d.tipo]+'">'+d.tipo+'</span> <b>Paso '+d.p+'</b> <span class="muted">'+esc(t?t.n:p[1])+'</span><div>'+esc(d.t)+'</div></li>';}).join("")+'</ol>'+
    '<div class="lbest"><span class="ltipo best">Corte más barato</span> <b>Paso '+m.mejor+'</b><div>'+esc(m.mejorPorque)+'</div></div></div>'+
    '<div class="lquiz" id="lq-'+m.id+'"><h3>Práctica</h3>'+quizHtml(m)+'</div>'+
  '</div></details>';
}
function render(){
  var openIds={};document.querySelectorAll("#lMaps details[open]").forEach(function(d){openIds[d.dataset.m]=1;});
  var first=!document.querySelector("#lMaps details");
  var list=MAPAS.filter(function(m){return filt==="todos"||(filt==="due"?due(m):m.refFw===filt);});
  var nd=MAPAS.filter(due).length, np=MAPAS.filter(function(m){return prog[m.id];}).length;
  $("lStats").innerHTML='<div><b>'+MAPAS.length+'</b><span>mapas</span></div><div><b>'+np+'</b><span>practicados</span></div><div class="'+(nd?'hot':'')+'"><b>'+nd+'</b><span>tocan hoy</span></div><div><b>'+MAPAS.reduce(function(a,m){return a+m.pasos.length;},0)+'</b><span>pasos</span></div>';
  $("lFilter").innerHTML=[["todos","Todos"],["due","Tocan hoy"],["enterprise","ATT&CK"],["ics","ICS"],["atlas","ATLAS"]].map(function(f){return '<button class="chip" data-lf="'+f[0]+'" aria-pressed="'+(filt===f[0])+'">'+esc(f[1])+'</button>';}).join("");
  $("lMaps").innerHTML=list.length?list.map(function(m,i){return mapHtml(m,first?i===0:!!openIds[m.id]);}).join(""):'<div class="empty">No hay mapas con este filtro.</div>';
  var tb=document.querySelector('nav.tabs button[data-tab="ruta"]');
  if(tb)tb.innerHTML='Aprendizaje'+(nd?'<span class="due">'+nd+'</span>':'');
}
function rerenderMap(id){var el=document.querySelector('#lMaps details[data-m="'+id+'"]');if(!el){render();return;}
  var m=MAPAS.find(function(x){return x.id===id;});var tmp=document.createElement("div");tmp.innerHTML=mapHtml(m,el.open);el.replaceWith(tmp.firstChild);}
render();
var tries=0;(function wait(){if(window.__kb){render();return;}if(++tries<80)setTimeout(wait,400);})();
window.__mapas={list:MAPAS,quiz:makeQuiz};

document.addEventListener("click",function(e){
  var b;
  if((b=e.target.closest("[data-lf]"))){filt=b.dataset.lf;render();return;}
  if((b=e.target.closest("[data-lv]"))){var x=b.dataset.lv.split("|");view[x[0]]=x[1];rerenderMap(x[0]);return;}
  if((b=e.target.closest("[data-lq]"))){var m=MAPAS.find(function(y){return y.id===b.dataset.lq;});if(!kb())return;quiz[m.id]=makeQuiz(m);rerenderMap(m.id);return;}
  if((b=e.target.closest("[data-la]"))){var y=b.dataset.la.split("|"),z=quiz[y[0]];if(!z)return;z.ans[+y[1]]=b.dataset.v;
    if(z.ans.filter(function(a){return a!=null;}).length===z.qs.length){
      var s=z.qs.filter(function(q,qi){return z.ans[qi]===q.ok;}).length, p=prog[y[0]]||{best:0,n:0};
      p.best=Math.max(p.best||0,s);p.n=(p.n||0)+1;p.last=iso(today());p.next=addDays(s===3?(p.n>1?14:7):s===2?3:1);prog[y[0]]=p;saveProg();
      rerenderMap(y[0]);render();var el=document.getElementById("lq-"+y[0]);if(el)el.scrollIntoView({block:"nearest"});return;}
    rerenderMap(y[0]);return;}
  var op=e.target.closest("#ruta [data-open]");
  if(op){setTimeout(function(){var t=document.querySelector('nav.tabs button[data-tab="consulta"]');if(t)t.click();},0);}
});
})();
}catch(e){setTimeout(function(){throw e;});}
