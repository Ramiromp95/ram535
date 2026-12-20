/* Dossier de Amenazas · herramientas 03 · fichas en HTML dentro de #tool-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('tool-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case tool" id="tool-ligolo" data-price="free" data-cat="dual" data-added="2026-10-23" data-year="2021">
          <summary>
            <span class="case-year mono">2021</span>
            <div class="case-head-main">
              <p class="case-name">Ligolo-ng</p>
              <p class="case-summary">Herramienta de pivoting que crea una interfaz de red virtual hacia la red interna, más cómoda y rápida que los túneles SOCKS clásicos.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1572</span><span class="tag tag-attck">T1090</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta open source de túnel inverso creada por Nicolas Chatelain como evolución de Ligolo. Se ha convertido en la opción favorita para pivotar en pentests, OSCP y laboratorios, y su predecesora ya la adaptaron grupos criminales y MuddyWater para mantener acceso.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Tiene dos piezas. Un agente que se ejecuta en el equipo comprometido y abre una conexión saliente cifrada, y un proxy en la máquina del atacante. En lugar de un SOCKS, Ligolo-ng crea una interfaz TUN en el atacante, así que basta con añadir una ruta hacia la red interna para usar cualquier herramienta, Nmap incluido, como si estuviera dentro, sin proxychains.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En 2022 Security Joes documentó Sockbot, una versión modificada de Ligolo usada por atacantes vinculados a un grupo de ransomware de habla rusa, con persistencia por tarea programada, para mantener un túnel dentro de la red tras entrar por una VPN SSL con credenciales robadas.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Un binario desconocido en un equipo interno con una conexión TLS saliente persistente hacia una IP externa, por la que después circula mucho tráfico interno. En la red interna, escaneos o conexiones que nacen de un servidor que normalmente no las hace. Hipótesis de caza, un proceso sin firma o recién escrito en disco que mantiene una única conexión TLS saliente de horas hacia una IP sin dominio y que, a la vez, abre conexiones hacia muchos equipos internos. El proxy de Ligolo-ng escucha por defecto en el puerto 11601; se cambia con facilidad, pero cuando se deja tal cual es un IOC barato en el firewall. El agente no necesita privilegios de administrador, así que puede correr desde el perfil de un usuario o desde /tmp, y la interfaz TUN solo existe en la máquina del atacante, no en la víctima. Fuentes de datos, Sysmon 1 y 3 en Windows, auditd con execve y connect en Linux, Zeek conn.log con duración y bytes, y los logs del firewall perimetral. Los IOCs de Sockbot publicados por Security Joes sirven para una caza retrospectiva.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Filtrar la salida a internet desde servidores, permitir solo destinos necesarios y control de aplicaciones para impedir binarios no autorizados.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Pivotar desde K hacia una red interna de Docker que solo ve L usando Ligolo-ng y después reconocer en L el agente, su conexión saliente larga y el tráfico interno que nace de él.</p><p><strong>Qué hace el atacante.</strong> Instala un agente en un equipo comprometido que abre una conexión saliente cifrada hacia el atacante. Por ese túnel el atacante llega a toda la red interna como si estuviera dentro. El agente no necesita privilegios de administrador. Desde la red se ve una única conexión TLS saliente muy larga y con tráfico constante, y dentro aparecen conexiones que nacen de un equipo que normalmente no las hace.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L crea una red interna de Docker con un contenedor de Juice Shop que no publique puertos, de modo que desde K no se pueda alcanzar.</span></li><li><span>En K arranca el proxy de <code>ligolo-ng</code> y prepara su interfaz TUN.</span></li><li><span>Copia el agente a L como si fuera un equipo comprometido, ejecútalo con un usuario sin privilegios y conéctalo al proxy de K.</span></li><li><span>Desde K añade la ruta hacia la red de Docker de L y comprueba que llegas a Juice Shop y que Nmap funciona sin proxychains.</span></li><li><span>En L revisa con auditd la ejecución del agente y con <code>ss</code> o Zeek la conexión saliente hacia K, su duración y sus bytes.</span></li><li><span>Compara en el <code>conn.log</code> de Zeek esa conexión con la navegación normal y escribe una regla para conexiones salientes de más de una hora a IPs sin dominio o hacia el puerto 11601.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En auditd la ejecución del agente desde un directorio de usuario, en Zeek una conexión TLS de muchos minutos de L a K con tráfico constante y, dentro de L, conexiones del agente hacia el contenedor que antes nadie hacía. Es el patrón que comparten Ligolo, Chisel y los túneles SSH.</p><p><strong>Cómo limpiar.</strong> Para el agente y el proxy, borra la ruta de K, la red de Docker y las capturas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de análisis de red de CyberDefenders.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/nicocha30/ligolo-ng" target="_blank" rel="noopener">Ligolo-ng, repositorio oficial</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/hackers-fork-open-source-reverse-tunneling-tool-for-persistence/" target="_blank" rel="noopener">BleepingComputer, Sockbot, fork de Ligolo</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-certipy" data-price="free" data-cat="ofensiva" data-added="2026-10-23" data-year="2021">
          <summary>
            <span class="case-year mono">2021</span>
            <div class="case-head-main">
              <p class="case-name">Certipy</p>
              <p class="case-summary">La herramienta para encontrar y explotar errores en los servicios de certificados de Active Directory, AD CS.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1649</span><span class="tag tag-attck">T1558</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta en Python creada por Oliver Lyak en 2021, poco después de que SpecterOps publicara Certified Pre-Owned, la investigación que clasificó los fallos de AD CS como ESC1, ESC2 y siguientes. Hoy cubre muchos más escenarios ESC, hasta ESC16 en la versión 5 de 2025, y es imprescindible en pentests de AD.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Enumera la entidad certificadora y las plantillas de certificado y marca las vulnerables. En ESC1, por ejemplo, una plantilla permite al solicitante elegir el nombre del certificado y sirve para autenticarse, así que un usuario normal pide un certificado a nombre de un administrador del dominio. Con ese certificado Certipy obtiene un TGT por PKINIT y el hash NT de la víctima.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En muchos dominios hay plantillas heredadas mal configuradas. Un usuario sin privilegios ejecuta <code>certipy find -vulnerable</code>, encuentra una plantilla ESC1 y en dos comandos se convierte en Domain Admin, sin tocar LSASS ni hacer ruido de Kerberoasting. Es T1649, Steal or Forge Authentication Certificates.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>En la CA, los eventos 4886 y 4887 de solicitud y emisión de certificados, sobre todo cuando el nombre del certificado no coincide con quien lo pide. En el controlador de dominio, 4768 con autenticación por certificado desde equipos inesperados. Hay que activar la auditoría de la CA, que viene apagada. El 4887 incluye los atributos de la petición, y en ESC1 un SAN con el UPN de un administrador pedido por un usuario normal es la señal más clara. En el controlador, el 4768 con tipo de preautenticación 16 (PKINIT) y los campos de certificado rellenos para una cuenta privilegiada que nunca usa tarjeta inteligente. Con el mapeo fuerte de KB5014754, los eventos 39, 40 y 41 del KDC en el registro System avisan de certificados sin mapeo fuerte o que no cuadran con la cuenta. Hipótesis de caza, un usuario que pide un certificado de una plantilla con autenticación de cliente y, minutos después, un TGT por PKINIT para otra cuenta desde la misma IP.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Auditar las plantillas con Certipy o PingCastle, quitar la opción de que el solicitante elija el nombre, exigir aprobación del gestor en plantillas sensibles y aplicar los parches de Microsoft para el mapeo fuerte de certificados.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Encontrar desde K, con un usuario normal del dominio, una plantilla ESC1 en el AD CS del laboratorio, abusar de ella con Certipy para hacerse pasar por un administrador y después cazar el abuso en los eventos de la CA y del controlador de dominio.</p><p><strong>Qué hace el atacante.</strong> Enumera la entidad certificadora y sus plantillas y busca las mal configuradas. En el caso ESC1, una plantilla deja que el solicitante elija a nombre de quién va el certificado, así que un usuario normal pide uno a nombre de un administrador y se autentica como él. No toca LSASS, pero deja la emisión del certificado en la CA y un inicio de sesión por certificado en el controlador.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W con un AD de laboratorio pequeño o GOAD</span><span>1 h 30 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Monta un controlador de dominio de evaluación con AD CS y W unido al dominio, o usa GOAD, que ya trae plantillas vulnerables. Activa la auditoría de la CA, que viene apagada.</span></li><li><span>Si no usas GOAD, duplica una plantilla con autenticación de cliente y márcala para que el solicitante pueda indicar el nombre, creando a propósito el fallo ESC1.</span></li><li><span>Desde K, con las credenciales de un usuario normal del dominio, enumera con <code>Certipy</code> la CA y las plantillas y localiza la vulnerable.</span></li><li><span>Pide con Certipy un certificado de esa plantilla a nombre de un administrador del dominio y úsalo para autenticarte por PKINIT y obtener su TGT.</span></li><li><span>En la CA busca los eventos 4886 y 4887 de esa solicitud y compara quién la pide con el nombre que lleva el certificado. En el controlador busca el 4768 de la cuenta de administrador y pasa los EVTX por Hayabusa.</span></li><li><span>Corrige la plantilla, comprueba con Locksmith o PingCastle que ya no aparece como ESC1 y repite el ataque desde K.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Un 4887 emitido a nombre del administrador pero pedido por el usuario normal, un 4768 con preautenticación por certificado para esa cuenta desde la IP de K y, tras corregir la plantilla, la petición rechazada y la plantilla fuera de la lista de Locksmith o PingCastle.</p><p><strong>Cómo limpiar.</strong> Borra la plantilla de prueba y los certificados emitidos o vuelve a la instantánea del controlador.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El documento Certified Pre-Owned de SpecterOps explica cada caso.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/ly4k/Certipy" target="_blank" rel="noopener">Certipy, repositorio oficial</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1649/" target="_blank" rel="noopener">MITRE ATT&amp;CK, T1649</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-havoc" data-price="free" data-cat="dual" data-added="2026-10-23" data-year="2022">
          <summary>
            <span class="case-year mono">2022</span>
            <div class="case-head-main">
              <p class="case-name">Havoc</p>
              <p class="case-summary">Framework de C2 open source moderno, con técnicas de evasión avanzadas, que los atacantes usan como alternativa gratuita a Cobalt Strike.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">S1229</span><span class="tag tag-attck">T1071.001</span><span class="tag tag-attck">T1106</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Framework de mando y control creado por el investigador conocido como C5pider, Paul Ungur según ATT&CK, y publicado en GitHub en octubre de 2022. ATT&CK lo cataloga como S1229. Su agente para Windows se llama Demon.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Tiene un servidor de equipo, un cliente gráfico y el agente Demon, que se genera como EXE, DLL o shellcode. Demon usa syscalls indirectas para esquivar los hooks del EDR, ofusca su memoria mientras duerme entre beacons, puede desactivar ETW, ejecuta BOFs y se comunica por HTTP o HTTPS con perfiles configurables.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Zscaler documentó en enero de 2023 una campaña contra una organización gubernamental que entregaba Demon con un ZIP que contenía un salvapantallas .scr disfrazado. Fortinet documentó en 2025 otra que usaba ClickFix como entrada y SharePoint, a través de Microsoft Graph, como canal de C2 para esconderse en tráfico legítimo de Microsoft.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Reglas YARA públicas para Demon, beaconing HTTP regular, procesos que llaman al sistema sin pasar por ntdll y la desactivación de ETW. Cuando usa servicios cloud como C2, hay que buscar procesos que no son de Office hablando con Graph API. Hipótesis de caza, un binario sin firma o recién escrito que inicia conexiones HTTP o HTTPS periódicas a un mismo destino con poco jitter y que poco después lanza procesos de reconocimiento o accede a otros procesos. Fuentes de datos, Sysmon 1, 3, 7, 8 y 10 para procesos, red, módulos e inyección, Sysmon 22 para DNS, la telemetría de kernel del EDR y Zeek con RITA para el beaconing. El teamserver escucha por defecto en el puerto 40056, y encontrarlo expuesto en internet con Shodan o Censys es una pista útil para cazar infraestructura.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>EDR con protección frente a syscalls directas e indirectas, control de aplicaciones, formación contra ClickFix y bloquear la ejecución de .scr llegados por correo.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Montar en K un teamserver de Havoc, ejecutar el agente Demon en W como si fuera la víctima de un correo y después cazar su beacon en la red y su actividad en Sysmon.</p><p><strong>Qué hace el atacante.</strong> Instala un agente que contacta con el servidor del atacante cada cierto tiempo para pedir órdenes. El agente está diseñado para esconderse del EDR en memoria y en sus llamadas al sistema. Lo que no puede esconder es la regularidad de sus conexiones, aunque añada algo de variación, ni los procesos que lanza cuando el operador trabaja.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K instala <code>Havoc</code> desde su repositorio oficial, arranca el teamserver y crea un listener HTTP dentro de labnet.</span></li><li><span>Genera desde el cliente de Havoc un agente Demon en formato EXE y cópialo a W, que tiene Defender desactivado.</span></li><li><span>Ejecuta el agente en W, comprueba en K que aparece la sesión y lanza desde ella algunos comandos de reconocimiento y un BOF.</span></li><li><span>Deja el beacon activo una hora mientras capturas con Zeek el tráfico entre W y K y pasa los logs por RITA, de Active Countermeasures, que es gratuita.</span></li><li><span>En W revisa con Hayabusa y en Sysmon los eventos 1, 3 y 7 del proceso del agente y de los procesos hijo que lanzó.</span></li><li><span>Revisa la puntuación de beacon de la conexión de W a K y escribe una regla para ese proceso y ese destino.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> RITA marca la conexión de W a K con una puntuación de beacon alta pese al jitter, Sysmon 3 muestra el ejecutable del agente como origen de las conexiones y Sysmon 1 los procesos de reconocimiento que lanzó.</p><p><strong>Cómo limpiar.</strong> Termina la sesión, borra el agente de W, apaga el teamserver y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de C2 de Blue Team Labs Online y los PCAP de Malware-Traffic-Analysis con tráfico de beacon.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/software/S1229" target="_blank" rel="noopener">MITRE ATT&amp;CK, S1229 Havoc</a></li>
                <li><a href="https://www.zscaler.com/es/blogs/security-research/havoc-across-cyberspace" target="_blank" rel="noopener">Zscaler, Havoc en una campaña real</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/hackers-start-using-havoc-post-exploitation-framework-in-attacks/" target="_blank" rel="noopener">BleepingComputer, atacantes empiezan a usar Havoc</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/new-clickfix-attack-deploys-havoc-c2-via-microsoft-sharepoint/" target="_blank" rel="noopener">BleepingComputer, ClickFix despliega Havoc con SharePoint como C2</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-chainsaw" data-price="free" data-cat="forense" data-added="2026-10-23" data-year="2021">
          <summary>
            <span class="case-year mono">2021</span>
            <div class="case-head-main">
              <p class="case-name">Chainsaw</p>
              <p class="case-summary">Pasa reglas Sigma sobre los logs de Windows a toda velocidad para encontrar indicios de ataque en minutos durante una respuesta.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-PLA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta de DFIR escrita en Rust por WithSecure, antes F-Secure Countercept, publicada en 2021. Es complementaria de Hayabusa, de Yamato Security, para el triage rápido de logs, y muchos equipos usan las dos.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Lee archivos EVTX, y también otros artefactos como la MFT, el Shimcache o el SRUM, y aplica reglas Sigma y reglas propias. Además permite buscar palabras clave o expresiones regulares en todos los logs a la vez. El resultado es una tabla de detecciones ordenada por tiempo, lista para revisar o exportar.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En un incidente se copian los EVTX de un servidor sospechoso y se lanza <code>chainsaw hunt logs/ -s sigma/ --mapping mappings/sigma-event-logs-all.yml</code>. En minutos salen el borrado de logs, la creación de un servicio raro y los inicios de sesión RDP del atacante.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es la herramienta de detección. Su valor depende de la calidad de las reglas Sigma y de que los logs existan, así que conviene tener Sysmon y la auditoría bien configurados antes del incidente. En un flujo de hunting se usa en dos modos. hunt aplica Sigma y las reglas propias de Chainsaw, y search permite pivotar por un usuario, una IP o un hash en todos los EVTX a la vez. Los eventos que más rinden de partida son 1102 y 104 de borrado de logs, 7045 de servicio nuevo, 4624 con su tipo de inicio de sesión, 4720 y 4732 de cuentas y grupos, y 5001 de protección de Defender desactivada.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Úsalo como triage inicial y confirma después con un análisis completo, porque las reglas no cubren lo que el atacante haya hecho sin dejar eventos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Atacar W desde K con una intrusión corta y ruidosa, recoger sus EVTX y cazar el ataque con Chainsaw y reglas Sigma, comparando el resultado con Hayabusa.</p><p><strong>Qué hace el atacante.</strong> Chainsaw no es un ataque. En esta práctica tú haces de atacante y Chainsaw es la herramienta con la que te cazas. Un atacante típico entra con credenciales, crea una cuenta y un servicio para persistir y borra el log de seguridad para tapar huellas, y cada paso deja eventos. Chainsaw lee los EVTX y aplica reglas Sigma para encontrar rápido lo que un atacante dejó.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Desde K, con credenciales de administrador del laboratorio, entra en W por WinRM con <code>evil-winrm</code> o por SMB con <code>impacket</code>.</span></li><li><span>Crea una cuenta local, añádela al grupo de administradores y crea un servicio que lance un programa inofensivo.</span></li><li><span>Borra el log de seguridad de W, como haría el atacante para tapar huellas.</span></li><li><span>En W copia los EVTX de <code>C:\Windows\System32\winevt\Logs</code> a otra carpeta, descarga Chainsaw y las reglas Sigma y lánzalo en modo hunt sobre esa copia.</span></li><li><span>Lanza Hayabusa sobre la misma carpeta y compara qué detecta cada uno y qué se les escapa.</span></li><li><span>Repite con una carpeta de EVTX-ATTACK-SAMPLES de una táctica, como persistencia, para ver técnicas que no has lanzado tú.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Una tabla de detecciones ordenada por tiempo con el 4624 desde la IP de K, el 4720 y el 4732 de la cuenta nueva, el 7045 del servicio y el 1102 del borrado del log, cada uno con el nombre de su regla. Ambos deberían coincidir en lo principal.</p><p><strong>Cómo limpiar.</strong> Borra la cuenta, el servicio y los logs copiados, o vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de análisis de EVTX de Blue Team Labs Online.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/WithSecureLabs/chainsaw" target="_blank" rel="noopener">WithSecure Labs, Chainsaw</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-capa" data-price="free" data-cat="forense" data-added="2026-10-23" data-year="2020">
          <summary>
            <span class="case-year mono">2020</span>
            <div class="case-head-main">
              <p class="case-name">capa</p>
              <p class="case-summary">Te dice qué es capaz de hacer un ejecutable antes de abrirlo en un desensamblador, mapeado con ATT&CK.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-FA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta open source del equipo FLARE de Mandiant, hoy parte de Google, publicada en 2020. Desde la versión 7 también analiza informes de sandbox como los de CAPE, así que puede describir lo que el binario hizo al ejecutarse además de lo que contiene. Responde a la primera pregunta del análisis de malware, qué hace este archivo, sin necesidad de saber ingeniería inversa.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Analiza un ejecutable de Windows, ELF, .NET o shellcode y aplica cientos de reglas que reconocen capacidades a partir de las funciones, cadenas y constantes que usa. Devuelve una lista como inyectar en otro proceso, cifrar con AES, crear persistencia en el registro o comunicarse por HTTP, cada una con su técnica de ATT&CK y del catálogo MBC.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Un L2 recibe un ejecutable sospechoso sin detecciones en VirusTotal. Lo pasa por capa y ve que comprueba si está en una máquina virtual, inyecta código en explorer.exe y guarda una clave Run. Ya sabe qué buscar en el EDR sin haberlo ejecutado.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Sus resultados se convierten en hipótesis de hunting, por ejemplo buscar en toda la red la clave de registro o el tipo de inyección que capa ha encontrado. Ejemplo de flujo, capa marca persistencia por clave Run y comunicación HTTP, y el analista busca en todo el parque Sysmon 13 con escrituras en claves Run que apunten a ese ejecutable y Sysmon 3 con conexiones salientes del mismo proceso. Su salida en JSON se puede llevar al SIEM o comparar con la de otras muestras para agruparlas.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Puede fallar con binarios muy empaquetados u ofuscados, que hay que desempaquetar antes. No sustituye al análisis dinámico.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Generar en K el agente de un framework de C2 conocido, analizarlo con capa antes de ejecutarlo y después comprobar en W que las capacidades que predijo capa aparecen en Sysmon al ejecutarlo.</p><p><strong>Qué hace el atacante.</strong> capa no es un ataque. En esta práctica tú haces de atacante y preparas el ejecutable que llegaría a la víctima. Un agente de C2 sabe inyectar en otros procesos, cifrar, persistir y hablar por HTTP, y capa lo dice sin ejecutarlo, cada capacidad con su técnica de ATT&amp;CK.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K genera con <code>Havoc</code> o con <code>Sliver</code> un agente para Windows en formato EXE con un listener HTTP dentro de labnet.</span></li><li><span>Pasa capa primero sobre <code>notepad.exe</code> en W como referencia.</span></li><li><span>Copia el agente a W y, sin ejecutarlo, pásale capa. Lee la lista de capacidades y su técnica y busca en el código de las reglas de capa por qué marcó una de ellas.</span></li><li><span>Ejecuta el agente en W, conéctalo a K y lanza desde K un par de acciones, como listar procesos o ejecutar un comando.</span></li><li><span>Busca en Sysmon 1, 3, 8 y 10 los eventos que confirman las capacidades que capa había anunciado.</span></li><li><span>Pásale capa también a un ejecutable de los retos de Blue Team Labs Online para comparar.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Una lista de capacidades con su técnica de ATT&amp;CK, muy distinta en notepad que en el agente, y en Sysmon las conexiones HTTP del agente hacia K y la actividad que capa había predicho.</p><p><strong>Cómo limpiar.</strong> Borra el agente de W, apaga el listener de K y borra el ejecutable del reto.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes de sandbox públicos suelen incluir la salida de capa.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/mandiant/capa" target="_blank" rel="noopener">Mandiant, capa</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-adaptixc2" data-price="free" data-cat="dual" data-added="2026-10-23" data-year="2025">
          <summary>
            <span class="case-year mono">2025</span>
            <div class="case-head-main">
              <p class="case-name">AdaptixC2</p>
              <p class="case-summary">Framework de post-explotación open source pensado para pentesters que ya se ha visto en intrusiones reales junto a ransomware.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1071.001</span><span class="tag tag-attck">T1090</span><span class="tag tag-attck">T1572</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Framework de C2 y emulación de adversarios publicado en GitHub como Adaptix-Framework. Unit 42 detectó su uso malicioso a principios de mayo de 2025 y lo documentó en septiembre. Es una alternativa gratuita a Cobalt Strike que los atacantes adoptan porque las defensas aún lo conocen poco.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Genera agentes para x86 y x64 como EXE, DLL, servicio o shellcode. Sus beacons hablan por HTTP, por named pipes de SMB o por TCP directo, con la configuración cifrada en RC4 dentro del binario. Permite manejar archivos y procesos, abrir túneles SOCKS4 y SOCKS5, redirigir puertos, ejecutar BOFs dentro del propio agente y limitar su actividad con KillDate y WorkingTime para pasar desapercibido.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En un caso, los atacantes se hicieron pasar por el soporte de IT por Microsoft Teams y convencieron a un empleado de abrir Quick Assist. Un loader de PowerShell descargó shellcode cifrado de un servicio legítimo, lo descifró en memoria y creó persistencia con un acceso directo de inicio. En otro, un script de instalación probablemente generado con IA usó DLL hijacking de msimg32.dll y una clave Run llamada Updater. En una entidad financiera asiática apareció junto al ransomware Fog. Symantec lo documentó en junio de 2025, en una intrusión en la que los atacantes usaron también el software legítimo de monitorización de empleados Syteca, GC2 y Stowaway, y crearon persistencia días después de cifrar, algo poco habitual en ransomware.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Unit 42 publicó reglas YARA para sus beacons y loader, un extractor de configuración y una consulta para cazar sesiones de asistencia remota iniciadas desde Teams seguidas de actividad sospechosa. En el endpoint, PowerShell que cambia la protección de memoria tras descargar datos y beaconing HTTP regular hacia dominios recién registrados. Hipótesis de caza, una sesión de Quick Assist (<code>quickassist.exe</code>) que arranca poco después de un chat de Teams con una cuenta externa y va seguida de <code>powershell.exe</code> que descarga datos y crea un .lnk en la carpeta de inicio. Fuentes de datos, logs de auditoría de Teams y de Entra ID, Sysmon 1 y 3, Sysmon 11 para el .lnk en Startup, Sysmon 13 para la clave Run Updater, Sysmon 7 para la carga de msimg32.dll desde una ruta que no es System32, y Sysmon 17 y 18 para las pipes de los beacons SMB.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Restringir Quick Assist y las herramientas de asistencia remota a las aprobadas, avisar a los empleados de que el soporte real no llega por Teams desde cuentas externas y bloquear la comunicación con tenants externos en Teams si el negocio no la necesita.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Montar AdaptixC2 en K, ejecutar su agente en W y cazar después en la red y en Sysmon sus beacons HTTP, su named pipe y su persistencia.</p><p><strong>Qué hace el atacante.</strong> Genera agentes en varios formatos que hablan con el servidor del atacante por HTTP, por named pipes de SMB entre equipos internos o por TCP. Con ellos maneja ficheros y procesos y abre túneles SOCKS hacia la red. Deja conexiones periódicas hacia fuera, pipes con nombres poco habituales entre equipos y una persistencia sencilla, como una clave Run o un acceso directo de inicio.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K instala <code>AdaptixC2</code> desde su repositorio oficial, arranca el servidor y crea un listener HTTP dentro de labnet.</span></li><li><span>Genera un agente EXE, cópialo a W y ejecútalo con un usuario normal, como si llegara tras un engaño por Teams.</span></li><li><span>Desde la sesión crea persistencia con una clave Run llamada Updater, como en el caso de Unit 42, y abre un túnel SOCKS para usar W como punto de pivote.</span></li><li><span>Si tienes un segundo Windows en labnet, despliega un agente SMB enlazado al primero. Si no, crea en W con PowerShell una named pipe con un nombre inventado y conéctate a ella desde otro proceso.</span></li><li><span>Captura una hora con Zeek en K, pasa los logs por RITA y revisa en Sysmon de W los eventos 1, 3, 13, 17 y 18 del agente.</span></li><li><span>Escribe una regla para claves Run nuevas que apunten a perfiles de usuario y otra para pipes con nombres fuera de una lista conocida.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> RITA marca la conexión periódica de W a K como beacon, Sysmon 13 muestra la clave Run Updater, Sysmon 17 y 18 la creación y la conexión de la pipe con su nombre y Sysmon 3 las conexiones del agente.</p><p><strong>Cómo limpiar.</strong> Borra la clave Run y el agente, cierra la sesión, apaga el servidor de K y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes de Palo Alto Unit 42 sobre AdaptixC2 incluyen indicadores para practicar la búsqueda.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://unit42.paloaltonetworks.com/adaptixc2-post-exploitation-framework/" target="_blank" rel="noopener">Unit 42, AdaptixC2 en ataques reales</a></li>
                
<li><a href="https://www.security.com/threat-intelligence/fog-ransomware-attack" target="_blank" rel="noopener">Symantec, Fog Ransomware y su conjunto de herramientas inusual</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-edrkillshifter" data-price="na" data-cat="ofensiva" data-added="2026-10-23" data-year="2024">
          <summary>
            <span class="case-year mono">2024</span>
            <div class="case-head-main">
              <p class="case-name">EDRKillShifter</p>
              <p class="case-summary">EDR killer nacido en RansomHub que ya comparten al menos ocho grupos de ransomware para apagar la seguridad antes de cifrar.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-na">No disponible</span><span class="tag tag-attck">T1685</span><span class="tag tag-attck">T1068</span><span class="tag tag-attck">T1014</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta para desactivar antivirus y EDR desarrollada por el grupo RansomHub. Sophos la descubrió en 2024 tras un intento de ataque de mayo que falló, porque el EDR killer no logró apagar la protección y el ransomware fue bloqueado. ESET mostró en marzo de 2025 que afiliados de RansomHub la usaban también en ataques de Play, Medusa y BianLian, prueba de que los afiliados se mueven entre programas rivales. Sophos documentó en agosto de 2025 una evolución que usan RansomHub, BlackSuit, Medusa, Qilin, DragonForce, Crytox, Lynx e INC, cada uno con su propia compilación, lo que apunta a un desarrollo compartido entre grupos y no a una simple filtración.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>La versión original de 2024 es un BYOVD clásico, carga drivers legítimos pero vulnerables, RentDrv2 y ThreatFireMonitor, y los usa para matar procesos protegidos. La evolución de 2025 ya no depende de un driver vulnerable ajeno. El binario, empaquetado con HeartCrypt y muy ofuscado, se descifra en ejecución y se inyecta en aplicaciones legítimas. Busca un driver malicioso firmado con un certificado robado o caducado y un nombre aleatorio de cinco letras, lo carga en el kernel y desde ahí mata los procesos y servicios de Sophos, Defender, Kaspersky, Symantec, Trend Micro, SentinelOne y otros. El driver llega a disfrazarse de driver de CrowdStrike Falcon.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Es el paso previo típico al cifrado. El afiliado entra, roba credenciales, se mueve, lanza el EDR killer para quedarse sin vigilancia y despliega el ransomware. Que el EDR deje de reportar minutos antes del cifrado es el patrón que se repite.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Un agente de seguridad que deja de enviar telemetría es una alerta crítica por sí misma. Vigilar la carga de drivers nuevos, el evento 7045 de creación de servicios de tipo kernel y Sysmon 6 de carga de drivers, sobre todo con firmas caducadas o nombres aleatorios. Sophos publicó los IOCs en su repositorio de GitHub. Hipótesis de caza, un 7045 de servicio de tipo kernel con un nombre de cinco letras aleatorias o un .sys escrito en una carpeta de usuario o temporal, seguido en minutos de la parada de servicios de seguridad y del silencio del agente. Fuentes de datos, System 7045, Sysmon 6 con firma y estado de firma del driver, Sysmon 11 para el .sys escrito en disco, Sysmon 1 para el proceso que lo carga, la telemetría de salud del EDR y Microsoft-Windows-CodeIntegrity para los drivers bloqueados. Comparar los hashes con loldrivers.io y con los IOCs de Sophos y ESET.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Activar la lista de bloqueo de drivers vulnerables de Microsoft, HVCI o Memory Integrity y la tamper protection del EDR. Limitar quién puede instalar drivers y servicios y vigilar las cuentas de administrador, porque cargar un driver exige privilegios altos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Reconstruir con logs grabados la cadena de un atacante que carga un driver para apagar la seguridad, comprobar que W bloquea los drivers vulnerables conocidos y saber qué eventos delatan cada paso. La técnica no se reproduce en vivo porque es evasión de defensas, así que la práctica usa logs grabados de ataques reales.</p><p><strong>Qué hace el atacante.</strong> Es un ataque BYOVD o, en la variante de 2025, de driver malicioso firmado. Trae un driver, lo carga en el kernel y desde ahí mata los procesos del EDR antes de lanzar el ransomware. Necesita privilegios de administrador y deja la creación de un servicio de kernel, la carga de un driver con nombre raro y la caída del antivirus.</p><div class="lb-meta"><span class="lb-base">Laboratorio W</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W abre Seguridad de Windows y comprueba que la integridad de memoria y la lista de bloqueo de drivers vulnerables de Microsoft están activas. Son protecciones independientes de Defender.</span></li><li><span>Consulta en loldrivers.io la lista de drivers vulnerables usados en ataques, busca RentDrv2 y ThreatFireMonitor y anota sus hashes.</span></li><li><span>Descarga de EVTX-ATTACK-SAMPLES los logs de carga de drivers y de creación de servicios y pásalos por Hayabusa, en el papel del analista que revisa lo que hizo el atacante.</span></li><li><span>Ordena la cadena del atacante en esos logs, primero el inicio de sesión con privilegios, después el 7045 del servicio de kernel, el Sysmon 6 de carga del driver y por último la parada de servicios de seguridad.</span></li><li><span>Compara los hashes de los drivers de los logs con loldrivers.io y con los IOCs de Sophos.</span></li><li><span>Escribe una regla que avise de drivers cargados fuera de <code>System32\drivers</code>, con nombres aleatorios o con firmas caducadas.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Las dos protecciones activas en W y, en los logs grabados, eventos Sysmon 6 de carga de driver con su hash y su firmante, en orden con el 7045 y la parada de servicios.</p><p><strong>Cómo limpiar.</strong> No hay nada que limpiar si solo revisas. Borra los logs descargados al terminar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> loldrivers.io y el informe de Sophos sobre EDRKillShifter.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.bleepingcomputer.com/news/security/new-edr-killer-tool-used-by-eight-different-ransomware-groups/" target="_blank" rel="noopener">BleepingComputer, EDR killer usado por ocho grupos</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1685/" target="_blank" rel="noopener">MITRE ATT&amp;CK, T1685 Disable or Modify Tools</a></li>
                
<li><a href="https://www.sophos.com/en-us/blog/edr-kill-shifter" target="_blank" rel="noopener">Sophos, informe original de EDRKillShifter (2024)</a></li>
                
<li><a href="https://www.welivesecurity.com/es/investigaciones/edrkillshifter-ransomhub-grupos-rivales/" target="_blank" rel="noopener">ESET WeLiveSecurity, EDRKillShifter y los grupos rivales de RansomHub</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-cloudflared" data-price="free" data-cat="dual" data-added="2026-10-23" data-year="2018">
          <summary>
            <span class="case-year mono">2018</span>
            <div class="case-head-main">
              <p class="case-name">cloudflared</p>
              <p class="case-summary">El cliente oficial de Cloudflare Tunnel, legítimo y muy útil, que los atacantes usan para sacar un acceso de la red sin abrir puertos.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1572</span><span class="tag tag-attck">T1090</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Agente de Cloudflare que crea túneles salientes desde un equipo hacia la red de Cloudflare para publicar servicios internos sin exponer IPs ni abrir puertos en el firewall. Es software legítimo y firmado, y por eso se ha convertido en una herramienta favorita para mantener acceso.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El equipo abre una conexión saliente cifrada hacia los servidores de túnel de Cloudflare y por ella entra después el tráfico hacia el servicio interno, como RDP, SSH o un SOCKS. Desde la red solo se ve una conexión a Cloudflare, que tiene reputación limpia. También existen túneles rápidos sin cuenta en trycloudflare.com.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En las intrusiones del ransomware Anubis documentadas por Arctic Wolf a finales de junio de 2026, los atacantes entraron por CitrixBleed 2, CVE-2025-5777, o con credenciales VPN válidas, e instalaron cloudflared en un NAS Synology, en <code>/usr/local/etc/cloudflared</code> con su cert.pem y config.yml, y en servidores Windows, con el binario en <code>C:\Windows</code>. Crearon un túnel con nombre lanzado con nohup y sacaron su tráfico por un proxy HTTP autenticado en AS44477, Stark Industries. Los logs no confirman que el túnel llegara a funcionar. Convivía con ScreenConnect, Zoho Assist, MeshAgent y otras RMM, desplegadas antes de preparar el cifrado.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Alertar de cloudflared.exe en rutas como C:\Windows o C:\Users\Public, de servicios nuevos que lo arrancan y de directorios cloudflared en NAS o servidores Linux. En red, conexiones persistentes a dominios de argotunnel.com o a trycloudflare.com desde equipos que no deberían tenerlas. Hipótesis de caza, un binario firmado por Cloudflare que se ejecuta fuera de Program Files en un servidor o NAS que no publica servicios. En Windows, Sysmon 1 con cloudflared.exe y sus argumentos de túnel o de instalación de servicio, Sysmon 11 con el binario escrito en rutas de preparación como <code>C:\Users\Public</code> o <code>C:\PerfLogs</code>, eventos 7045 o 4697 de un servicio nuevo, Sysmon 22 con consultas a argotunnel.com, cfargotunnel.com o trycloudflare.com y Sysmon 3 hacia el puerto 7844 de Cloudflare. En Linux y NAS, auditd con el execve de cloudflared, procesos lanzados con nohup y ficheros cert.pem y config.yml en un directorio cloudflared. Los IOCs completos de Arctic Wolf están en su repositorio de GitHub enlazado desde el informe.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Si la empresa no usa Cloudflare Tunnel, bloquear sus dominios en el proxy y el DNS y prohibir el binario con control de aplicaciones. Si lo usa, mantener una lista de túneles y equipos autorizados.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K instalas cloudflared en W como lo haría un intruso que quiere un túnel propio, y luego buscas en Sysmon y en el log System las huellas del binario, del proceso y del DNS. Aprendes a cazar un túnel legítimo usado como puerta trasera.</p><p><strong>Qué hace el atacante.</strong> Instala cloudflared en un equipo comprometido y abre un túnel saliente hacia Cloudflare. Por él entra después a RDP, SSH o a la red interna. Como el destino es Cloudflare, el tráfico parece normal. Deja un proceso o servicio nuevo y consultas DNS a dominios de túnel. En casos reales como Anubis lo deja en <code>C:\Windows</code> o en un NAS y lo combina con varias RMM para no perder el acceso.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Desde K abre una sesión remota en W con <code>evil-winrm</code> y una cuenta administradora de laboratorio, como haría un intruso con credenciales robadas.</span></li><li><span>Copia a W el binario oficial de <code>cloudflared</code>, descargado antes de su repositorio, en una ruta de preparación como <code>C:\Users\Public</code>.</span></li><li><span>Desde esa sesión lanza un túnel rápido o intenta instalarlo como servicio. Como labnet no tiene salida a internet el túnel no llega a conectar, pero el intento queda registrado, que es lo que interesa.</span></li><li><span>En W revisa en Sysmon la creación del proceso con su línea de comandos y su proceso padre, el fichero escrito y las consultas DNS a dominios de túnel de Cloudflare.</span></li><li><span>Busca en el log System si apareció un 7045 de servicio nuevo y pasa Hayabusa sobre los EVTX de W.</span></li><li><span>Escribe una regla Sigma que avise de cloudflared en equipos donde no está aprobado o en rutas como <code>C:\Users\Public</code> y <code>C:\Windows</code>.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 1 con cloudflared.exe lanzado desde la sesión remota, con wsmprovhost.exe como proceso padre, Sysmon 11 con el binario en <code>C:\Users\Public</code>, Sysmon 22 con consultas fallidas a trycloudflare.com o argotunnel.com y, si llegó a instalarse, un 7045 del servicio.</p><p><strong>Cómo limpiar.</strong> Para el proceso, desinstala el servicio si se creó, borra el binario y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes de abuso de cloudflared en el blog de Cloudflare y de varias firmas de respuesta. También puedes buscar los IOCs del informe de Arctic Wolf en logs grabados de tu SIEM de práctica.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://arcticwolf.com/resources/blog/citrixbleed-2-to-cloudflared-the-tools-and-techniques-behind-anubis-ransomware-attacks/" target="_blank" rel="noopener">Arctic Wolf, herramientas de los ataques de Anubis</a></li>
                <li><a href="https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/" target="_blank" rel="noopener">Cloudflare, documentación de Cloudflare Tunnel</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-screenconnect" data-price="paid" data-cat="dual" data-added="2026-10-23" data-year="2024">
          <summary>
            <span class="case-year mono">2024</span>
            <div class="case-head-main">
              <p class="case-name">ScreenConnect</p>
              <p class="case-summary">Herramienta RMM legítima de ConnectWise que los atacantes instalan para tener control remoto con apariencia de soporte técnico.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-paid">De pago</span><span class="tag tag-attck">S0591</span><span class="tag tag-attck">T1219.002</span><span class="tag tag-attck">T1133</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Software de soporte y control remoto de ConnectWise, muy usado por equipos de IT y proveedores de servicios. Es una de las herramientas RMM más abusadas en intrusiones, junto a AnyDesk, Zoho Assist o MeshAgent, porque da control total, va firmada y el antivirus no la considera maliciosa. En febrero de 2024 su servidor sufrió además una vulnerabilidad crítica de bypass de autenticación, CVE-2024-1709.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Un agente en el equipo se conecta a un servidor de relay y permite al operador ver la pantalla, transferir archivos y ejecutar comandos, también como servicio para sobrevivir a reinicios. El atacante lo instala con su propio servidor o con una cuenta de prueba, o abusa del de un proveedor comprometido.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En las intrusiones de Anubis de 2026 documentadas por Arctic Wolf, el instalador de ScreenConnect se descargaba de azuremicrosoft[.]us, un typosquatting de Microsoft Azure, y el agente se comunicaba con el relay relay.promotds[.]us. Convivía con Zoho Assist, MeshAgent, Remotely, Total Software Deployment, UltraVNC y otras herramientas de acceso desplegadas a la vez en el mismo entorno para tener varias puertas. ATT&amp;CK lo cataloga como S0591, ConnectWise, usado por MuddyWater, Scattered Spider y GOLD SOUTHFIELD.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Mantener una lista de RMM aprobadas y alertar de cualquier instalación fuera de ella, sobre todo varias en poco tiempo. Vigilar servicios nuevos de ScreenConnect.ClientService, conexiones a relays desconocidos y procesos hijos de la herramienta como cmd o PowerShell. Hipótesis de caza, un servicio ScreenConnect Client cuyo host de relay, que aparece en la línea de comandos del servicio, no es el de la empresa. Fuentes de datos, el 7045 o 4697 del servicio nuevo, los eventos MsiInstaller 1033 y 11707 del log Application, Sysmon 1 con cmd o PowerShell hijos de ScreenConnect.ClientService.exe, Sysmon 22 y 3 hacia el relay, por defecto en el puerto 8041, y Sysmon 11 con ficheros transferidos por la sesión. IOCs de Arctic Wolf, azuremicrosoft[.]us, promotds[.]us y relay.promotds[.]us.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Control de aplicaciones que solo permita la RMM corporativa, bloquear los dominios de las demás en el proxy y exigir MFA en el servidor de la propia empresa. Si se usa la versión on-premise, parchear en cuanto salgan avisos críticos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K instalas una RMM legítima en W como puerta trasera, la usas para mover un fichero y lanzar un comando, y después buscas en W el servicio, los procesos hijos y las conexiones al relay. Aprendes a separar el soporte legítimo del abuso.</p><p><strong>Qué hace el atacante.</strong> Instala ScreenConnect con su propio servidor o con una cuenta de prueba, o abusa del de un proveedor comprometido. Como es software firmado y conocido, pasa desapercibido. Deja un servicio nuevo, conexiones a un relay y procesos hijos del agente.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K levanta un servidor <code>MeshCentral</code> en Docker dentro de labnet. Hace de relay propio del atacante, con el mismo patrón que ScreenConnect, cuya prueba en la nube necesita salida a internet.</span></li><li><span>Desde K abre una sesión remota en W con <code>evil-winrm</code> y una cuenta administradora de laboratorio y copia el instalador del agente generado por tu servidor.</span></li><li><span>Instala el agente como servicio y, desde la consola web en K, abre una sesión, transfiere un fichero de texto y ejecuta un comando inofensivo.</span></li><li><span>Instala una segunda herramienta de acceso remoto para imitar el patrón de varias puertas del caso Anubis.</span></li><li><span>En W busca en el log System el 7045 de cada servicio nuevo, en Sysmon los procesos hijos del agente y las conexiones persistentes hacia K, y pasa Hayabusa sobre los EVTX.</span></li><li><span>Escribe una regla que avise de cualquier herramienta de acceso remoto no aprobada en tu empresa, sobre todo si aparecen varias en poco tiempo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Evento 7045 de servicio nuevo por cada agente, Sysmon 3 persistente hacia el relay en K y Sysmon 1 con cmd o PowerShell lanzados por el agente. Con el ScreenConnect real verías además el servicio ScreenConnect Client con el host del relay en su línea de comandos.</p><p><strong>Cómo limpiar.</strong> Desinstala los agentes, para el contenedor de MeshCentral y vuelve a la instantánea de W. Si usaste la prueba de ScreenConnect, cancélala.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los avisos de CISA sobre abuso de software de gestión remota y los retos de LetsDefend sobre RMM.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://redcanary.com/threat-detection-report/trends/rmm-tools/" target="_blank" rel="noopener">Red Canary, abuso de herramientas RMM</a></li>
                <li><a href="https://arcticwolf.com/resources/blog/citrixbleed-2-to-cloudflared-the-tools-and-techniques-behind-anubis-ransomware-attacks/" target="_blank" rel="noopener">Arctic Wolf, herramientas de los ataques de Anubis</a></li>
                <li><a href="https://attack.mitre.org/software/S0591/" target="_blank" rel="noopener">MITRE ATT&amp;CK, S0591 ConnectWise</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-nmap" data-price="free" data-cat="dual" data-added="2026-10-23" data-year="1997">
          <summary>
            <span class="case-year mono">1997</span>
            <div class="case-head-main">
              <p class="case-name">Nmap</p>
              <p class="case-summary">El escáner de red de referencia para descubrir equipos, puertos abiertos, servicios y versiones.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1046</span><span class="tag tag-attck">T1595</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Network Mapper, creado por Gordon Lyon, conocido como Fyodor, en 1997. Es la primera herramienta que usa casi cualquier pentester y también la que usan los equipos de IT para inventariar su red.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Envía paquetes preparados y deduce el estado de cada puerto por la respuesta. El SYN scan, <code>-sS</code>, manda un SYN y si recibe SYN-ACK marca el puerto abierto sin completar la conexión. Detecta versiones de servicios con <code>-sV</code>, el sistema operativo con <code>-O</code> y amplía con scripts NSE para buscar vulnerabilidades o configuraciones débiles.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Es lo que aparece en la fase de discovery de casi todas las intrusiones manuales. Un atacante con acceso a un equipo interno lanza un escaneo horizontal al puerto 445 para ver qué equipos tienen SMB y a cuáles puede saltar.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Desde fuera es reconocimiento, T1595, de severidad baja. Desde dentro es discovery, T1046, y apunta a un equipo ya comprometido. En firewall o Zeek se ve una IP contra muchos puertos o muchos equipos en poco tiempo, y en Zeek abundan las conexiones con estado S0 o REJ. Hipótesis de caza, un puesto de usuario que contacta en pocos minutos con decenas de IPs internas en el mismo puerto, sobre todo 445, 3389 o 5985, o con cientos de puertos de un mismo equipo. Fuentes de datos, conn.log de Zeek con muchos destinos distintos y estados S0, REJ o RSTO, alertas ET SCAN de Suricata, y en Windows con auditoría de la plataforma de filtrado, ráfagas de eventos 5156 y 5157. La instalación de Npcap o la aparición de nmap.exe en un equipo que no es de IT también merece revisión.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Reducir lo expuesto, segmentar la red interna y alertar de escaneos internos que no vengan de los escáneres autorizados.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Ver cómo un escaneo de puertos aparece en la red y en los logs de la víctima, y escribir una alerta para detectarlo.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento descubre qué equipos están vivos, qué puertos tienen abiertos y qué servicios y versiones corren. El SYN scan no completa la conexión y deja muchos SYN a puertos distintos desde una misma IP en poco tiempo.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L instala Suricata o Snort con las reglas de la comunidad.</span></li><li><span>Desde K lanza un escaneo SYN y otro de versiones contra L, dentro de labnet.</span></li><li><span>Captura en L con tcpdump y abre la captura en Wireshark.</span></li><li><span>Revisa las alertas del IDS.</span></li><li><span>Activa el cortafuegos de L con ufw y repite para ver la diferencia.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En Wireshark, muchos SYN desde K a puertos distintos y respuestas RST en los cerrados. En el IDS, alertas de escaneo.</p><p><strong>Cómo limpiar.</strong> Desactiva ufw si no lo quieres y borra las capturas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La sala gratuita de Nmap en TryHackMe y los retos de red de CyberDefenders.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://nmap.org/" target="_blank" rel="noopener">Nmap, sitio oficial</a></li>
                <li><a href="https://nmap.org/book/man.html" target="_blank" rel="noopener">Nmap, guía de referencia</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-wireshark" data-price="free" data-cat="forense" data-added="2026-10-23" data-year="1998">
          <summary>
            <span class="case-year mono">1998</span>
            <div class="case-head-main">
              <p class="case-name">Wireshark</p>
              <p class="case-summary">El analizador de protocolos más usado del mundo para abrir capturas y ver paquete a paquete qué pasó en la red.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-NTA</span><span class="tag tag-attck">T1040</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Creado por Gerald Combs en 1998 con el nombre de Ethereal y renombrado en 2006. Es la herramienta básica para analizar tráfico en respuesta a incidentes, en análisis de malware y en resolución de problemas de red. Su versión de consola se llama TShark.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Captura de una interfaz o abre un PCAP y disecciona cada paquete capa a capa. Se filtra con display filters como <code>http.request.method == "POST"</code> o <code>dns.qry.name contains "xyz"</code>, se reconstruyen conversaciones con Follow Stream, se exportan archivos y la sección Statistics da resúmenes por protocolo, conversación o endpoint.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En una investigación de exfiltración por DNS, un filtro por consultas largas a un mismo dominio revela subdominios en hexadecimal que contienen los datos robados, y Statistics, Conversations muestra que solo un equipo los genera.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es la herramienta para confirmar lo que otros sistemas solo sugieren. En manos de un atacante, capturar tráfico es T1040, así que la instalación de Npcap o tarjetas en modo promiscuo en equipos que no son de red merece revisión. Hipótesis de caza en un PCAP, conexiones a intervalos regulares hacia un mismo destino, visibles en Statistics, Conversations ordenando por paquetes y duración, consultas DNS largas o de alta entropía, user agents raros y huellas TLS como JA3 o un SNI que no cuadra con el certificado. Lo que se ve en la red se confirma en el equipo con Sysmon 3 y 22 a la misma hora.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Su utilidad depende de que haya captura y de que el tráfico no vaya cifrado. Con TLS se necesitan las claves de sesión para ver el contenido.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K haces que W descargue una herramienta y te devuelva un fichero con datos inventados, y luego investigas tu propio ataque con Wireshark. Aprendes a reconstruir una transferencia y a extraer lo transferido de una captura.</p><p><strong>Qué hace el atacante.</strong> Wireshark no es un ataque. En una investigación sirve para ver qué hizo un atacante en la red, qué descargó, a qué servidor de mando habló y qué datos sacó. Aquí haces primero de atacante y después usas Wireshark para cazar las huellas de red de tu propia intrusión.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K levanta un servidor web sencillo con un fichero de texto inofensivo que hará de herramienta del atacante.</span></li><li><span>En W instala <code>Wireshark</code> con Npcap y empieza a capturar en la interfaz de labnet.</span></li><li><span>Desde K abre una sesión remota en W con <code>evil-winrm</code> y haz que W descargue ese fichero con PowerShell, como en una transferencia de herramientas T1105.</span></li><li><span>Desde la misma sesión haz que W envíe a K por HTTP un fichero con datos inventados, simulando una exfiltración pequeña.</span></li><li><span>Para la captura y en Wireshark revisa Statistics, Conversations, filtra las peticiones HTTP hacia K y sigue la conversación con Follow Stream.</span></li><li><span>Exporta los objetos HTTP, calcula su hash y compáralo con el fichero original y con los eventos Sysmon 3 y 11 de W a la misma hora.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En Wireshark la descarga GET desde K y el envío de vuelta con el contenido del fichero, y en Sysmon de W el evento 3 de powershell.exe hacia K y el 11 del fichero escrito en disco.</p><p><strong>Cómo limpiar.</strong> Borra las capturas y los ficheros exportados, para el servidor web de K y vuelve a la instantánea de W. Si usas PCAP de malware real, bórralos también.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de red de CyberDefenders y Blue Team Labs Online se resuelven con Wireshark en el navegador o con sus PCAP. Para practicar con tráfico de malware real, descarga un PCAP de un ejercicio de Malware-Traffic-Analysis, localiza el dominio sospechoso, exporta los objetos HTTP y busca su hash en VirusTotal.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.wireshark.org/" target="_blank" rel="noopener">Wireshark, sitio oficial</a></li>
                <li><a href="https://www.wireshark.org/docs/" target="_blank" rel="noopener">Wireshark, documentación</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-burpsuite" data-price="freemium" data-cat="dual" data-added="2026-10-23" data-year="2003">
          <summary>
            <span class="case-year mono">2003</span>
            <div class="case-head-main">
              <p class="case-name">Burp Suite</p>
              <p class="case-summary">Proxy de interceptación y plataforma de pruebas web que es el estándar del pentesting de aplicaciones.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">T1190</span><span class="tag tag-attck">T1595.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta de PortSwigger, la empresa creada por Dafydd Stuttard, uno de los autores de The Web Application Hacker's Handbook. Tiene una edición Community gratuita y otra Professional con escáner automático.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Se coloca como proxy entre el navegador y la web para ver y modificar cada petición. Repeater reenvía peticiones cambiando parámetros, Intruder automatiza pruebas con listas de valores, Decoder transforma datos, Comparer compara respuestas y Collaborator detecta vulnerabilidades que responden fuera de banda, como SSRF o inyecciones ciegas.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Un pentester intercepta la petición de compra de una tienda, cambia el precio en el cuerpo del POST con Repeater y comprueba si el servidor lo acepta. Es la prueba básica de lógica de negocio que ningún escáner automático encuentra.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>En los logs del servidor web y del WAF, ráfagas de peticiones casi iguales con un parámetro que cambia, cargas de inyección y peticiones a dominios de oastify.com, el servicio de Burp Collaborator, delatan pruebas activas. Hipótesis de caza, una misma IP que repite la misma ruta cientos de veces cambiando un solo parámetro, o peticiones a la API con valores imposibles para un navegador normal, como cantidades negativas. Fuentes de datos, el log de acceso del servidor web y del WAF agrupado por IP, ruta y código de respuesta. Consultas DNS desde tus servidores a oastify.com o burpcollaborator.net indican que una prueba fuera de banda, de SSRF o de inyección ciega, ha funcionado.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Las mismas defensas que contra cualquier ataque web. Validación en el servidor, WAF, limitación de peticiones y no confiar nunca en lo que llega del cliente.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K atacas una tienda vulnerable de L con Burp Suite, manipulando peticiones y probando contraseñas, y después buscas en el log del servidor la huella de cada prueba. Aprendes cómo se ve un ataque web manual y cómo detectarlo.</p><p><strong>Qué hace el atacante.</strong> Se coloca como proxy entre el navegador y la web para ver y modificar cada petición. Con Repeater e Intruder prueba parámetros a mano o con listas, que es como se encuentran la mayoría de fallos web.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta <code>OWASP Juice Shop</code> en Docker detrás de <code>Nginx</code> con el log de acceso activo.</span></li><li><span>En K abre <code>Burp Suite Community</code> con su navegador integrado y recorre la tienda de L para que Proxy registre las peticiones.</span></li><li><span>Con Repeater modifica la petición que actualiza la cesta, por ejemplo la cantidad, y comprueba si el servidor la acepta, que es la prueba de lógica de negocio del Ejemplo real.</span></li><li><span>Con Intruder lanza una lista corta de contraseñas contra el login de un usuario inventado.</span></li><li><span>En L revisa el log de Nginx y localiza la ráfaga de Intruder, las peticiones repetidas de Repeater y el user agent del navegador de Burp.</span></li><li><span>Escribe una regla para el WAF o el SIEM que avise de muchas peticiones POST al login desde una misma IP en poco tiempo. Como práctica extra, resuelve un laboratorio de nivel aprendiz de PortSwigger Web Security Academy y apunta qué peticiones raras habría visto un WAF.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el access.log de Nginx decenas de POST a /rest/user/login desde K con respuestas 401 y una distinta si una contraseña acierta, y peticiones repetidas a la API de la cesta con valores alterados.</p><p><strong>Cómo limpiar.</strong> Quita el proxy del navegador y para los contenedores de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> PortSwigger Web Security Academy es gratuita y funciona con el navegador de Burp.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://portswigger.net/burp" target="_blank" rel="noopener">PortSwigger, Burp Suite</a></li>
                <li><a href="https://portswigger.net/web-security" target="_blank" rel="noopener">PortSwigger, Web Security Academy</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-metasploit" data-price="freemium" data-cat="dual" data-added="2026-10-23" data-year="2003">
          <summary>
            <span class="case-year mono">2003</span>
            <div class="case-head-main">
              <p class="case-name">Metasploit</p>
              <p class="case-summary">El framework de explotación más conocido, con miles de exploits, payloads y módulos de post-explotación listos para usar.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">T1203</span><span class="tag tag-attck">T1210</span><span class="tag tag-attck">T1059</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Creado por H. D. Moore en 2003 y comprado por Rapid7 en 2009, que mantiene la versión open source Framework y la comercial Pro. Es estándar en pentesting, en formación y en certificaciones.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Desde la consola <code>msfconsole</code> se elige un módulo, se configuran RHOSTS y LHOST y se lanza. Combina exploits con payloads, el más conocido Meterpreter, que corre en memoria y permite moverse, robar credenciales o pivotar. Incluye módulos auxiliares de escaneo, módulos de post-explotación y msfvenom para generar payloads.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Su módulo para EternalBlue, MS17-010, sigue apareciendo en pentests internos porque aún quedan equipos sin parchear. También lo usan atacantes poco sofisticados por lo fácil que es.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Meterpreter tiene firmas muy conocidas para antivirus, EDR e IDS. En red se ve el tráfico al puerto del handler, por defecto el 4444, y en el endpoint inyección de procesos, rundll32 o PowerShell sin argumentos con conexiones salientes. Hipótesis de caza, un servicio nuevo con nombre aleatorio de 8 a 16 caracteres cuyo binario está en ADMIN$ o cuya ruta lanza cmd o PowerShell codificado, justo después de un inicio de sesión de red desde un mismo origen. Fuentes de datos, 7045 y 4697 del servicio, 4624 de tipo 3, 5145 sobre ADMIN$ con auditoría de recursos compartidos, Sysmon 1 con procesos hijos de services.exe, Sysmon 8 de CreateRemoteThread cuando Meterpreter migra a otro proceso y Sysmon 3 hacia el puerto del handler. En red, las reglas ET de Suricata para Meterpreter.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Parchear lo que tiene exploit público, que es justo lo que trae Metasploit, y priorizar con listas como KEV. El EDR bloquea la mayoría de sus payloads por defecto.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K lanzas con Metasploit una ejecución remota tipo PsExec contra W y abres una sesión de Meterpreter, y luego buscas en los logs de W el servicio, el inicio de sesión y la conexión al handler. Aprendes la huella del movimiento lateral más clásico.</p><p><strong>Qué hace el atacante.</strong> Elige un exploit para un fallo conocido, lo combina con un payload como Meterpreter que vive en memoria y desde ahí se mueve, roba credenciales o pivota. Un módulo muy usado copia un ejecutable a un recurso administrativo y crea un servicio para lanzarlo. Deja un servicio nuevo con nombre aleatorio y conexiones salientes al atacante.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K abre <code>msfconsole</code> y prepara un handler para recibir la sesión dentro de labnet.</span></li><li><span>Usa el módulo de ejecución remota tipo PsExec contra W con una cuenta administradora de laboratorio, como haría un intruso con credenciales robadas.</span></li><li><span>Con la sesión de <code>Meterpreter</code> abierta, ejecuta un comando de reconocimiento inofensivo y cierra la sesión.</span></li><li><span>En W pasa Hayabusa sobre los EVTX y localiza el 7045 del servicio con nombre aleatorio y el 4624 de tipo 3 previo desde la IP de K.</span></li><li><span>En Sysmon busca el proceso lanzado por services.exe y su conexión al puerto del handler en K.</span></li><li><span>Escribe una regla que avise de servicios con nombres aleatorios o binarios en ADMIN$.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Evento 7045 con un servicio de nombre aleatorio y un binario en una ruta temporal o una línea de PowerShell, precedido de un 4624 de tipo 3 desde K, y Sysmon 3 del proceso hacia el puerto del handler.</p><p><strong>Cómo limpiar.</strong> Cierra el handler, borra el servicio si quedó y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La sala gratuita de Metasploit de TryHackMe y Metasploitable para practicar solo en tu red interna. Si no quieres lanzar nada, descarga de EVTX-ATTACK-SAMPLES los logs de ejecución remota con PsExec y de creación de servicios y pásalos por Hayabusa.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.metasploit.com/" target="_blank" rel="noopener">Metasploit, sitio oficial</a></li>
                <li><a href="https://docs.metasploit.com/" target="_blank" rel="noopener">Metasploit, documentación</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-netexec" data-price="free" data-cat="ofensiva" data-added="2026-10-23" data-year="2023">
          <summary>
            <span class="case-year mono">2023</span>
            <div class="case-head-main">
              <p class="case-name">NetExec</p>
              <p class="case-summary">La navaja suiza para atacar redes Windows y Active Directory, sucesora de CrackMapExec.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">S0488</span><span class="tag tag-attck">T1021.002</span><span class="tag tag-attck">T1110.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Fork comunitario de CrackMapExec, que ATT&CK cataloga como S0488, creado en 2023 cuando el proyecto original dejó de mantenerse. Se lanza con el comando <code>nxc</code> y es de las herramientas más usadas en pentests internos y por afiliados de ransomware.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Prueba credenciales, hashes o tickets contra muchos equipos a la vez por SMB, WinRM, LDAP, MSSQL, RDP, SSH y otros protocolos. Indica en qué equipos la cuenta es administradora, enumera usuarios, recursos compartidos y políticas, ejecuta comandos y vuelca credenciales con módulos.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Con una sola contraseña robada, el atacante lanza <code>nxc smb 10.0.0.0/24 -u usuario -p contraseña</code> y en segundos sabe en qué equipos de la red puede entrar como administrador. Es el puente entre el robo de una credencial y el movimiento lateral masivo.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Un mismo origen autenticándose contra muchos equipos en poco tiempo, con eventos 4624 tipo 3 o 4625 en cadena, accesos a ADMIN$ y C$ y servicios creados con nombres aleatorios en el 7045. En la red, ráfagas de SMB desde un puesto de usuario. Hipótesis de caza, una IP o cuenta que se autentica por red contra más equipos de los que usa normalmente, o una ráfaga de fallos contra muchas cuentas con la misma contraseña. En el 4625 el código de subestado 0xC000006A indica contraseña errónea y 0xC0000064 usuario inexistente, y en el controlador de dominio los 4776 y 4771 en cadena delatan el spraying. Tras el acceso, la ejecución deja un 7045 si usa servicios o procesos cmd hijos de WmiPrvSE.exe si usa WMI, y los accesos a IPC$ y ADMIN$ aparecen en los 5140 y 5145.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Contraseñas de administrador local distintas en cada equipo con LAPS, SMB signing obligatorio, segmentación que impida SMB entre puestos de usuario y cuentas privilegiadas que no inician sesión en equipos normales.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K lanzas con NetExec un password spraying contra W, entras con la cuenta débil y ejecutas un comando, y luego buscas en W el patrón de fallos, el acceso y la ejecución. Aprendes a reconocer el paso de una credencial robada al movimiento lateral.</p><p><strong>Qué hace el atacante.</strong> Con una cuenta o un hash válidos prueba el acceso contra muchos equipos por SMB, WinRM, LDAP y otros protocolos, enumera recursos y ejecuta comandos donde la cuenta es administradora. Deja ráfagas de inicios de sesión de red desde una misma IP contra muchos destinos y, si falla, muchos errores de autenticación.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W crea tres cuentas locales inventadas, una con contraseña débil y administradora, y activa la auditoría de inicio de sesión y de recursos compartidos. Si tienes GOAD, hazlo contra su dominio.</span></li><li><span>Desde K lanza con <code>NetExec</code> un password spraying por SMB contra W con una lista corta de contraseñas y las cuentas inventadas.</span></li><li><span>Con la credencial que funcione, enumera los recursos compartidos de W y comprueba si la cuenta es administradora.</span></li><li><span>Si lo es, ejecuta un comando inofensivo en W con uno de los métodos de ejecución de NetExec.</span></li><li><span>En W pasa Hayabusa y filtra los 4625 y 4624 de tipo 3 desde la IP de K, los 5140 y 5145 de IPC$ y ADMIN$ y el servicio o proceso hijo que dejó la ejecución.</span></li><li><span>Escribe una regla que avise cuando una cuenta inicia sesión de red en más de cinco equipos en diez minutos o cuando una IP falla contra varias cuentas seguidas.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Una ráfaga de 4625 desde K contra varias cuentas, un 4624 de tipo 3 de la cuenta débil, eventos 5140 de acceso a IPC$ y ADMIN$ y, según el método, un 7045 o un proceso hijo de WmiPrvSE.exe.</p><p><strong>Cómo limpiar.</strong> Borra las cuentas de prueba y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de Active Directory de Blue Team Labs Online y Security-Datasets de OTRF. Para no lanzar nada, descarga de EVTX-ATTACK-SAMPLES los logs de movimiento lateral y de password spraying y pásalos por Hayabusa.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.netexec.wiki/" target="_blank" rel="noopener">NetExec, documentación</a></li>
                <li><a href="https://attack.mitre.org/software/S0488/" target="_blank" rel="noopener">MITRE ATT&amp;CK, S0488 CrackMapExec</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-responder" data-price="free" data-cat="ofensiva" data-added="2026-10-23" data-year="2012">
          <summary>
            <span class="case-year mono">2012</span>
            <div class="case-head-main">
              <p class="case-name">Responder</p>
              <p class="case-summary">Envenena las resoluciones de nombres de Windows para que los equipos le envíen sus hashes de autenticación.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">S0174</span><span class="tag tag-attck">T1557.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta creada por Laurent Gaffié, catalogada en ATT&CK como S0174. Es de lo primero que se lanza en un pentest interno, porque en muchas redes basta con escuchar unos minutos para conseguir hashes de usuarios.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cuando un equipo no encuentra un nombre por DNS, Windows pregunta a toda la red por LLMNR y NBT-NS. Responder contesta que es él, el equipo le intenta autenticar y le envía un hash NetNTLMv2 que luego se crackea con Hashcat o se reenvía en un ataque de relay. También monta servidores falsos de SMB, HTTP o WPAD.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Un usuario escribe mal la ruta de una carpeta compartida, \\fileserverr, el DNS no la encuentra y Windows pregunta a la red. Responder contesta y en segundos tiene el hash del usuario, sin haber enviado un solo exploit.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Respuestas LLMNR o NBT-NS para muchos nombres desde un mismo equipo que no es servidor, y el evento 4648 o 4624 de autenticaciones hacia equipos inesperados. Un honeytoken, una búsqueda periódica de un nombre que no existe, delata a quien responde. Hipótesis de caza, un equipo que no es servidor DNS ni WINS respondiendo a consultas LLMNR en el puerto UDP 5355 o NBT-NS en el 137, o puestos que se conectan por SMB o HTTP a la IP de un portátil. Fuentes de datos, Zeek o una captura en el segmento, Sysmon 3 con conexiones SMB salientes del proceso System hacia IPs que no son servidores de ficheros y Sysmon 22 con resoluciones de nombres que no existen en el DNS.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Desactivar LLMNR y NBT-NS por GPO, exigir SMB signing para impedir el relay y usar contraseñas largas para que los hashes capturados no se puedan crackear.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K envenenas LLMNR y NBT-NS con Responder, capturas el hash de un usuario de W que escribe mal una ruta y lo crackeas, y después buscas las huellas en W y en la red. Aprendes por qué estos protocolos deben estar desactivados.</p><p><strong>Qué hace el atacante.</strong> Cuando un equipo no encuentra un nombre por DNS, pregunta a toda la red. Responder contesta que es él, el equipo le envía un intento de autenticación y el atacante obtiene un hash que puede crackear o reenviar. Funciona en cualquier red con LLMNR o NBT-NS activos.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Desde K lanza <code>Responder</code> en modo de envenenamiento sobre la interfaz de labnet y deja una captura de red en marcha.</span></li><li><span>En W, con un usuario de laboratorio, abre una carpeta compartida con un nombre mal escrito que no exista en el DNS.</span></li><li><span>Comprueba en K que Responder ha capturado el hash NetNTLMv2 de ese usuario inventado.</span></li><li><span>Crackea ese hash con <code>Hashcat</code> y una lista de palabras, sabiendo que solo caerá si la contraseña de laboratorio es débil.</span></li><li><span>En la captura mira las consultas LLMNR y NBT-NS de W y la respuesta de K reclamando el nombre, y en W busca en Sysmon la conexión SMB hacia K.</span></li><li><span>En W desactiva LLMNR por directiva y NetBIOS sobre TCP/IP en la tarjeta de red, repite la prueba y comprueba que Responder ya no captura nada.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Antes del cambio, paquetes LLMNR al puerto 5355 y NBT-NS al 137 desde W, la respuesta de K, el hash capturado y un Sysmon 3 de W hacia K por el 445. Después, ninguna consulta de ese tipo.</p><p><strong>Cómo limpiar.</strong> Cierra Responder, borra los hashes capturados y deja W con LLMNR desactivado o vuelve a la instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> EVTX-ATTACK-SAMPLES y Security-Datasets de OTRF traen capturas de este ataque para analizar.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/lgandx/Responder" target="_blank" rel="noopener">Responder, repositorio oficial</a></li>
                <li><a href="https://attack.mitre.org/software/S0174/" target="_blank" rel="noopener">MITRE ATT&amp;CK, S0174 Responder</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-hashcat" data-price="free" data-cat="dual" data-added="2026-10-23" data-year="2009">
          <summary>
            <span class="case-year mono">2009</span>
            <div class="case-head-main">
              <p class="case-name">Hashcat</p>
              <p class="case-summary">El crackeador de contraseñas más rápido, que usa la GPU para probar miles de millones de combinaciones por segundo.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1110.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Creado por Jens Steube en 2009 y open source desde 2015. Lo usan pentesters para medir la fortaleza de las contraseñas de una organización, auditores y, por supuesto, atacantes que han robado hashes.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>No adivina la contraseña contra un servicio, trabaja offline sobre el hash robado. Se le indica el tipo con <code>-m</code>, por ejemplo 1000 para NTLM, 5600 para NetNTLMv2 o 13100 para tickets de Kerberoasting, y el modo de ataque con <code>-a</code>, diccionario, fuerza bruta por máscara o diccionario con reglas que generan variantes.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Tras un Kerberoasting, el atacante se lleva los tickets de las cuentas de servicio y los crackea en su propio equipo con un diccionario y reglas. Si la contraseña de la cuenta de servicio es Verano2024!, cae en minutos.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>El crackeo ocurre fuera de tu red, así que no se ve. Lo que se detecta es lo anterior, el volcado de hashes de LSASS o NTDS.dit, la captura con Responder o las peticiones de tickets 4769 con cifrado RC4 propias del Kerberoasting. Hipótesis de caza en el controlador de dominio, muchos 4769 con tipo de cifrado 0x17, RC4, para cuentas de servicio distintas desde un mismo equipo, y 4768 de cuentas sin preautenticación para AS-REP Roasting. En los equipos, el volcado de la SAM a distancia deja un 4624 de tipo 3, el arranque del servicio RemoteRegistry en el log System y accesos a la tubería winreg en el 5145.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Contraseñas largas, frases de más de 15 caracteres, que hacen inviable el crackeo, contraseñas de 25 o más caracteres o gMSA en las cuentas de servicio y prohibir las contraseñas filtradas conocidas.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K vuelcas los hashes de usuarios inventados de W y los crackeas con Hashcat, y después buscas en W la huella del volcado, que es lo único detectable. Aprendes por qué las contraseñas cortas caen enseguida y dónde se puede cazar el ataque.</p><p><strong>Qué hace el atacante.</strong> El atacante roba hashes de contraseñas, de una base de datos o de Active Directory, y los descifra sin conexión probando millones de candidatas por segundo. No toca el servicio, así que no hay bloqueo por intentos. Las contraseñas cortas o comunes caen en minutos.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W crea tres usuarios locales inventados, uno con contraseña débil, otro con una media y otro con una frase larga.</span></li><li><span>Desde K, con una cuenta administradora de laboratorio, vuelca a distancia los hashes NTLM de la SAM de W con <code>impacket-secretsdump</code> o <code>NetExec</code>.</span></li><li><span>Crackea esos hashes en K con <code>Hashcat</code>, primero con una lista de palabras pública y después con reglas, y anota cuánto tarda en caer cada tipo.</span></li><li><span>En W busca el 4624 de tipo 3 desde K, el arranque del servicio RemoteRegistry en el log System y, si tienes auditoría de recursos compartidos, el 5145 sobre winreg.</span></li><li><span>Pasa Hayabusa sobre los EVTX de W y comprueba qué reglas de volcado de credenciales saltan.</span></li><li><span>Escribe una política con longitud mínima y lista de contraseñas prohibidas según lo que viste.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Las contraseñas débiles descifradas en segundos y la frase larga sin descifrar, y en W el inicio de sesión de red y el arranque de RemoteRegistry a la hora del volcado. El crackeo en K no deja nada en W.</p><p><strong>Cómo limpiar.</strong> Borra los usuarios de prueba, los ficheros de hashes y de resultados, y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La herramienta de comprobación de Have I Been Pwned dice si una contraseña ya aparece en filtraciones. Si no quieres tocar W, genera en K hashes de contraseñas inventadas y crackéalos para ver solo la parte de los tiempos.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://hashcat.net/hashcat/" target="_blank" rel="noopener">Hashcat, sitio oficial</a></li>
                <li><a href="https://hashcat.net/wiki/doku.php?id=example_hashes" target="_blank" rel="noopener">Hashcat, tipos de hash</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-nuclei" data-price="freemium" data-cat="dual" data-added="2026-10-23" data-year="2020">
          <summary>
            <span class="case-year mono">2020</span>
            <div class="case-head-main">
              <p class="case-name">Nuclei</p>
              <p class="case-summary">Escáner de vulnerabilidades basado en plantillas YAML que permite comprobar un CVE nuevo en toda tu superficie en minutos.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">T1595.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta open source de ProjectDiscovery publicada en 2020. Su fuerza está en miles de plantillas mantenidas por la comunidad, que suelen aparecer poco después de que se publique una vulnerabilidad importante.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cada plantilla en YAML describe una petición y la respuesta que indica que el objetivo es vulnerable o está mal configurado. Nuclei las lanza a gran velocidad contra listas de objetivos por HTTP, DNS, TCP y otros protocolos, y se integra con otras herramientas de ProjectDiscovery como subfinder o httpx.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Al publicarse una vulnerabilidad crítica en un producto expuesto, un equipo defensivo lanza la plantilla de la comunidad contra todos sus activos públicos y sabe en minutos cuáles son vulnerables. Los atacantes hacen exactamente lo mismo, a veces antes.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>En logs web y del WAF, muchas peticiones distintas con rutas típicas de comprobación de CVEs en poco tiempo, y un user agent que conviene revisar, porque según la versión y la configuración puede ser el de Nuclei o uno de navegador elegido al azar. Hipótesis de caza, una IP que en pocos minutos pide decenas de rutas de productos que no tienes, como paneles o ficheros de configuración conocidos, con muchos 404. Las plantillas que comprueban fallos fuera de banda usan Interactsh, así que consultas DNS desde tus servidores a dominios oast.fun, oast.pro, oast.live, oast.site, oast.online u oast.me indican que una comprobación ha dado positivo.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Usarlo antes que el atacante, como parte del attack surface management, y parchear o retirar lo que aparezca.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Usar plantillas de Nuclei para revisar tu propia aplicación de laboratorio y ver en los logs cómo se ve ese barrido.</p><p><strong>Qué hace el atacante.</strong> Con plantillas YAML lanza miles de comprobaciones muy rápidas contra listas de objetivos para encontrar fallos y configuraciones débiles. Los atacantes lo usan para encontrar víctimas en cuanto sale un fallo nuevo. El defensor lo ve como ráfagas cortas a rutas muy concretas.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta DVWA o Juice Shop en Docker detrás de Nginx.</span></li><li><span>Desde K instala Nuclei y lanza solo las plantillas de exposición y configuración contra L, dentro de labnet.</span></li><li><span>Lee los hallazgos y busca la plantilla de cada uno.</span></li><li><span>Revisa el log de Nginx y localiza las rutas probadas y comprueba qué agente de usuario usó tu versión.</span></li><li><span>Corrige un hallazgo y vuelve a lanzar esa plantilla.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Hallazgos de Nuclei sobre tu aplicación y, en el log, cientos de peticiones a rutas conocidas desde K.</p><p><strong>Cómo limpiar.</strong> Para los contenedores.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El repositorio público de plantillas de Nuclei permite leer qué busca cada una.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/projectdiscovery/nuclei" target="_blank" rel="noopener">ProjectDiscovery, Nuclei</a></li>
                <li><a href="https://docs.projectdiscovery.io/tools/nuclei/overview" target="_blank" rel="noopener">Nuclei, documentación</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-snort" data-price="freemium" data-cat="defensiva" data-added="2026-10-23" data-year="1998">
          <summary>
            <span class="case-year mono">1998</span>
            <div class="case-head-main">
              <p class="case-name">Snort</p>
              <p class="case-summary">El IDS e IPS de red open source por excelencia, con un formato de reglas que se ha convertido en el estándar del sector.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">D3-NTA</span><span class="tag tag-attck">M1031</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Motor de detección y prevención de intrusiones de red creado por Martin Roesch en 1998. Su empresa, Sourcefire, fue comprada por Cisco en 2013, y hoy Cisco Talos mantiene las reglas oficiales. Snort 3 reescribió el motor para trabajar en multihilo y configurarse con Lua.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Funciona en cuatro modos. Sniffer, que muestra el tráfico, packet logger, que lo guarda, IDS o IPS, que aplica reglas, y lectura de PCAP. Cada regla tiene una cabecera con acción, protocolo, IPs, puertos y dirección, y unas opciones con lo que se busca, como content, flags o dsize. En modo IPS se coloca en línea con <code>-Q</code> y el módulo DAQ afpacket, y las reglas con drop o reject cortan el tráfico. En Snort 3 el tráfico pasa antes por inspectores, como stream para reensamblar TCP o http_inspect para normalizar HTTP, y OpenAppID identifica la aplicación aunque use un puerto no estándar. Las alertas se escriben en formatos como alert_fast o alert_json, que es el que conviene enviar al SIEM.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Talos publica reglas para las vulnerabilidades graves en cuanto salen, por ejemplo en cada Patch Tuesday de Microsoft, y las reparte en tres niveles. Community, gratis, Registered, gratis con registro y con 30 días de retraso, y Subscriber, de pago y actualizadas dos veces por semana. El mismo formato de reglas lo entiende Suricata. Las entradas de Talos sobre cada Patch Tuesday enumeran los SID de Snort que cubren las vulnerabilidades del mes, así que el mismo día se puede comprobar si el sensor ya las detecta.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es una herramienta de detección. Para el hunting, sus alertas de baja severidad, como escaneos o user agents raros, son puntos de partida para hipótesis que luego se confirman en los logs del endpoint. Una regla que lleva meses sin saltar merece revisión, porque puede estar rota y no protegiendo. Hipótesis de caza útiles, un equipo interno que dispara reglas de escaneo o de SMB hacia muchos destinos en poco tiempo apunta a reconocimiento interno o movimiento lateral (T1046 y T1021.002), y alertas de las categorías INDICATOR-COMPROMISE o MALWARE-CNC sobre el mismo host en días distintos apuntan a beaconing. Lo práctico es mandar alert_json al SIEM y cruzar cada alerta con los logs de Zeek o con Sysmon 3 del endpoint para saber qué proceso abrió la conexión. Para vigilar el propio sensor revisa las estadísticas de paquetes descartados que da perf_monitor o que Snort imprime al parar, porque un sensor saturado deja pasar tráfico sin avisar.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>En modo IPS frena exploits conocidos mientras llega el parche. Antes de pasar una regla a drop hay que probarla en modo alerta, porque un falso positivo en línea corta tráfico legítimo. No ve QUIC si las reglas solo miran TCP 443. Protege el sensor como un activo crítico, con la interfaz de captura sin IP, la de gestión en una red aparte y las reglas actualizadas de forma automática con PulledPork 3, la herramienta habitual para descargar y combinar los conjuntos de reglas.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K un reconocimiento de red contra L, verlo con reglas propias de Snort y entender cómo una técnica del atacante se convierte en firma de red.</p><p><strong>Qué hace el atacante.</strong> Antes de atacar, un intruso descubre qué equipos están vivos y qué puertos tienen abiertos (T1018 y T1046), y después prueba la web que encuentra con un escáner de vulnerabilidades. Deja huellas muy claras en la red, pings a direcciones consecutivas, ráfagas de SYN hacia muchos puertos y peticiones HTTP con user agents de herramientas. Snort no es un ataque, es el sensor que lo ve, y con esta práctica aprendes a traducir esas huellas en reglas.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>1 h</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L instala Snort 3 en modo IDS con las reglas de la comunidad y levanta en Docker una aplicación vulnerable de práctica como DVWA.</span></li><li><span>Escribe dos reglas locales, una que avise de pings ICMP hacia L y otra que use detection_filter para avisar de muchos SYN desde un mismo origen en pocos segundos.</span></li><li><span>Desde K lanza con <code>nmap</code> un descubrimiento de equipos sobre labnet y después un escaneo SYN de puertos contra L.</span></li><li><span>Desde K pasa <code>nikto</code> contra la aplicación de Docker para generar tráfico de escáner web.</span></li><li><span>En L revisa la salida de alert_fast o alert_json y comprueba qué reglas tuyas y de la comunidad saltaron, con la IP de K como origen.</span></li><li><span>Pasa un PCAP público de Malware-Traffic-Analysis por Snort en modo lectura y anota qué reglas MALWARE-CNC aparecen.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Alertas de tu regla ICMP y de la de SYN con origen en K, y alertas de la comunidad por el escaneo web de Nikto contra la aplicación de Docker.</p><p><strong>Cómo limpiar.</strong> Para Snort y el contenedor de la aplicación vulnerable, y quita las reglas locales si no las necesitas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La sala gratuita de Snort en TryHackMe y los retos de IDS de Blue Team Labs Online.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.snort.org/" target="_blank" rel="noopener">Snort, sitio oficial</a></li>
                <li><a href="https://docs.snort.org/" target="_blank" rel="noopener">Snort 3, documentación</a></li>
                <li><a href="https://docs.snort.org/rules/" target="_blank" rel="noopener">Snort 3, guía de escritura de reglas</a></li>
                <li><a href="https://github.com/shirkdog/pulledpork3" target="_blank" rel="noopener">PulledPork 3, gestor de reglas</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-wazuh" data-price="freemium" data-cat="defensiva" data-added="2026-10-23" data-year="2015">
          <summary>
            <span class="case-year mono">2015</span>
            <div class="case-head-main">
              <p class="case-name">Wazuh</p>
              <p class="case-summary">Plataforma open source que junta HIDS, gestión de logs, inventario de vulnerabilidades y cumplimiento en un solo panel.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">D3-PA</span><span class="tag tag-attck">D3-FA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Nació en 2015 como fork de OSSEC y hoy combina funciones de EDR, SIEM, evaluación de vulnerabilidades y monitorización cloud. Es gratuita, se puede montar en una sola máquina y la usan tanto SOCs pequeños como equipos de GRC.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Sigue un modelo de manager y agentes. Los agentes, en Windows, Linux o macOS, envían datos a un servidor que los procesa. El indexer está basado en OpenSearch y el panel en OpenSearch Dashboards. Los decoders convierten cada log en campos y las reglas, con niveles de 1 a 15, deciden qué se convierte en alerta. Lo que no coincide con ninguna regla no genera alerta y, salvo que se active el archivado completo de eventos (logall), tampoco se guarda. El agente además hace inventario de software y paquetes con Syscollector, que el módulo de vulnerabilidades cruza con fuentes de CVE, y el manager expone una API REST en el puerto 55000.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Incluye File Integrity Monitoring sobre archivos y claves del registro, auditoría contra CIS Benchmarks con cientos de comprobaciones en Windows según la versión de la política, detección de vulnerabilidades por paquete instalado, integración con YARA y VirusTotal, y Active Response para lanzar acciones en los agentes. Sus reglas por defecto ya vienen mapeadas con MITRE ATT&CK, RGPD y PCI DSS. La propia plataforma también ha sido objetivo. En 2025 Akamai documentó dos variantes de Mirai que, desde marzo de ese año, explotaban CVE-2025-24016, una deserialización insegura en la API del servidor de Wazuh corregida en la versión 4.9.1, para sumar a la botnet servidores accesibles y sin parchear.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para vigilar la propia herramienta, un agente que deja de reportar es una alerta en sí misma, porque es lo primero que intenta un atacante. Para cazar con ella, las alertas de FIM sobre rutas como claves SSH o tareas programadas y las reglas sobre Sysmon son el punto de partida. Hipótesis concretas, ráfagas de 4625 desde una misma IP seguidas de un 4624 de tipo 3 o 10 (fuerza bruta que acaba entrando, T1110), un 4720 seguido de un 4732 al grupo Administradores en pocos minutos (cuenta de persistencia, T1136.001 y T1098), y Sysmon 1 con procesos lanzados desde rutas de usuario. Las reglas de Wazuh traen la técnica en el campo rule.mitre.id, así que se puede buscar por ID de ATT&CK en el panel. Para proteger el servidor, vigila en los logs de la API peticiones raras al endpoint de autenticación run_as, el usado en la explotación de CVE-2025-24016.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Active Response puede bloquear una IP o borrar un archivo, pero tarda minutos, así que no sustituye al aislamiento de un EDR. Sirve como capa de visibilidad y cumplimiento en entornos que no pueden pagar un EDR comercial. Mantén el servidor y su API fuera de internet, cambia las credenciales por defecto de la instalación y actualiza al menos a la 4.9.1.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Atacar W desde K con fuerza bruta y una cuenta de persistencia, y cazar todo el ataque en un Wazuh montado en L.</p><p><strong>Qué hace el atacante.</strong> El atacante prueba contraseñas contra un servicio expuesto como SMB o RDP hasta acertar (T1110) y, ya dentro, crea un usuario local y lo mete en Administradores para no perder el acceso (T1136.001 y T1098). Deja en el log de seguridad de W una racha de 4625, el 4624 que la rompe y los eventos 4720 y 4732. Wazuh no es un ataque, es el SIEM que convierte esos eventos sueltos en alertas con nivel.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, L y W</span><span>1 h 30 min</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L instala Wazuh todo en uno con su guion oficial o con Docker, e instala el agente en W con los logs de Sysmon añadidos a su configuración.</span></li><li><span>En W crea una cuenta de laboratorio con una contraseña débil que esté en un diccionario conocido.</span></li><li><span>Desde K lanza fuerza bruta o password spraying contra SMB o RDP de W con <code>hydra</code> o <code>netexec</code> hasta dar con esa contraseña.</span></li><li><span>Con la cuenta conseguida, desde K crea en remoto un usuario local nuevo en W y añádelo al grupo Administradores.</span></li><li><span>En el panel de Wazuh busca las alertas de fallos de inicio de sesión agrupados, de inicio correcto, de creación de usuario y de cambio en grupo privilegiado, y lee la regla y el campo rule.mitre.id de cada una.</span></li><li><span>Revisa dentro de Wazuh el Sysmon 1 que muestra qué proceso creó el usuario en W.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Una alerta de fuerza bruta construida a partir de muchos 4625 con la IP de K, el 4624 que la cierra y las alertas de los eventos 4720 y 4732, cada una con su nivel y su técnica de ATT&amp;CK.</p><p><strong>Cómo limpiar.</strong> Borra el usuario creado y la cuenta débil de W, y desinstala el agente si no lo vas a usar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La demo pública de Wazuh y los módulos gratuitos de SIEM de LetsDefend.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://wazuh.com/" target="_blank" rel="noopener">Wazuh, sitio oficial</a></li>
                <li><a href="https://documentation.wazuh.com/" target="_blank" rel="noopener">Wazuh, documentación</a></li>
                <li><a href="https://www.akamai.com/blog/security-research/2025/jun/botnets-flaw-mirai-spreads-through-wazuh-vulnerability" target="_blank" rel="noopener">Akamai, Mirai explota CVE-2025-24016 en Wazuh</a></li>
                <li><a href="https://helpnetsecurity.com/2025/06/10/unpatched-wazuh-servers-targeted-by-mirai-botnets-cve-2025-24016" target="_blank" rel="noopener">Help Net Security, servidores Wazuh atacados por Mirai</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-misp" data-price="free" data-cat="defensiva" data-added="2026-10-23" data-year="2011">
          <summary>
            <span class="case-year mono">2011</span>
            <div class="case-head-main">
              <p class="case-name">MISP</p>
              <p class="case-summary">Plataforma open source para guardar, relacionar y compartir indicadores de amenazas entre organizaciones.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">STIX</span><span class="tag tag-attck">TAXII</span><span class="tag tag-attck">TLP</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Malware Information Sharing Platform. Nació hacia 2011 en la Defensa belga y hoy la mantiene el CIRCL de Luxemburgo. Es la plataforma de intercambio de inteligencia más extendida entre CERTs, gobiernos y empresas, y en España la plataforma REYES del CCN-CERT se apoya en ella.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Organiza la información en eventos que contienen atributos, como hashes, IPs, dominios o URLs, con su contexto. Usa taxonomías para etiquetar, como el TLP, galaxias para enlazar con actores y técnicas de ATT&CK, y warninglists para avisar de falsos positivos conocidos, como IPs de Google o de CDNs. Se sincroniza con otras instancias, consume feeds y exporta a STIX, a reglas de Snort o Suricata y a listas para el SIEM. Cada atributo lleva el flag to_ids, que decide si se exporta como indicador de detección, y los sightings registran cuándo y dónde se ha vuelto a ver.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Ejemplo ilustrativo. Un CERT sectorial publica en MISP los indicadores de una campaña de phishing contra bancos con etiqueta TLP AMBER. Las entidades conectadas los reciben por sincronización y su SIEM empieza a buscarlos en minutos, sin copiar nada a mano. Un uso público y documentado es el feed OSINT de CIRCL, que convierte informes de proveedores en eventos MISP que cualquier instancia consume gratis, igual que ThreatFox de abuse.ch, que ofrece su exportación en formato MISP.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es fuente de detección. Los indicadores se exportan al SIEM, al firewall o al EDR. Conviene revisar las warninglists antes de bloquear, porque un IOC sin curar puede tumbar un servicio legítimo. Para el hunting lo que más rinde es la búsqueda retroactiva. Cuando llega un evento nuevo se buscan sus indicadores hacia atrás en los logs de DNS, proxy y Sysmon 3 y 22 de las últimas semanas, y cada coincidencia vuelve a MISP como sighting. Un mismo hash o dominio que correla con eventos de varias organizaciones indica una campaña activa y sube la prioridad.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Respeta siempre el TLP de cada evento, también al exportarlo a tickets o a otras herramientas. Romper la etiqueta puede incumplir acuerdos y cortar el acceso a la comunidad que comparte contigo. Protege también la instancia, con autenticación fuerte, claves de API por usuario con los permisos justos y revisión periódica de las organizaciones con las que se sincroniza.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K una descarga de herramienta contra W, convertir sus huellas en un evento de MISP y comprobar que el indicador exportado caza la repetición del ataque.</p><p><strong>Qué hace el atacante.</strong> Tras el acceso inicial, el atacante baja su siguiente herramienta desde un servidor que controla (T1105). Esa infraestructura deja indicadores, la IP y el puerto del servidor, la URL y el hash del fichero, que son justo lo que se comparte en MISP. MISP no es un ataque, sirve para que esos indicadores lleguen con contexto al SIEM o al IDS de todos.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, L y W</span><span>1 h 30 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta MISP con su docker-compose oficial y activa algunos feeds gratuitos, como los de abuse.ch o el OSINT de CIRCL.</span></li><li><span>En K sirve por HTTP el fichero de prueba EICAR, que todos los antivirus reconocen y no hace nada.</span></li><li><span>Desde K, por WinRM con Invoke-AtomicRedTeam, lanza en W la prueba de Atomic Red Team de T1105 con la URL apuntando a ese fichero.</span></li><li><span>En W anota en Sysmon 1, 3 y 11 la línea de comandos, la conexión a K y el hash del fichero.</span></li><li><span>Crea en MISP un evento con la IP de K, la URL y el hash, márcalos para IDS, etiquétalo con TLP y la técnica T1105, y revisa las warninglists.</span></li><li><span>Exporta el evento como reglas para Snort o Suricata o como lista para tu SIEM, repite la descarga y registra la coincidencia como sighting.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> El evento con sus atributos y etiquetas, sus correlaciones con los feeds si las hay, y una alerta del IDS o del SIEM con la IP de K al repetir la descarga.</p><p><strong>Cómo limpiar.</strong> Borra el fichero de prueba de W, para el servidor web de K y para y borra los contenedores de MISP.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La documentación y el material de formación gratuito del proyecto MISP.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.misp-project.org/" target="_blank" rel="noopener">MISP Project, sitio oficial</a></li>
                <li><a href="https://www.circl.lu/services/misp-malware-information-sharing-platform/" target="_blank" rel="noopener">CIRCL, MISP</a></li>
                <li><a href="https://www.circl.lu/doc/misp/feed-osint/" target="_blank" rel="noopener">CIRCL, feed OSINT para MISP</a></li>
                <li><a href="https://threatfox.abuse.ch/export/" target="_blank" rel="noopener">ThreatFox, exportaciones</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
