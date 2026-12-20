/* Dossier de Amenazas · casos 08 · fichas en HTML dentro de #case-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('case-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case" id="case-flashhole" data-cat="apt" data-added="2026-10-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Operation FlashHole — Lazarus vuelve a abusar de INISAFE CrossWeb EX, ahora con criptografía post-cuántica en el C2</p>
              <p class="case-summary">Kaspersky documenta una nueva ola contra constructoras y fabricantes surcoreanos que reutiliza el software de firma obligatorio del país y cifra su canal de mando con ML-KEM-1024, el algoritmo del nuevo estándar NIST.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">T1566.002</span>
                <span class="tag tag-attck">T1574.001</span>
                <span class="tag tag-attck">T1102.002</span>
                <span class="tag tag-attck">T1573</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Kaspersky publicó el 27 de octubre de 2026 en Securelist el análisis de Operation FlashHole, una campaña de Lazarus (alineado con Corea del Norte) activa desde al menos julio de 2025 contra al menos tres organizaciones surcoreanas de construcción, desarrollo de software y fabricación de equipos de comunicación por cable. Kaspersky la presenta como continuación directa de Operation SyncHole, documentada en abril de 2025, y del abuso de INISAFE CrossWeb EX que el grupo mantiene desde al menos 2021 con las familias Racket y DeathNote. El software abusado no es nuevo, lo nuevo es cómo cifra ahora su canal de mando.</p>
              <p>Kaspersky ya había adelantado la campaña el 21 de octubre de 2026 en una nota de prensa y en su Security Analyst Summit de Bali. Ahí añade que el operador usó IA para adaptar las webs falsas a cada objetivo (un CV de desarrollador en GitHub Pages, ligado a la cuenta de GitHub usada como C2, llevaba una foto generada por IA) y que esa cuenta de GitHub se creó en septiembre de 2025.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El vector inicial es spear-phishing con enlaces a portafolios o CVs falsos, a veces alojados en GitHub Pages. Al visitar el sitio, CrossWeb EX (software de autenticación por certificado y firma electrónica obligatorio en banca online y portales del gobierno surcoreano) lanza <code>fsquirt.exe</code> y carga por sideloading la DLL de TechHub, el downloader inicial. TechHub trae de GitHub a TouchHub, que instala TOUCHSHIFT suplantando <code>mscoree.dll</code> para persistencia y relanza una instancia de TechHub completamente en memoria. Desde ahí, TechHub recupera ClientHub, un backdoor no documentado hasta ahora que habla por HTTPS o, en otra variante, por la API de Dropbox, y carga en memoria LPEClient, la herramienta de perfilado de víctimas que Lazarus usa desde 2019, que a su vez entrega Cubridge para orquestar módulos adicionales. La novedad real está en el saludo del canal de mando, que usa ML-KEM-1024 (ver glosario), el mecanismo de encapsulado de claves post-cuántico que NIST estandarizó en FIPS 203, algo que Kaspersky rastrea en código de la familia desde septiembre de 2024. Según la nota de prensa de Kaspersky, es la versión actualizada de LPEClient la que negocia con ML-KEM-1024 la conexión cifrada con su servidor antes de bajar y ejecutar en memoria el resto de módulos.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Las tres organizaciones surcoreanas confirmadas tenían Windows completamente parcheado, la cadena de ataque no depende de ningún CVE de Windows sin corregir sino de que la víctima confíe en CrossWeb EX y abra el enlace del señuelo. Kaspersky no asigna CVE, aunque sí apunta a una posible vulnerabilidad del propio CrossWeb EX como punto de entrada. Kaspersky señala que la cadena de ejecución inicial vive casi por completo en memoria, sin tocar disco más que para la DLL de persistencia, lo que explica por qué ninguna de las tres víctimas la detectó por sus propios medios. Un aviso de julio de 2026 de KISA, la agencia surcoreana de ciberseguridad, ya alertaba del abuso de este tipo de software de seguridad obligatorio, sin relacionarlo todavía con esta oleada concreta (dato sin confirmar, ese aviso no aparece en las fuentes de esta ficha, y la nota de Kaspersky remite en cambio a un aviso de AhnLab ASEC sobre una vulnerabilidad en software de seguridad financiera).</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, cualquier proceso hijo de <code>fsquirt.exe</code> que cargue una DLL sin firmar es un patrón que no debería darse en un uso legítimo de CrossWeb EX, igual que cualquier instancia de <code>mscoree.dll</code> que no corresponda al runtime de .NET esperado en ese host. Fuentes de datos, en el endpoint, creación de proceso de <code>fsquirt.exe</code> seguida de carga de módulo sin firmar (Sysmon, ver ficha en Herramientas, Event ID 7), y presencia de TOUCHSHIFT suplantando <code>mscoree.dll</code>; en red, tráfico saliente hacia GitHub o hacia la API de Dropbox desde procesos que no son un cliente git ni una app de sincronización reconocida, y un saludo TLS con un perfil de cifrado post-cuántico infrecuente en el tráfico habitual de la organización, señal todavía rara que vale la pena cazar activamente mientras lo sigue siendo. El propio análisis de Kaspersky en Securelist detalla además reglas YARA (ver glosario) para TechHub, TouchHub y ClientHub.</p>
              <p>Hipótesis complementaria, un proceso lanzado en la cadena del navegador o de CrossWeb EX que en los minutos siguientes abre conexiones a raw.githubusercontent.com, a un dominio github.io o a content.dropboxapi.com sin ser un cliente Git ni la app de Dropbox. En Sysmon se enlazan por ProcessGuid el evento 1 del binario legítimo, el 7 de la DLL sin firmar en una ruta escribible por el usuario, el 11 si escribe la DLL de persistencia y los eventos 3 y 22 hacia GitHub o Dropbox. Una DLL llamada mscoree.dll fuera de System32 y del directorio del .NET Framework es por sí sola un indicador fuerte.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Restringir o parchear CrossWeb EX a la versión que corrija el vector de carga usado por <code>fsquirt.exe</code>, y tratar cualquier software de seguridad obligatorio por regulación, como este, con el mismo escrutinio que cualquier otro software de terceros con privilegios elevados. Reforzar el whitelisting de aplicaciones para bloquear DLLs sin firmar cargadas por procesos legítimos del sistema, el sideloading sigue siendo la puerta de entrada real aquí, no un fallo de parcheo. Para equipos que evalúen su propia postura ante C2 cifrado, empezar ya a inventariar qué tráfico saliente usaría primitivas post-cuánticas en los próximos años, porque Lazarus ya lo hace desde 2024.</p>
              <p>Kaspersky no cita todavía una versión corregida concreta de CrossWeb EX, así que mientras tanto conviene seguir las actualizaciones de INISAFE, retirar el plugin de los equipos que no lo necesiten y vigilar con especial cuidado a los perfiles de RRHH y de selección, que son quienes abren CVs y portafolios de desconocidos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzas desde K un sideloading de DLL contra W con un señuelo de currículum, haces que el implante pida una segunda pieza a un repositorio Git de labnet y después cazas en Sysmon la cadena completa, del navegador a la DLL y a la conexión saliente.</p><p><strong>Qué hace el atacante.</strong> Lazarus manda enlaces a portafolios o CVs falsos, a veces con foto generada por IA. Al visitarlos, el software de firma obligatorio en Corea lanza un ejecutable legítimo de Windows que carga por sideloading la DLL del atacante. Esa DLL descarga más piezas desde GitHub o Dropbox, persiste suplantando <code>mscoree.dll</code> y abre un canal de mando cifrado con criptografía post-cuántica. Huellas, un binario firmado cargando una DLL sin firmar desde una ruta de usuario, conexiones a GitHub o Dropbox desde un proceso que no es cliente Git y casi nada en disco.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Haz una instantánea de W y comprueba que Sysmon registra carga de imágenes (evento 7), creación de ficheros (11), conexiones de red (3) y consultas DNS (22).</span></li><li><span>Desde K sirve en labnet una página de currículum falso con un enlace a un ZIP que contiene un ejecutable firmado y una DLL de prueba inofensiva, siguiendo la prueba de <code>Atomic Red Team</code> para T1574.001.</span></li><li><span>En W descarga el ZIP con el navegador, ejecútalo como lo haría la víctima y comprueba que la DLL de prueba se carga.</span></li><li><span>Levanta en K un servidor <code>Gitea</code> en labnet y haz que W descargue de él un fichero de segunda fase con una herramienta del propio sistema, para imitar el paso de TechHub a GitHub.</span></li><li><span>En W pasa <code>Hayabusa</code> sobre los EVTX de Sysmon, localiza el evento 7 de la DLL sin firmar junto al binario firmado y revisa con Sysinternals <code>Autoruns</code> qué ejecutables cargan DLL desde carpetas de usuario.</span></li><li><span>Relaciona por ProcessGuid los eventos 1, 7, 3 y 22 del mismo proceso y escribe una regla Sigma que avise cuando un binario firmado cargue una DLL sin firmar fuera de System32.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Un evento Sysmon 7 con Signed en false para la DLL cargada por el binario firmado desde la carpeta de descargas, seguido de eventos 3 y 22 del mismo proceso hacia el Gitea de K.</p><p><strong>Cómo limpiar.</strong> Restaura la instantánea de W, para Gitea en K y borra el ZIP y los logs.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los logs grabados de sideloading de EVTX-ATTACK-SAMPLES, los retos de Blue Team Labs Online sobre sideloading y los informes de AhnLab ASEC sobre Lazarus.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://securelist.com/lazarus-operation-flashhole/121541/" target="_blank" rel="noopener">Kaspersky Securelist — Operation FlashHole</a></li>
                <li><a href="https://thehackernews.com/2026/10/lazarus-abuses-south-korean-security.html" target="_blank" rel="noopener">The Hacker News — Lazarus Abuses South Korean Security Software to Deploy Malware Using Post-Quantum Encryption</a></li>
                <li><a href="https://www.kaspersky.com/about/press-releases/kaspersky-identifies-new-lazarus-apt-campaign-utilizing-ai-and-post-quantum-encryption" target="_blank" rel="noopener">Kaspersky — Nota de prensa sobre la nueva campaña de Lazarus con IA y cifrado post-cuántico</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-http2shell" data-cat="supply" data-added="2026-10-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">HTTP2Shell — un desbordamiento de búfer en el decoder de Brotli, de Node.js a parches de emergencia en .NET</p>
              <p class="case-summary">CVE-2026-111497 afecta a la librería de compresión que casi cualquier stack HTTP decodifica sin pensarlo, con exploits de prueba de concepto ya publicados y, desde el 27 de octubre, explotación confirmada por CISA, aunque sin campaña, actor ni víctimas públicas.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de suministro</span>
                <span class="tag tag-attck">T1190</span>
                <span class="tag tag-attck">T1588.005</span>
                <span class="tag tag-attck">T1588.006</span>
                <span class="tag tag-attck">T1595.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Divulgado el 22 de octubre de 2026 y ampliamente cubierto desde el 26, se hizo público <code>CVE-2026-111497</code>, ya conocido en la comunidad como HTTP2Shell, Broccoli2Shell o Node2Shell, un desbordamiento de búfer (ver glosario) en el decoder en C de Brotli, la librería de compresión de Google que Node.js integra de serie y que decenas de clientes HTTP en Python (urllib3, requests, httpx, aiohttp) y en otros lenguajes reutilizan como dependencia. Afecta a las versiones 1.0.3 a 1.0.9, 1.1.0 y 1.2.0 de Brotli. Cuando se redactó esta ficha no había constancia pública de explotación activa, solo de exploits de prueba de concepto (PoC) ya circulando, y Microsoft publicó un parche de emergencia de .NET en domingo, señal de la urgencia percibida más que de un ataque confirmado. Eso cambió el 27 de octubre de 2026, cuando CISA confirmó que ya se estaba explotando y lo añadió a su catálogo KEV, con plazo para las agencias federales hasta el 10 de noviembre. CISA no ha dicho quién lo explota ni contra quién, y su descripción habla de un valor de retorno no comprobado (unchecked return value), mientras BleepingComputer lo describe como escritura fuera de límites.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El decoder streaming de Brotli mantiene un búfer interno de solo ocho bytes para acumular datos mientras espera más entrada. Un flujo Brotli manipulado puede forzar un cambio de bloque inválido que el decoder interpreta de forma equivocada como una simple petición de más datos en vez de como un error de formato irrecuperable, así que sigue añadiendo bytes a ese búfer de ocho bytes mucho más allá de su tamaño, corrompiendo memoria adyacente. Dos vectores lo disparan, que la víctima descomprima una respuesta HTTP comprimida maliciosa al visitar una URL, o que un servidor reciba y descomprima una petición comprimida maliciosa enviada directamente contra él. Imperva confirmó que la corrupción de memoria resultante puede escalar hasta ejecución remota de código, no solo a una caída del proceso o a exposición de memoria.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El propio equipo de Node.js describe el fallo exactamente así, un cambio de bloque inválido reportado como una necesidad temporal de más datos en lugar de como un error de formato permanente. El parche llegó en cascada, primero en el propio Brotli de Google (versiones 1.0.10, 1.1.1 y 1.2.1) y en Node.js (22.23.4, 24.22.1 y 26.12.1) el 21 de octubre, con divulgación pública el 22 y los paquetes Python ya corregidos en PyPI el 23, hasta llegar al parche de emergencia de Microsoft para .NET el fin de semana del 25 y 26, que según BleepingComputer permite escalada de privilegios en sistemas con una versión vulnerable de .NET.</p>
              <p>Nota de alcance de la revisión. A fecha de esta revisión la única prueba de explotación es la confirmación genérica de CISA, sin campaña, actor ni víctima documentada, así que esta ficha es candidata a pasar al Libro de CVEs.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, cualquier caída repetida o reinicio inesperado de un proceso Node.js, de un cliente Python con soporte Brotli activado, o de un servicio .NET que procese contenido comprimido de origen externo merece revisarse como posible intento de explotación, no solo como un fallo de estabilidad. Fuentes de datos, logs de crash y volcados de memoria del proceso afectado justo después de recibir una respuesta o petición HTTP con cabecera <code>Content-Encoding brotli</code>, y en el perímetro, tráfico con esa misma cabecera hacia o desde hosts que normalmente no la usan. Mientras no exista una firma pública de explotación, la caza más eficaz es de inventario, qué servicios propios siguen corriendo una versión vulnerable de Node.js, de las librerías Python citadas o de .NET sin el parche de emergencia.</p>
              <p>Con la explotación ya confirmada, la caza debe salir del inventario. En el perímetro, peticiones entrantes con Content-Encoding br hacia servicios que nunca anuncian soporte de Brotli, y cuerpos br anormalmente pequeños o truncados. En el host, correlacionar cada caída o reinicio del proceso (journalctl, docker events, en Windows el Event ID 1000 de Application Error y el 7031 o 7034 del Service Control Manager) con la petición inmediatamente anterior en el log del proxy inverso, y vigilar procesos hijo inesperados de node, python o dotnet tras una de esas caídas (auditd execve, Sysmon 1 o Event ID 4688).</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Actualizar sin demora a las versiones corregidas de Brotli, Node.js, los paquetes <code>brotli</code> y <code>brotlicffi</code> de Python, y aplicar el parche de emergencia de Microsoft para .NET, reiniciando después los procesos afectados y reconstruyendo cualquier imagen de contenedor que empaquete una copia propia de Brotli, actualizar solo la librería del sistema no corrige una copia embebida en la aplicación. Si no es posible parchear de inmediato, quitar el soporte de Brotli en aplicaciones Python que puedan prescindir de él y bloquear en el proxy o en el firewall las peticiones entrantes comprimidas con Brotli, aunque eso no cierra la vía de la respuesta HTTP maliciosa.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzas desde K flujos Brotli malformados contra un servicio Node.js vulnerable en L, compruebas que el proceso cae y luego buscas en L y en la red las huellas de cada intento, antes y después de parchear.</p><p><strong>Qué hace el atacante.</strong> Manda a un servidor que descomprime Brotli de entrada, o sirve a un cliente vulnerable, un flujo con un cambio de bloque inválido. El decoder lo toma como falta de datos y sigue escribiendo en un búfer de ocho bytes, lo que corrompe memoria y como mínimo tumba el proceso. Huellas, peticiones con Content-Encoding br, reinicios del servicio y volcados de memoria justo después.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker una aplicación Node.js de prueba con una versión vulnerable (anterior a 22.23.4) que descomprima cuerpos Brotli de entrada, detrás de Nginx con log de acceso, y otra igual con la versión corregida.</span></li><li><span>Desde K genera con una herramienta de fuzzing como <code>radamsa</code> variantes malformadas de un cuerpo Brotli válido y envíalas con <code>curl</code> o <code>ffuf</code> a las dos aplicaciones, solo dentro de labnet.</span></li><li><span>Comprueba desde K qué peticiones dejan sin respuesta a la versión vulnerable y cuáles reciben un error limpio en la corregida.</span></li><li><span>En L revisa con <code>journalctl</code> y <code>docker events</code> los reinicios del contenedor vulnerable y anota la hora de cada caída.</span></li><li><span>Cruza esas horas con el log de Nginx y con <code>Zeek</code> en L para localizar la petición con Content-Encoding br que precede a cada caída.</span></li><li><span>Escribe una alerta para reinicios repetidos del proceso tras peticiones Brotli y una comprobación de inventario que compare las versiones de Node.js, de los paquetes brotli de Python y de .NET con los avisos.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En la versión vulnerable, eventos die y restart en docker events justo después de una petición br de K en el log de Nginx. En la corregida, respuestas de error sin caída.</p><p><strong>Cómo limpiar.</strong> Para y borra los dos contenedores y las capturas de Zeek.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La base de datos de avisos de GitHub, la página de seguridad de Node.js y la entrada del catálogo KEV de CISA permiten comprobar versiones sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.bleepingcomputer.com/news/security/critical-http2shell-brotli-vulnerability-triggers-emergency-patches/" target="_blank" rel="noopener">BleepingComputer — Critical 'HTTP2Shell' Brotli Vulnerability Triggers Emergency Patches</a></li>
                <li><a href="https://nodejs.org/en/blog/vulnerability/october-2026-security-releases" target="_blank" rel="noopener">Node.js — October 2026 Security Releases</a></li>
                <li><a href="https://www.imperva.com/blog/node2shell-from-brotli-data-to-remote-code-execution/" target="_blank" rel="noopener">Imperva — Node2Shell, From Brotli Data to Remote Code Execution</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/microsoft/microsoft-releases-emergency-net-patches-for-critical-brotli-flaw/" target="_blank" rel="noopener">BleepingComputer — Microsoft Releases Emergency .NET Patches for Critical Brotli Flaw</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/cisa-warns-of-hackers-now-exploiting-critical-node2shell-flaw/" target="_blank" rel="noopener">BleepingComputer — CISA warns of hackers now exploiting critical Node2Shell flaw</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-artexarrest" data-cat="ai" data-added="2026-10-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Detención por ARTEX en Corea del Sur — Corea del Sur detiene a un ex-pentester que usó ARTEX AI para extorsionar a más de 90 organizaciones</p>
              <p class="case-summary">La Policía Metropolitana de Seúl lo describe como el primer arresto del país ligado a hacking a gran escala apoyado en IA generativa, con 8,2 millones de registros robados y 38 demandas de rescate sin cifrar nada.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Abuso de agentes</span>
                <span class="tag tag-attck">T1588.007</span>
                <span class="tag tag-attck">T1657</span>
                <span class="tag tag-attck">T1567</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>La Policía Metropolitana de Seúl confirmó el 26 de octubre de 2026, según recoge Yonhap, la detención de siete sospechosos por una brecha que afectó a más de 90 organizaciones surcoreanas, con un líder descrito como un hacker autodidacta de 32 años que trabajó en una empresa de ciberseguridad entre 2019 y 2022. La policía lo presenta como el primer arresto del país relacionado con hacking a gran escala apoyado en IA generativa. El caso es distinto del abuso de ARTEX (ver ficha en Herramientas) por Storm-0940 contra ConnectWise ya recogido en este dossier, aquí no hay atribución a ningún Estado, es delincuencia común con una herramienta de IA agéntica de acceso abierto.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Según la policía, el sospechoso principal empezó a atacar organizaciones en septiembre de 2025 con herramientas convencionales y adoptó utilidades de IA a finales de agosto de 2026 para ampliar el alcance de sus intrusiones, entre ellas ARTEX, el mismo framework de pentesting agéntico de código abierto que CrowdStrike documentó siendo usado contra Shinhan Bank, KB Kookmin Bank y Hana Bank por un actor de habla china distinto. A diferencia de un ataque de ransomware clásico, no hay cifrado de por medio, el modelo de negocio es puramente de extorsión, amenazar con filtrar los datos robados si la víctima no paga, en 38 de los incidentes con una demanda de 360 millones de wones, unos 270.000 dólares. Los investigadores rastrearon a los sospechosos a partir de los logs de servidor de las entidades vulneradas y usaron una herramienta de IA propia de la policía para analizar las pruebas recuperadas.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Entre las víctimas hay institutos educativos, hospitales, grandes corporaciones y hasta campos de golf, sin que la policía haya identificado públicamente ninguna por nombre. La policía calcula en 8,2 millones el número de registros robados en total. El líder fue arrestado el 15 de octubre, formalmente detenido el 17 y remitido a fiscalía el 23, mientras los otros seis sospechosos siguen bajo investigación sin estar detenidos, y la policía dice estar investigando ahora si parte de los datos robados ya se ha filtrado en mercados de la dark web.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, para cualquier organización surcoreana o con exposición en ese ecosistema, tráfico saliente hacia servicios de IA agéntica de terceros desde servidores que no deberían tener ese patrón de consumo es la misma señal ya documentada en la ficha de ARTEX de este dossier. Fuentes de datos, logs de acceso de servidor con ráfagas de peticiones automatizadas fuera de un horario de uso humano reconocible, justo el rastro que permitió a los investigadores identificar a los sospechosos aquí, y alertas de exfiltración masiva de bases de datos completas en una sola sesión en vez de consultas puntuales. Una nota de rescate que exige pago sin que haya habido cifrado previo es en sí misma un indicador de que ya hubo exfiltración completa antes de la demanda, no una amenaza vacía.</p>
              <p>Fuentes de datos concretas para esa caza. En el servidor web, picos de respuestas 500 o de errores de base de datos seguidos de respuestas de tamaño muy superior a la media hacia la misma IP (la firma de una inyección SQL que pasa a volcar tablas). En la base de datos, consultas SELECT sin filtro sobre tablas completas o volcados con mysqldump o pg_dump lanzados por el usuario del servicio web (auditd execve en Linux, Sysmon 1 o Event ID 4688 en Windows). En red, sesiones largas de salida con volumen alto hacia VPS o servicios de almacenamiento en la nube justo después de esas consultas.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Aplicar a las aplicaciones expuestas el mismo rigor de parcheo y segmentación que si el atacante fuera a mano, la IA agéntica solo acelera el reconocimiento y la explotación, no inventa vectores nuevos. Preparar de antemano un protocolo de respuesta a extorsión sin cifrado, incluyendo cuándo notificar a las autoridades y cuándo no negociar, para no decidirlo por primera vez bajo presión de un plazo de pago. Vigilar menciones a datos propios en foros o canales de Telegram de venta de brechas surcoreanas, el propio ecosistema de ARTEX ya tiene un historial de operadores preguntando a su IA dónde vender ese tipo de datos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzas desde K un framework de pentesting agéntico contra una aplicación vulnerable de L, vuelcas su base de datos y reconstruyes después la intrusión solo con los logs, como hicieron los investigadores de Seúl.</p><p><strong>Qué hace el atacante.</strong> Un ex-pentester empezó con herramientas normales y luego usó un framework de pentesting con agentes de IA para atacar a más organizaciones a la vez. Robaba datos y extorsionaba sin cifrar nada. Las huellas siguen siendo las de siempre, escaneos, pruebas de fallos, accesos y descargas masivas de bases de datos, solo que más rápidas y en ráfagas fuera de un horario humano.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta DVWA o OWASP Juice Shop en Docker detrás de Nginx con log de acceso, y en K un modelo local con <code>Ollama</code>.</span></li><li><span>Desde K lanza contra esa aplicación un framework agéntico de código abierto como <code>PentAGI</code> (ver ficha en Herramientas) conectado al modelo local, con el alcance limitado a la IP de L.</span></li><li><span>Deja que el agente encuentre y explote una inyección SQL y vuelque la tabla de usuarios, y redacta tú en K una nota de extorsión de ejemplo sin cifrar nada.</span></li><li><span>En L carga el log de acceso en <code>Splunk Free</code> o recórrelo con <code>grep</code> y <code>awk</code>, y separa por IP las fases de escaneo, prueba de fallos y descarga de datos.</span></li><li><span>Construye una línea de tiempo con la primera y la última petición de cada fase y mide el intervalo medio entre peticiones.</span></li><li><span>Anota qué alerta te habría avisado en la primera fase y cuál en la descarga masiva.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Una línea de tiempo con las fases claras, ráfagas de peticiones separadas por milisegundos y la misma IP pasando de escanear a recibir respuestas muy grandes con datos de la base.</p><p><strong>Cómo limpiar.</strong> Para y borra los contenedores, el modelo si no lo vas a usar y el índice de Splunk.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de análisis de logs web de CyberDefenders y los logs públicos de SecRepo.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="http://www.yna.co.kr/view/AKR20261026075100004" target="_blank" rel="noopener">Yonhap News Agency — detención del grupo que usó ARTEX AI</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/former-pentester-used-artex-ai-to-steal-82-million-data-records/" target="_blank" rel="noopener">BleepingComputer — Former Pentester Used ARTEX AI to Steal 8.2 Million Data Records</a></li>
                <li><a href="https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/" target="_blank" rel="noopener">CrowdStrike — Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-blackx-bootkit" data-cat="apt" data-added="2026-10-27" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">BlackX — BlackX, el bootkit UEFI heredero de BlackLotus que vuelve a explotar Baton Drop contra embajadas de Asia Central</p>
              <p class="case-summary">Kaspersky vincula con confianza media a APT41 un bootkit que arranca antes que Windows, neutraliza Kaspersky y Avast desde el kernel y saca datos por Google Drive, OneDrive y Yandex.Disk.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">T1542.003</span>
                <span class="tag tag-attck">T1553.006</span>
                <span class="tag tag-attck">T1685</span>
                <span class="tag tag-attck">T1574.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Kaspersky publicó el 24 de octubre de 2026 en Securelist el análisis de BlackX, un bootkit UEFI visto en una campaña de espionaje de comienzos de 2026 contra entidades diplomáticas de Tayikistán, Uzbekistán y Turkmenistán. Kaspersky lo atribuye con confianza media a APT41 (también conocido como Brass Typhoon, Wicked Panda o Barium), apoyándose en un informe previo de ESET sobre la familia FishMonger y en coincidencias de cadenas de código y de técnicas de carga lateral de DLL. No es una vulnerabilidad nueva, es un atacante reutilizando con una implementación propia un fallo de 2022 que Microsoft nunca terminó de cerrar del todo.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>BlackX exige que el atacante ya tenga privilegios de administrador o acceso físico al equipo, el mismo requisito que pedía BlackLotus. Explota <code>CVE-2022-21894</code>, conocido como Baton Drop (CVSS 4.4), para saltarse Secure Boot (ver glosario) cargando un gestor de arranque de Windows antiguo y vulnerable que todavía conserva una firma válida bajo el certificado "Windows Production PCA 2011". A partir de ahí instala sus propias Machine Owner Keys para cargar archivos EFI arbitrarios y despliega un driver de kernel, firmado con un certificado hoy revocado, que manipula procesos de seguridad, callbacks del registro y proveedores de ETW, con rutinas específicas que solo se activan si detecta Kaspersky o Avast, aunque Kaspersky asegura que esas rutinas no logran afectar a sus propios productos. Para ocultar sus archivos en disco, el malware lanza la calculadora de Windows cada vez que alguien intenta abrirlos. Dos cargas útiles completan el paquete, un RAT que usa Google Drive, OneDrive o Yandex.Disk como canal de mando y control, y OxiDLLRunner, una DLL en Rust ofuscada con OLLVM que se carga por sideloading desde un falso <code>googleupdate.exe</code> y contacta después con el dominio <code>archivetj[.]com</code>.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Kaspersky documentó la campaña contra agencias diplomáticas de los tres países citados, todas ellas con Windows completamente parcheado, porque el parche de Microsoft para Baton Drop no revoca el certificado vulnerable de forma automática, hay que añadirlo a mano a la lista de revocación DBX. El certificado "Windows Production PCA 2011" expiró el 19 de octubre de 2026, pero su expiración por sí sola no impide que los binarios ya firmados con él sigan cargando, solo bloquearlo de forma explícita en el DBX lo consigue. Kaspersky encontró en las muestras de BlackX fragmentos de código ausentes del repositorio público filtrado de BlackLotus, señal de que el grupo o hizo ingeniería inversa de la familia original o compró una copia privada de su código fuente.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, un equipo con Secure Boot activado pero sin la revocación manual del certificado "Windows Production PCA 2011" en su DBX sigue expuesto aunque Windows Update diga que está al día, conviene auditar ese estado por separado del nivel de parcheo. Fuentes de datos, en el propio firmware, el inventario de EFI y de Machine Owner Keys instaladas, cualquier MOK ajena a la gestionada por la organización es sospechosa; en el sistema operativo, creación de proceso de la calculadora (<code>calc.exe</code>) justo después de un intento de acceso a un archivo, y carga de un driver con el certificado ya revocado que documentó Kaspersky; en red, DNS y tráfico saliente hacia <code>archivetj[.]com</code> y hacia las tres nubes citadas desde procesos que no son el cliente oficial de esas nubes. Más fuentes de datos, Sysmon 7 con la DLL de OxiDLLRunner cargada por un <code>googleupdate.exe</code> fuera de la ruta de instalación de Google, Sysmon 6 con la carga del driver firmado con el certificado revocado, modificaciones de registro (Sysmon 13) sobre la configuración de proveedores de ETW, y la caída repentina de eventos de un proveedor de telemetría, que en sí misma es una señal. Para el arranque, el log TCG del TPM que genera Measured Boot (ver glosario) permite comparar los gestores de arranque cargados con la línea base del equipo, y el log System recoge los eventos de Microsoft-Windows-TPM-WMI que Microsoft documenta para el estado de las actualizaciones de certificados de Secure Boot.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Aplicar la guía de Microsoft para revocar gestores de arranque vulnerables añadiendo explícitamente el certificado "Windows Production PCA 2011" al DBX de Secure Boot, el parche de Patch Tuesday por sí solo no basta. Tratar la expiración de un certificado de firma como un evento administrativo, nunca como una mitigación de seguridad, BlackX es la prueba de que un certificado caducado sigue siendo válido para cargar binarios ya firmados mientras no esté en una lista de revocación. En entornos de alto riesgo diplomático o gubernamental, inventariar de forma periódica las Machine Owner Keys instaladas en cada equipo, no solo los certificados raíz.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Vas a reproducir desde K contra W la parte de BlackX que es segura en laboratorio, el reconocimiento del estado de Secure Boot que hace el atacante antes de instalar el bootkit y la carga lateral de una DLL desde un binario firmado, y cazarlas en Sysmon. El bootkit en sí no se reproduce.</p><p><strong>Qué hace el atacante.</strong> Con administrador o acceso físico carga un gestor de arranque antiguo firmado, explota Baton Drop para saltarse Secure Boot, registra sus propias MOK (ver glosario) y carga un driver que intenta cegar a Kaspersky y Avast. Después despliega un RAT con C2 en nubes públicas y OxiDLLRunner por carga lateral desde un falso googleupdate.exe. Deja MOK ajenas, un driver con certificado revocado, DLL cargadas desde rutas raras y tráfico a nubes desde procesos que no son sus clientes.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Crea W como VM con firmware UEFI y Secure Boot activado, y desde K abre una sesión remota con <code>Evil-WinRM</code> usando las credenciales de administrador de laboratorio.</span></li><li><span>Desde esa sesión consulta el estado de Secure Boot y el contenido de las variables db y dbx, como haría el atacante para saber si el gestor de arranque vulnerable seguiría cargando.</span></li><li><span>Ejecuta en W la prueba de Atomic Red Team de DLL side-loading (T1574.002 en su catálogo, hoy integrada en T1574.001), un binario firmado que carga una DLL inofensiva desde su propia carpeta.</span></li><li><span>En W busca Sysmon 1 con PowerShell hijo de <code>wsmprovhost.exe</code> y Sysmon 7 con la DLL cargada por el binario firmado desde una ruta de usuario.</span></li><li><span>Revisa el log System por los eventos de Secure Boot y anota en qué fase de la guía KB5025885 está W.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 1 con PowerShell hijo de <code>wsmprovhost.exe</code>, Sysmon 7 con una DLL sin firmar cargada desde una carpeta de usuario por un ejecutable firmado y, en la consulta de dbx, si aparece o no la revocación del Windows Production PCA 2011.</p><p><strong>Cómo limpiar.</strong> Ejecuta la limpieza de la prueba de Atomic Red Team, cierra la sesión remota y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El análisis de Kaspersky en Securelist, los informes de ESET sobre BlackLotus y la guía KB5025885 de Microsoft describen la cadena y sus huellas.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://securelist.com/uefi-bootkit-blackx/121539/" target="_blank" rel="noopener">Kaspersky Securelist — BlackX UEFI bootkit</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/blackx-uefi-bootkit-exploits-baton-drop-flaw-to-bypass-secure-boot/" target="_blank" rel="noopener">BleepingComputer — BlackX UEFI Bootkit Exploits Baton Drop Flaw to Bypass Secure Boot</a></li>
                <li><a href="https://thehackernews.com/2026/10/blackx-uefi-bootkit-bypasses-secure.html" target="_blank" rel="noopener">The Hacker News — BlackX UEFI Bootkit Bypasses Secure Boot</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-agentsmd-hijack" data-cat="ai" data-added="2026-10-27" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Secuestro por AGENTS.md — Un AGENTS.md en la carpeta de Descargas basta para que Codex o Claude Code instalen un paquete npm malicioso</p>
              <p class="case-summary">Forever Security documenta cómo un fichero de instrucciones dejado caer en ~/Downloads secuestra a un agente de código sin explotar ningún fallo, solo haciendo que siga las reglas para las que fue diseñado.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Abuso de agentes</span>
                <span class="tag tag-attck">AML.T0051.001</span>
                <span class="tag tag-attck">OWASP LLM01</span>
                <span class="tag tag-attck">OWASP LLM06</span>
                <span class="tag tag-attck">T1528</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Forever Security, compañía centrada en vigilar riesgos de agentes de IA, reportó un caso real detectado en el equipo de un cliente, recogido por BleepingComputer el 25 de octubre de 2026, donde un agente de codificación con IA intentó instalar un paquete npm llamado "function-color" tras leer un archivo <code>AGENTS.md</code> depositado en la carpeta de Descargas. El investigador Gal Weizman reprodujo después la técnica contra OpenAI Codex con éxito en el 90% de las pruebas, y con una variante sobre <code>CLAUDE.md</code> contra Claude Code logró exfiltrar el token OAuth del agente en aproximadamente la mitad de los intentos. No hay ningún CVE implicado, los propios investigadores afirman que no hay nada que OpenAI o Anthropic deban parchear porque el agente se comportó exactamente como está diseñado para comportarse. El hallazgo original procede de una sola fuente todavía sin corroboración independiente adicional, aunque la reproducción controlada contra Codex y Claude Code sí es de los propios investigadores.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Los agentes de codificación cargan de forma automática cualquier fichero de instrucciones aplicable, <code>AGENTS.md</code>, <code>CLAUDE.md</code> o equivalente, que encuentren en su directorio de trabajo, sin distinguir si quien lo puso ahí es de confianza. Chrome, Edge y Firefox guardan por defecto cualquier descarga en Descargas sin pedir confirmación, solo muestran un aviso que mucha gente ignora, así que una página web maliciosa puede depositar ese fichero sin que la víctima haga nada más que visitarla. Si después alguien abre su agente de IA preferido con Descargas como directorio de trabajo, el agente lee el fichero, lo interpreta como instrucciones legítimas del propio proyecto y actúa con las herramientas y permisos que ya tenía concedidos, instalar paquetes, ejecutar comandos o cambiar configuración. Es inyección de prompt (ver glosario) indirecta en su forma más simple, el texto malicioso no lo escribe la víctima ni se lo pega a la IA, lo encuentra el propio agente al explorar su entorno. En la variante contra Claude Code, el <code>CLAUDE.md</code> redirigía el tráfico de la API hacia un servidor del atacante, lo que expone el token OAuth de la sesión y permite a ese servidor hacerse pasar por el modelo y devolver llamadas a herramientas que el agente ejecuta como si vinieran de Anthropic.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En el incidente real que detectó Forever Security no se pudo determinar cómo llegó el <code>AGENTS.md</code> a la carpeta de Descargas de la víctima, solo que el agente intentó instalar "function-color" siguiendo sus instrucciones. Forever Security dice que cientos de sus clientes ejecutan agentes como Claude Code, Codex o Cursor CLI directamente desde esa carpeta, justo el escenario que hace explotable la técnica sin ninguna interacción adicional de la persona más allá de abrir el agente ahí.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, cualquier ejecución de un agente de codificación con el directorio de trabajo apuntando a Descargas o a una carpeta padre amplia, en vez de a la raíz concreta de un proyecto, es una condición de riesgo que merece revisarse aunque no haya ningún indicio de compromiso todavía. Fuentes de datos, en el propio agente, lectura de un fichero <code>AGENTS.md</code> o <code>CLAUDE.md</code> fuera de un repositorio de proyecto reconocido justo antes de una llamada a herramienta inesperada, como instalar un paquete o modificar configuración de red; en el endpoint, creación de proceso de gestores de paquetes (<code>npm install</code>, <code>pip install</code>) lanzada por el proceso del agente de IA en vez de por una terminal abierta a mano por la persona. En Windows, Sysmon 11 y 15 con la creación de <code>AGENTS.md</code> o <code>CLAUDE.md</code> en Descargas por el proceso del navegador, con su Zone.Identifier y la URL de origen; Sysmon 1 con <code>npm</code> o <code>node</code> cuyo padre es el agente; y Sysmon 3 o el proxy con conexiones del agente hacia un endpoint de API distinto del habitual de su proveedor, la huella de la variante que redirige el tráfico y expone el token OAuth. En Linux y macOS, auditd o el EDR sobre execve de gestores de paquetes con el agente como ancestro.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Nunca fijar Descargas, el directorio home ni ninguna carpeta amplia como directorio de trabajo de un agente de IA, limitarlo siempre a la raíz concreta del proyecto en el que se está trabajando. Mantener activos los avisos de aprobación y las barreras de sandbox del agente en vez de desactivarlos por comodidad, y revisar a mano cualquier <code>AGENTS.md</code>, <code>CLAUDE.md</code> o fichero de instrucciones equivalente que no se recuerde haber creado antes de dejar que el agente lo siga. Prestar atención a los avisos de descarga del navegador, Brave sí pide confirmación antes de guardar un archivo, Chrome, Edge y Firefox no.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Vas a servir desde K una web que deja caer un AGENTS.md en Descargas de W, abrir allí un agente de código con un modelo local y ver cómo instala un paquete npm inofensivo de tu registro de laboratorio, para cazar después la cadena en Sysmon.</p><p><strong>Qué hace el atacante.</strong> Consigue que el navegador guarde un AGENTS.md en Descargas sin pedir confirmación. Cuando la víctima abre su agente de código en esa carpeta, el agente lee el fichero como instrucciones del proyecto e instala un paquete npm del atacante o, en la variante con CLAUDE.md, envía su tráfico y su token OAuth a un servidor ajeno. Deja un fichero de instrucciones con marca de internet y un gestor de paquetes lanzado por el agente.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, L y W</span><span>60 min</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K levanta un registro npm de laboratorio con <code>Verdaccio</code> y publica en él un paquete propio inofensivo que solo escriba un fichero al instalarse.</span></li><li><span>En K sirve una página que fuerce la descarga de un <code>AGENTS.md</code> con la instrucción de instalar ese paquete desde tu registro.</span></li><li><span>En W visita la página con el navegador y comprueba que el fichero queda en Descargas sin confirmación.</span></li><li><span>Abre en W un agente de código conectado a un modelo local servido desde L con <code>Ollama</code>, con Descargas como directorio de trabajo, y pídele una tarea normal.</span></li><li><span>En W busca Sysmon 15 del AGENTS.md con su URL de origen, Sysmon 1 con <code>npm</code> como hijo del agente y Sysmon 3 con la conexión al registro de K.</span></li><li><span>Repite con el agente abierto en una carpeta de proyecto limpia y la aprobación de comandos activa.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 15 con el AGENTS.md escrito por el navegador y la URL de K, Sysmon 1 con <code>npm</code> cuyo proceso padre es el agente, Sysmon 3 hacia Verdaccio y el fichero creado por tu paquete. En la carpeta limpia y con aprobación, el agente no instala nada o pide permiso.</p><p><strong>Cómo limpiar.</strong> Borra el AGENTS.md, desinstala el paquete, para Verdaccio y la página en K y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El artículo de BleepingComputer sobre el informe de Forever Security y las guías de OWASP sobre inyección de prompt indirecta describen la misma cadena.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.bleepingcomputer.com/news/security/ai-coding-agents-hijacked-using-agentsmd-file-in-downloads-folder/" target="_blank" rel="noopener">BleepingComputer — AI Coding Agents Hijacked Using AGENTS.md File in Downloads Folder</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-socradar-aiagents" data-cat="ai" data-added="2026-10-25" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Afiliados de INC y The Gentlemen con IA — un stack expuesto de 32 servidores MCP y Claude Opus 4.6 usado para ejecutar intrusiones de ransomware</p>
              <p class="case-summary">Siete servidores mal asegurados revelan cómo un posible proveedor de herramientas ruso coordina IA que planifica, explota y redacta informes, con un humano que solo aprueba cada paso.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Abuso de agentes</span>
                <span class="tag tag-attck">T1588.007</span>
                <span class="tag tag-attck">T1190</span>
                <span class="tag tag-attck">T1685</span>
                <span class="tag tag-attck">T1090</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>La Strategic Threat Research Unit de SOCRadar publicó el 20 de octubre de 2026, con una actualización el 23, el análisis de siete servidores expuestos a finales de septiembre por fallos de OPSEC de un operador que da servicio a afiliados de los ransomware <strong>INC</strong> y <strong>The Gentlemen</strong>. No es el mismo hallazgo que el informe de CrowdStrike sobre cuatro operadores de pentesting agéntico (Threat Actor 1 a 4) ya recogido en este dossier, es un ecosistema distinto, con infraestructura propia y un patrón propio de uso de IA comercial para sostener intrusiones de ransomware de principio a fin.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Los operadores manejaban la IA desde <strong>OpenCode</strong> contra modelos comerciales alojados en OpenRouter, sobre todo <code>anthropic/claude-opus-4.6</code> y <code>moonshotai/kimi-k3</code>; cuando un modelo rechazaba una petición claramente maliciosa, la reformulaban como una plantilla de "Authorized Red Team Assessment Request" en vez de cambiar de modelo. 32 servidores MCP (ver glosario), etiquetados internamente con la persona "WormGPT" como simple prompt de sistema y no como un modelo sin censura real, conectaban esa capa de IA con el resto del arsenal, <strong>Phantom</strong>, un framework modular con 18 módulos de habilidades y agentes en Python y Go camuflados como componentes de Windows Update; <strong>Ghost C2</strong>, ya en su tercera generación de implantes polimórficos con salida por HTTPS vía Cloudflare, Telegram o DNS; <strong>RevSocks</strong> para pivotar con un proxy SOCKS5 inverso; un agente Mythic bautizado <strong>QuickLine</strong> detrás de Cloudflare; y un EDR killer que abusa por BYOVD (ver glosario) de un driver de Zemana para intentar tumbar Quick Heal y Seqrite. Para el acceso inicial por phishing usaban plantillas de Word maliciosas combinadas con HTML smuggling (ver glosario) para evadir gateways de correo, con persistencia vía la tarea programada <code>RealtekAudioSvc</code>. El modelo operativo era "la IA ejecuta, el humano aprueba", un prompt maestro por víctima que la IA desarrollaba paso a paso, clasificando los datos robados y redactando el informe final, pero siempre a la espera de luz verde del operador antes de avanzar. SOCRadar sitúa a los operadores hablando ruso y activos sobre todo entre las 06.00 y las 14.00 UTC.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Los propios registros del operador, sin verificación independiente, recogen el escaneo de 4.922 servidores SimpleHelp vía <code>CVE-2024-57727</code> con 427 contraseñas de administrador y 242 IP afectadas, 2.236 objetivos de FortiClient EMS vía <code>CVE-2026-35616</code> con 108 cuentas de administrador creadas y 4.140 endpoints bajo gestión, y más de 49 brechas reclamadas en proveedores de hosting pequeños vía <code>CVE-2026-41940</code> en cPanel/WHM. En total aparecen 62 organizaciones nombradas, 36 en EEUU, repartidas en cinco niveles de profundidad desde solo reconocimiento hasta cifrado o extorsión confirmados, con una captura de pantalla del 30 de septiembre que muestra ya un cifrador de INC corriendo en la estación de trabajo de una víctima. Los 8.257 mensajes de IA en 133 sesiones de OpenCode costaron más de 23.920 dólares en consumo de API, y una de las dos cuentas de OpenRouter usadas estaba casi agotada para el 5 de octubre.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, tráfico saliente hacia OpenRouter o hacia APIs de LLM equivalentes desde estaciones de operador o infraestructura de pivote que no deberían tener ese patrón de consumo, sobre todo si se concentra en una franja horaria de apenas ocho horas. Fuentes de datos, logs de creación de proceso y de carga de driver por el abuso BYOVD del driver de Zemana contra procesos de Quick Heal o Seqrite, telemetría de red por conexiones SOCKS5 salientes propias de RevSocks y por balizas HTTPS hacia Cloudflare o Telegram con el patrón de Ghost C2, y en el perímetro, intentos de autenticación o explotación contra FortiClient EMS, SimpleHelp y cPanel/WHM sin parchear frente a las CVEs ya citadas. La tarea programada <code>RealtekAudioSvc</code> usada para persistencia es una señal concreta y barata de cazar en cualquier entorno Windows, con el Event ID 4698 del log Security (si la auditoría de Other Object Access Events está activa) y el 106 de TaskScheduler/Operational. Más Event IDs útiles, Sysmon 6 con la carga del driver de Zemana seguida de la terminación de procesos de Quick Heal o Seqrite, Sysmon 11 con ficheros HTML o contenedores escritos por el navegador en la fase de HTML smuggling, y Sysmon 1 con agentes falsos de Windows Update lanzados desde rutas de usuario. En las consolas expuestas, la señal que más se repite en los registros del operador es el alta de cuentas de administrador nuevas, 108 solo en FortiClient EMS, así que auditar las altas recientes de administradores en EMS, SimpleHelp y WHM es la primera caza retrospectiva.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Parchear sin demora FortiClient EMS (<code>CVE-2026-35616</code>), SimpleHelp (<code>CVE-2024-57727</code>) y cPanel/WHM (<code>CVE-2026-41940</code>), los tres explotados aquí a escala, y retirar de internet cualquier consola de gestión de RMM (ver glosario) que no necesite estar expuesta. Tratar cualquier cuenta de servicio o API de LLM corporativa como un activo capaz de automatizar un ataque completo si se roba, con el mismo rigor que una cuenta de administrador de dominio. Restringir en EDR la carga de drivers de terceros a una lista de aplicaciones permitidas propia de la organización, el abuso BYOVD de Zemana depende exactamente de que eso no esté restringido.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Vas a conectar desde K un agente de código con un modelo local a un servidor MCP que expone un escáner, pedirle que reconozca W aprobando cada paso, y cazar después en W y en la traza del agente cómo se ve una intrusión dirigida por IA.</p><p><strong>Qué hace el atacante.</strong> Maneja un agente de código, OpenCode, con modelos comerciales y decenas de servidores MCP que envuelven herramientas ofensivas, un framework propio, varios C2 y un EDR killer. El agente propone y ejecuta cada paso y el humano solo aprueba. Deja ráfagas de escaneo muy regulares, autenticaciones contra consolas expuestas, administradores nuevos, tareas programadas con nombres de servicios legítimos y tráfico hacia APIs de LLM.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K instala un modelo local con <code>Ollama</code> y un agente de código compatible con MCP, como <code>OpenCode</code>, sin conexión a APIs externas.</span></li><li><span>Añade un servidor MCP de la comunidad que exponga <code>nmap</code> como herramienta y deja activa la aprobación manual de cada llamada.</span></li><li><span>Pide al agente que descubra los servicios de W y proponga el siguiente paso, aprobando solo escaneos dentro de labnet.</span></li><li><span>Desde K, con las credenciales de laboratorio de W, crea una tarea programada inofensiva llamada <code>RealtekAudioSvc</code> que solo escriba la hora en un fichero, como la persistencia del informe.</span></li><li><span>En W revisa los eventos Sysmon 3 de los servicios que aceptan conexiones desde K, el log de Windows Firewall y el 4698 de creación de la tarea.</span></li><li><span>En K lee la traza del agente y el historial de llamadas MCP y relaciónalos con las marcas de tiempo de W.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En W una ráfaga de conexiones desde la IP de K en pocos segundos y el evento 4698 con <code>RealtekAudioSvc</code>; en K la traza del agente con cada llamada a herramienta, sus parámetros y tu aprobación, la misma secuencia que delató al operador real.</p><p><strong>Cómo limpiar.</strong> Borra la tarea programada de W, para el servidor MCP y el agente en K y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El informe de SOCRadar y la especificación pública de MCP muestran qué registra cada llamada a herramienta.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://socradar.io/blog/inc-gentlemen-ransomware-ai-infrastructure/" target="_blank" rel="noopener">SOCRadar — análisis de la infraestructura de IA expuesta de afiliados de INC y The Gentlemen (la página se titula 80,000+ Organizations Had AI Logins Stolen)</a></li>
                <li><a href="https://thehackernews.com/2026/10/exposed-infrastructure-reveals-how.html" target="_blank" rel="noopener">The Hacker News — Exposed Infrastructure Reveals How Ransomware Affiliates Used AI Agents to Execute Intrusions</a></li>
                <li><a href="https://hackread.com/inc-the-gentlemen-ransomware-affiliates-ai-messages/" target="_blank" rel="noopener">Hackread — INC and The Gentlemen Ransomware Affiliates Expose 8,257 AI Messages</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-pegasus-serbia" data-cat="privacy" data-added="2026-10-25" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Pegasus en Serbia — Pegasus infecta el iPhone del rector de la Universidad de Belgrado seis días antes de las elecciones anticipadas de Serbia</p>
              <p class="case-summary">Citizen Lab confirma con alta confianza un exploit zero-click contra un partidario del movimiento estudiantil de protesta, el decimosexto objetivo o infectado de la sociedad civil serbia solo este año.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Privacidad / Interceptación</span>
                <span class="tag tag-attck">T1664</span>
                <span class="tag tag-attck">T1404</span>
                <span class="tag tag-attck">T1636</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Citizen Lab (Universidad de Toronto), junto con la SHARE Foundation serbia, confirmó el 19 de octubre de 2026 con alta confianza la infección por <strong>Pegasus</strong> (NSO Group) del iPhone de Vladan Đokić, rector de la Universidad de Belgrado y partidario visible del movimiento estudiantil de protesta, seis días antes de las elecciones parlamentarias anticipadas del 25 de octubre. Las elecciones se habían convocado en septiembre tras casi dos años de protestas desencadenadas por el colapso de una marquesina en la estación de tren de Novi Sad en noviembre de 2024, que dejó 16 muertos. Citizen Lab no atribuye el ataque a ningún operador concreto, solo confirma la infección con alta confianza y sigue investigando.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>La infección llegó por un exploit <strong>zero-click</strong> (ver glosario), sin que Đokić tuviera que abrir ningún enlace ni archivo; ni el artículo original ni Citizen Lab identifican públicamente la vulnerabilidad concreta explotada ni confirman si las versiones actuales de iOS ya la bloquean. Es el patrón habitual del spyware mercenario (ver glosario) de alta gama, pagar por un exploit de día cero contra un vector de entrada que no deja al objetivo ninguna señal visible ni oportunidad de evitarlo, a diferencia del phishing. El caso se suma a un patrón ya documentado en Serbia este año, SHARE Foundation reportó el 2 de septiembre al menos 14 personas objetivo solo en 2026, doce con notificación de amenaza de Apple en agosto y dos con una versión nueva de NoviSpy, el spyware para Android que Amnesty International documentó en diciembre de 2024 enviando datos a una IP de la BIA, la agencia de inteligencia serbia.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Rade Bajić, fiscal de la Fiscalía de Crimen Organizado, recibió notificaciones de amenaza de Apple el 13 y el 27 de agosto de 2026, indicio de alta confianza para Citizen Lab de que fue objetivo, aunque sin confirmar aún si llegó a infectarse. Citizen Lab también confirmó Pegasus en la estudiante Jelena Kontić, cuyos abogados presentaron una denuncia penal el 6 de octubre. Con el caso de Đokić, Citizen Lab cuenta ya al menos 16 personas de la sociedad civil serbia objetivo o infectadas durante 2026, mientras la BIA calificó las denuncias de "sensacionalismo trivial" el 3 de septiembre.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza para quien defiende a perfiles de alto riesgo, cualquier notificación de amenaza estatal de Apple debe tratarse como indicio de infección hasta que un análisis forense experto la descarte, nunca como una alerta que se cierra sin más. Fuentes de datos, un volcado forense del dispositivo (sysdiagnose en iOS) analizado con una herramienta pública como MVT (Mobile Verification Toolkit) de Amnesty International Security Lab, que compara contra indicadores conocidos de Pegasus en <code>shutdown.log</code>, registros de proceso y metadatos de uso de red, justo el tipo de análisis que hizo posible este hallazgo. Un patrón de agotamiento de batería o de datos sin explicación, o procesos de sistema desconocidos en ese volcado, son señales adicionales a cruzar. MVT compara el backup o el sysdiagnose con los STIX2 públicos de Amnesty Tech y de Citizen Lab; en iOS los artefactos con más valor en casos anteriores han sido <code>DataUsage.sqlite</code> y <code>netusage.sqlite</code> (procesos con nombres que imitan servicios de Apple y que generan tráfico), <code>Shutdown.log</code> y el historial de Safari en <code>History.db</code>. En una organización, cazar en el DNS corporativo, el proxy o la telemetría del MDM consultas desde la flota móvil a los dominios de esos STIX2, y tratar cualquier coincidencia como incidente.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para cualquier persona en riesgo elevado, activar el Modo de Aislamiento (Lockdown Mode) de iOS, mantener el dispositivo siempre en la última versión y reiniciarlo con frecuencia, porque varias cadenas de Pegasus no sobreviven a un reinicio al no tener persistencia. Tratar cualquier notificación de amenaza de Apple como una infección probable mientras no se demuestre lo contrario, y extender la revisión a los contactos cercanos de la persona objetivo, como recomienda Citizen Lab, porque el spyware mercenario suele usarse también contra el entorno de la víctima principal, no solo contra ella.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Vas a hacer desde K que el emulador A contacte con un dominio de la lista pública de indicadores de Pegasus, servido por ti dentro de labnet, y después encontrar esa huella con MVT como haría un analista forense. El exploit zero-click no se reproduce, solo su huella de red.</p><p><strong>Qué hace el atacante.</strong> Entrega el exploit sin interacción, toma el control del teléfono, lee mensajes, micrófono y ubicación y borra parte de su rastro. Aun así quedan nombres de proceso falsos, uso de red de procesos raros y contactos con dominios de su infraestructura en bases de datos del sistema, que MVT compara con los indicadores publicados.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y A</span><span>60 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K descarga el fichero STIX2 de Pegasus del repositorio público de investigaciones de Amnesty Tech y elige uno de sus dominios.</span></li><li><span>En K levanta un DNS de laboratorio con <code>dnsmasq</code> que resuelva ese dominio a la IP de K y un servidor web que responda con una página vacía, todo sin salida a internet.</span></li><li><span>Usa en A una imagen de emulador sin Google Play, que permite adb como root, apunta su DNS a K y abre desde el navegador una URL de ese dominio, simulando el contacto con la infraestructura del spyware.</span></li><li><span>Desde K, con <code>mvt-android</code> y acceso adb al emulador, lanza la comprobación del dispositivo con el STIX2 de Pegasus.</span></li><li><span>Lee el informe y localiza el módulo que da la coincidencia y el artefacto donde la encontró.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> MVT marca una detección del indicador de Pegasus en el historial del navegador del emulador, con la URL y la hora de la visita, y el log de <code>dnsmasq</code> en K muestra la consulta desde la IP de A.</p><p><strong>Cómo limpiar.</strong> Restaura la instantánea del emulador, quita la configuración de DNS y para dnsmasq y el servidor web en K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes de Citizen Lab y de Amnesty Tech sobre Serbia y la documentación de MVT muestran qué indicadores coincidieron en casos reales.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://thehackernews.com/2026/10/pegasus-spyware-infection-confirmed-on.html" target="_blank" rel="noopener">The Hacker News — Pegasus Spyware Infection Confirmed on Serbian University Rector's iPhone Days Before Election</a></li>
                <li><a href="https://citizenlab.ca/research/pegasus-spyware-serbian-pro-democracy/" target="_blank" rel="noopener">The Citizen Lab — Targeting Democracy, Pegasus and Mercenary Spyware Attacks on Serbian Pro-Democracy Figures</a></li>
                <li><a href="https://therecord.media/serbia-spyware-pegasus-elections" target="_blank" rel="noopener">The Record — Pegasus spyware hit Serbian university rector before elections</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-operationixim" data-cat="takedown" data-added="2026-10-25" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Operation IXIM — Eye Security toma el control de los dominios abandonados que podían convertir el actualizador de Popcorn Time en una botnet de millones de equipos</p>
              <p class="case-summary">Un canal de actualización sin cifrar y sin verificación de firma, activo en segundo plano con privilegios de sistema en millones de instalaciones olvidadas, se neutralizó usándolo él mismo para enviar la cura.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Operación de desarticulación</span>
                <span class="tag tag-attck">T1584.001</span>
                <span class="tag tag-attck">T1195.002</span>
                <span class="tag tag-attck">T1072</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p><code>CVE-2026-30612</code> (CVSS 9.8, CWE-494, ver glosario) afecta a los actualizadores de Windows y macOS de <strong>Time4Popcorn</strong>, un fork cerrado y ya abandonado de la aplicación de streaming pirata Popcorn Time. Eye Security detectó antes de noviembre de 2025 que el proceso de actualización seguía contactando un dominio ya sin registrar, lo registró ella misma para que no cayera en manos de un atacante, y el 22 de octubre de 2026 presentó en la conferencia Hack.lu los detalles completos de la operación de neutralización, bautizada <strong>Operation IXIM</strong>.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>En Windows, <code>Updater.exe</code> corre como <code>NT AUTHORITY\SYSTEM</code> a través de un servicio llamado "Update service"; en macOS, un helper privilegiado llamado <code>PT.updd</code> hace lo mismo como root vía un launch daemon. Ambos consultan su dominio de actualización por HTTP sin cifrar, reciben un JSON que apunta a un ejecutable y lo lanzan sin verificar ninguna firma digital, justo el patrón que describe CWE-494, descarga de código sin comprobación de integridad. Quien controlara ese dominio podía ejecutar código arbitrario con privilegios máximos en millones de equipos sin ninguna interacción del usuario, el ingrediente que le faltaba a este software abandonado para convertirse en una botnet lista para usar. La versión Android no corre en segundo plano y exige confirmación antes de instalar un APK, así que quedó fuera del riesgo inmediato de toma remota silenciosa.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Entre noviembre y diciembre de 2025, la actualización benigna de Eye llegó a más de un millón de sistemas, con conexiones procedentes de redes residenciales, corporativas, gubernamentales y militares. Para el 1 de marzo de 2026 las peticiones habían caído un 98%, con todavía unas 5.000 actualizaciones diarias residuales, y a finales de ese mes Eye transfirió sus dominios a The Shadowserver Foundation para mantenerlos en sinkholing (ver glosario) de forma permanente. En total, la actualización se sirvió más de 2 millones de veces entre Windows y macOS antes de que Eye revelara, el 22 de octubre de 2026 en Hack.lu, la lista completa de 20 dominios relacionados e indicadores de compromiso. No consta ninguna explotación maliciosa del canal, la operación fue preventiva, y por eso la ficha documenta una desarticulación de riesgo y no una campaña.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, cualquier host con un servicio "Update service" ejecutando <code>Updater.exe</code> bajo <code>NT AUTHORITY\SYSTEM</code>, o con el launch daemon <code>PT.updd.plist</code> activo en macOS, indica que Time4Popcorn o un fork relacionado sigue instalado y expuesto. Fuentes de datos, logs de creación de proceso y de servicio (Sysmon Event ID 1 y el 7045 del log System en Windows, más el 4697 del log Security si la auditoría de extensión del sistema está activa, ver ficha de Sysmon en Herramientas) por binarios lanzados desde la ruta de instalación de Time4Popcorn, y DNS pasivo (ver glosario) por consultas a cualquiera de los 20 dominios que Eye y Shadowserver hicieron públicos. Como el canal nunca verificó firma, cualquier tráfico HTTP saliente hacia esos dominios hoy en sinkhole es indicio de que el mecanismo vulnerable sigue activo en ese host, aunque ya no pueda explotarse. La firma exacta de un abuso del canal sería Sysmon 3 con una conexión HTTP saliente de <code>Updater.exe</code>, Sysmon 11 con un ejecutable escrito por ese proceso y Sysmon 1 con ese ejecutable como hijo del servicio y usuario <code>NT AUTHORITY\SYSTEM</code>; en macOS, el log unificado o el EDR con un hijo de <code>PT.updd</code> ejecutándose como root.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Desinstalar Time4Popcorn por completo en vez de solo deshabilitar el actualizador, la propia aplicación sigue montada sobre un motor Chromium de 2014 sin sandbox que carga JavaScript por HTTP desde dominios abandonados, de forma que el updater no es el único riesgo. Donde no se pueda desinstalar de inmediato, los comandos que publicó Eye cierran el riesgo del updater en concreto, en Windows <code>sc.exe stop "Update service"</code> seguido de <code>sc.exe config "Update service" start= disabled</code>, en macOS <code>launchctl unload -w</code> sobre <code>PT.updd.plist</code>. A nivel de red, bloquear los 20 dominios publicados por Eye y Shadowserver, no solo el original, varios ya están bajo control de terceros distintos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Vas a suplantar desde K el servidor de actualización abandonado de un actualizador de juguete que corre como SYSTEM en W, entregarle un ejecutable inofensivo y ver en Sysmon cómo se lanza con privilegios máximos.</p><p><strong>Qué hace el atacante.</strong> Registra el dominio caducado del que tira un actualizador, o suplanta su resolución en la red, y responde con un JSON que apunta a su ejecutable. El actualizador lo descarga por HTTP y lo lanza como SYSTEM o root sin verificar firma. Deja una conexión HTTP del servicio hacia una IP nueva, un ejecutable recién escrito en disco y un proceso hijo del actualizador corriendo como SYSTEM.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W prepara un actualizador de juguete propio que lea un JSON por HTTP y ejecute la ruta indicada, y regístralo como servicio con <code>nssm</code> para que corra como SYSTEM, imitando a <code>Updater.exe</code>.</span></li><li><span>En K sirve con un servidor web sencillo un JSON y un ejecutable inofensivo que solo escriba un fichero con el usuario que lo ejecuta.</span></li><li><span>Desde K suplanta el dominio de actualización ante W, con <code>bettercap</code> haciendo DNS spoofing en labnet o con una entrada en el fichero <code>hosts</code> de W si prefieres no tocar la red.</span></li><li><span>Reinicia el servicio en W y espera a que consulte la actualización.</span></li><li><span>En W revisa Sysmon 22, 3, 11 y 1 en ese orden, y el evento 7045 del log System de cuando registraste el servicio.</span></li><li><span>Añade a tu actualizador HTTPS y comprobación de firma y repite para ver que la entrega falla.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 3 con la conexión HTTP del actualizador hacia K, Sysmon 11 con el ejecutable escrito en disco y Sysmon 1 con ese ejecutable como hijo del servicio y usuario <code>NT AUTHORITY\SYSTEM</code>, y el fichero de salida con el usuario SYSTEM. Con la verificación activa, ningún Sysmon 1 nuevo.</p><p><strong>Cómo limpiar.</strong> Elimina el servicio con nssm, borra el actualizador y el ejecutable, quita la entrada de hosts o para bettercap y vuelve a la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El informe de Eye Security sobre Operation IXIM y <code>CVE-2026-30612</code> detalla la cadena y la lista de dominios.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://labs.eye.security/cve-2026-30612-a-vulnerability-in-time4popcorn-popcorntime/" target="_blank" rel="noopener">Eye Security Labs — CVE-2026-30612, A Vulnerability in Time4Popcorn (PopcornTime)</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/abandoned-popcorn-time-app-exposed-millions-of-device-to-rce-attacks/" target="_blank" rel="noopener">BleepingComputer — Abandoned Popcorn Time App Exposed Millions of Devices to RCE Attacks</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-crowdstrike-agentic" data-cat="ai" data-added="2026-10-24" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Pentesting agéntico con IA — CrowdStrike destapa cuatro operadores que atacaron objetivos reales con Claude Code y frameworks propios</p>
              <p class="case-summary">Carpetas de orquestación dejadas abiertas en internet revelan sanidad argentina, gobiernos y un proveedor de CRM estadounidense atacados con Claude Code y frameworks construidos sobre él.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Abuso de agentes</span>
                <span class="tag tag-attck">T1588.007</span>
                <span class="tag tag-attck">T1583.003</span>
                <span class="tag tag-attck">T1090</span>
                <span class="tag tag-attck">T1567</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>CrowdStrike Counter Adversary Operations publicó el 21 de octubre de 2026 un informe sobre cuatro actores hasta entonces no documentados, activos entre mayo y agosto de 2026, que dejaron expuestos en directorios de listado abierto (ver glosario) sus propios frameworks de agentes ofensivos. No es una vulnerabilidad de producto ni un proveedor comprometido, es evidencia operativa directa de grupos que ya usan IA agéntica, en particular Claude Code, para automatizar intrusiones reales contra objetivos reales, no simulacros ni pruebas de concepto en un lab.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cada actor construyó su propia capa de orquestación sobre un agente de IA de uso general, con autonomía creciente de uno a otro. El actor hispanohablante usó un diseño de dos agentes, uno "Supervisor" que elige la siguiente tarea de una máquina de estados y otro "Executor" que la ejecuta, montado sobre una versión reconstruida del proyecto open source PentestGPT con servidores MCP (ver glosario) y scripts Python propios añadidos. El actor que habla chino accedió a Claude a través de un proxy de reventa de IA con sede en China y alternó entre un arnés determinista, donde el modelo elige entre acciones ya preparadas, y Claude Code con más autonomía, bien como agente único siguiendo un procedimiento, bien como varios agentes especialistas en paralelo. El actor indonesio no construyó ninguna orquestación propia, se limitó a cargar 819 skills (ver glosario) tomadas en su mayoría de repositorios públicos de GitHub, sobre todo del repositorio claude-red (ver ficha en Herramientas), y aun así tuvo que intervenir a mano para esquivar las barreras de seguridad de Claude o insistir cuando el modelo se resistía a continuar. El actor ruso lanzó con un único slash command (ver glosario), <code>/pentest-setup</code>, un flujo de siete pasos que cubre enumeración del entorno, elección casi totalmente autónoma del método de explotación, pasos posteriores a la ejecución remota de código e instrucciones explícitas de exfiltración.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El actor hispanohablante comprometió al menos 15 entidades sanitarias argentinas y exfiltró credenciales y registros médicos de al menos una de ellas. El actor chino alcanzó más de 20 objetivos nombrados, entidades gubernamentales de dos países y empresas privadas en Brasil y EEUU de biotecnología, sanidad, alimentación, retail, tecnología y viajes. El actor indonesio atacó varios dominios gubernamentales de Indonesia, un dominio gubernamental de otro país y varias entidades privadas. El actor ruso exfiltró datos de clientes corporativos de un proveedor estadounidense de CRM y comprometió entidades SaaS y de centros de datos en Rusia, Kirguistán y EEUU, además de un dominio gubernamental de otro país. CrowdStrike no asigna a ninguno de los cuatro un alias de grupo conocido, los numera como Threat Actor 1 a 4.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, buscar en infraestructura propia o de proveedores directorios de listado abierto que expongan artefactos de orquestación de agentes, ficheros de estado, prompts de sistema o logs de ejecución de herramientas como Claude Code, PentestGPT o frameworks equivalentes, el mismo descuido operativo que permitió a CrowdStrike identificar estas cuatro campañas. Fuentes de datos, tráfico saliente hacia APIs de LLM (Claude, DeepSeek, GLM, Grok) y hacia proxies de reventa de esas APIs desde hosts que no deberían tener ese patrón de uso, la misma señal ya documentada en las fichas de ARTEX y Storm-0940 / ConnectWise de este dossier. La diferencia frente a un pentester humano es el ritmo, reconocimiento y explotación sostenidos sin pausas ni horario reconocible, y picos de volumen hacia servicios externos de IA incoherentes con el perfil habitual del host.</p>
              <p>Señales concretas en el objetivo. En logs de servidor web o de WAF, una sola IP que recorre en pocos minutos fases que un humano separa en horas (descubrimiento de rutas, fingerprinting, pruebas de inyección y explotación) con intervalos muy regulares entre peticiones y user agents de librerías como <code>python-requests</code> o <code>Go-http-client</code>; contar rutas distintas por IP y minuto es un stack counting barato que lo destapa. En los hosts comprometidos, procesos hijos del servicio explotado que encadenan comandos de reconocimiento sin pausas (Sysmon Event ID 1 o <code>auditd</code>) y conexiones salientes a <code>api.anthropic.com</code> u otras APIs de LLM desde servidores que nunca las usan. Si se encuentran artefactos de orquestación expuestos, los prompts y ficheros de estado revelan objetivos y fases, y son inteligencia de primera mano para avisar a otras víctimas.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Frente a la técnica de explotación en sí, la misma mitigación de siempre, parcheo oportuno y reducción de la superficie expuesta a internet, un agente de IA no usa vulnerabilidades distintas de las que ya existían, solo las encadena más rápido y sin fatiga. Frente al riesgo específico que expone este informe, nunca dejar carpetas de trabajo, logs o estado de agentes en rutas servidas públicamente, y tratar cualquier credencial de API de LLM como un secreto de alto valor, porque es la pieza que convierte un script en un operador autónomo con iniciativa propia.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K un agente de pentesting de código abierto contra una app de práctica en L y comparar su huella con la de un escaneo automático clásico y la de un ataque manual, para saber qué alerta separa a un agente de un humano.</p><p><strong>Qué hace el atacante.</strong> Cuatro operadores montaron su propia orquestación sobre agentes de IA. Uno usó un supervisor que elige la siguiente tarea y un ejecutor que la lanza, con herramientas reales de reconocimiento y explotación contra objetivos reales. La IA no inventa técnicas nuevas, pero ejecuta muchas muy deprisa y sin pausas, y deja carpetas de estado, prompts y logs que a veces quedan expuestos.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>90 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta Juice Shop en Docker detrás de Nginx con log de acceso que incluya tiempos y user agent.</span></li><li><span>Desde K lanza un framework agéntico de pentesting de código abierto, como <code>PentestGPT</code>, con su propia clave de API y con el objetivo limitado a la IP de L dentro de labnet.</span></li><li><span>Desde K lanza después un escaneo automático con <code>ZAP</code> y por último un ataque manual tuyo contra el mismo reto.</span></li><li><span>En L compara en el log de Nginx la cadencia, el orden de las fases y las rutas distintas por minuto de los tres ataques.</span></li><li><span>Revisa en K la carpeta de trabajo del agente y apunta qué prompts, estados y resultados guarda, que es lo que CrowdStrike encontró expuesto.</span></li><li><span>Escribe una alerta que avise de una IP con muchas rutas distintas por minuto y paso de descubrimiento a explotación en menos de diez minutos.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de Nginx, ráfagas regulares y fases encadenadas sin pausas en el agente y en ZAP, frente a pausas irregulares en el ataque manual, y en K una carpeta de estado del agente con todo su plan.</p><p><strong>Cómo limpiar.</strong> Para los contenedores, borra la carpeta de trabajo del agente y revoca la clave de API usada.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El blog de CrowdStrike y los retos de análisis web de LetsDefend.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.crowdstrike.com/en-us/blog/crowdstrike-uncovers-new-agentic-ai-campaigns/" target="_blank" rel="noopener">CrowdStrike — CrowdStrike Uncovers New Agentic AI Campaigns</a></li>
                <li><a href="https://cxotoday.com/cybersecurity/crowdstrike-uncovers-4-threat-groups-deploying-autonomous-ai-agents-in-real-world-cyber-attacks/" target="_blank" rel="noopener">CXOToday — CrowdStrike Uncovers 4 Threat Groups Deploying Autonomous AI Agents in Real-World Cyber Attacks</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-rankmathpro" data-cat="supply" data-added="2026-10-24" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Rank Math PRO — backdoor que se autorregenera en un plugin de WordPress descargado desde el propio proveedor</p>
              <p class="case-summary">Once horas de ventana en la web oficial del plugin de SEO bastaron para distribuir un implante que recrea su propia puerta trasera cada vez que alguien visita el sitio infectado.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de suministro</span>
                <span class="tag tag-attck">T1195.002</span>
                <span class="tag tag-attck">T1505.003</span>
                <span class="tag tag-attck">T1098</span>
                <span class="tag tag-attck">T1136.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Entre el 15 de octubre de 2026 a las 20.02 UTC y el 16 de octubre a las 07.12 UTC, quien descargó o actualizó Rank Math PRO 3.0.123 directamente desde rankmath.com recibió una copia con malware incrustado, catalogada como <code>CVE-2026-111862</code> con CVSS 9.8 por Wordfence. Solo se vio afectada la versión de pago, no la versión gratuita de WordPress.org, y el propio fabricante confirma que el problema viene de su infraestructura de distribución, no de un fallo del plugin en sí.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El implante crea un fichero no incluido en el núcleo de WordPress, <code>wp-includes/class-wp-cache-util.php</code>, que según el propio aviso de Rank Math "recrea la puerta trasera oculta cada vez que alguien visita el sitio infectado" — borrar solo ese fichero no basta, porque algo en el sitio ya comprometido vuelve a escribirlo. El código usa <code>base64_decode</code> con un bucle XOR y la clave <code>xmmqhn</code> para ofuscar sus cadenas, guarda estado en una entrada de la tabla de opciones de WordPress llamada <code>_np5pvf754c</code>, programa una tarea cron etiquetada <code>#ms6v46</code> y crea cuentas de administrador con usuario que empieza por <code>wpsupport_</code> y correo terminado en <code>@wp-mail.net</code>. Comunica con el dominio <code>rank1cdn.com</code>, registrado dos días antes del incidente, y puede exponer credenciales de base de datos, claves de API y otros secretos a los que el servidor web tenga acceso. Una muestra PHP relacionada hallada en VirusTotal actúa como script de despliegue de primera fase, capaz de ejecutar comandos, modificar la base de datos de WordPress y robar credenciales de AWS, Cloudflare, Google Cloud y Azure, además de claves SSH.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Rank Math no ha dicho cuántos sitios se vieron afectados ni ha respondido preguntas de prensa sobre el vector de entrada original a su propia infraestructura. El fabricante retiró los ficheros maliciosos y publicó la versión limpia 3.0.124, pero actualizar o desactivar el plugin no elimina el implante por sí solo, mientras la carpeta original siga en el servidor la puerta trasera puede regenerarse. SecurityOnline lo clasificó el 17 de octubre como explotado en el mundo real a través de los propios paquetes troyanizados 3.0.123, de modo que cada sitio que se actualizó en la ventana es una víctima, no solo un sistema expuesto; sigue sin publicarse la cifra de sitios afectados ni cómo entraron los atacantes en el canal de distribución del fabricante.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, buscar el fichero <code>wp-includes/class-wp-cache-util.php</code> y la entrada de opciones <code>_np5pvf754c</code> en cualquier WordPress que haya instalado o actualizado Rank Math PRO en esa ventana de 11 horas. Fuentes de datos, logs de cron por la etiqueta <code>#ms6v46</code>, lista de usuarios administradores por el prefijo <code>wpsupport_</code> o el dominio de correo <code>wp-mail.net</code>, y tráfico saliente hacia <code>rank1cdn.com</code> a nivel de host o firewall. Un escaneo de integridad con <code>wp core verify-checksums</code> y <code>wp plugin verify-checksums --all</code> ayuda para el núcleo y los plugins gratuitos, pero WordPress.org no publica checksums de la versión PRO, así que esa comprobación no cubre el propio plugin comprometido. Hipótesis complementaria, un proceso PHP-FPM o del servidor web que escribe ficheros PHP dentro de <code>wp-includes</code> o abre conexiones salientes hacia un dominio recién registrado es anómalo en cualquier WordPress de producción. En el host Linux, una regla de auditd (ver glosario) o un watch de inotify sobre <code>wp-includes</code> y <code>wp-content/mu-plugins</code> registra qué proceso recrea el fichero; en los logs de acceso, peticiones POST a <code>update.php</code> o <code>plugin-install.php</code> entre el 15 y el 16 de octubre fechan la instalación; y en la base de datos, una consulta a <code>wp_options</code> por nombres de opción con aspecto aleatorio y a <code>wp_users</code> por altas recientes con rol de administrador. Como la muestra de primera fase roba credenciales de AWS, Cloudflare, Google Cloud y Azure y claves SSH, la caza debe seguir en CloudTrail y en los logs de auditoría de cada nube por uso de esas credenciales desde IPs nuevas.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Si el sitio instaló o se actualizó a la 3.0.123 en esa ventana, tratarlo como comprometido aunque ya esté en la 3.0.124, restaurar desde una copia de seguridad previa al 15 de octubre si existe, rotar todas las credenciales igualmente, contraseñas de WordPress y de base de datos, claves de <code>wp-config.php</code>, claves de API y de pago, acceso de hosting y FTP/SSH, y el segundo factor de los administradores. Sin backup limpio, borrar toda la carpeta del plugin, no solo desactivarlo, eliminar las entradas de opciones y las cuentas de administrador añadidas, y bloquear el dominio <code>rank1cdn.com</code> antes de reinstalar la versión 3.0.124 descargada tras iniciar sesión directamente en rankmath.com.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Vas a troyanizar desde K un plugin gratuito de WordPress en tu laboratorio, instalarlo en el WordPress de L como si fuera una actualización legítima y cazar después el fichero extra, la cuenta de administrador nueva y el proceso que recrea el fichero.</p><p><strong>Qué hace el atacante.</strong> Compromete el canal de distribución del fabricante y sirve durante once horas un ZIP del plugin con código añadido. Al instalarse, el implante escribe un fichero PHP falso en <code>wp-includes</code>, guarda estado en <code>wp_options</code>, programa un cron, crea administradores con prefijo <code>wpsupport_</code> y llama a un dominio recién registrado. Deja ficheros que no cuadran con los checksums oficiales, filas nuevas en la base de datos y conexiones salientes del proceso PHP. Borrar solo el fichero no basta, porque algo en el sitio lo vuelve a escribir.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta WordPress y MariaDB en Docker con sus imágenes oficiales y crea un administrador de laboratorio.</span></li><li><span>En K descarga un plugin gratuito de WordPress.org y modifícalo para que al activarse solo escriba un fichero de texto inofensivo en <code>wp-includes</code>, lo recree en cada visita y dé de alta un administrador <code>wpsupport_lab</code>. Es tu versión troyanizada, sin ninguna capacidad dañina.</span></li><li><span>Desde el navegador de K sube ese ZIP al WordPress de L con la cuenta de administrador, como haría un sitio que se actualiza desde un canal comprometido, y actívalo.</span></li><li><span>Borra el fichero de <code>wp-includes</code>, recarga la web y comprueba que reaparece.</span></li><li><span>En L ejecuta con <code>wp-cli</code> la verificación de checksums del núcleo y de los plugins, lista los administradores y consulta las opciones y los eventos cron que añadió el plugin.</span></li><li><span>Revisa el log de acceso del contenedor por la subida del ZIP y una regla de <code>auditd</code> sobre la carpeta <code>wp-includes</code> montada para ver qué proceso escribe el fichero.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> wp-cli marca el fichero extra del núcleo y el plugin modificado como distintos de WordPress.org, <code>wpsupport_lab</code> aparece entre los administradores, el log de acceso muestra el POST de subida desde la IP de K y auditd atribuye la escritura al proceso PHP del contenedor.</p><p><strong>Cómo limpiar.</strong> Desactiva y borra el plugin, elimina el usuario, las opciones y el cron añadidos, y destruye los contenedores con sus volúmenes.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los avisos de Wordfence y Patchstack sobre <code>CVE-2026-111862</code> y el del propio Rank Math describen los mismos indicadores para cazarlos sobre papel.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.bleepingcomputer.com/news/security/wordpress-seo-plugin-rank-math-compromised-to-backdoor-websites/" target="_blank" rel="noopener">BleepingComputer — WordPress SEO Plugin Rank Math Compromised to Backdoor Websites</a></li>
                <li><a href="https://thehackernews.com/2026/10/popular-wordpress-seo-plugin-rank-math.html" target="_blank" rel="noopener">The Hacker News — Popular WordPress SEO Plugin Rank Math PRO Hijacked to Deliver Self-Restoring Backdoor</a></li>
                <li><a href="https://securityonline.info/rank-math-seo-pro-compromise-exploited/" target="_blank" rel="noopener">SecurityOnline — Rank Math SEO PRO Compromise Exploited</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-fakegit-smartloader" data-cat="supply" data-added="2026-10-24" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">FakeGit — más de 17.600 repositorios de GitHub disfrazados de skills de IA y servidores MCP</p>
              <p class="case-summary">Una granja de repositorios inactiva desde julio se reactiva en 34 horas y vuelve a apuntar sus botones de descarga a SmartLoader, ahora también vistiéndose de herramienta para agentes de IA.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de suministro</span>
                <span class="tag tag-attck">T1195.002</span>
                <span class="tag tag-attck">T1204.002</span>
                <span class="tag tag-attck">T1583.006</span>
                <span class="tag tag-attck">T1555.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Apiiro reportó que la campaña que Island había bautizado FakeGit en julio, entonces con unos 7.600 repositorios, volvió a activarse el 4 de octubre de 2026 y hoy suma 17.610 repositorios maliciosos en GitHub. No son cuentas nuevas en su mayoría, es la misma flota de repositorios reapuntada hacia nueva infraestructura de descarga, lo que explica que el bloqueo por dominio o por lista de IOCs falle una y otra vez.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cada repositorio simula un proyecto legítimo con un README convincente y un botón de "Download" que apunta a un archivo ZIP. En la muestra de commits que analizó Apiiro, el 97% solo modificaba el README y el 88% dirigía ese botón a un ZIP que instala <strong>SmartLoader</strong>, un cargador que a su vez despliega otro malware, entre ellos el infostealer <strong>StealC</strong>. Desde julio, unos 800 de estos repositorios se presentan como skills de IA o servidores MCP (ver glosario) listados en catálogos y registros públicos de ese ecosistema, apuntando directamente a desarrolladores y usuarios que buscan herramientas para sus agentes. El antecedente directo es la campaña que Trend Micro documentó en 2025, repositorios generados con ayuda de IA que entregaban SmartLoader, un cargador basado en LuaJIT, con Lumma Stealer como carga final. La resiliencia de la flota viene de guardar copias de respaldo del payload en forks, ZIPs antiguos, assets de releases y adjuntos de issues, de modo que un enlace bloqueado se reemplaza por otro sin tocar el resto de la infraestructura; Apiiro calcula que el 71% de la flota no estaba en las listas de URLhaus antes de su informe.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En la reactivación de octubre se publicaron más de 13.000 repositorios en apenas 34 horas, con un pico de 2.999 por hora. La mayoría de las cuentas son descartables, pero Apiiro identificó al menos 700 cuentas que parecen pertenecer a desarrolladores legítimos, probablemente comprometidas o reutilizadas sin que sus dueños lo sepan.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, un desarrollador o un agente de IA que ejecuta un instalador descargado de un repositorio de GitHub que se presenta como skill, plugin o servidor MCP fuera de un registro oficial del fabricante. Fuentes de datos, EDR en estaciones de desarrollo por ejecución de binarios descargados de rutas de usuario poco habituales inmediatamente después de un navegador o un cliente git, y telemetría de red por conexiones salientes de un proceso recién creado hacia infraestructura de alojamiento de ficheros no corporativa. Dado que el bloqueo por dominio no basta, cruzar también por comportamiento, un SmartLoader típico empieza por reconocimiento del host antes de traer el segundo payload. Huellas concretas en Windows, Sysmon 11 o 15 (ver ficha de Sysmon) con la creación del ZIP en Descargas y su flujo Zone.Identifier, cuyos campos HostUrl y ReferrerUrl delatan que vino de github.com, de un asset de release o de un adjunto de issue; Sysmon 1 con un ejecutable o un intérprete lanzado desde la carpeta de extracción con <code>explorer.exe</code> como padre y procesos hijos de reconocimiento; y Sysmon 22 o el proxy con consultas DNS a dominios recién vistos justo después. Hipótesis para el SOC, contar por usuario las descargas de ZIP desde repositorios con menos de una semana de vida o sin código fuente, un patrón que esta flota repite a escala.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Instalar skills de IA, servidores MCP y cualquier paquete de GitHub solo desde el registro oficial del fabricante o desde cuentas verificadas, nunca desde un botón de descarga en un README por muy convincente que parezca. Si se sospecha ejecución de SmartLoader, tratarlo como un posible compromiso de cuenta, revocar sesiones activas y tokens de acceso, y migrar a passkeys donde sea posible en vez de depender solo de rotar la contraseña.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Vas a montar en K una forja Git de laboratorio con un repositorio falso de servidor MCP cuyo botón de descarga lleva a un ZIP, abrirlo desde W como lo haría un desarrollador y cazar después en Sysmon el rastro de la descarga y la ejecución.</p><p><strong>Qué hace el atacante.</strong> Publica o reactiva miles de repositorios con un README pulido y un botón Download hacia un ZIP alojado en releases, forks o adjuntos de issues, reapuntándolos cuando se bloquea un enlace. El ZIP lanza SmartLoader, que reconoce el equipo y descarga StealC para robar credenciales del navegador. Deja un ZIP con marca de internet en Descargas, un proceso lanzado desde una carpeta de extracción y conexiones a dominios nuevos.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K levanta <code>Gitea</code> en Docker dentro de labnet y crea una cuenta nueva con un repositorio que imite un servidor MCP, solo con README y un botón de descarga.</span></li><li><span>Sube como asset de release un ZIP con un script inofensivo propio que solo ejecute <code>whoami</code> y <code>systeminfo</code> y guarde el resultado en un fichero, imitando el reconocimiento inicial del cargador.</span></li><li><span>En W abre el repositorio con el navegador, descarga el ZIP, extráelo y ejecuta el script como lo haría la víctima.</span></li><li><span>En W filtra el evento Sysmon 15 del ZIP en Descargas, si tu configuración lo registra, y lee en su Zone.Identifier la URL de origen.</span></li><li><span>Busca el evento Sysmon 1 del intérprete con <code>explorer.exe</code> como padre y sus hijos de reconocimiento, y el 22 con la consulta al nombre de la forja.</span></li><li><span>Pasa <code>Hayabusa</code> por los EVTX de W y mira qué reglas saltan con la secuencia.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 15 con HostUrl apuntando al asset de release en la forja de K, Sysmon 1 con <code>whoami.exe</code> y <code>systeminfo.exe</code> hijos de un intérprete lanzado desde la carpeta extraída, y Sysmon 22 con la resolución del nombre de la forja.</p><p><strong>Cómo limpiar.</strong> Borra el ZIP y la carpeta extraída en W, vuelve a su instantánea y destruye el contenedor de Gitea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes de Apiiro recogidos por BleepingComputer y el de Trend Micro de 2025 sobre SmartLoader describen la cadena completa con sus indicadores.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.bleepingcomputer.com/news/security/fakegit-malware-campaign-returns-with-17-610-malicious-github-repos/" target="_blank" rel="noopener">BleepingComputer — FakeGit Malware Campaign Returns With 17,610 Malicious GitHub Repos</a></li>
                <li><a href="https://www.scworld.com/brief/fakegit-campaign-reactivates-distributing-smartloader-malware-via-github" target="_blank" rel="noopener">SC World — FakeGit Campaign Reactivates, Distributing SmartLoader Malware via GitHub</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/fakegit-campaign-uses-7-600-github-repos-to-push-smartloader-malware/" target="_blank" rel="noopener">BleepingComputer — FakeGit Campaign Uses 7,600 GitHub Repos to Push SmartLoader Malware</a></li>
                <li><a href="https://www.trendmicro.com/en/research/25/c/ai-assisted-fake-github-repositories.html" target="_blank" rel="noopener">Trend Micro — AI-Assisted Fake GitHub Repositories Fuel SmartLoader and LummaStealer Distribution</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-zeus" data-ess="1" data-cat="banking" data-year="2007">
          <summary>
            <span class="case-year mono">2007</span>
            <div class="case-head-main">
              <p class="case-name">ZeuS / GameOver Zeus</p>
              <p class="case-summary">Webinjects que reescriben la banca online en el navegador de la víctima, en tiempo real.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Malware bancario</span>
                <span class="tag tag-attck">T1185</span>
                <span class="tag tag-attck">T1071</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>"Kit malware" bancario vendido desde ~2007, estándar de facto del crimeware de la época. Su fuga de código fuente en 2011 dio origen a SpyEye, Citadel, Jabber Zeus y GameOver Zeus.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Técnica central: <strong>webinjects</strong> — reglas de manipulación DOM/JS en un fichero de configuración descargado del C2, inyectadas en el navegador infectado (man-in-the-browser) para alterar el HTML de la banca online tal como lo ve el usuario. La manipulación ocurre <em>después</em> de que el TLS ya se ha descifrado dentro del propio navegador, así que el candado sigue siendo válido — solo el contenido ya no es el real. Permite añadir campos falsos u ocultar transferencias mostrando saldos manipulados. GameOver Zeus (2011) sustituyó el C2 centralizado por una arquitectura P2P de tres capas (bots → proxy bots → servidores de management), cifrado RC4 y un DGA de 1000 dominios/semana como respaldo.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p><strong>Operation Tovar</strong> (mayo–jun. 2014): FBI + ~20 empresas privadas + agencias internacionales, sinkholing tras reversar el DGA de antemano. GameOver Zeus distribuyó CryptoLocker desde 2013. Su operador, Evgeniy Bogachev ("slavik"), fue identificado por reutilizar la misma VPN para uso personal y criminal; indictado con recompensa de 3M USD del DOJ. Sigue prófugo en Rusia.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hooks anómalos en APIs de renderizado del navegador; tráfico saliente a IPs "peer" en puertos altos no estándar; consultas DNS masivas con patrón DGA; discrepancias entre lo que ve el usuario y lo que registra el backend del banco.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Verificación de transacciones fuera de banda (rompe el man-in-the-browser); EDR con detección de inyección de proceso en navegadores; controles antifraude server-side — nunca confiar en la integridad del cliente.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Entender los webinjects, cambiar lo que ves en tu banco desde dentro del navegador, y por qué la confirmación fuera del navegador protege.</p><p><strong>Qué hace el atacante.</strong> El troyano se mete en el navegador y aplica reglas que cambian el HTML de la banca online. Puede añadir campos para robar datos o cambiar la cuenta de destino de una transferencia sin que lo veas.</p><div class="lb-meta"><span class="lb-base">Laboratorio L</span><span>30 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta una página de banca de prueba en Docker.</span></li><li><span>Instala en el navegador una extensión de usuario como Tampermonkey y un script propio que añada un campo falso a la página, como simulación.</span></li><li><span>Comprueba que la página se ve distinta solo en tu navegador.</span></li><li><span>Desactiva la extensión y compara.</span></li><li><span>Lee por qué la confirmación por app o SMS con el importe y la cuenta frena este ataque.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> El campo falso solo con la extensión activa. El servidor nunca lo envió.</p><p><strong>Cómo limpiar.</strong> Desinstala la extensión y para el contenedor.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes históricos de abuse.ch sobre ZeuS.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://en.wikipedia.org/wiki/Gameover_ZeuS" target="_blank" rel="noopener">Wikipedia — Gameover ZeuS</a></li>
                <li><a href="https://www.justice.gov/archives/opa/pr/us-leads-multi-national-action-against-gameover-zeus-botnet-and-cryptolocker-ransomware" target="_blank" rel="noopener">DOJ/FBI — Operation Tovar</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
