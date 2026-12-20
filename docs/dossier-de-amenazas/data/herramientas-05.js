/* Dossier de Amenazas · herramientas 05 · fichas en HTML dentro de #tool-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('tool-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case tool" id="tool-zeek" data-price="free" data-cat="defensiva" data-added="2026-10-14" data-year="1995">
          <summary>
            <span class="case-year mono">1995</span>
            <div class="case-head-main">
              <p class="case-name">Zeek</p>
              <p class="case-summary">Convierte el tráfico de red en logs estructurados por protocolo, la materia prima del hunting en red.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-NTA</span><span class="tag tag-attck">D3-PMAD</span><span class="tag tag-attck">D3-DNSTA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Plataforma open source de monitorización de seguridad de red creada por Vern Paxson con el nombre de Bro y renombrada Zeek en 2018. No es un IDS de firmas al uso, sino un motor que entiende los protocolos y deja constancia de todo lo que ve.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Escucha una copia del tráfico (puerto espejo o TAP) y genera logs separados por protocolo, <code>conn.log</code> con cada conexión, <code>dns.log</code>, <code>http.log</code>, <code>ssl.log</code> con cada sesión TLS (versión, SNI, validación) y <code>x509.log</code> con los certificados, a los que se añaden huellas JA3 y JA4 con paquetes instalados con <code>zkg</code>, <code>files.log</code> con hashes de lo transferido, <code>smb_files.log</code>, <code>kerberos.log</code> y más. Tiene un lenguaje de scripting propio para escribir lógica de detección a medida.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Es el núcleo de distribuciones de NSM como Security Onion y de los análisis de beaconing de herramientas como RITA, que buscan conexiones con intervalos demasiado regulares en <code>conn.log</code>.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis típicas sobre sus logs, beaconing hacia un mismo destino a intervalos regulares (C2 de Cobalt Strike o Sliver), dominios largos y aleatorios en <code>dns.log</code> (DGA o túnel DNS), certificados autofirmados o JA3 conocidos de malware en <code>ssl.log</code>, y volúmenes salientes desproporcionados en <code>conn.log</code> (exfiltración). Para movimiento lateral, <code>smb_mapping.log</code> y <code>dce_rpc.log</code> con accesos a ADMIN$ y llamadas a svcctl o drsuapi desde equipos de usuario, y <code>kerberos.log</code> con peticiones TGS con cifrado RC4. Para C2 por HTTP, user-agents raros o URIs repetidas en <code>http.log</code>. El campo Community ID permite unir cada conexión con la misma en Suricata o en el EDR.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>No bloquea nada por sí mismo. Su valor está en la visibilidad y la retención, así que conviene guardar sus logs semanas o meses para poder cazar hacia atrás cuando aparece un IOC nuevo.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> atacar desde K servicios de L, con escaneo, fuerza bruta, un C2 de laboratorio y una exfiltración, y cazar después cada fase en los logs de Zeek y con RITA</p><p><strong>Qué hace el atacante.</strong> Zeek no es un ataque. En la práctica el atacante eres tú desde K, y cada fase de tu ataque deja rastro en un log distinto aunque el tráfico vaya cifrado, conexiones rechazadas al escanear, peticiones repetidas al forzar un login, conexiones periódicas del C2 y un volumen saliente desproporcionado al exfiltrar.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>1 h 30 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L lanza Zeek, nativo o en Docker, escuchando la interfaz de labnet, y añade con <code>zkg</code> el paquete de JA4 si quieres esas huellas.</span></li><li><span>Levanta en L una aplicación vulnerable como DVWA en Docker.</span></li><li><span>Desde K escanea L con <code>nmap</code> y fuerza el login de DVWA con <code>hydra</code>.</span></li><li><span>Desde K levanta <code>Sliver</code> con un listener HTTPS, ejecuta un implante en L y deja que haga beaconing unos minutos, y después copia un fichero grande de L hacia K para simular la exfiltración.</span></li><li><span>Revisa en L conn.log, http.log, ssl.log, x509.log y dns.log buscando cada fase, y pasa conn.log por <code>RITA</code> para que puntúe el beaconing.</span></li><li><span>Pasa también un PCAP de Malware-Traffic-Analysis por Zeek y compáralo con lo tuyo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En conn.log cientos de conexiones de K con estado REJ o S0 del escaneo, en http.log muchos POST de K al login de DVWA, en x509.log el certificado autofirmado del C2, en RITA la conexión periódica de L a K con puntuación alta y en conn.log el flujo de exfiltración con orig_bytes enorme.</p><p><strong>Cómo limpiar.</strong> Cierra la sesión de Sliver, borra el implante de L, para Zeek y los contenedores y borra los logs.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de Zeek de Blue Team Labs Online.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://zeek.org/" target="_blank" rel="noopener">Zeek — sitio oficial</a></li>
                <li><a href="https://docs.zeek.org/" target="_blank" rel="noopener">Zeek — documentación</a></li>
                <li><a href="https://github.com/activecm/rita" target="_blank" rel="noopener">GitHub — activecm/rita</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-suricata" data-price="free" data-cat="defensiva" data-added="2026-10-14" data-year="2010">
          <summary>
            <span class="case-year mono">2010</span>
            <div class="case-head-main">
              <p class="case-name">Suricata</p>
              <p class="case-summary">IDS/IPS de red open source que aplica miles de firmas al tráfico en tiempo real y también registra metadatos por protocolo.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-NTSA</span><span class="tag tag-attck">D3-ITF</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Motor de detección y prevención de intrusiones de red desarrollado por la Open Information Security Foundation (OISF). Es el complemento natural de Zeek, que aporta contexto, mientras Suricata aporta alertas por firma.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Inspecciona paquetes con un motor multihilo y compara el tráfico con reglas (compatibles con el formato de Snort) que describen exploits, C2 conocidos o comportamientos de malware. Puede funcionar en modo IDS (solo alerta) o IPS en línea (bloquea), extrae ficheros, identifica protocolos en cualquier puerto y escribe todo en <code>eve.json</code>, listo para un SIEM.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Los conjuntos de reglas Emerging Threats (de Proofpoint) se actualizan a diario con firmas para campañas y CVEs recientes, a menudo horas después de que se publique un exploit explotado activamente.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es la herramienta de detección. Para hunting, sus alertas de baja severidad (escaneos, user-agents raros, consultas a dominios dinámicos) son buenos puntos de partida para hipótesis que luego se confirman en los logs de Zeek o del endpoint. En <code>eve.json</code> cada alerta comparte flow_id y Community ID con sus eventos http, dns, tls y fileinfo, así que desde una alerta se reconstruye todo lo que hizo ese flujo y se une con el mismo flujo en Zeek.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>En modo IPS bloquea exploits conocidos en el perímetro mientras llega el parche. Ajusta y prueba las reglas antes de bloquear, porque un falso positivo en línea corta tráfico legítimo.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> atacar desde K una aplicación vulnerable en L con escaneo, enumeración web e inyección SQL, y ver después qué alertas de Emerging Threats disparó cada paso y qué no detectó nada</p><p><strong>Qué hace el atacante.</strong> Suricata no es un ataque. En la práctica el atacante eres tú desde K, escaneando puertos, enumerando la web y explotando una inyección SQL, y cada fase deja patrones de tráfico, user-agents y cargas que las firmas reconocen.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>1 h</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L instala Suricata y actualiza las reglas ET Open con <code>suricata-update</code>.</span></li><li><span>Levanta en L una aplicación vulnerable como DVWA o Juice Shop en Docker.</span></li><li><span>Desde K lanza contra L un escaneo con <code>nmap</code>, una enumeración web con <code>nikto</code> y una inyección SQL con <code>sqlmap</code>.</span></li><li><span>Revisa en L fast.log y eve.json, agrupa las alertas por firma y sigue el flow_id de una hasta su petición HTTP.</span></li><li><span>Escribe una regla propia para la ruta o el parámetro que atacaste y comprueba que salta al repetir el ataque.</span></li><li><span>Pasa un PCAP de Malware-Traffic-Analysis por Suricata en modo lectura para ver alertas de malware real.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Alertas ET SCAN con la IP de K, alertas de inyección SQL y del user-agent de sqlmap o nikto en eve.json con su flow_id, tu regla propia disparándose y, en el PCAP, las alertas de la familia de malware.</p><p><strong>Cómo limpiar.</strong> Para Suricata y los contenedores y borra los logs.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de IDS de Blue Team Labs Online.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://suricata.io/" target="_blank" rel="noopener">Suricata — sitio oficial (OISF)</a></li>
                <li><a href="https://docs.suricata.io/" target="_blank" rel="noopener">Suricata — documentación</a></li>
                <li><a href="https://rules.emergingthreats.net/" target="_blank" rel="noopener">Proofpoint — Emerging Threats rules</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-hayabusa" data-price="free" data-cat="forense" data-added="2026-10-14" data-year="2021">
          <summary>
            <span class="case-year mono">2021</span>
            <div class="case-head-main">
              <p class="case-name">Hayabusa</p>
              <p class="case-summary">Pasa miles de reglas Sigma sobre los logs de Windows de un equipo y te devuelve una línea temporal de lo que pasó, en minutos.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-PLA</span><span class="tag tag-attck">D3-ANET</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Generador de líneas temporales y herramienta de threat hunting sobre ficheros de eventos de Windows (EVTX), desarrollada en Rust por Yamato Security. Junto con Chainsaw (de WithSecure) es la forma más rápida de hacer triage de logs sin necesidad de un SIEM.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Lee EVTX de un equipo vivo o de una adquisición forense y aplica reglas Sigma y reglas propias, clasificando cada coincidencia por severidad. El resultado es un CSV o JSON con una línea temporal unificada que se puede abrir en Timeline Explorer o cargar en un SIEM. También genera resúmenes de inicios de sesión, de servicios creados o de PowerShell ejecutado. Sus comandos más útiles para cazar son <code>csv-timeline</code> y <code>json-timeline</code>, <code>logon-summary</code>, <code>eid-metrics</code> y <code>search</code> por palabra clave o expresión regular, y las reglas se actualizan desde el repositorio hayabusa-rules.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Uso habitual en respuesta a incidentes para responder rápido a "qué ha pasado en este servidor" cuando se reciben los logs de un equipo sospechoso de una organización sin EDR ni SIEM centralizado. Velociraptor la integra como artefacto (Windows.EventLogs.Hayabusa) para lanzarla a la vez en muchos equipos durante una respuesta a incidentes.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es la herramienta de detección. Úsala como hunting retrospectivo, ordenando por severidad y revisando primero las alertas críticas y altas, y después buscando en la línea temporal qué pasó justo antes y justo después de cada una.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Su utilidad depende de qué se haya registrado. Activa auditoría avanzada (creación de procesos con línea de comandos, 4688), PowerShell Script Block Logging (4104) y Sysmon, y aumenta el tamaño de los logs para que no se sobrescriban en horas.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> atacar W desde K con fuerza bruta, ejecución remota y persistencia, y reconstruir después tu propio ataque solo con la línea de tiempo de Hayabusa</p><p><strong>Qué hace el atacante.</strong> Hayabusa no es un ataque. En la práctica el atacante eres tú desde K, adivinando una contraseña débil, entrando por la red con ella, ejecutando órdenes en remoto y dejando persistencia, y cada paso deja eventos de Security, System y Sysmon que sus reglas Sigma reconocen.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W actualiza las reglas de Hayabusa y comprueba que Sysmon, la auditoría de procesos con línea de comandos (4688) y Script Block Logging (4104) están activos.</span></li><li><span>Crea en W un usuario de prueba con contraseña débil y administrador local.</span></li><li><span>Desde K fuerza la contraseña por SMB con <code>netexec</code> o <code>hydra</code> y, con la credencial obtenida, ejecuta órdenes de descubrimiento en W con <code>wmiexec.py</code> de Impacket, apuntando la hora de cada paso.</span></li><li><span>Desde esa sesión crea una tarea programada de persistencia.</span></li><li><span>En W genera con Hayabusa la línea de tiempo en CSV y el resumen de inicios de sesión, ábrela en Timeline Explorer y ordena por severidad.</span></li><li><span>Reconstruye tu ataque y apunta qué regla y qué técnica cubre cada paso y qué paso no detectó ninguna regla, y repite con una carpeta de EVTX-ATTACK-SAMPLES para comparar.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En logon-summary muchos 4625 desde la IP de K seguidos de un 4624 de tipo 3, alertas de ejecución por WMI con cmd.exe hijo de WmiPrvSE.exe, el 4698 de la tarea y las órdenes de descubrimiento como Sysmon 1, todo en orden en la línea de tiempo.</p><p><strong>Cómo limpiar.</strong> Borra la tarea, el usuario de prueba y el CSV, y vuelve W a su instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de EVTX de Blue Team Labs Online.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/Yamato-Security/hayabusa" target="_blank" rel="noopener">Yamato Security — Hayabusa en GitHub</a></li>
                <li><a href="https://github.com/Yamato-Security/hayabusa-rules" target="_blank" rel="noopener">GitHub — Yamato-Security/hayabusa-rules</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-volatility" data-price="free" data-cat="forense" data-added="2026-10-14" data-year="2007">
          <summary>
            <span class="case-year mono">2007</span>
            <div class="case-head-main">
              <p class="case-name">Volatility</p>
              <p class="case-summary">El framework de referencia para analizar volcados de memoria RAM y encontrar lo que nunca tocó el disco.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-PA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Framework open source de forense de memoria mantenido por la Volatility Foundation. La versión actual, Volatility 3, está reescrita en Python 3 y sustituye a la rama 2, que es la que aún aparece en muchos tutoriales antiguos. En mayo de 2025 la Volatility Foundation publicó la versión de paridad de Volatility 3, con las capacidades de la 2, y dio por obsoleta Volatility 2.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>A partir de un volcado de RAM (capturado con herramientas como WinPmem, DumpIt o LiME) reconstruye las estructuras del sistema operativo y las expone con plugins, como <code>windows.pslist</code> y <code>windows.psscan</code> para procesos (la diferencia entre ambos revela procesos ocultos), <code>windows.netscan</code> para conexiones, <code>windows.cmdline</code>, <code>windows.malfind</code> para regiones de memoria inyectadas y ejecutables, o <code>windows.dlllist</code>.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Imprescindible frente a malware fileless y beacons de C2 cargados solo en memoria (Cobalt Strike, Sliver), donde el disco no guarda ninguna pista útil y el antivirus no ve nada.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es la herramienta de análisis. Flujo típico de caza, procesos con padre imposible (Word lanzando PowerShell), <code>malfind</code> con regiones RWX que empiezan por cabecera MZ, y conexiones de red de procesos que no deberían tenerlas. Otras pistas, <code>windows.pstree</code> para ver la genealogía, <code>windows.handles</code> para handles a lsass.exe desde procesos raros, <code>windows.ldrmodules</code> para DLL que no figuran en las listas del PEB, <code>windows.svcscan</code> para servicios creados por el atacante y el escaneo del volcado con reglas YARA públicas de Cobalt Strike o Sliver.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Prepara la captura antes del incidente. Ten en tu kit de respuesta una herramienta de adquisición de memoria y un procedimiento para usarla antes de apagar el equipo, porque al apagar se pierde la evidencia.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> ejecutar desde K un implante de C2 en W con actividad sobre LSASS, capturar la RAM de W con la sesión viva y encontrar después en el volcado el implante, su conexión y lo que tocó</p><p><strong>Qué hace el atacante.</strong> Volatility no es un ataque. En la práctica el atacante eres tú desde K, con un implante que vive en W, abre una conexión a su servidor y accede a la memoria de LSASS, y todo eso queda en la RAM aunque el disco diga poco.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, W y L</span><span>1 h 30 min</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Desde K levanta <code>Sliver</code> en labnet, genera un implante para Windows y ejecútalo en W como lo haría un usuario engañado.</span></li><li><span>Desde la sesión lanza órdenes de descubrimiento y un volcado del proceso LSASS para que quede actividad en memoria.</span></li><li><span>Con la sesión todavía abierta captura la RAM de W con <code>WinPmem</code> o <code>DumpIt</code> y lleva el volcado a L.</span></li><li><span>En L instala Volatility 3 y localiza el implante con windows.pslist, windows.pstree y windows.cmdline, comparando además pslist con psscan.</span></li><li><span>Revisa su conexión a K con windows.netscan, sus handles a lsass.exe con windows.handles y las regiones sospechosas con windows.malfind.</span></li><li><span>Extrae el ejecutable del volcado, calcula su hash y compáralo con el del implante que generaste en K.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> El implante en pslist con padre explorer.exe, su conexión ESTABLISHED a la IP de K en netscan, un handle a lsass.exe desde ese proceso y un hash que coincide con el implante generado.</p><p><strong>Cómo limpiar.</strong> Cierra la sesión, borra el implante, el volcado de LSASS y el de memoria, que contienen credenciales, y vuelve W a su instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de memoria de CyberDefenders y la colección de muestras de memoria de la Volatility Foundation.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/volatilityfoundation/volatility3" target="_blank" rel="noopener">Volatility Foundation — Volatility 3 en GitHub</a></li>
                <li><a href="https://volatilityfoundation.org/announcing-the-official-parity-release-of-volatility-3/" target="_blank" rel="noopener">Volatility Foundation — Parity release de Volatility 3</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-kape" data-price="free" data-cat="forense" data-added="2026-10-14" data-year="2019">
          <summary>
            <span class="case-year mono">2019</span>
            <div class="case-head-main">
              <p class="case-name">KAPE</p>
              <p class="case-summary">Recoge en minutos los artefactos forenses que importan de un Windows y los procesa automáticamente.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-FA</span><span class="tag tag-attck">D3-SFA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Kroll Artifact Parser and Extractor, herramienta de triage forense creada por Eric Zimmerman en Kroll. Es gratuita para uso interno y de formación (no para servicios comerciales a terceros sin licencia).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Trabaja en dos fases. Los <strong>Targets</strong> definen qué copiar, por ejemplo la MFT, el registro, los EVTX, Prefetch, Amcache, ShimCache, LNK, Jump Lists o el historial de navegadores, y los copia incluso si están bloqueados por el sistema. Los <strong>Modules</strong> procesan lo recogido con las herramientas de Eric Zimmerman (PECmd, MFTECmd, EvtxECmd, RECmd) y dejan CSV listos para analizar. Velociraptor puede lanzar los mismos Targets en remoto (artefacto <code>Windows.KapeFiles.Targets</code>), útil cuando hay que recoger de muchos equipos a la vez.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Estándar en equipos de respuesta a incidentes para recoger evidencia de decenas de equipos sospechosos en paralelo sin hacer una imagen completa de cada disco. Kroll lo usa en sus propias respuestas a incidentes y SANS lo enseña en sus cursos de forense de Windows, de modo que su salida (Prefetch, Amcache, MFT, EVTX) es el punto de partida habitual de las líneas de tiempo de una intrusión.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es la herramienta de recogida. Los artefactos que extrae responden preguntas de hunting concretas, Prefetch y Amcache dicen qué se ejecutó y cuándo, ShimCache sugiere presencia de binarios, LNK y Jump Lists muestran qué ficheros abrió un usuario. Hipótesis típicas, un binario ejecutado desde <code>%TEMP%</code>, <code>ProgramData</code> o <code>C:\Users\Public</code> que aparece en Prefetch y Amcache pero no en el inventario de software, una herramienta de acceso remoto (AnyDesk, ScreenConnect) con primera ejecución reciente, o <code>rclone</code> y <code>7z</code> justo antes de una exfiltración. Cruza la línea de tiempo de MFTECmd (MFT y el diario USN) con EvtxECmd (4624 y 4688 en Security, 7045 de servicio nuevo en System, 1102 de borrado del log Security) para fijar la secuencia aunque el atacante haya vaciado los EVTX. La propia recogida deja huella (proceso <code>kape.exe</code> en Sysmon 1, lectura masiva de ficheros del sistema y uso de instantáneas VSS), así que documenta cuándo y desde qué cuenta se lanzó para no confundirla con actividad maliciosa.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Ten preparado un paquete de KAPE en tu kit de respuesta (USB o recurso de red) con los Targets ya elegidos, para no improvisar en mitad de un incidente.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Entrar desde K en W con credenciales de laboratorio, ejecutar una herramienta, crear un servicio y borrar el log Security, y después recoger W con KAPE para reconstruir tu propio ataque aunque hayas borrado logs.</p><p><strong>Qué hace el atacante.</strong> Con credenciales válidas entra por SMB o WinRM, ejecuta herramientas desde carpetas con permisos de escritura, deja persistencia como servicio y borra el log Security para tapar el rastro. Lo que no puede borrar fácilmente son los artefactos del sistema de ficheros y del registro, como Prefetch, Amcache, ShimCache o la MFT, que es justo lo que KAPE recoge.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Haz una instantánea de W y crea en él una cuenta local de administrador de laboratorio.</span></li><li><span>Desde K usa <code>impacket-psexec</code> o <code>evil-winrm</code> con esa cuenta para abrir una sesión en W.</span></li><li><span>Desde esa sesión copia a <code>C:\Users\Public</code> un binario de una herramienta pública conocida, ejecútalo, crea un servicio de prueba y vacía el log Security (T1070.001).</span></li><li><span>En W descarga KAPE con el formulario gratuito y recoge con el target de triaje básico a una carpeta de salida.</span></li><li><span>Procesa lo recogido con los módulos de Eric Zimmerman y abre los CSV en Timeline Explorer.</span></li><li><span>Busca tu binario en Prefetch y Amcache, el servicio en el evento 7045 del log System y el 1102 del borrado en lo que quede del log Security.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> La ejecución del binario en Prefetch y Amcache con su hora y ruta, el 7045 del servicio de psexec o el tuyo y el 1102 del borrado, todo encajado en la misma línea de tiempo aunque el log Security esté vacío.</p><p><strong>Cómo limpiar.</strong> Borra la carpeta de salida de KAPE y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de forense de CyberDefenders traen imágenes ya recogidas y EVTX-ATTACK-SAMPLES tiene logs de borrado de EVTX y de PsExec.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.kroll.com/en/services/cyber-risk/incident-response-litigation-support/kroll-artifact-parser-extractor-kape" target="_blank" rel="noopener">Kroll — KAPE</a></li>
                <li><a href="https://ericzimmerman.github.io/" target="_blank" rel="noopener">Eric Zimmerman — herramientas forenses</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-atomicredteam" data-price="free" data-cat="defensiva" data-added="2026-10-14" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">Atomic Red Team</p>
              <p class="case-summary">Pruebas pequeñas, una por técnica de ATT&CK, para comprobar si tus detecciones funcionan de verdad.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1059.001</span><span class="tag tag-attck">T1003.001</span><span class="tag tag-attck">T1082</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Biblioteca open source de Red Canary con cientos de pruebas "atómicas" mapeadas a técnicas de MITRE ATT&CK. Es la herramienta típica de un purple team para validar detecciones sin montar una emulación completa.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cada técnica tiene un fichero YAML con uno o varios tests, el comando a ejecutar, los requisitos previos y cómo limpiar después. El módulo de PowerShell <code>Invoke-AtomicRedTeam</code> los lanza, por ejemplo <code>Invoke-AtomicTest T1003.001</code> para simular un volcado de LSASS, y después compruebas si tu SIEM o EDR lo vio.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Muy usado para medir cobertura de detección por técnica y pintar el resultado como capa de ATT&CK Navigator (ver Cuaderno MITRE). Red Canary lo mantiene desde 2017 y su Threat Detection Report anual acompaña las técnicas más vistas con pruebas para validarlas en tu entorno.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es la herramienta para probar la detección. El ciclo es simple, ejecutar un atómico, buscar el evento esperado (Sysmon, 4688, EDR), y si no aparece, ajustar la regla o la telemetría y repetir. Sus huellas son las de la técnica que simula más las del propio framework, un <code>powershell.exe</code> con el módulo Invoke-AtomicRedTeam cargado (Sysmon 1 y 4104 de Script Block Logging) y, si se lanza en remoto, un inicio de sesión de red 4624 de tipo 3 y eventos en Microsoft-Windows-WinRM/Operational. Anota hora e ID de cada test para cruzarlos con las alertas, medir el tiempo de detección y separar la prueba de un ataque real.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Algunos tests modifican el sistema de verdad. Úsalos solo en equipos de laboratorio o con autorización explícita y ejecuta siempre la limpieza (<code>-Cleanup</code>).</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K contra W dos tests atómicos en remoto, uno de descubrimiento (T1082) y un volcado de LSASS (T1003.001), y comprobar en W qué vio Sysmon y qué marcó Hayabusa.</p><p><strong>Qué hace el atacante.</strong> Tras entrar en un equipo, el atacante primero se orienta (sistema, usuarios, dominio) y después intenta sacar credenciales de la memoria de LSASS. Deja procesos de descubrimiento encadenados, un acceso a lsass.exe con permisos de lectura de memoria y un fichero de volcado en disco.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Haz una instantánea de W y habilita en él WinRM para la red labnet.</span></li><li><span>En K instala PowerShell para Linux y el módulo <code>Invoke-AtomicRedTeam</code> con sus atómicos, y abre una sesión remota contra W.</span></li><li><span>Revisa en la web del proyecto los tests de T1082 y T1003.001 y elige uno de cada, comprobando antes sus requisitos previos.</span></li><li><span>Lanza desde K los dos tests contra W usando la sesión remota y apunta la hora de cada uno.</span></li><li><span>En W busca en Sysmon el evento 1 de las órdenes de descubrimiento, el 10 con <code>lsass.exe</code> como TargetImage y el 11 del fichero de volcado.</span></li><li><span>Pasa Hayabusa sobre los EVTX de W y comprueba qué reglas saltaron y cuáles no.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 1 con las órdenes de descubrimiento, Sysmon 10 con acceso a lsass.exe, Sysmon 11 con el .dmp creado, el 4624 de tipo 3 desde la IP de K y una alerta crítica de Hayabusa por el volcado de LSASS.</p><p><strong>Cómo limpiar.</strong> Ejecuta la limpieza de cada test desde K, borra el .dmp si quedó y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La web de Atomic Red Team documenta cada test sin ejecutarlo y Security-Datasets de OTRF tiene logs grabados de volcados de LSASS.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/redcanaryco/atomic-red-team" target="_blank" rel="noopener">Red Canary — Atomic Red Team en GitHub</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-virustotal" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="2004">
          <summary>
            <span class="case-year mono">2004</span>
            <div class="case-head-main">
              <p class="case-name">VirusTotal</p>
              <p class="case-summary">El primer sitio al que va un analista con un hash, un dominio o una IP sospechosa, y también el sitio que vigilan los atacantes.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">D3-FHRA</span><span class="tag tag-attck">D3-FH</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Servicio de análisis de ficheros, URLs, dominios e IPs, propiedad de Google desde 2012 e integrado hoy en Google Threat Intelligence. Agrega los resultados de decenas de motores antivirus y sandboxes y guarda el historial de todo lo enviado.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Al consultar un hash devuelve las detecciones de cada motor, el comportamiento observado en sandbox, relaciones con otros ficheros, dominios contactados y comentarios de la comunidad. Para dominios e IPs muestra resolución DNS histórica, certificados y ficheros asociados. Las funciones de pago permiten búsquedas avanzadas y reglas YARA de cacería sobre todo lo que se sube.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Los grupos de ransomware y APT comprueban sus muestras contra servicios de este tipo, y algunos vigilan si su malware aparece subido, porque eso indica que la víctima ya los ha detectado. Por eso subir una muestra de un incidente activo puede avisar al atacante. En el lado defensivo, desde noviembre de 2018 la Cyber National Mission Force del US Cyber Command publica en VirusTotal muestras de malware de actores extranjeros (por ejemplo de Corea del Norte y Rusia) para que la industria las detecte.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Úsalo para enriquecer IOCs durante una caza. Una IP o un dominio de tus logs con ficheros maliciosos relacionados o con resoluciones recientes a infraestructura conocida eleva la prioridad de la hipótesis. Hipótesis concretas, un hash de Sysmon 1, 7 o 15 que VirusTotal no ha visto nunca en un equipo de usuario merece más atención que uno con decenas de detecciones, igual que una consulta DNS (Sysmon 22) a un dominio visto por primera vez hace pocos días. Automatiza las consultas por hash desde el SIEM o el SOAR respetando el límite de la API pública (4 peticiones por minuto y 500 al día).</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>No subas documentos internos ni muestras de un incidente en curso, lo subido puede verlo cualquiera con acceso de pago. Consulta primero por hash, que no revela el contenido.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Servir desde K una herramienta ofensiva pública, descargarla y ejecutarla en W como haría un atacante, y después sacar su hash de Sysmon y consultarlo en VirusTotal sin subir nada.</p><p><strong>Qué hace el atacante.</strong> Tras conseguir una sesión en la víctima descarga sus herramientas desde un servidor propio con utilidades del sistema (T1105), las deja en una carpeta con permisos de escritura y las ejecuta. Deja la conexión de descarga, el fichero creado y el proceso con su hash, que es lo que un analista consulta en VirusTotal.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>40 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Haz una instantánea de W y comprueba que tu configuración de Sysmon calcula hashes SHA256.</span></li><li><span>En K descarga la release oficial de una herramienta pública conocida, como <code>mimikatz</code> o <code>SharpHound</code>, y sírvela con un servidor web simple dentro de labnet.</span></li><li><span>Desde una sesión en W abierta desde K descarga el fichero con <code>certutil</code> y ejecútalo una vez.</span></li><li><span>En W localiza el Sysmon 3 de la descarga, el 11 del fichero creado y el 1 de la ejecución con su campo Hashes.</span></li><li><span>Busca ese SHA256 en VirusTotal (nunca subas el fichero) y revisa detecciones, primera fecha de envío y relaciones.</span></li><li><span>Repite con el fichero de prueba EICAR y compara los dos informes.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En W el Sysmon 3 de certutil conectando con la IP de K y el Sysmon 1 con el hash, y en VirusTotal el informe de ese hash con decenas de detecciones y su primera fecha de envío.</p><p><strong>Cómo limpiar.</strong> Borra los ficheros descargados en W, para el servidor web de K y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web de VirusTotal con cuenta gratuita, consultando los hashes de los informes de este dossier.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.virustotal.com/" target="_blank" rel="noopener">VirusTotal</a></li>
                <li><a href="https://docs.virustotal.com/" target="_blank" rel="noopener">VirusTotal — documentación</a></li>
                <li><a href="https://www.cybercom.mil/Media/News/Article/1681533/new-cnmf-initiative-shares-malware-samples-with-cybersecurity-industry/" target="_blank" rel="noopener">US Cyber Command — la CNMF comparte muestras de malware con la industria (2018)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-garak" data-price="free" data-cat="ia" data-added="2026-10-14" data-year="2023">
          <summary>
            <span class="case-year mono">2023</span>
            <div class="case-head-main">
              <p class="case-name">garak</p>
              <p class="case-summary">Escáner de vulnerabilidades para modelos de lenguaje, el equivalente a un Nessus para chatbots y agentes de IA.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">OWASP LLM01</span><span class="tag tag-attck">AML.T0051</span><span class="tag tag-attck">AML.T0054</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta open source mantenida por NVIDIA para evaluar la seguridad de LLMs. Lanza ataques conocidos contra un modelo o una aplicación con IA y mide cuántos funcionan, el lado defensivo de los casos de abuso de IA de este dossier.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Combina "probes" (baterías de ataques como prompt injection, jailbreaks, fuga de datos de entrenamiento, generación de contenido tóxico o de código malicioso) con "detectors" que deciden si la respuesta del modelo indica que el ataque tuvo éxito. Se conecta a modelos locales o a APIs de distintos proveedores y genera un informe por categoría.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Se usa para auditar asistentes internos antes de darles acceso a herramientas o datos, justo el fallo de diseño del caso <strong>Meta AI</strong> (agente con capacidad de acción sin controles) y la técnica de manipulación de rol de <strong>GTG-1002</strong>.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>No caza intrusiones, mide exposición. Sus resultados sirven para priorizar qué controles poner delante del modelo (filtros de entrada y salida, confirmación humana para acciones sensibles) y qué patrones de prompt registrar y alertar en producción. Para cazar en producción, busca en los logs de prompts y respuestas las mismas familias que prueban sus sondas (órdenes del tipo ignora las instrucciones anteriores, texto en base64 u otras codificaciones, roles de jailbreak conocidos), picos de respuestas bloqueadas por el filtro en una misma sesión y respuestas que contienen el prompt de sistema. Un escaneo con garak contra tu API se ve como cientos de peticiones en pocos minutos desde el mismo origen y con el user-agent de la librería cliente, fácil de aislar en los logs del proxy o del gateway de IA.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Ejecútalo de forma periódica, en cada cambio de modelo o de prompt de sistema, igual que un escáner de vulnerabilidades clásico. Ningún resultado limpio sustituye a limitar la agencia del modelo (OWASP LLM06).</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Atacar desde K con las sondas de garak un modelo local servido en L, ver en L el rastro que deja el escaneo y comprobar qué ataques de inyección de prompt funcionaron.</p><p><strong>Qué hace el atacante.</strong> Prueba de forma masiva prompts de inyección, jailbreaks y codificaciones contra el endpoint de un modelo para encontrar la combinación que salta sus instrucciones o filtra su prompt de sistema (AML.T0051 y AML.T0054). Deja una ráfaga de peticiones desde un mismo origen con prompts muy reconocibles.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L instala Ollama con un modelo pequeño y publícalo solo en labnet detrás de un proxy inverso con log de acceso.</span></li><li><span>Define en L un prompt de sistema con un secreto inventado que el modelo no debería revelar.</span></li><li><span>En K instala <code>garak</code> y configura su conector para Ollama o REST apuntando al endpoint de L.</span></li><li><span>Lanza desde K las sondas de inyección de prompt, de codificación y de jailbreak y lee el informe por sonda.</span></li><li><span>En L revisa el log del proxy y del servicio, cuenta las peticiones por IP y busca los prompts que lograron sacar el secreto.</span></li><li><span>Endurece el prompt de sistema o añade un filtro de entrada y repite para comparar.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> El informe HTML de garak con el porcentaje de fallos por sonda y, en L, cientos de peticiones desde la IP de K en pocos minutos con prompts de inyección reconocibles.</p><p><strong>Cómo limpiar.</strong> Para el proxy, desinstala garak de K y borra el modelo de L si no lo usas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Gandalf de Lakera para practicar inyección de prompt en el navegador.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/NVIDIA/garak" target="_blank" rel="noopener">NVIDIA — garak en GitHub</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-censys" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="2015">
          <summary>
            <span class="case-year mono">2015</span>
            <div class="case-head-main">
              <p class="case-name">Censys</p>
              <p class="case-summary">Buscador de todo lo expuesto en internet, con especial fuerza en certificados TLS y servicios.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1596.005</span>
                <span class="tag tag-attck">T1596.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Motor de búsqueda nacido del equipo de investigación de ZMap en la Universidad de Michigan. Escanea IPv4 de forma continua y cataloga servicios, banners y certificados, con un plan gratuito para investigadores y uso personal. Es el complemento directo de Shodan y en los foros se recomiendan juntos. En septiembre de 2026 Censys retiró su interfaz antigua Legacy Search (search.censys.io) y su API, sustituidas por Censys Platform, así que las consultas y scripts antiguos hay que migrarlos a la sintaxis nueva.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Escanea puertos y protocolos en todo internet y guarda cada certificado TLS que encuentra, lo que permite buscar por organización, nombre común del certificado, huella o tecnología (T1596.005 Scan Databases y T1596.003 Digital Certificates). Su punto fuerte frente a Shodan es el pivote por certificados, que destapa servidores de una misma infraestructura aunque estén repartidos por IPs distintas.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Los analistas de threat intel lo usan para encontrar servidores C2 de Cobalt Strike o Sliver buscando certificados autofirmados con valores por defecto, y para mapear la infraestructura de un actor a partir de un único IOC. El certificado autofirmado por defecto de Cobalt Strike (número de serie 146473198) es el ejemplo clásico de pivote, porque los operadores que no lo cambian quedan expuestos en estas búsquedas.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Consultar Censys es pasivo, no toca la red del objetivo, pero el escaneo previo de Censys sí llega a tus IPs. Sus escáneres salen de rangos publicados y se identifican con el user-agent <code>CensysInspect</code>, lo que permite separar ese ruido conocido del escaneo dirigido de un actor; un servicio recién expuesto que empieza a recibir esas conexiones ya está indexado. Lo útil es mirarte desde fuera con la misma herramienta y saber qué ve un atacante de tu organización.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Revisa periódicamente tus rangos y certificados en Censys, retira servicios que no deban estar expuestos y no reutilices certificados entre entornos de pruebas y producción.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Hacer desde K contra L la misma recogida de servicios y certificados TLS que Censys hace sobre internet, ver en L las huellas y comprobar después en Censys Platform qué expone tu propia IP pública.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento busca en escaneos de todo internet equipos con una tecnología o un certificado concreto para encontrar víctimas de un fallo nuevo, y pivota por certificados para mapear infraestructura. Consultar Censys no deja rastro en la víctima; quien sí lo deja es el escáner que recogió los certificados, con conexiones TLS breves a muchos puertos.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>40 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un nginx con HTTPS y un certificado autofirmado cuyo nombre común y organización sean fáciles de reconocer, y activa el registro de <code>ufw</code>.</span></li><li><span>Desde K lanza con <code>nmap</code> una detección de versiones y su script de certificados TLS contra L, el mismo dato que Censys guarda de cada IP.</span></li><li><span>En L revisa el log de ufw y el de acceso de nginx para ver las conexiones breves desde la IP de K y los handshakes sin petición HTTP completa.</span></li><li><span>Crea una cuenta gratuita en Censys Platform y busca la IP pública de tu casa o de un servidor tuyo, nunca de terceros, y compara servicios y certificados con lo obtenido en el laboratorio.</span></li><li><span>Busca en Censys certificados con el nombre de tu organización o dominio para ver qué infraestructura tuya revelan.</span></li><li><span>Cierra o restringe lo que no debería estar expuesto.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En L las conexiones TLS de K a varios puertos registradas por ufw y nginx y, en Censys, la ficha de tu IP con sus servicios y certificados; idealmente nada que no esperes.</p><p><strong>Cómo limpiar.</strong> Para el contenedor de L y desactiva el registro de ufw si no lo usas; en Censys no hay nada que limpiar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Shodan ofrece lo mismo desde el navegador.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://platform.censys.io/home" target="_blank" rel="noopener">Censys Platform — búsqueda (sustituye a search.censys.io)</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1596/" target="_blank" rel="noopener">MITRE ATT&amp;CK — T1596 Search Open Technical Databases</a></li>
                <li><a href="https://censys.com/blog/legacy-search-deprecation/" target="_blank" rel="noopener">Censys — retirada de Legacy Search en septiembre de 2026</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-crtsh" data-price="free" data-cat="osint" data-added="2026-10-14" data-year="0">
          <summary>
            <div class="case-head-main">
              <p class="case-name">crt.sh</p>
              <p class="case-summary">Consulta los registros públicos de Certificate Transparency y saca subdominios que nadie pensaba publicar.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1596.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Buscador web gratuito, mantenido por Sectigo, sobre los registros de Certificate Transparency. Desde que los navegadores exigen que cada certificado TLS público quede registrado, esos registros son un inventario casi completo de los nombres que una organización ha protegido con TLS. Es un servicio gratuito sin garantía de disponibilidad y con caídas o lentitud frecuentes en consultas grandes, así que conviene tener alternativas como la API de Cert Spotter de SSLMate o la búsqueda de certificados de Censys.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cada vez que una CA emite un certificado lo publica en registros CT append-only. crt.sh indexa esos registros y permite buscar por dominio con comodín (<code>%.ejemplo.com</code>), devolviendo todos los nombres que han aparecido en certificados, incluidos entornos de pruebas, VPN o paneles internos expuestos (T1596.003 Digital Certificates). También admite salida JSON para automatizarlo.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Es la primera fuente de subdominios en casi cualquier reconocimiento de bug bounty y de pentest externo, porque no depende de fuerza bruta y revela nombres como vpn, dev, staging o jira que luego se cruzan con Shodan o Censys.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>No genera tráfico hacia ti. La defensa es monitorizar tú los registros CT de tus dominios (crt.sh, Cert Spotter o servicios de alertas) para detectar certificados emitidos sin tu permiso, que pueden indicar phishing o una cuenta de DNS comprometida. Hipótesis concretas, un certificado para un nombre parecido a tu marca (typosquatting) o emitido por una CA que no figura en tu registro CAA; los kits de phishing que obtienen certificados gratuitos aparecen en CT a menudo horas antes de que empiece la campaña, lo que da margen para bloquear el dominio.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Asume que cualquier nombre con certificado público es conocido. Usa certificados comodín o CA internas para servicios internos y no expongas entornos de pruebas a internet.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Ver desde K cómo los certificados de los servicios de L revelan nombres internos, como hace un atacante con los registros CT, y después buscar en crt.sh los certificados de tu propio dominio para detectar nombres expuestos o CA no autorizadas.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento consulta los registros de transparencia de certificados para sacar subdominios sin tocar a la víctima (T1596.003), y completa la lista leyendo los nombres alternativos (SAN) de los certificados que encuentra al conectar. Consultar CT no deja rastro; la conexión para leer el certificado sí.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>30 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un nginx con un certificado autofirmado cuyos nombres alternativos incluyan varios nombres internos inventados, como vpn, jira o staging de un dominio de laboratorio.</span></li><li><span>Desde K lee el certificado de L con el script de certificados de <code>nmap</code> o con <code>openssl</code> y apunta los nombres que revela.</span></li><li><span>En L revisa el log de nginx y el de <code>ufw</code> para ver la conexión TLS de K sin petición HTTP posterior.</span></li><li><span>Busca en crt.sh tu propio dominio con comodín y revisa nombres y CA emisoras.</span></li><li><span>Apunta subdominios que no deberían ser públicos y comprueba si alguna CA no es la que usas.</span></li><li><span>Configura un registro CAA en tu DNS para limitar las CA que pueden emitir para tu dominio.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Los nombres internos inventados leídos desde K en el certificado de L, la conexión de K en los logs de L y, en crt.sh, la lista de certificados de tu dominio con nombres y emisores; si aparece una CA que no usas, investígalo.</p><p><strong>Cómo limpiar.</strong> Para el contenedor de L; en crt.sh no hay nada que limpiar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web de crt.sh o la de Cert Spotter.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://crt.sh/" target="_blank" rel="noopener">crt.sh</a></li>
                <li><a href="https://certificate.transparency.dev/howctworks/" target="_blank" rel="noopener">Certificate Transparency — cómo funciona</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-dnsdumpster" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="2011">
          <summary>
            <span class="case-year mono">2011</span>
            <div class="case-head-main">
              <p class="case-name">DNSDumpster</p>
              <p class="case-summary">Mapa gratuito de los registros DNS y hosts de un dominio, en un solo clic.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1596.001</span>
                <span class="tag tag-attck">T1590.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta web gratuita de HackerTarget, lanzada en 2011, que reúne en un informe los registros DNS, los servidores de correo, los hosts conocidos y un grafo visual de la infraestructura de un dominio.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Combina datos de DNS pasivo, resolución directa y fuentes públicas para listar registros A, MX, TXT y NS, los subdominios conocidos y el proveedor o ASN que aloja cada IP (T1596.001 DNS/Passive DNS y T1590.002 DNS). Los registros TXT suelen delatar los servicios SaaS que usa la organización por sus verificaciones de dominio.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Paso rápido de reconocimiento inicial en ejercicios de pentest externo, en evaluaciones de superficie de ataque y en la investigación de dominios de phishing que imitan a una marca.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Pasivo para el objetivo. Desde dentro, conviene revisar qué revelan tus propios registros TXT y si hay subdominios que apuntan a servicios ya dados de baja (riesgo de subdomain takeover). Hipótesis de caza en tus propios DNS, intentos de transferencia de zona (AXFR) contra los servidores autoritativos, visibles en sus logs de consultas y transferencias denegadas, y ráfagas de consultas TXT, MX y NS para el mismo dominio desde un origen externo. Para el takeover, busca CNAME que apunten a servicios cloud ya eliminados (por ejemplo una web de Azure, un bucket S3 o una página de GitHub Pages que devuelve error de recurso inexistente).</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Limpia registros DNS obsoletos, especialmente CNAME a servicios cloud eliminados, y evita que los nombres de host revelen información interna.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Montar en L un DNS de laboratorio con una zona realista, reconocerla desde K como haría DNSDumpster incluido un intento de transferencia de zona, ver las huellas en los logs de L y después revisar tu dominio real en la web.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento lista registros A, MX, TXT y NS, subdominios y quién aloja cada IP (T1590.002). Los TXT revelan proveedores de correo y servicios SaaS por sus verificaciones de dominio, y si el servidor permite AXFR obtiene la zona entera de una vez.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un servidor <code>BIND</code> con una zona de laboratorio que tenga registros MX, varios TXT de verificación inventados, un CNAME a un nombre inexistente y el registro de consultas activado.</span></li><li><span>Deja la transferencia de zona abierta a propósito para la red labnet.</span></li><li><span>Desde K consulta los registros con <code>dig</code> y lanza <code>dnsrecon</code> contra la zona, incluido un intento de AXFR.</span></li><li><span>En L revisa el log de BIND para ver las consultas de K y la transferencia completada.</span></li><li><span>Cierra la transferencia a K, repite el intento y comprueba que ahora queda registrada como denegada.</span></li><li><span>Busca en DNSDumpster un dominio tuyo o con permiso, lee sus TXT y comprueba SPF, DKIM y DMARC.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de BIND las consultas desde la IP de K, la transferencia de zona primero permitida y después denegada y, en DNSDumpster, el mapa de tu dominio con sus subdominios y registros TXT.</p><p><strong>Cómo limpiar.</strong> Para el contenedor de BIND en L; en DNSDumpster no hay nada que limpiar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web de DNSDumpster.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://dnsdumpster.com/" target="_blank" rel="noopener">DNSDumpster</a></li>
                <li><a href="https://hackertarget.com/dnsdumpster-com-launched-for-osint-recon" target="_blank" rel="noopener">HackerTarget — lanzamiento de DNSDumpster (2011)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-securitytrails" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="0">
          <summary>
            <div class="case-head-main">
              <p class="case-name">SecurityTrails</p>
              <p class="case-summary">Histórico de DNS y WHOIS para ver cómo ha cambiado la infraestructura de un dominio con el tiempo.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1596.001</span>
                <span class="tag tag-attck">T1596.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Servicio de inteligencia de DNS, hoy parte de Recorded Future (compra anunciada en enero de 2022 por unos 65 millones de dólares), con un plan gratuito limitado y API. Su valor diferencial es el histórico, es decir, a qué IPs ha apuntado un dominio en el pasado y quién lo tenía registrado.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Mantiene una base de datos de DNS pasivo y WHOIS histórico (T1596.001 y T1596.002) que permite ver resoluciones antiguas, subdominios, dominios alojados en la misma IP y dominios registrados con el mismo correo u organización.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Muy usado para descubrir el servidor de origen real de una web protegida tras Cloudflare (mirando a qué IP apuntaba antes de activarlo) y para pivotar entre dominios de una misma campaña de phishing registrados por el mismo actor.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Pasivo para el objetivo. Para un defensor sirve para enriquecer IOCs de red durante una caza, viendo qué otros dominios han compartido IP con uno sospechoso. Hipótesis concretas, una IP de tus logs de firewall o proxy que ha alojado dominios recién registrados o nombres que imitan marcas apunta a infraestructura de phishing; y, si tu web está tras un CDN, peticiones que llegan al servidor de origen desde IPs que no son del proveedor indican que alguien encontró la IP real, probablemente en un histórico de DNS como este.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Si proteges un servidor tras un CDN o WAF, cambia su IP al hacerlo y bloquea el acceso directo que no venga del proveedor, porque la IP antigua sigue en los históricos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Simular en L una web tras un proxy que hace de CDN, atacar desde K el servidor de origen directamente usando su IP antigua, como haría quien la saca del histórico de DNS, y ver en L la diferencia entre el tráfico legítimo y el directo.</p><p><strong>Qué hace el atacante.</strong> Consulta resoluciones antiguas del dominio para encontrar la IP real detrás de un CDN o WAF y ataca el origen directamente, saltándose sus protecciones. El histórico no deja rastro en la víctima, pero el acceso directo al origen sí, porque llega sin pasar por el proveedor.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un nginx de origen y delante otro contenedor que haga de proxy inverso, simulando el CDN, ambos con log de acceso.</span></li><li><span>Anota la IP y el puerto del origen como si fuera la resolución antigua que guarda el histórico de DNS.</span></li><li><span>Desde K navega primero a través del proxy y después ataca el origen directamente con la cabecera Host del sitio.</span></li><li><span>En L compara el log del origen y busca peticiones cuya IP de origen no es la del proxy.</span></li><li><span>Restringe el origen para que solo acepte al proxy y comprueba que el acceso directo de K falla.</span></li><li><span>Crea una cuenta gratuita en SecurityTrails y revisa el historial de IPs y los subdominios de un dominio tuyo o de un caso de este dossier.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log del origen las peticiones directas desde la IP de K frente a las que llegan desde el proxy y, en SecurityTrails, el historial de resoluciones con las IPs antiguas de tu dominio.</p><p><strong>Cómo limpiar.</strong> Para los contenedores de L; en SecurityTrails no hay nada que limpiar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La web de SecurityTrails con cuenta gratuita.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://securitytrails.com/" target="_blank" rel="noopener">SecurityTrails</a></li>
                <li><a href="https://www.securityweek.com/recorded-future-acquires-securitytrails-65m-deal/" target="_blank" rel="noopener">SecurityWeek — Recorded Future compra SecurityTrails (2022)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-amass" data-price="free" data-cat="osint" data-added="2026-10-14" data-year="2018">
          <summary>
            <span class="case-year mono">2018</span>
            <div class="case-head-main">
              <p class="case-name">OWASP Amass</p>
              <p class="case-summary">El enumerador de subdominios de referencia, que combina decenas de fuentes y técnicas activas y pasivas.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1590.002</span>
                <span class="tag tag-attck">T1596</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Proyecto open source de OWASP para mapear la superficie de ataque externa de una organización. Es la herramienta de enumeración de subdominios más citada en pentest externo y bug bounty.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>En modo pasivo consulta decenas de fuentes (registros CT, DNS pasivo, buscadores, archivos web) y en modo activo añade resolución, fuerza bruta de nombres, transferencias de zona y alteraciones de nombres conocidos (T1590.002 DNS y T1596). Guarda los resultados en una base de datos de grafo para comparar ejecuciones y ver qué ha aparecido nuevo. Desde la v4 esa base es su asset database (librería <code>asset-db</code>), que almacena cada activo una sola vez como entidad del Open Asset Model con sus relaciones, sobre SQLite por defecto o PostgreSQL y Neo4j para uso intensivo. La rama actual es la v5.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Pieza central de muchos programas de attack surface management caseros, que lo ejecutan a diario y alertan cuando aparece un subdominio nuevo.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>El modo pasivo no toca tu red. El activo sí deja rastro, como ráfagas de consultas DNS a tus servidores autoritativos con nombres inexistentes, visible en los logs de DNS. Hipótesis de caza, en los logs de tus autoritativos o en el dns.log de Zeek, ráfagas de NXDOMAIN desde un mismo resolutor con nombres de diccionario (dev1, vpn-old, test-api) en pocos minutos, intentos de AXFR y, poco después, conexiones TLS a los subdominios que sí existían.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Ejecútalo tú de forma periódica sobre tus dominios y compara resultados, y aplica el mismo control de subdominios abandonados que con DNSDumpster.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Enumerar desde K con Amass en modo activo una zona DNS de laboratorio servida en L y ver en los logs de L la ráfaga de consultas y NXDOMAIN que delata la fuerza bruta de nombres.</p><p><strong>Qué hace el atacante.</strong> Busca todos los subdominios de la víctima, primero en fuentes pasivas y después con fuerza bruta de nombres, alteraciones y transferencia de zona (T1590.002). La parte activa deja muchas consultas a nombres inexistentes en poco tiempo.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un servidor <code>BIND</code> con una zona de laboratorio que tenga una docena de subdominios con nombres realistas y el registro de consultas activado.</span></li><li><span>En K configura Amass para usar L como único resolutor, porque en labnet las fuentes pasivas de internet no responden.</span></li><li><span>Lanza desde K una enumeración activa con fuerza bruta de nombres contra la zona de laboratorio.</span></li><li><span>Revisa en K los subdominios encontrados y su grafo en la base de datos de Amass.</span></li><li><span>En L cuenta en el log de BIND las consultas por segundo desde la IP de K y la proporción de NXDOMAIN.</span></li><li><span>Repite la enumeración y comprueba que Amass marca solo lo nuevo frente a la ejecución anterior.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de BIND cientos de consultas desde la IP de K en pocos minutos, casi todas con respuesta NXDOMAIN, y en Amass la lista de subdominios reales de la zona.</p><p><strong>Cómo limpiar.</strong> Para el contenedor de BIND en L y borra la base de datos de Amass en K si no la necesitas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web de DNSDumpster da una primera lista pasiva de subdominios de un dominio tuyo.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://owasp.org/www-project-amass/" target="_blank" rel="noopener">OWASP Amass</a></li>
                <li><a href="https://github.com/owasp-amass/amass" target="_blank" rel="noopener">OWASP Amass en GitHub</a></li>
                <li><a href="https://owasp-amass.github.io/docs/asset_db" target="_blank" rel="noopener">OWASP Amass — Asset Database</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-wappalyzer" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="2009">
          <summary>
            <span class="case-year mono">2009</span>
            <div class="case-head-main">
              <p class="case-name">Wappalyzer</p>
              <p class="case-summary">Identifica qué tecnologías usa una web, desde el CMS hasta la versión del framework, para cruzarlas con CVEs.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1592.002</span>
                <span class="tag tag-attck">T1594</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Extensión de navegador y servicio que detecta la pila tecnológica de una web (CMS, frameworks, servidores, analítica, librerías JavaScript). BuiltWith, que también recomiendan en los foros, cubre lo mismo con más histórico. En agosto de 2023 su repositorio de firmas, hasta entonces open source, pasó a privado; la comunidad mantiene esas firmas en forks abiertos como webappanalyzer de Enthec, que reutilizan otras herramientas de reconocimiento.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Compara cabeceras HTTP, cookies, HTML, scripts y metadatos con una base de firmas de miles de tecnologías y muestra producto y, cuando puede, versión (T1592.002 Software y T1594 Search Victim-Owned Websites).</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Paso típico tras enumerar subdominios para decidir dónde mirar primero, por ejemplo un portal con una versión vulnerable de un CMS o de un appliance que acaba de entrar en el KEV de CISA.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Pasivo, son peticiones normales de navegación. Desde dentro, sirve para auditar qué versiones exponen tus propias webs. Sus equivalentes activos (<code>whatweb</code>, la detección de tecnologías de <code>nuclei</code> o de <code>httpx</code>) sí dejan rastro, ráfagas de peticiones a rutas de fingerprinting como readme.html, /wp-json/ o ficheros de versión, con user-agents por defecto. Hipótesis en los logs del proxy inverso o del WAF, un mismo origen que pide en pocos segundos rutas típicas de varios CMS distintos y recibe muchos 404.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Oculta banners y cabeceras de versión (Server, X-Powered-By) y, sobre todo, parchea, porque ocultar la versión no elimina la vulnerabilidad.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Identificar desde K la tecnología y la versión de una web vulnerable de práctica en L, primero con Wappalyzer de forma pasiva y después con una herramienta activa, y comparar en el log de L las huellas de cada una.</p><p><strong>Qué hace el atacante.</strong> Tras enumerar subdominios identifica CMS, frameworks y versiones de cada web (T1592.002 y T1594) para elegir dónde atacar, por ejemplo una versión antigua con un CVE conocido. La identificación pasiva se confunde con una visita normal; la activa deja ráfagas de peticiones a rutas de fingerprinting.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>40 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un WordPress de una versión antigua y una aplicación de práctica como DVWA, con log de acceso.</span></li><li><span>En K instala la extensión de Wappalyzer en Firefox y navega por las dos webs de L anotando lo que detecta.</span></li><li><span>Desde K lanza <code>whatweb</code> en modo agresivo contra las mismas webs.</span></li><li><span>En L compara en el log de acceso las peticiones de la navegación con las de whatweb, fijándote en rutas, códigos 404 y user-agent.</span></li><li><span>Cruza la versión de WordPress detectada con el catálogo KEV de CISA o con el Libro de CVEs.</span></li><li><span>Oculta en L las cabeceras de versión y repite para ver qué sigue delatando la tecnología.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de L unas pocas peticiones normales durante la navegación frente a una ráfaga de peticiones de whatweb a rutas de fingerprinting con su user-agent por defecto y varios 404.</p><p><strong>Cómo limpiar.</strong> Para los contenedores de L y quita la extensión si no la usas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La versión web de Wappalyzer o BuiltWith con un dominio tuyo.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.wappalyzer.com/" target="_blank" rel="noopener">Wappalyzer</a></li>
                <li><a href="https://builtwith.com/" target="_blank" rel="noopener">BuiltWith</a></li>
                <li><a href="https://github.com/enthec/webappanalyzer" target="_blank" rel="noopener">Enthec — webappanalyzer, fork abierto de las firmas de Wappalyzer</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-wayback" data-price="free" data-cat="osint" data-added="2026-10-14" data-year="2001">
          <summary>
            <span class="case-year mono">2001</span>
            <div class="case-head-main">
              <p class="case-name">Wayback Machine</p>
              <p class="case-summary">El archivo histórico de la web, donde siguen vivas páginas, ficheros y rutas que ya se borraron.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1593</span>
                <span class="tag tag-attck">T1594</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Archivo de páginas web de Internet Archive, abierto al público en 2001. Guarda copias de una misma URL a lo largo de los años y es una de las fuentes OSINT más infravaloradas. También es un caso de estudio propio. En octubre de 2024 Internet Archive sufrió una brecha que expuso unos 31 millones de cuentas de usuario, un defacement con JavaScript y varios DDoS (SN_BlackMeta reivindicó los DDoS, no la brecha); según la información publicada después, el acceso partió de un token de autenticación expuesto en un fichero de configuración de GitLab.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Además de navegar versiones antiguas, su API CDX lista todas las URLs archivadas de un dominio, lo que destapa rutas antiguas, ficheros de configuración, documentos y endpoints de API que siguen existiendo aunque ya no estén enlazados (T1593 y T1594). Herramientas como <code>waybackurls</code> o <code>gau</code> automatizan esa consulta y suelen ser el primer paso de los flujos de bug bounty, combinadas después con fuzzers de contenido como <code>ffuf</code> para ver qué rutas siguen respondiendo.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En bug bounty es habitual encontrar así endpoints olvidados o parámetros antiguos vulnerables. En investigaciones sirve para recuperar contenido que un actor borró de su web. En threat intelligence también sirve para fechar cuándo apareció una página de phishing o la web de un grupo de ransomware y qué mostraba antes de cambiarla.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Pasivo para ti. Revisa qué URLs de tu dominio están archivadas y si alguna expone ficheros sensibles que aún respondan. Hipótesis de caza, quien ya tiene la lista de URLs archivadas pide en poco tiempo muchas rutas antiguas que no están enlazadas desde ninguna página. En los logs del servidor web o del WAF se ve como una ráfaga de 404 con algún 200 sobre rutas legacy (copias <code>.bak</code>, <code>.env</code>, paneles antiguos, versiones viejas de la API) desde una misma IP o user-agent y sin visita previa a la portada. Cruza esas rutas con la salida de la API CDX de tu dominio; si coinciden, el atacante trabajó con el archivo.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Retira de verdad lo que ya no se usa (no basta con quitar el enlace) y evita publicar documentos internos, aunque sea temporalmente. Si algo sensible quedó archivado, Internet Archive atiende peticiones de exclusión del propietario del dominio, pero da por hecho que alguien ya lo copió y rota cualquier secreto que apareciera. Si tenías cuenta en archive.org, cambia la contraseña tras la brecha de 2024.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Reconstruir desde K las rutas antiguas de una web de L como hace un atacante con el archivo de Internet, ver en los logs de L la ráfaga de peticiones a rutas olvidadas y, por último, revisar con la Wayback Machine tu propio dominio.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento descarga la lista de URLs archivadas de un dominio sin tocarlo (T1593) y después la lanza contra la web real para ver qué rutas antiguas siguen vivas (T1594). La primera parte no deja rastro en la víctima, la segunda sí, una ráfaga de peticiones a rutas no enlazadas con muchos 404 y algún 200.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un nginx con una web sencilla y deja a propósito rutas antiguas sin enlazar, como una copia <code>.bak</code>, un <code>.env</code> inventado y una <code>/api/v1/</code> vieja.</span></li><li><span>Prepara en K una lista de URLs como la que daría el archivo para ese sitio, mezclando rutas que existen y otras ya retiradas; para ver el formato real, saca antes con <code>waybackurls</code> o <code>gau</code> la lista de un dominio tuyo.</span></li><li><span>Desde K lanza esa lista contra la web de L con un fuzzer de contenido como <code>ffuf</code> y apunta qué rutas responden con 200.</span></li><li><span>En L revisa el access log de nginx y busca la ráfaga de una misma IP con muchos 404, sin visita previa a la portada, y las rutas legacy que devolvieron 200.</span></li><li><span>Fuera de labnet, consulta en la Wayback Machine o en su API CDX las URLs archivadas de un dominio tuyo y comprueba cuáles siguen respondiendo.</span></li><li><span>Apunta qué rutas habría que retirar de verdad o proteger.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el access log de L decenas de peticiones de K en pocos segundos, casi todas 404, y algunos 200 sobre las rutas olvidadas; en tu dominio, la lista de URLs archivadas y cuáles siguen vivas.</p><p><strong>Cómo limpiar.</strong> Para y borra el contenedor de L y el fichero de resultados de K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web de la Wayback Machine, buscando tu dominio con comodín.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://web.archive.org/" target="_blank" rel="noopener">Internet Archive — Wayback Machine</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/internet-archive-hacked-data-breach-impacts-31-million-users" target="_blank" rel="noopener">BleepingComputer — Internet Archive hacked, data breach impacts 31 million users</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-spiderfoot" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="2012">
          <summary>
            <span class="case-year mono">2012</span>
            <div class="case-head-main">
              <p class="case-name">SpiderFoot</p>
              <p class="case-summary">Automatiza cientos de fuentes OSINT a la vez y correlaciona los resultados, a cambio de bastante ruido.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1596</span>
                <span class="tag tag-attck">T1589</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta open source de automatización de OSINT creada por Steve Micallef, con una versión comercial, SpiderFoot HX. Intel 471 compró SpiderFoot en noviembre de 2022 y la integró en su oferta de gestión de superficie de ataque; desde entonces spiderfoot.net redirige a Intel 471, el repositorio open source apenas recibe cambios y la comunidad mantiene forks como <code>spiderfoot-ng</code>. En los foros se valora por ahorrar horas, con el aviso de que genera mucho ruido.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>A partir de un objetivo (dominio, IP, correo, nombre de usuario) lanza más de 200 módulos que consultan fuentes públicas y APIs, y cada dato nuevo dispara otros módulos, formando una cadena de descubrimiento (T1596 y T1589). Tiene interfaz web y genera grafos y exportaciones. Viene empaquetado en Kali.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Se usa para obtener en una sola pasada una foto amplia de la exposición de una organización (dominios, correos, filtraciones, IPs, tecnologías) antes de profundizar a mano. Es habitual en ejercicios de red team y en evaluaciones de superficie de ataque externa (EASM) como primera pasada automática.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>La mayoría de módulos son pasivos. Algunos (escaneo de puertos, resolución) sí tocan la infraestructura del objetivo, así que hay que elegir qué módulos activar. Hipótesis de caza, los módulos activos dejan un patrón reconocible, una ráfaga de consultas a nombres inexistentes en tu DNS autoritativo (fuerza bruta de subdominios, con muchas respuestas NXDOMAIN), conexiones a muchos puertos desde la misma IP en el firewall y peticiones de rastreo en el servidor web. Correlaciona las tres fuentes por IP origen en una ventana de minutos; aparecer en las tres casi a la vez es firma de un framework automatizado y no de un visitante.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Úsalo sobre tu propia organización como evaluación de exposición y prioriza lo que aparezca en fuentes de filtraciones y servicios expuestos. Fíjate sobre todo en lo que la herramienta encadena desde un único dato (un correo filtrado que lleva a un alias, a otros servicios y a infraestructura), porque es la misma ruta que seguirá un atacante.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K un escaneo de SpiderFoot con módulos activos contra un dominio de laboratorio servido por L y ver después en L qué huellas deja cada tipo de módulo.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento encadena fuentes públicas (T1596, T1589) y, si activa módulos activos, resuelve nombres por fuerza bruta, escanea puertos y rastrea la web del objetivo. Lo pasivo no deja rastro en la víctima; lo activo deja consultas DNS, conexiones y peticiones HTTP concentradas en pocos minutos.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un servidor DNS BIND con una zona de laboratorio inventada y el registro de consultas activado, y un nginx con una web sencilla.</span></li><li><span>En K usa como resolvedor el DNS de L y abre la interfaz web de SpiderFoot, que viene en Kali.</span></li><li><span>Lanza un escaneo sobre el dominio de laboratorio solo con módulos de resolución DNS, fuerza bruta de subdominios, escaneo de puertos y rastreo web.</span></li><li><span>Revisa en K los datos por tipo y el grafo para ver cómo un dato llevó a otro.</span></li><li><span>En L revisa el log de consultas de BIND (ráfaga de nombres inexistentes con NXDOMAIN), el log de <code>ufw</code> (conexiones a muchos puertos) y el access log de nginx.</span></li><li><span>Ordena las tres fuentes en una línea de tiempo por IP origen y apunta cuánto duró el escaneo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Cientos de consultas NXDOMAIN de K en el log de BIND, conexiones a muchos puertos en el log del firewall y peticiones de rastreo en nginx, todo concentrado en pocos minutos desde la misma IP.</p><p><strong>Cómo limpiar.</strong> Borra el escaneo en SpiderFoot y para los contenedores de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> OSINT Framework recopila las mismas fuentes para consultarlas a mano.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/smicallef/spiderfoot" target="_blank" rel="noopener">SpiderFoot en GitHub</a></li>
                <li><a href="https://intel471.com/blog/intel-471-acquires-spiderfoot" target="_blank" rel="noopener">Intel 471 — Intel 471 acquires SpiderFoot</a></li>
                <li><a href="https://pypi.org/project/spiderfoot-ng/" target="_blank" rel="noopener">spiderfoot-ng, fork comunitario</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-theharvester" data-price="free" data-cat="osint" data-added="2026-10-14" data-year="0">
          <summary>
            <div class="case-head-main">
              <p class="case-name">theHarvester</p>
              <p class="case-summary">Recopila correos, subdominios, hosts y nombres de empleados de un dominio a partir de fuentes públicas.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1589.002</span>
                <span class="tag tag-attck">T1590.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta open source de línea de comandos creada por Christian Martorella (Edge-Security), incluida en Kali Linux. Es un clásico del reconocimiento externo citado en casi todas las listas. Hoy se mantiene en el repositorio <code>laramies/theHarvester</code> de GitHub.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Consulta buscadores, registros CT, DNS pasivo y otras fuentes con <code>-d dominio -b fuente</code> y devuelve correos, hosts, IPs y subdominios asociados (T1589.002 Email Addresses y T1590.002 DNS). Los correos revelan el formato de dirección de la organización, útil para un atacante que prepara phishing o password spraying.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Primer paso típico de un pentest externo o de un ejercicio de phishing autorizado para conocer el formato de correo y la superficie expuesta. Su lógica, deducir el formato de correo y la lista de empleados a partir de fuentes públicas, es el primer paso que describen los informes de campañas de password spraying contra servicios en la nube y de spear phishing, que empiezan por recopilar direcciones válidas.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Mayoritariamente pasivo. Si se activa la resolución DNS o la fuerza bruta, deja consultas en tus servidores DNS. Hipótesis de caza, si alguien activa la fuerza bruta de subdominios, tu DNS autoritativo registra desde un mismo resolvedor cientos de nombres inexistentes en orden de diccionario (NXDOMAIN) en pocos minutos. La parte pasiva no se ve, pero sí lo que viene después, así que vigila en los días siguientes intentos de inicio de sesión fallidos contra muchas cuentas que siguen el formato de correo publicado (Event ID 4625 y 4771 en el controlador de dominio, registros de inicio de sesión del IdP en la nube) con pocos intentos por cuenta.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Asume que el formato de correo es público y protege con MFA resistente a phishing y bloqueo inteligente frente a password spraying.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar theHarvester desde K contra un dominio de laboratorio servido por L con la fuerza bruta de DNS activada y ver en L la ráfaga de consultas de la parte activa; después repetirlo en modo pasivo sobre tu propio dominio.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento recoge correos, subdominios e IPs de buscadores y registros públicos (T1589.002, T1590.002). Con los correos deduce el formato de dirección y prepara phishing o password spraying. La parte pasiva no se ve; la fuerza bruta de subdominios llena el log del DNS de la víctima de nombres que no existen.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>30 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un BIND con una zona de laboratorio inventada con unos pocos subdominios (vpn, mail, dev) y el registro de consultas activado.</span></li><li><span>Desde K lanza theHarvester contra ese dominio usando como resolvedor el DNS de L y con la fuerza bruta de subdominios activada.</span></li><li><span>Revisa en K qué subdominios encontró y cuáles salieron solo por diccionario.</span></li><li><span>En L revisa el log de consultas de BIND, cuenta las respuestas NXDOMAIN por IP origen y mira el orden de los nombres pedidos.</span></li><li><span>Fuera de labnet, usa theHarvester en modo pasivo con fuentes como crt.sh sobre un dominio tuyo y busca los correos encontrados en Have I Been Pwned.</span></li><li><span>Escribe qué deberías quitar o vigilar.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de BIND de L cientos de consultas de K en orden de diccionario, casi todas NXDOMAIN, y unas pocas que aciertan con los subdominios reales; en el modo pasivo, la lista de subdominios y correos públicos de tu dominio y si alguno aparece en filtraciones.</p><p><strong>Cómo limpiar.</strong> Para el contenedor de L; en el modo pasivo no hay nada que limpiar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> crt.sh y Have I Been Pwned sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.kali.org/tools/theharvester/" target="_blank" rel="noopener">theHarvester — Kali Linux tools</a></li>
                <li><a href="https://github.com/laramies/theHarvester" target="_blank" rel="noopener">theHarvester en GitHub</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-maltego" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="2008">
          <summary>
            <span class="case-year mono">2008</span>
            <div class="case-head-main">
              <p class="case-name">Maltego (Community Edition)</p>
              <p class="case-summary">El clásico del OSINT visual, que convierte entidades y relaciones en grafos que se pueden investigar a golpe de clic.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1596</span>
                <span class="tag tag-attck">T1589</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Plataforma de análisis de enlaces de Maltego Technologies (antes Paterva). Tiene una edición gratuita limitada para uso no comercial. En los foros es un clásico, pero para la mayoría de casos se considera excesivo frente a herramientas más ligeras. Hoy el cliente se llama Maltego Graph y la edición gratuita es Maltego Graph Community Edition (CE), que exige registro, limita los resultados por transform y no permite uso comercial; el resto son planes de pago (Professional y Organization).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Se trabaja con entidades (dominio, IP, persona, correo, organización) sobre las que se ejecutan transforms, consultas a fuentes que devuelven entidades relacionadas y las dibujan en un grafo. Los transforms de terceros (VirusTotal, Shodan, AbuseIPDB) amplían las fuentes. El cliente está en los repositorios de Kali.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Estándar en equipos de threat intelligence y en investigaciones periodísticas para mapear infraestructura de campañas o relaciones entre organizaciones.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Herramienta de análisis, no de ataque. Sirve para documentar visualmente la infraestructura de un actor durante una caza. Para el defensor el valor está en pivotar desde un IOC (dominio, IP, hash, certificado) hacia infraestructura hermana, otros dominios en la misma IP, con el mismo registrante o con el mismo certificado. Hipótesis típica, si dos dominios de phishing comparten servidor de nombres, IP y fecha de registro con un tercero aún sin usar, ese tercero es candidato a bloqueo preventivo. Quien lo usa contra ti apenas deja huella, porque los transforms consultan fuentes externas, salvo la enumeración DNS y web que alimenta el grafo y acaba tocando tus servidores.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Ten en cuenta los límites de la edición gratuita (resultados por transform) y no cargues datos sensibles de clientes en servicios de terceros.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Hacer desde K el reconocimiento DNS de un dominio de laboratorio servido por L, cargar el resultado en Maltego para dibujar la infraestructura como haría un atacante y ver en L qué parte de ese trabajo dejó huella.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento relaciona dominios, IPs, personas y correos en un grafo para decidir por dónde entrar (T1596, T1589). Los transforms contra fuentes externas no tocan a la víctima, pero la enumeración DNS y web que alimenta el grafo sí. El defensor usa el mismo grafo para ver qué infraestructura comparte una campaña.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un BIND con una zona de laboratorio inventada (varios subdominios y registros MX y TXT) y el registro de consultas activado.</span></li><li><span>Desde K enumera esa zona con <code>dnsrecon</code> o <code>dnsenum</code>, incluido un intento de transferencia de zona, y guarda el resultado en CSV.</span></li><li><span>Abre Maltego CE en K con cuenta gratuita, importa el CSV como entidades de dominio, host e IP y dibuja las relaciones.</span></li><li><span>Fuera de labnet, añade al grafo un dominio de un caso de este dossier y expande con transforms gratuitos de DNS e IP hasta encontrar dominios hermanos.</span></li><li><span>En L revisa el log de BIND y localiza la petición de transferencia de zona (AXFR) y la ráfaga de consultas de K.</span></li><li><span>Exporta el grafo como imagen y apunta qué nodo compartido delata la infraestructura.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de BIND de L la petición AXFR de K (aceptada o denegada según tu configuración) y las consultas de enumeración; en Maltego un grafo con el dominio de laboratorio, sus hosts e IPs, y otro con el dominio del caso y sus dominios hermanos.</p><p><strong>Cómo limpiar.</strong> Para el contenedor de L y borra los grafos si no los necesitas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Las fuentes de DNS pasivo de los otros casos de esta sección.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.maltego.com/" target="_blank" rel="noopener">Maltego</a></li>
                <li><a href="https://support.maltego.com/en/support/solutions/articles/15000018947-what-is-maltego-graph-community-edition-ce-" target="_blank" rel="noopener">Maltego — What is Maltego Graph Community Edition (CE)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-reconng" data-price="free" data-cat="osint" data-added="2026-10-14" data-year="0">
          <summary>
            <div class="case-head-main">
              <p class="case-name">Recon-ng</p>
              <p class="case-summary">Framework modular de reconocimiento por consola, con un estilo parecido a Metasploit.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1596</span>
                <span class="tag tag-attck">T1589</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Framework open source en Python creado por Tim Tomes para automatizar el reconocimiento web y de organizaciones desde la línea de comandos. Va por la versión 5, que reescribió la herramienta e introdujo el marketplace de módulos, y viene en Kali.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Funciona con espacios de trabajo y módulos que se instalan desde un marketplace (dominios, contactos, credenciales filtradas, geolocalización) y que guardan todo en una base de datos común, de modo que la salida de un módulo alimenta al siguiente.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Usado en pentests externos para dejar el reconocimiento documentado y reproducible, en lugar de consultas sueltas en el navegador. Su base de datos común deja trazabilidad de qué fuente aportó cada host o contacto, algo útil en un informe de pentest o de red team, y es material habitual de formaciones de OSINT.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Pasivo en la mayoría de módulos. Igual que con SpiderFoot, revisa qué módulos hacen peticiones directas al objetivo. Los módulos de fuerza bruta de hosts y de resolución consultan tu DNS desde el resolvedor del atacante y dejan en tu DNS autoritativo una ráfaga de nombres inexistentes, igual que theHarvester o SpiderFoot. Hipótesis de caza, una misma IP o resolvedor con decenas de NXDOMAIN por minuto contra tu zona, seguida días después de conexiones a los pocos subdominios que sí existían.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Muchos módulos necesitan claves de API de terceros. Guárdalas con cuidado y respeta las condiciones de uso de cada fuente.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Organizar desde K con Recon-ng el reconocimiento de un dominio de laboratorio servido por L, mezclando un módulo pasivo y uno de fuerza bruta de hosts, y ver en L qué huellas deja cada uno.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento guarda en una base común dominios, hosts, contactos y credenciales filtradas, y cada módulo usa la salida de otro (T1596, T1589). Los módulos que consultan fuentes externas no tocan a la víctima; los de fuerza bruta y resolución sí.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>30 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un BIND con una zona de laboratorio inventada y el registro de consultas activado.</span></li><li><span>En K abre Recon-ng, crea un espacio de trabajo e instala del marketplace un módulo de fuerza bruta de hosts y otro de resolución.</span></li><li><span>Usa como resolvedor el DNS de L, lanza la fuerza bruta contra el dominio de laboratorio y resuelve los hosts encontrados.</span></li><li><span>Revisa la tabla de hosts y exporta un informe.</span></li><li><span>En L revisa el log de consultas de BIND, cuenta las NXDOMAIN por IP origen y compáralo con lo que Recon-ng guardó en su tabla.</span></li><li><span>Fuera de labnet, repite con un módulo pasivo de subdominios por crt.sh sobre un dominio tuyo y comprueba que no genera consultas a tu DNS.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de BIND de L la ráfaga de consultas de K en orden de diccionario y, en la tabla de hosts de Recon-ng, solo los subdominios que existían.</p><p><strong>Cómo limpiar.</strong> Borra el espacio de trabajo y para el contenedor de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> crt.sh da los mismos subdominios desde el navegador.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/lanmaster53/recon-ng" target="_blank" rel="noopener">Recon-ng en GitHub</a></li>
                <li><a href="https://www.kali.org/tools/recon-ng/" target="_blank" rel="noopener">recon-ng — Kali Linux tools</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-urlscan" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">URLScan.io</p>
              <p class="case-summary">Analiza una URL en un navegador aislado y te enseña qué carga, a dónde conecta y cómo se ve, sin visitarla tú.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1566.002</span>
                <span class="tag tag-attck">T1583.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Servicio gratuito (con planes de pago) que visita una URL desde un navegador automatizado y guarda captura, peticiones, dominios contactados, certificados y tecnologías. Imprescindible para analizar phishing.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Al enviar una URL la carga en un navegador real, registra todas las peticiones y redirecciones y genera un informe público o privado. Su buscador permite encontrar otras páginas con el mismo hash de recurso, el mismo favicon o la misma IP, lo que destapa kits de phishing (T1566.002 Spearphishing Link) y la infraestructura que los aloja (T1583.001 Domains).</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Uso diario en SOC para revisar enlaces reportados por usuarios y para encontrar todas las copias de un mismo kit de phishing que imita a una marca. También es un caso de estudio de fuga propia. En noviembre de 2022 Positive Security mostró que herramientas de seguridad y SOAR que enviaban automáticamente los enlaces de los correos como escaneos públicos habían dejado buscables en urlscan enlaces de restablecimiento de contraseña, documentos compartidos y otras URLs privadas; urlscan reforzó después sus controles de visibilidad.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es una herramienta de análisis. Úsala como paso de triage antes de bloquear un dominio y para buscar variantes de la misma campaña. Hipótesis de caza, si un dominio de phishing que te han reportado carga recursos (favicon, logo, CSS) desde tu propia web o comparte hash de página con otros escaneos, busca en urlscan por ese hash o por tu marca para encontrar el resto de la campaña antes de que llegue a tus usuarios. En los endpoints, la visita real deja Sysmon Event ID 22 (consulta DNS del navegador) y Event ID 3 (conexión), que dicen quién llegó a abrir el enlace.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Envía como escaneo privado o no listado cualquier URL que contenga datos internos o tokens, porque los escaneos públicos los ve cualquiera. Revisa también qué envían de forma automática tus propias herramientas de correo o SOAR, porque ahí estuvo el origen de la fuga de 2022.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Montar desde K una página de phishing de laboratorio que clona el login de una app de L, abrirla desde W y ver sus huellas en W; después analizar un phishing real en urlscan y pivotar por sus recursos.</p><p><strong>Qué hace el atacante.</strong> Prepara una página que imita un login legítimo y envía el enlace a la víctima (T1566.002), normalmente desde un dominio registrado para la campaña (T1583.001). Los kits reutilizan recursos, favicons y servidores, y eso permite encontrar muchas páginas del mismo operador a partir de una.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, W y L</span><span>60 min</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker una aplicación web de práctica con login, por ejemplo DVWA.</span></li><li><span>En K usa el clonador de webs de <code>SET</code> (Social-Engineer Toolkit) para copiar ese login y servirlo desde K como página de recogida de credenciales.</span></li><li><span>Desde W abre el enlace a la página de K, introduce credenciales inventadas y comprueba en K que se recogieron.</span></li><li><span>En W revisa en Sysmon el Event ID 3 con la conexión del navegador hacia K (y el Event ID 22 si usaste un nombre DNS), y en L comprueba si la página clonada pidió recursos al servidor original.</span></li><li><span>Fuera de labnet, toma una URL reciente de phishing de PhishTank o de OpenPhish y escanéala en urlscan.io como privada; revisa captura, redirecciones y recursos.</span></li><li><span>Busca en urlscan el hash de un recurso o el favicon de esa página y apunta cuántas páginas lo comparten.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En W la conexión del navegador hacia K en Sysmon y en K las credenciales inventadas; en urlscan varias páginas distintas con el mismo recurso, señal de un mismo kit.</p><p><strong>Cómo limpiar.</strong> Para SET en K y el contenedor de L, y borra las credenciales recogidas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La web de urlscan.io.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://urlscan.io/" target="_blank" rel="noopener">URLScan.io</a></li>
                <li><a href="https://positive.security/blog/urlscan-data-leaks" target="_blank" rel="noopener">Positive Security — urlscan.io data leaks</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-greynoise" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">GreyNoise</p>
              <p class="case-summary">Te dice si la IP que te está escaneando es un ataque dirigido o solo ruido de fondo de internet.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1595</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Servicio que despliega sensores por todo internet para registrar quién escanea de forma masiva. Tiene una versión Community gratuita. Su lema es reducir ruido, separar el tráfico oportunista del dirigido. La fundó Andrew Morris en 2017.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Sus sensores reciben escaneos y ataques de todo internet y clasifican cada IP como benign (buscadores, universidades o investigadores conocidos que ofrecen opt-out), malicious (al menos una etiqueta de comportamiento malicioso), suspicious (sondeo o enumeración sistemática entre lo benigno y lo malicioso) o unknown, junto con etiquetas de lo que estaba buscando, por ejemplo la explotación de un CVE concreto (T1595 Active Scanning). Aparte mantiene Business Services Intelligence (antes RIOT), un conjunto de IPs de servicios empresariales comunes para no confundir su tráfico con ataques.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Muy útil cuando sale un CVE crítico, porque muestra en horas qué IPs ya lo están explotando de forma masiva, y en el SOC para descartar alertas de escaneos que llegan a todo el mundo. En julio de 2025 publicó que, de 216 picos de actividad maliciosa observados desde septiembre de 2024 contra equipos de perímetro (VPN, firewalls, acceso remoto), cerca del 80 % fueron seguidos por un CVE nuevo en menos de seis semanas, lo que convierte esos picos en una alerta temprana.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, una IP que te ataca y que GreyNoise no ve escaneando internet es más interesante que una que lo hace con todos, porque sugiere interés específico en ti. Segunda hipótesis, un pico de escaneo o fuerza bruta contra tu VPN o firewall que coincide con un pico global en GreyNoise para ese fabricante merece revisar parches y logs de acceso aunque aún no haya CVE publicado. Fuentes de datos, logs del firewall perimetral y de la VPN enriquecidos con la API de GreyNoise en el SIEM.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Usa sus etiquetas para priorizar, no para ignorar. Ruido masivo explotando un CVE que tienes sin parchear sigue siendo urgente.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K un barrido masivo de labnet y después un ataque dirigido a un solo servicio de L, para ver en los logs de L la diferencia entre ruido y ataque; después clasificar en GreyNoise IPs reales de un log tuyo o de un dataset público.</p><p><strong>Qué hace el atacante.</strong> Un escáner oportunista barre rangos enteros buscando un puerto o un fallo concreto (T1595), sin interés en una víctima en particular; un atacante dirigido insiste sobre un solo servicio. Lo primero es lo que GreyNoise ve en todo internet; lo segundo casi nunca aparece en sus sensores.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>40 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L deja activos SSH y un nginx, con <code>ufw</code> registrando conexiones.</span></li><li><span>Desde K haz un barrido rápido de un solo puerto sobre toda la subred de labnet con <code>masscan</code> o <code>nmap</code>, como haría un escáner masivo.</span></li><li><span>Desde K lanza después un escaneo completo de servicios y versiones solo contra L, seguido de unos pocos intentos de login SSH con usuarios inventados.</span></li><li><span>En L revisa el log de <code>ufw</code> y <code>/var/log/auth.log</code> y separa el barrido de un puerto del escaneo profundo y de los logins fallidos.</span></li><li><span>Fuera de labnet, toma IPs de los logs de un servidor tuyo o de un dataset público de honeypot y consúltalas en GreyNoise con cuenta gratuita.</span></li><li><span>Clasifícalas en benign, malicious, suspicious y unknown, mira qué buscaban y decide cuáles merecen investigar.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En L un barrido que toca un solo puerto frente a decenas de puertos y logins fallidos contra el mismo host; en GreyNoise una tabla de IPs con su clasificación y etiquetas.</p><p><strong>Cómo limpiar.</strong> En L no hay nada que deshacer salvo rotar los logs si quieres; en GreyNoise no hay nada que limpiar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La web de GreyNoise.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.greynoise.io/" target="_blank" rel="noopener">GreyNoise</a></li>
                <li><a href="https://docs.greynoise.io/docs/understanding-greynoise-classifications" target="_blank" rel="noopener">GreyNoise Docs — Understanding GreyNoise classifications</a></li>
                <li><a href="https://www.greynoise.io/blog/greynoise-uncovers-early-warning-signals-emerging-vulnerabilities" target="_blank" rel="noopener">GreyNoise — Early warning signals for emerging vulnerabilities (2025)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-abuseipdb" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="0">
          <summary>
            <div class="case-head-main">
              <p class="case-name">AbuseIPDB</p>
              <p class="case-summary">Base de datos colaborativa de IPs denunciadas por actividad maliciosa, para enriquecer alertas en segundos.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1595</span>
                <span class="tag tag-attck">T1110</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Repositorio centralizado, gestionado por Marathon Studios, donde administradores de sistemas reportan y consultan IPs asociadas a actividad maliciosa. Tiene plan gratuito y API.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cada informe indica la IP, la categoría (fuerza bruta, escaneo de puertos, spam, explotación web) y un comentario. De ahí sale un nivel de confianza de abuso de 0 a 100 que se puede consultar a mano o automatizar desde un SIEM o un firewall (T1595 y T1110).</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Integración habitual en playbooks de SOC y en fail2ban o firewalls para enriquecer o bloquear automáticamente IPs con muchos reportes recientes. <code>fail2ban</code> incluye una acción para reportar de forma automática a AbuseIPDB las IPs que banea, y muchos SOAR consultan su API como primer paso de enriquecimiento.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Úsalo como contexto. Una IP con muchos reportes de fuerza bruta que intenta entrar en tu VPN confirma la alerta, pero la ausencia de reportes no la descarta. Hipótesis de caza, una IP con puntuación baja pero reportada por fuerza bruta solo en los últimos días que además intenta entrar en tu VPN o SSH puede ser infraestructura nueva de una campaña. Busca en tus logs otros intentos de la misma subred o ASN (Event ID 4625 en Windows, líneas Failed password en <code>/var/log/auth.log</code>, logs de la VPN).</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>No bloquees solo por puntuación sin revisar. Hay IPs compartidas (CGNAT, nubes públicas) donde un bloqueo masivo afecta a usuarios legítimos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K una fuerza bruta de SSH contra L, ver su huella en L y cómo la bloquea fail2ban, y después consultar en AbuseIPDB IPs reales de un log tuyo para ver cómo se reporta ese mismo comportamiento.</p><p><strong>Qué hace el atacante.</strong> Localiza un servicio expuesto con un escaneo (T1595) y prueba muchas contraseñas contra él (T1110). Muchos de estos ataques llegan desde IPs que otros ya han denunciado por fuerza bruta, escaneo o spam, y AbuseIPDB lo refleja con un nivel de confianza.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>30 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L activa SSH con un usuario de prueba de contraseña débil e instala <code>fail2ban</code> con su jaula de SSH.</span></li><li><span>Desde K escanea L para localizar el SSH y lanza contra él una fuerza bruta corta con <code>hydra</code> y un diccionario pequeño.</span></li><li><span>En L revisa <code>/var/log/auth.log</code> (líneas Failed password desde la IP de K) y el log de <code>fail2ban</code> con el baneo.</span></li><li><span>Lee en la documentación de AbuseIPDB qué categorías usarías para reportar esa IP (fuerza bruta, SSH, escaneo de puertos), sin reportar nada de labnet.</span></li><li><span>Fuera de labnet, busca en AbuseIPDB unas IPs de un log de SSH o web tuyo y apunta su nivel de confianza y sus categorías.</span></li><li><span>Decide en qué umbral bloquearías de forma automática y en cuál solo enriquecerías la alerta.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En L decenas de Failed password desde K en pocos segundos y el baneo de fail2ban; en AbuseIPDB las IPs reales con su nivel de abuso y lo que hacían.</p><p><strong>Cómo limpiar.</strong> Desbanea la IP de K en fail2ban y borra el usuario de prueba de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.abuseipdb.com/" target="_blank" rel="noopener">AbuseIPDB</a></li>
                <li><a href="https://www.abuseipdb.com/about" target="_blank" rel="noopener">AbuseIPDB — about</a></li>
                <li><a href="https://www.abuseipdb.com/categories" target="_blank" rel="noopener">AbuseIPDB — report categories</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-hibp" data-price="freemium" data-cat="osint" data-added="2026-10-14" data-year="2013">
          <summary>
            <span class="case-year mono">2013</span>
            <div class="case-head-main">
              <p class="case-name">Have I Been Pwned</p>
              <p class="case-summary">Comprueba si los correos de tu organización aparecen en brechas de datos conocidas, sin tocar las bases filtradas.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1589.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Servicio creado por Troy Hunt en 2013 que indexa brechas públicas para que cualquiera compruebe si su correo está afectado. Incluye búsqueda por dominio para organizaciones que verifican que son propietarias, y el servicio Pwned Passwords. Desde 2025 también carga stealer logs, que además del correo incluyen la web donde se usó la credencial.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Guarda qué correos aparecen en cada brecha (no las contraseñas) y permite consultar un correo o, tras verificar el dominio, todos los de tu organización (T1589.001 Credentials, desde el lado del atacante). Pwned Passwords usa k-anonymity, enviando solo los primeros caracteres del hash, para comprobar si una contraseña aparece en filtraciones sin revelarla.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Muchas organizaciones lo usan para lanzar cambios de contraseña preventivos cuando aparecen empleados en una brecha nueva, que es el material del credential stuffing. En febrero de 2025 añadió los stealer logs de ALIEN TXTBASE (284 millones de cuentas sacadas de unos 23.000 millones de filas) y en octubre de 2025 los datos de Synthient, con 183 millones de correos únicos robados por infostealers, de los que 16,4 millones no habían aparecido antes en ninguna brecha.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para hunting, cruza las cuentas que aparecen en brechas recientes con intentos de login fallidos o exitosos desde IPs inusuales en tus logs. Hipótesis más fina con stealer logs, si una cuenta de tu dominio aparece en uno, el equipo donde se robó probablemente estuvo infectado; busca ese usuario y equipo en el EDR y revisa sesiones y tokens activos, porque los infostealers roban también cookies de sesión que saltan el MFA. Fuentes de datos, Event ID 4624 y 4625 o los registros de inicio de sesión del IdP, cruzados por cuenta afectada e IP.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Es la alternativa legítima a consultar bases de datos filtradas. Combínalo con MFA y con bloqueo de contraseñas conocidas en el directorio.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K un password spraying contra cuentas de W con un diccionario de contraseñas filtradas, ver la huella en el log de seguridad de W y comprobar después con Pwned Passwords si las contraseñas del laboratorio aparecen en filtraciones.</p><p><strong>Qué hace el atacante.</strong> Prueba unas pocas contraseñas muy comunes o filtradas contra muchas cuentas (T1110.003) o reutiliza credenciales robadas en otra brecha (T1110.004), apoyándose en correos y contraseñas recopilados de filtraciones (T1589.001). HIBP sirve al defensor para saber qué cuentas y contraseñas están expuestas.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W crea tres o cuatro cuentas locales inventadas, una con una contraseña muy común y el resto robustas, y comprueba que la auditoría de inicio de sesión registra fallos.</span></li><li><span>Desde K lanza un password spraying por SMB contra esas cuentas con <code>NetExec</code> y una lista corta sacada de <code>rockyou.txt</code>.</span></li><li><span>Apunta en K qué cuenta cayó.</span></li><li><span>En W filtra el log de seguridad por Event ID 4625 y 4624 y fíjate en la IP de K, en el tipo de inicio de sesión 3 y en el patrón de pocos intentos por cuenta repartidos entre muchas cuentas.</span></li><li><span>Pasa Hayabusa sobre los EVTX de W para ver si lo marca como spraying.</span></li><li><span>Fuera de labnet, comprueba las contraseñas inventadas en Pwned Passwords, lee cómo el modelo k-anonymity envía solo los cinco primeros caracteres del hash SHA-1 y busca tu propio correo en Have I Been Pwned.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En W varios Event ID 4625 desde la IP de K repartidos entre cuentas distintas y un 4624 de tipo 3 para la cuenta débil; en Pwned Passwords la contraseña común con muchísimas apariciones y las robustas sin ninguna.</p><p><strong>Cómo limpiar.</strong> Borra las cuentas de prueba de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://haveibeenpwned.com/" target="_blank" rel="noopener">Have I Been Pwned</a></li>
                <li><a href="https://haveibeenpwned.com/Breach/AlienStealerLogs" target="_blank" rel="noopener">HIBP — ALIEN TXTBASE Stealer Logs</a></li>
                <li><a href="https://www.troyhunt.com/inside-the-synthient-threat-data/" target="_blank" rel="noopener">Troy Hunt — Inside the Synthient threat data</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
