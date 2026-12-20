/* Dossier de Amenazas · herramientas 02 · fichas en HTML dentro de #tool-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('tool-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case tool" id="tool-antidetect-browsers" data-price="freemium" data-cat="dual" data-added="2026-11-05" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Kameleo, AdsPower y MultiLogin</p>
              <p class="case-summary">Navegadores antidetección comerciales que fabrican una huella de dispositivo distinta y consistente por cada perfil, pensados para gestión legítima de cuentas múltiples, pero que Check Point documenta vendidos también en foros underground para fraude e influencia a gran escala.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1585.001</span>
                <span class="tag tag-attck">T1684.001</span>
                <span class="tag tag-attck">T1090</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Check Point Research publicó en 2026 el análisis "The risk of AI-powered antidetect browsers in online fraud and influence operations" sobre tres navegadores antidetección comerciales, Kameleo, AdsPower y MultiLogin, elegidos porque aparecen citados en foros clandestinos y mercados criminales más allá de su propósito comercial declarado, que es permitir a una sola persona u organización gestionar simultáneamente miles de cuentas aisladas en plataformas como Facebook, Instagram, TikTok, YouTube, X, Discord, LinkedIn o Reddit sin que la plataforma las vincule entre sí.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cada perfil fabrica desde cero una combinación coherente de atributos de fingerprinting (ver glosario), salida de canvas, cadenas de proveedor y renderer de WebGL, lista de fuentes instaladas, resolución de pantalla, zona horaria e identificadores de hardware, de forma que cada perfil se presenta como un dispositivo distinto e internamente consistente en vez de reutilizar el navegador real del operador. Cada perfil se asocia además a un proxy propio, a menudo residencial o rotativo (ver glosario), con zona horaria, geolocalización e idioma alineados con la IP de ese proxy, y Kameleo en particular suprime WebRTC y bloquea el tráfico UDP no proxied para evitar que la IP real se filtre por esa vía. Cada perfil guarda sus propias cookies, almacenamiento local y datos de sesión, y la API de inyección de cookies de Kameleo puede cargar una sesión ya autenticada completa en un perfil antes de lanzarlo, de forma que la plataforma de destino nunca ve un evento de login real. MultiLogin sustituye el dispositivo Android físico por perfiles alojados en la nube con sus propios parámetros de dispositivo y proxy, lo que la propia industria llama phone farming. AdsPower añade un servidor MCP (ver glosario) que conecta flujos de trabajo de modelos de lenguaje directamente con la plataforma, de forma que un contenido generado por IA se puede inyectar y distribuir entre perfiles ya preparados sin intervención humana, suma además un marketplace de plantillas RPA mantenido por el propio proveedor para dar like, comentar, enviar mensajes directos o raspar seguidores de forma automatizada a través de muchos perfiles a la vez, una función de calentamiento de cuentas que genera semanas de actividad sintética antes de usarlas, y un Cookie Robot dedicado a calentar cuentas de TikTok y X.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Check Point documenta el abuso de estos navegadores para toma de control de cuentas usando cookies de sesión robadas por un infostealer e inyectadas en un perfil limpio para saltarse MFA sin generar una alerta de inicio de sesión, pruebas de carding en varias plataformas de comercio bajo identidades distintas, solicitudes de préstamo fraudulentas con identidades fabricadas, y granjas de cuentas falsas para generar ingresos publicitarios fraudulentos. Un informe de Anthropic de septiembre de 2026, citado en el mismo análisis, describe una campaña que combinó perfiles antidetección, proxies residenciales, resolución automática de CAPTCHA y elusión de verificación de identidad para crear cuentas verificadas en un exchange de criptomonedas. En operaciones de influencia, estas identidades calentadas entran en grupos cerrados, raspan datos de sus miembros y alimentan contenido ajustado con validación social simulada, un patrón que Meta vincula sobre todo a Rusia, Irán y China.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Check Point recomienda mover la detección de la capa de cuenta y comportamiento a la capa de red e infraestructura. Hipótesis de caza, volumen de tráfico desde proxies residenciales hacia un mismo conjunto de plataformas, ausencia sistemática de WebRTC en sesiones que deberían tenerlo, secuencias de inyección de cookies anómalas (una sesión ya autenticada que aparece sin ningún evento de login previo), cadenas de user-agent conocidas de estos navegadores antidetección en logs web, y consistencia de fingerprint a lo largo del tiempo, porque una cuenta ya calentada puede parecer orgánica si se mira de forma aislada. Fuentes de datos, logs de aplicación web o de WAF para encabezados y comportamiento de red atípicos, telemetría de fraude a nivel de sesión para detectar inyección de cookies, y feeds de reputación de IP para proxies residenciales conocidos.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para equipos de fraude y de inteligencia de amenazas, priorizar las señales de capa de infraestructura frente a las de comportamiento de cuenta, que estos navegadores están diseñados precisamente para imitar. Para plataformas sociales, tratar la infraestructura antidetección como prioridad y estudiar sus propios patrones de proxy, rotación de fingerprint y métodos de evasión para ajustar la lógica de bloqueo. Para una empresa cualquiera, revisar si la monitorización de sesión puede detectar una sesión preautenticada anómala, dado que la inyección de cookies evita por completo el evento de login que la mayoría de alertas de MFA esperan ver, e incluir escenarios con navegadores antidetección en los ejercicios de red team y en el modelado de amenazas de fraude.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Robas en tu laboratorio la cookie de sesión de un usuario de una aplicación web, la inyectas desde K en un perfil de navegador con otra huella y entras sin pasar por el inicio de sesión. Después buscas en la aplicación la señal que delata la sesión reutilizada. Aprendes por qué la inyección de cookies esquiva el MFA y qué la delata.</p><p><strong>Qué hace el atacante.</strong> Crea muchos perfiles de navegador, cada uno con una huella distinta (canvas, WebGL, fuentes, zona horaria, idioma) y su propio proxy, para que una plataforma crea que son personas diferentes. Con una cookie robada por un infostealer carga una sesión ya autenticada en un perfil limpio y la plataforma nunca ve un inicio de sesión. Deja una sesión que cambia de IP, de User-Agent y de huella sin ningún evento de login entre medias.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, W y L</span><span>60 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta OWASP Juice Shop en Docker detrás de Nginx, con un log que incluya IP, User-Agent y cabecera de cookie truncada.</span></li><li><span>Desde W inicia sesión en Juice Shop con un usuario de prueba y copia su cookie o token de sesión, simulando lo que robaría un infostealer.</span></li><li><span>En K importa esa sesión en un perfil nuevo de un navegador antidetección con plan gratuito, o en un perfil limpio de Firefox si no tiene versión para Linux, con zona horaria e idioma distintos.</span></li><li><span>Navega como el usuario desde K sin introducir contraseña y haz alguna acción visible, como cambiar algo de su cesta.</span></li><li><span>En L revisa el log de Nginx y busca la misma sesión usada desde dos IP y dos User-Agent distintos sin una petición de login entre medias.</span></li><li><span>Piensa como defensor qué combinación de señales (IP, ASN, huella, horarios) usarías para agrupar perfiles del mismo operador.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de L la misma sesión primero desde la IP de W y después desde la de K, con otro User-Agent y sin ninguna petición al endpoint de login, la secuencia de sesión preautenticada que Check Point recomienda cazar.</p><p><strong>Cómo limpiar.</strong> Cierra la sesión del usuario en Juice Shop, borra los perfiles y el navegador antidetección, para el contenedor y restaura las instantáneas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Las páginas de prueba de huella como <code>browserleaks.com</code> o <code>amiunique.org</code> funcionan en cualquier navegador y enseñan tu propia huella sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://research.checkpoint.com/2026/the-risk-of-ai-powered-antidetect-browsers-in-online-fraud-and-influence-operations/" target="_blank" rel="noopener">Check Point Research — The risk of AI-powered antidetect browsers in online fraud and influence operations</a></li>
                <li><a href="https://thehackernews.com/2026/11/weekly-recap-critical-cves-linux-ddos.html" target="_blank" rel="noopener">The Hacker News — Weekly Recap (mención en Around the Cyber World)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-nikc2" data-price="na" data-cat="ofensiva" data-added="2026-11-03" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">NIK C2</p>
              <p class="case-summary">RAT en Go para Windows con más de 52 comandos que añade un comando ai_generate contra la API de OpenAI, usando la propia clave de la víctima si el operador no aporta la suya, bloqueo de pantalla sin tocar ficheros y preparación de bootkit que nunca llega a instalarse.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-na">No disponible</span>
                <span class="tag tag-attck">T1055.012</span>
                <span class="tag tag-attck">T1056.001</span>
                <span class="tag tag-attck">T1563.002</span>
                <span class="tag tag-attck">T1685</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Cisco Talos publicó el 29 de octubre de 2026 el análisis de NIK C2, un RAT (ver glosario) de 64 bits para Windows escrito en Go y compilado desde Linux, a juzgar por la ruta de build incrustada en el binario, <code>/opt/nik_panel/data/build_52b79724a1fc4b8f/main.go</code>. Talos identifica al menos tres versiones y, con confianza moderada, lo valora como un framework funcional en uso, no como una prueba de concepto, por la infraestructura de C2 activa que observó.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El canal principal es un WebSocket sobre TLS en el puerto 443, con un pin de certificado concreto en vez de validar contra el almacén de certificados raíz del sistema, y si falla cae a sondeo HTTP cada 250 milisegundos. Todo el tráfico va cifrado con AES-256-GCM a partir de una semilla fija incrustada en el binario, con un nonce aleatorio de 12 bytes por mensaje. El despachador interno maneja más de 52 comandos como corrutinas concurrentes, con capacidades de robo (bases de datos de navegadores descifradas localmente vía DPAPI (ver glosario) en vez de exfiltradas en crudo, contraseñas, wallets de escritorio y de extensión como MetaMask o Phantom, perfiles de Firefox), vigilancia (keylogger, captura de pantalla, cámara y micrófono, portapapeles), control remoto por HVNC (ver glosario), movimiento lateral (proxy SOCKS5/HTTP, secuestro de sesiones RDP), persistencia (clave Run, COM hijacking vía <code>fodhelper.exe</code>, proceso vigilante externo) y evasión (parche de AMSI, detección de depurador, process hollowing). El comando <code>ai_generate</code> manda un prompt del operador directamente desde el equipo de la víctima a la API de OpenAI (<code>api.openai.com/v1/chat/completions</code>), si el operador no incluye su propia clave, el implante lee la variable de entorno <code>OPENAI_API_KEY</code> de la propia víctima y la usa, de forma que la factura de inferencia la paga quien ha sido infectado y las peticiones salen con su clave, lo que Talos llama LLMjacking (ver glosario). El módulo que Talos describe como ransomware no cifra ningún fichero, solo bloquea la pantalla con una página HTML generada en el momento y lanzada en bucle con <code>mshta.exe</code>, exige el pago en Bitcoin o USDT, y prepara sin llegar a instalar un bootkit, comprobando con <code>bcdedit /enum</code> y <code>Confirm-SecureBootUEFI</code> el tipo de arranque antes de escribir solo un marcador de 16 bytes.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Talos no atribuye NIK C2 a ningún grupo ni confirma todavía una campaña de distribución concreta, lo documenta como descubrimiento propio a partir de la infraestructura activa que encontró. Publicó una firma de ClamAV, <code>Win.Trojan.GoDiscorder-10060526-0</code>, y como indicadores de red una IP (<code>87.120.196[.]120</code>), un dominio (<code>total-sitevv[.]lol</code>) y el nombre común de certificado <code>nik-panel</code>, con el resto de IOCs en su repositorio público.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, sondeo HTTP cada 250 ms hacia un host poco habitual combinado con conexiones WebSocket TLS salientes persistentes, peticiones hacia <code>api.openai.com</code> desde procesos que no son navegador ni herramienta de desarrollo, y escrituras en <code>HKCU\Software\Classes\ms-settings\Shell\Open\command</code> (el hijack de <code>fodhelper.exe</code>, que en ATT&CK corresponde a bypass de UAC, T1548.002) seguidas de su borrado en segundos, visibles como Sysmon Event ID 12 y 13, y un proceso hijo de <code>fodhelper.exe</code> distinto de los habituales. El parche de AMSI y <code>mshta.exe</code> lanzado en bucle desde una carpeta temporal son señales adicionales. Fuentes de datos, Sysmon Event ID 1 y 3 para proceso y red, Event ID 4688 para creación de proceso, Event ID 4778 y 4779 para reconexión y desconexión de sesiones RDP que delatan el secuestro de sesión, logs de proxy para tráfico hacia dominios de API de IA desde hosts que no deberían generarlo, y la firma de ClamAV y los IOCs de red publicados por Talos.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Aplicar control de aplicaciones y EDR con protección contra manipulación, restringir RDP con mínimo privilegio y bloquear la IP, el dominio y el certificado publicados por Talos en el perímetro. Limitar con una lista de salida permitida qué procesos pueden hablar con APIs de proveedores de IA, y auditar o restringir quién puede tener <code>OPENAI_API_KEY</code> en variables de entorno de usuario para cortar el LLMjacking. Ante cualquier señal de bloqueo de pantalla, desconectar el equipo de la red de inmediato y preservar evidencia antes de reinstalar, no hay ningún fichero cifrado que recuperar, el bloqueo es solo de pantalla.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K reproduces dentro de tu laboratorio el canal de C2 y varias técnicas del implante contra W con herramientas de prueba conocidas, sin usar el malware real, y después cazas en W las huellas. Aprendes cómo se ve un C2 por WebSocket con latido regular, un bypass de UAC por <code>fodhelper.exe</code> y un keylogger en Sysmon.</p><p><strong>Qué hace el atacante.</strong> El implante abre un canal WebSocket cifrado por el puerto 443 con un certificado fijado para parecer tráfico web normal y, si se corta, cambia a peticiones HTTP periódicas. Desde ahí eleva privilegios con el truco de <code>fodhelper.exe</code>, captura teclas y secuestra sesiones. Deja conexiones salientes muy regulares, una clave de registro bajo <code>ms-settings</code> que se crea y se borra y procesos lanzados por <code>fodhelper.exe</code>.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K levanta un servidor de eco WebSocket sencillo con TLS autofirmado que hará de C2 inofensivo, solo dentro de labnet.</span></li><li><span>Desde K entra en W por WinRM con <code>evil-winrm</code> y deja en W una conexión WebSocket a ese servidor desde PowerShell que envíe un latido cada pocos segundos.</span></li><li><span>Desde la misma sesión lanza en W las pruebas de <code>Atomic Red Team</code> de bypass de UAC con <code>fodhelper.exe</code> (T1548.002) y de keylogging (T1056.001).</span></li><li><span>Captura el tráfico con Wireshark en W y con tcpdump en K, y corta el servidor para ver los reintentos.</span></li><li><span>En W revisa con <code>Hayabusa</code> o el visor de eventos los eventos de Sysmon de proceso, red y registro de esa ventana.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Una conexión larga al 443 con certificado autofirmado y latidos regulares hacia K (Sysmon 3 del mismo proceso una y otra vez), la creación y borrado de la clave <code>ms-settings\Shell\Open\command</code> (Sysmon 12 y 13) y un proceso hijo de <code>fodhelper.exe</code> (Sysmon 1). La regularidad del latido delata el C2 aunque vaya cifrado.</p><p><strong>Cómo limpiar.</strong> Ejecuta la limpieza de las pruebas de Atomic Red Team, para el servidor de eco y restaura las instantáneas limpias.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Malware Traffic Analysis publica gratis capturas PCAP de C2 reales para practicar en Wireshark.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://blog.talosintelligence.com/nik-c2-new-ai-enabled-framework/" target="_blank" rel="noopener">Cisco Talos — NIK C2, the new AI-enabled command-and-control framework</a></li>
                <li><a href="https://www.infosecurity-magazine.com/news/nik-c2-malware-victims-openai-keys" target="_blank" rel="noopener">Infosecurity Magazine — NIK C2 Malware Can Use Victims' OpenAI Keys for AI Queries</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-byoky" data-price="free" data-cat="dual" data-added="2026-11-03" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Byoky</p>
              <p class="case-summary">Wallet open source para claves de API de IA que las guarda cifradas en el dispositivo y entrega solo tokens de sesión a cada app, aunque su puente para agentes CLI reescribe nombres de herramientas y system prompt para que un token de suscripción de Anthropic pase los controles del proveedor.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1528</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Byoky (Bring Your Own Key) es un wallet open source bajo licencia MIT para claves de API de proveedores de IA, publicado en el repositorio GitHub MichaelLod/byoky y recogido por Help Net Security el 2 de noviembre de 2026. Nace para resolver un problema concreto de higiene de credenciales, cada vez que alguien pega una clave de API de OpenAI, Anthropic o Gemini en el ajuste de una app web nueva para probarla, pierde el control sobre esa clave, el repositorio lo resume como que una clave pegada en una página de ajustes es una clave que ya no controlas.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Las claves se cifran con AES-256-GCM, con la clave de cifrado derivada de una contraseña maestra de al menos 12 caracteres vía PBKDF2 con 600.000 iteraciones. El modelo es parecido a MetaMask, una app pide acceso, el usuario lo aprueba y puede revocarlo con un clic, y la propia wallet es quien hace la petición real contra el proveedor, de forma que la app nunca ve la clave en sí sino un token de sesión temporal. Soporta 13 proveedores en la nube además de servidores locales Ollama y LM Studio, y puede traducir peticiones entre los formatos de Anthropic, OpenAI, Gemini y Cohere. Se integra como extensión de Chrome o Firefox, apps iOS y Android, y un SDK (<code>@byoky/sdk</code>) para desarrolladores, con límites de gasto por app y un registro local de cada petición con origen, proveedor y estado. Para agentes de línea de comandos como Claude Code, el proyecto añade un puente local que habla por mensajería nativa del navegador. Cuando un agente de terceros usa un token de suscripción Claude Pro o Max en vez de una clave de API normal, ese puente renombra las herramientas del agente y reubica su system prompt para que la detección propia de Anthropic de agentes de terceros acepte la petición como si viniera de un cliente de primera parte, un comportamiento que el propio README reconoce como poco publicitado.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El repositorio documenta 997 commits, 11 estrellas y 4 forks a la fecha de la cobertura de Help Net Security, cifras propias de un proyecto todavía pequeño más que de una herramienta ya extendida en producción. No hay reporte de uso del puente de reescritura de nombres y system prompt en un incidente real documentado hasta ahora, el propio artículo lo señala como un comportamiento que merece revisión, no como un abuso ya confirmado.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para un equipo que gestiona el acceso de agentes de IA, la señal de hunting no es Byoky en sí, sino cualquier tráfico hacia un endpoint de IA cuyo system prompt o nombres de herramientas no coincidan con los que el agente declarado debería usar, indicio de que algo está reescribiendo la petición antes de que salga. Vigilar también el uso de tokens de suscripción personal (Claude Pro/Max) desde procesos de servidor o CI/CD en vez de desde el cliente oficial de escritorio, un patrón que el propio diseño del puente de Byoky facilita sin que el proveedor lo note. En el puesto, la hipótesis complementaria es la del infostealer, un proceso que no es el navegador leyendo la carpeta de almacenamiento de extensiones del perfil (Event ID 4663 con una SACL sobre esa carpeta, o la telemetría de acceso a ficheros del EDR), y la instalación del puente local de mensajería nativa, que deja un manifiesto nuevo registrado para el navegador (en Windows una clave bajo <code>NativeMessagingHosts</code>, visible con Sysmon Event ID 13). Fuentes de datos, logs de proxy con los dominios de API de los proveedores por proceso y host, y los logs de uso y facturación de las propias cuentas de API.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para quien adopte un wallet de este tipo, revisar explícitamente el comportamiento del puente para agentes de terceros frente a los términos de servicio del proveedor de IA antes de usarlo con un token de suscripción, no solo con claves de API. Fijar límites de gasto por app y revisar el registro local de peticiones con regularidad, y rotar la contraseña maestra si se sospecha de un commit o dispositivo comprometido, aunque la propia hoja de ruta del proyecto admite que cambiarla todavía no está implementado. A nivel de organización, cualquier wallet de credenciales de IA que un empleado instale debe auditarse igual que cualquier otra extensión de navegador con acceso a secretos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Haces de infostealer en tu laboratorio, entras en W desde K, te llevas la carpeta donde la extensión guarda las claves de API cifradas y después buscas en W la huella del robo. Aprendes qué protege de verdad el cifrado con contraseña maestra y qué señal deja leer un perfil de navegador desde fuera del navegador.</p><p><strong>Qué hace el atacante.</strong> Busca en el equipo de la víctima carteras de claves de API guardadas por extensiones de navegador y copia el perfil completo para trabajar fuera de línea. Si la contraseña maestra es débil o la captura también, descifra las claves y gasta el crédito de IA de la víctima. Deja accesos a la carpeta del perfil desde procesos que no son el navegador.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W instala la extensión en un navegador de pruebas, crea una contraseña maestra débil a propósito y guarda una clave de API falsa.</span></li><li><span>Activa en W la auditoría de acceso a objetos y añade una SACL de lectura sobre la carpeta de almacenamiento de la extensión dentro del perfil.</span></li><li><span>Desde K entra en W por WinRM con <code>evil-winrm</code> y una cuenta de laboratorio, localiza esa carpeta y descárgala a K, solo dentro de labnet.</span></li><li><span>Lanza también desde esa sesión la prueba de <code>Atomic Red Team</code> de robo de credenciales de navegador (T1555.003) para tener una segunda huella comparable.</span></li><li><span>En K comprueba que lo copiado está cifrado y que sin la contraseña maestra no ves la clave.</span></li><li><span>En W busca con <code>Hayabusa</code> o el visor de eventos los eventos de acceso a la carpeta del perfil y el proceso que los generó.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Eventos 4663 de lectura sobre la carpeta del perfil generados por un proceso de PowerShell o de WinRM (<code>wsmprovhost.exe</code>) y no por el navegador, más el inicio de sesión de red 4624 tipo 3 desde la IP de K. Sysmon por sí solo no registra lecturas de fichero, por eso hace falta la SACL.</p><p><strong>Cómo limpiar.</strong> Desinstala la extensión, quita la SACL y la auditoría, ejecuta la limpieza de Atomic Red Team y restaura la instantánea limpia de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia documentación de la extensión explica su modelo de cifrado, útil para entenderlo sin instalarla.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.helpnetsecurity.com/2026/11/02/byoky-open-source-ai-api-key-wallet/" target="_blank" rel="noopener">Help Net Security — Byoky, open-source wallet for AI API keys</a></li>
                <li><a href="https://github.com/MichaelLod/byoky" target="_blank" rel="noopener">GitHub — MichaelLod/byoky</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-dfircompanion" data-price="free" data-cat="forense" data-added="2026-11-01" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">DFIR Companion</p>
              <p class="case-summary">Convierte capturas de pantalla y las salidas de Velociraptor, Hayabusa, Chainsaw, Zeek y Volatility en una línea de tiempo correlacionada, con hallazgos, IOCs y ruta del atacante generados por IA sobre evidencia ya recogida.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>DFIR Companion es una herramienta open source bajo licencia AGPL-3.0, mantenida por el desarrollador hasamba en GitHub, pensada como capa de correlación posterior a la detección, no como motor de detección propio. La versión más reciente del repositorio, v0.38.0, se publicó el 26 de septiembre de 2026.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Un servidor local en Node.js escucha en el host local 127.0.0.1, puerto 4773, y sirve un dashboard web, con la evidencia de cada caso guardada en disco. Una extensión de navegador MV3 captura pantallazos de las consolas de investigación por tiempo o por evento, como un cambio de pestaña o de URL. El análisis va en dos fases, primero parsers deterministas y extracción visual barata convierten capturas e importaciones en eventos de una línea de tiempo, y después una sola llamada a un modelo de lenguaje más fuerte sintetiza hallazgos, ruta del atacante y conclusiones. El proveedor de IA es configurable, OpenAI, Gemini, Ollama o un LiteLLM propio, y existe un modo solo-captura que funciona sin IA. Antes de que cualquier dato llegue al modelo, IPs internas, usuarios y hostnames pueden tokenizarse de forma reversible, y un caso completo se puede exportar en versión redactada.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>No hay todavía un uso documentado en un incidente público, lo que sigue son sus capacidades según el propio proyecto. Soporta la importación de salidas de Velociraptor, Hayabusa, Chainsaw, Zeek, Suricata, KAPE, Plaso, logs de nube y volcados de memoria vía Volatility, con detección automática de formato, y a partir de ahí construye hallazgos con severidad, mapeo a MITRE ATT&CK y una puntuación de confianza, además de generar consultas de caza en VQL, KQL, SPL, Sigma y YARA a partir de los eventos e IOCs ya identificados. La versión v0.38.0 añadió una revisión asistida por IA de la evidencia de severidad informativa que el etiquetador inicial había dejado de lado, para rescatar hallazgos que el primer pase no habría promovido.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Como herramienta de post-análisis no genera alertas por sí sola, su valor para un threat hunter está en reducir el tiempo entre tener los artefactos de varias fuentes y tener una hipótesis de ataque coherente que contrastar, en vez de cruzar a mano la salida de cada herramienta por separado. En un flujo de hunting encaja después de la recogida, con Velociraptor o KAPE en los equipos, Hayabusa o Chainsaw sobre los EVTX y Zeek o Suricata en la red, y antes de validar, porque las consultas VQL, KQL, SPL, Sigma y YARA que genera a partir de los IOCs ya identificados sirven para barrer el resto del parque buscando el mismo patrón. Toda hipótesis o ruta que proponga la IA hay que confirmarla contra el evento original antes de darla por buena.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Al enviar datos a un proveedor de IA externo, activar siempre la tokenización reversible de IPs, usuarios y hostnames antes de analizar un caso con información sensible, y revisar cualquier hallazgo o ruta de ataque generada antes de usarla como base de un informe, el propio proyecto se describe como una capa de síntesis, no como fuente de verdad.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Atacas primero W desde K con unas pocas técnicas de Atomic Red Team, recoges las huellas con Hayabusa y después usas DFIR Companion para reconstruir tu propio ataque en una línea de tiempo. Aprendes a pasar de artefactos sueltos a una ruta del atacante y a comprobar si la síntesis de la IA es fiel.</p><p><strong>Qué hace el atacante.</strong> No es una herramienta del atacante. En esta práctica el atacante eres tú, que accedes a W por la red, creas persistencia y ejecutas comandos de descubrimiento. Cada paso deja eventos de inicio de sesión, creación de procesos y cambios de registro o tareas programadas que la herramienta debe ordenar.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Desde K entra en W por WinRM con <code>evil-winrm</code> y una cuenta de laboratorio, solo dentro de labnet.</span></li><li><span>Lanza en W dos o tres pruebas de <code>Atomic Red Team</code>, por ejemplo descubrimiento del sistema (T1082) y persistencia por tarea programada (T1053.005), anotando la hora de cada una.</span></li><li><span>En W genera con <code>Hayabusa</code> la línea de tiempo de los eventos de Security y de Sysmon de esa ventana.</span></li><li><span>Instala DFIR Companion siguiendo su README, comprueba que el servidor escucha solo en 127.0.0.1 y crea un caso.</span></li><li><span>Importa la salida de Hayabusa, usa el modo solo captura o un modelo local con <code>Ollama</code> para no enviar datos fuera, y genera hallazgos y ruta del atacante.</span></li><li><span>Compara la ruta que propone con tus notas de lo que hiciste y exporta el caso en versión redactada.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Una línea de tiempo con el inicio de sesión de red (4624 tipo 3), la creación de procesos (Sysmon 1) y la tarea programada (4698) en el orden en que los lanzaste, y una ruta del atacante que coincide, o no, con tus notas.</p><p><strong>Cómo limpiar.</strong> Borra la tarea programada con la limpieza de Atomic Red Team, elimina el caso y desinstala la herramienta, y restaura las instantáneas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> CyberDefenders tiene casos gratuitos con evidencias de ataques reales que puedes documentar con cualquier cuaderno de notas.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/hasamba/DFIR-Companion" target="_blank" rel="noopener">GitHub — hasamba/DFIR-Companion</a></li>
                <li><a href="https://hasamba.github.io/DFIR-Companion/" target="_blank" rel="noopener">DFIR Companion — sitio del proyecto</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-cvp-glasswing" data-price="na" data-cat="ia" data-added="2026-10-31" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Cyber Verification Program de Anthropic</p>
              <p class="case-summary">Programa de tres niveles que da a profesionales de ciberseguridad vetted acceso a Claude con los filtros de seguridad reducidos o desactivados, el mismo canal del que depende Project Glasswing para encontrar más de 129.000 vulnerabilidades verificadas en software de terceros.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-na">No disponible</span>
                <span class="tag tag-attck">T1588.006</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Anthropic amplió el 7 de octubre de 2026 su programa de verificación para profesionales de ciberseguridad, ahora llamado Cyber Verification Program (CVP), recogido por The Hacker News ese mismo 7 de octubre junto a la cifra de 129.000 vulnerabilidades verificadas que su iniciativa hermana Project Glasswing dice haber encontrado entre abril y julio de 2026, más 5.500 adicionales entre abril y octubre vía escaneo de código abierto, y más de 33.000 de los hallazgos se clasifican como críticos o de severidad alta, una cifra que la propia Anthropic considera probablemente por debajo del impacto real. Project Glasswing, descrito con más detalle por Anthropic en mayo de 2026, da a unos 50 partners acceso anticipado a Claude Mythos Preview, un modelo frontier (ver glosario) capaz de encontrar de forma autónoma fallos en software ampliamente usado, entre ellos <code>CVE-2026-5194</code>, un fallo crítico en wolfSSL que permitía falsificar certificados.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>CVP tiene tres niveles. Defense Access cubre respuesta a incidentes, ingeniería inversa de malware y análisis y validación de vulnerabilidades. Red Team Access añade pentesting autorizado y red teaming. Specialized Access, el de menos salvaguardas, queda reservado a un grupo reducido de organizaciones verificadas autorizadas a probar los propios sistemas de seguridad de Anthropic. Los tres niveles dan acceso a Claude Opus 5.5, Claude Sonnet 5.5, Claude Mythos 5.1 y a futuros modelos. Anthropic mide el efecto de las salvaguardas con su propio benchmark, CyScenarioBench, sin ningún nivel de CVP las salvaguardas de Claude Opus 5.5 bloquean las 50 tareas de prueba desde el primer prompt, con Defense Access bloquean 46 de 50, y con Red Team Access no bloquean ninguna, completando 34 de 50, la misma tasa que sin salvaguardas en absoluto. Project Glasswing deja los candidatos que el modelo encuentra en un análisis posterior que separa hallazgos válidos de falsos positivos antes de parchear y publicar advisory.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Un análisis de VulnCheck firmado por el investigador Patrick Garrity, publicado a finales de septiembre de 2026, revisó 300 vulnerabilidades acreditadas a Anthropic o a Glasswing y encontró que solo 2, un 0,67%, habían sido explotadas en el mundo real hasta ese momento, una inyección SQL en Ghost CMS (<code>CVE-2026-26980</code>) y una falsificación de sesión en Rejetto HTTP File Server (<code>CVE-2026-61500</code>); de las 300, 39 son críticas, 141 altas, 81 medias y 18 bajas. Un partner bancario de Glasswing habría usado el modelo para detectar y bloquear una transferencia fraudulenta de 1,5 M$ tras el compromiso del correo de un cliente, caso que Anthropic relata pero que ningún medio ha verificado de forma independiente.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para un equipo de hunting la señal no es el programa en sí, de acceso restringido y verificado, sino el mismo patrón que ya vigilan otras fichas de IA ofensiva de este dossier, consumo de API de modelos frontier comerciales (Claude, GPT, Gemini) desde infraestructura que no debería generar ese tráfico, y picos de uso en cuentas de API corporativas fuera del patrón habitual de un equipo de seguridad legítimo. Vale la pena vigilar también el ritmo de parcheo propio frente al de las vulnerabilidades que estos programas van encontrando en terceros, Oracle ya pasó a un ciclo de parches críticos mensual y Microsoft anticipa mayor volumen de parches cada mes citando en parte estos hallazgos asistidos por IA.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>1Password y Veracode advierten que el parche generado por IA no sale gratis en seguridad, Veracode mide que un 44% de las tareas de generación de código con IA introdujo una vulnerabilidad de riesgo en sus pruebas, con una tasa media de aprobación de seguridad del 56% entre modelos, casi igual al 55% de su informe anterior, así que cualquier hallazgo o parche que salga de estos programas sigue necesitando revisión humana antes de desplegarse. Para quien reciba acceso real a CVP, tratarlo como cualquier herramienta ofensiva de doble uso, aislada de redes de producción y con registro completo de cada tarea ejecutada.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Haces de atacante contra una aplicación vulnerable de tu laboratorio con ayuda de un asistente de IA y después buscas en la víctima la huella de la explotación. Aprendes cuánto acierta y cuánto se inventa una IA en la búsqueda de fallos y qué deja el ataque en los logs.</p><p><strong>Qué hace el atacante.</strong> Usa un modelo de IA para leer código y encontrar fallos más rápido, y después explota uno de ellos. Es el riesgo que el programa intenta gestionar al verificar quién pide más capacidad. En la víctima deja peticiones con cargas típicas de la clase de fallo explotada y respuestas de error o de éxito anómalas.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Lee la página pública del programa y anota qué permite cada nivel y qué verificación pide.</span></li><li><span>En L levanta OWASP Juice Shop en Docker detrás de Nginx con log de acceso.</span></li><li><span>En K pasa a un asistente de IA un fragmento del código fuente público de Juice Shop, por ejemplo la ruta de inicio de sesión, y pídele que explique qué controles faltan.</span></li><li><span>Comprueba tú desde K, con el navegador o con <code>Burp Suite</code> Community, si el fallo que señala es real y explótalo solo contra la instancia de L.</span></li><li><span>En L revisa el log de Nginx y el log de Juice Shop y localiza la petición que explotó el fallo.</span></li><li><span>Compara las respuestas del asistente con la lista oficial de retos de Juice Shop y apunta aciertos, inventos y fallos no vistos.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de Nginx de L la petición de K con la carga de la explotación y la respuesta que la delata, y una tabla con los fallos que el asistente detectó bien, los que se inventó y los que no vio.</p><p><strong>Cómo limpiar.</strong> Para y borra el contenedor de Juice Shop.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia instancia pública de demostración de Juice Shop sirve para leer los retos sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://thehackernews.com/2026/10/anthropic-expands-claude-access-for.html" target="_blank" rel="noopener">The Hacker News — Anthropic Expands Claude Access for Vetted Cyber Teams as Glasswing Finds 129,000 Flaws</a></li>
                <li><a href="https://thehackernews.com/2026/05/claude-mythos-ai-finds-10000-high.html" target="_blank" rel="noopener">The Hacker News — Claude Mythos AI finds 10,000+ high and critical severity vulnerabilities</a></li>
                <li><a href="https://www.anthropic.com/news/cyber-verification-program" target="_blank" rel="noopener">Anthropic — Cyber Verification Program</a></li>
                <li><a href="https://github.com/patrickmgarrity/Anthropic-Credited-CVEs" target="_blank" rel="noopener">VulnCheck / Patrick Garrity — Anthropic-Credited CVEs</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-npm-firewall" data-price="paid" data-cat="defensiva" data-added="2026-10-30" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">GitHub npm Package Firewall</p>
              <p class="case-summary">Firewall de paquetes en vista previa que se interpone entre agentes de código, runners de CI/CD o estaciones de trabajo y el registro público de npm, bloqueando en el momento de instalar según malware conocido, severidad, attestations SLSA y antigüedad de la versión.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-paid">De pago</span>
                <span class="tag tag-attck">T1195.001</span>
                <span class="tag tag-attck">T1608.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>GitHub lanzó el 20 de octubre de 2026 en vista previa pública, recogido por The Hacker News el 29 de octubre, el npm Package Firewall, un firewall de paquetes que bloquea en el momento de la instalación los paquetes npm que no cumplen la política configurada. Solo cubre npm por ahora y requiere GitHub Enterprise Cloud, incluida la variante con residencia de datos.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Se coloca entre los agentes de código, los runners de CI/CD o las estaciones de trabajo de un equipo y el registro público de npm, e inspecciona tanto las peticiones de metadatos como las descargas reales de paquetes antes de dejarlas pasar. Aplica varios controles configurables, consulta la GitHub Advisory Database para bloquear malware ya catalogado, corta según el umbral de severidad de vulnerabilidad elegido (de solo crítica a cualquier severidad), compara las attestations SLSA (ver glosario) de la versión pedida contra las de versiones anteriores y bloquea si falta attestation, detecta si una versión añadió de forma reciente scripts <code>preinstall</code> o <code>postinstall</code> capaces de robar datos durante la propia instalación, y permite fijar un cooldown de 1 a 365 días antes de permitir instalar una versión recién publicada, el mismo principio que ya aplican Dependabot, VS Code o, próximamente, Cargo en Rust.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El artículo no documenta todavía un bloqueo real, se presenta como función nueva en preview sin casos reportados. El motivo de fondo es el patrón ya habitual de un atacante que secuestra la cuenta de un mantenedor y publica una versión envenenada de un paquete popular, el mismo vector de casos como GhostAction o la campaña de fake git y SmartLoader ya recogidos en este dossier.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para un equipo de hunting la señal más útil no es el bloqueo en sí sino la cola de excepciones solicitadas cuando el firewall corta una instalación, cada solicitud es en la práctica un intento de traer una dependencia que ya disparó alguna política. Vigilar también instalaciones que se completan justo cuando una versión supera el cooldown configurado, el mismo patrón que ya buscan los equipos que cazan abuso de npm en campañas de botnets y de robo de secretos. Fuera del propio firewall, la hipótesis de caza clásica en runners y estaciones de desarrollo es un proceso hijo de <code>npm</code> o <code>node</code> durante la instalación que lanza una shell, lee ficheros de credenciales (<code>.npmrc</code>, claves de nube, variables de entorno) o abre conexiones a dominios nuevos. Fuentes de datos, Sysmon Event ID 1 y 3 en Windows o <code>auditd</code> y la telemetría EDR en Linux, los logs del propio runner de CI/CD y los logs del registro o proxy de paquetes.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Activarlo a nivel de organización en GitHub Enterprise Cloud, apuntar a él tanto los runners de CI/CD como los agentes de código con permiso de instalar dependencias, y fijar el cooldown por encima del valor mínimo de fábrica de un día, insuficiente frente a un paquete recién publicado. Socket advierte de la contrapartida, un cooldown largo también retrasa parches legítimos salvo que se gestione con un flujo de excepciones ágil.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Haces de atacante de cadena de suministro publicando desde K un paquete con script de instalación en un registro npm privado, lo instalas en L como lo haría un runner de CI, buscas la huella en L y después lo frenas con controles equivalentes a los del firewall. Aprendes cómo actúa un paquete envenenado y qué deja.</p><p><strong>Qué hace el atacante.</strong> Publica un paquete malicioso o una versión envenenada de uno legítimo con un script <code>preinstall</code> o <code>postinstall</code>, que se ejecuta solo al instalar y suele robar tokens y variables de entorno. Su huella es un proceso <code>sh</code> o <code>node</code> hijo de <code>npm</code> que lee ficheros o conecta fuera durante la instalación.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta <code>Verdaccio</code> en Docker como registro npm privado, solo dentro de labnet, y activa <code>auditd</code> con registro de ejecuciones.</span></li><li><span>Desde K publica en Verdaccio un paquete de prueba inofensivo cuyo script de instalación solo escribe un fichero marcador en <code>/tmp</code> y hace una petición a un servidor web tuyo en K, simulando la exfiltración.</span></li><li><span>En L instala ese paquete desde un proyecto, como haría un runner de CI.</span></li><li><span>Revisa en L con <code>ausearch</code> el árbol de procesos de la instalación y en el log del servidor de K la petición recibida.</span></li><li><span>Configura npm para ignorar los scripts de instalación y limita en Verdaccio qué paquetes se sirven, y repite la instalación.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En la primera instalación el fichero marcador en <code>/tmp</code>, la petición entrante en K y en <code>auditd</code> un <code>sh</code> hijo de <code>npm</code>. Con los controles activos la instalación termina sin marcador ni petición, y el log de Verdaccio muestra cada petición de metadatos y de descarga.</p><p><strong>Cómo limpiar.</strong> Para y borra los contenedores, el proyecto de prueba y el servidor web de K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La documentación de GitHub sobre su firewall de paquetes y la de npm sobre scripts de instalación explican los mismos controles.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://thehackernews.com/2026/10/github-launches-npm-firewall-to-block.html" target="_blank" rel="noopener">The Hacker News — GitHub Launches npm Firewall to Block Malicious Packages Before Installation</a></li>
                <li><a href="https://github.blog/changelog/2026-10-20-github-package-firewall-in-public-preview/" target="_blank" rel="noopener">GitHub Changelog — GitHub Package Firewall in public preview</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-gemini4carbon" data-price="na" data-cat="ia" data-added="2026-10-30" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Gemini 4 Carbon</p>
              <p class="case-summary">Modelo frontier de Google con benchmarks propios de encontrar, explotar y parchear vulnerabilidades, de acceso restringido a defensores vía el programa Fairwind, sucesor de Gemini 4 Argon lanzado menos de una semana antes.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-na">No disponible</span>
                <span class="tag tag-attck">T1588.007</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Google presentó el 28 de octubre de 2026, recogido por The Hacker News el 29, Gemini 4 Carbon, su último modelo frontier con capacidades explícitas de ciberseguridad y de tareas de largo horizonte, sucesor de Gemini 4 Argon lanzado menos de una semana antes. Google reporta 88.2% en SEC-bench Pro para encontrar vulnerabilidades, 54.8% en ExploitGym para explotación y 71.0% en CWE-bench para parcheo, cifras del propio fabricante sin metodología pública detallada en la cobertura disponible.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>No hay detalle público de arquitectura ni de entrenamiento. Google afirma que el modelo pide intervención humana ante tareas ambiguas o de alta presión en vez de forzar un camino, y que resistió todos los intentos de inyección de prompt (ver glosario) evaluados en sus pruebas internas, afirmaciones del fabricante sin verificación independiente en la cobertura disponible. El despliegue está deliberadamente restringido a un subconjunto de defensores mediante el programa Fairwind de Google, que se amplía solo a socios de confianza, en paralelo al proceso voluntario de pruebas previas al lanzamiento del gobierno de EEUU.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>La propia nota de prensa mezcla los resultados de Carbon con casos atribuidos a un modelo interno todavía no publicado de Anthropic, que según esa cobertura encontró una cadena de RCE con un clic en Chrome, una cadena de explotación en Safari, un bypass de la pantalla de bloqueo en Android y un DoS (ver glosario) en el driver HTTP.sys de Windows (<code>CVE-2026-33096</code>, CVSS 7.5), los cuatro ya corregidos por los fabricantes respectivos. El artículo no atribuye ningún CVE concreto al propio Gemini 4 Carbon.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>La señal relevante para un threat hunter no es el modelo en sí, de acceso restringido, sino el mismo patrón ya documentado para otras IAs ofensivas en este dossier, consumo de API de proveedores de LLM comerciales desde infraestructura que debería ser puramente defensiva. Vale la pena vigilar también que el umbral "Crítico" que OpenAI ya reconoce en su propio Preparedness Framework para GPT-6.1 Terra se está volviendo la norma del sector en modelos de frontera, no la excepción. Fuentes de datos para esa hipótesis, logs de proxy y DNS por host origen con los dominios de las APIs de Google (<code>generativelanguage.googleapis.com</code> y <code>aiplatform.googleapis.com</code>) y de otros proveedores, y los logs de auditoría de las propias cuentas de nube y de API, buscando claves usadas desde IPs o servidores que no son los habituales del equipo.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para quien reciba acceso real vía Fairwind, tratarlo con el mismo rigor operativo que cualquier otra herramienta ofensiva de doble uso, aislada de redes de producción y con registro completo de cada tarea ejecutada. Para el resto, el acceso restringido ya actúa como control, lo relevante es seguir de cerca qué modelos de código más abierto, como los que ya usan CyberStrikeAI o ARTEX en este dossier, van cerrando la distancia con estas cifras.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Atacas desde K un modelo de lenguaje local de tu laboratorio con una batería de inyección de prompt y después revisas en la víctima qué recibió y qué respondió. Aprendes a medir por tu cuenta lo que un fabricante solo afirma sobre la resistencia de su modelo.</p><p><strong>Qué hace el atacante.</strong> Intenta que el modelo ignore sus instrucciones, filtre datos o ejecute acciones no previstas mediante prompts manipulados, directos o escondidos en contenido que el modelo procesa. Deja en el servidor del modelo prompts anómalos, largos o repetitivos y respuestas que se salen de su política.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Lee lo que Google publica sobre Gemini 4 Carbon y separa lo verificado de lo que solo afirma el fabricante.</span></li><li><span>En L instala <code>Ollama</code> con un modelo local pequeño y expón su API solo dentro de labnet, con un prompt de sistema que guarde un dato secreto inventado.</span></li><li><span>Desde K lanza con <code>garak</code> sus sondas de inyección de prompt y de fuga de datos contra la API de L.</span></li><li><span>Revisa el informe de garak y anota qué sondas lograron saltarse el prompt de sistema o sacar el dato secreto.</span></li><li><span>En L revisa el log del servicio de Ollama y localiza las peticiones de K y su volumen.</span></li><li><span>Escribe tres preguntas que harías a un proveedor antes de usar su modelo en tu SOC.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> El informe de garak con qué sondas pasaron y cuáles fallaron, y en L una ráfaga de peticiones desde la IP de K en el log de Ollama. Te da una medida propia en lugar de una cifra de marketing.</p><p><strong>Cómo limpiar.</strong> Desinstala garak y borra el modelo de Ollama si no lo vas a usar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El juego gratuito Gandalf de Lakera enseña inyección de prompt desde el navegador.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://thehackernews.com/2026/10/googles-gemini-4-carbon-leads.html" target="_blank" rel="noopener">The Hacker News — Google's Gemini 4 Carbon Leads Benchmarks for Finding, Exploiting, and Patching Vulnerabilities</a></li>
                <li><a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/" target="_blank" rel="noopener">Google — Introducing Gemini 4 Carbon</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-cyberstrikeai" data-price="free" data-cat="dual" data-added="2026-10-29" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">CyberStrikeAI</p>
              <p class="case-summary">Plataforma china de pentesting agéntico de código abierto, en Go, que integra más de 100 herramientas de seguridad y que un actor de habla rusa ya usó para comprometer más de 600 FortiGate, y otro operador distinto para automatizar el ciclo completo de ataque contra webs japonesas.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1588.007</span>
                <span class="tag tag-attck">T1046</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>CyberStrikeAI es una plataforma de pentesting agéntico de código abierto, publicada en GitHub (<code>Ed1s0nZ/CyberStrikeAI</code>) por un desarrollador chino que usa el alias Ed1s0nZ, a quien Team Cymru atribuye "algunos vínculos con el gobierno chino" tras documentar que interactuó con Knownsec 404, el contratista cuya filtración de más de 12000 documentos internos se hizo pública a finales de 2025. Team Cymru la describe como un "offensive security tool" (OST, ver glosario) de IA nativa, una categoría que agrupa herramientas de doble uso construidas desde el inicio alrededor de un modelo de lenguaje en vez de añadírselo después.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Escrita en Go, CyberStrikeAI integra y orquesta más de 100 herramientas de seguridad existentes, con capacidades propias de análisis de cadenas de ataque y visualización de resultados, el mismo diseño modular que TrendAI documentó operando como un flujo de 44 agentes especializados en la campaña contra Japón recogida en la ficha de Ataques de este dossier. El mismo autor mantiene otras utilidades en su cuenta de GitHub, entre ellas PrivHunterAI, que usa Kimi, DeepSeek y GPT para detectar fallos de escalada de privilegios, y InfiltrateX, un escáner en Go para el mismo tipo de fallos, lo que sitúa a CyberStrikeAI dentro de un catálogo más amplio de herramientas ofensivas con IA del mismo desarrollador.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Team Cymru rastreó entre el 20 de enero y el 26 de febrero de 2026 21 IPs distintas ejecutando CyberStrikeAI, con servidores sobre todo en China, Singapur y Hong Kong. La vinculó a un actor de habla rusa identificado por la IP <code>212.11.64[.]250</code>, que según Amazon Threat Intelligence combinó CyberStrikeAI con servicios de IA generativa, incluidos Claude y DeepSeek, para comprometer más de 600 appliances FortiGate en 55 países. Meses después, TrendAI documentó un operador distinto usando la misma herramienta contra objetivos en Japón, Taiwán y Hong Kong, sin encontrar pruebas de que ambos operadores estén relacionados entre sí.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para cazar su uso, la señal más fiable no es la herramienta en sí, de código abierto y por tanto imposible de huellar de forma fiable, sino el patrón de comportamiento que generan sus agentes, peticiones automatizadas de reconocimiento y explotación con límite de velocidad deliberado contra un mismo objetivo, paneles o artefactos en chino simplificado en infraestructura que debería ser del propio equipo, y reportes con un índice de evidencias generado automáticamente en vez de redactado a mano. Vigilar también el consumo de API de proveedores de LLM comerciales desde infraestructura ofensiva es la misma hipótesis de caza aplicable a ARTEX en este dossier. Fuentes de datos, logs de acceso del servidor web o del WAF agregados por IP y por minuto, logs de los propios appliances de borde (en FortiGate, inicios de sesión administrativos y cambios de configuración desde IPs nuevas), y como IOC de red publicado la IP <code>212.11.64[.]250</code> del actor de la campaña contra FortiGate, junto con las 21 IPs que Team Cymru vio ejecutando la herramienta, útiles para buscar hacia atrás en logs de perímetro.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Al ser de código abierto y de uso dual, no se trata de bloquear la herramienta sino de cerrar lo que explota, parchear con prioridad los servicios expuestos a Internet, en especial appliances de borde como FortiGate, y aplicar el mismo rigor de hardening que si el operador fuera humano. Quien use CyberStrikeAI de forma legítima en su propio laboratorio debe aislarla por completo de redes de producción, dado el historial de abuso ya documentado dos veces en menos de un año.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzas desde K un escaneo automatizado con agentes contra una aplicación vulnerable de tu laboratorio y después estudias en sus logs cómo se ve ese ataque frente a un visitante normal. Aprendes a reconocer el ritmo de un pentest agéntico y a frenarlo.</p><p><strong>Qué hace el atacante.</strong> Orquesta más de cien herramientas de seguridad con agentes de IA que se reparten reconocimiento, búsqueda de fallos y explotación contra el mismo objetivo. Desde la víctima se ve como un volumen alto de peticiones muy variadas, rutas que no existen, cabeceras de herramientas conocidas y una cadencia más regular que la de un humano.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta DVWA o Juice Shop en Docker detrás de Nginx con log de acceso.</span></li><li><span>En K instala <code>CyberStrikeAI</code> desde su repositorio con una clave de API de un modelo propia. K necesita salida solo hacia esa API durante la práctica y el objetivo sigue dentro de labnet. Si prefieres no usar IA, sustitúyelo por un escáner de Kali como <code>nikto</code> o <code>ZAP</code>.</span></li><li><span>Lanza una tarea de reconocimiento y búsqueda de vulnerabilidades contra la IP de L, con el alcance limitado a esa IP.</span></li><li><span>Revisa en el panel de CyberStrikeAI qué herramientas encadenó cada agente y en qué orden.</span></li><li><span>En L revisa el log de Nginx y cuenta peticiones por minuto, códigos 404, agentes de usuario y el intervalo entre peticiones, y compáralo con tu navegación normal.</span></li><li><span>Escribe una regla de límite de peticiones en Nginx y repite la tarea para comprobar que la frena.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Un pico de peticiones con muchos 404, rutas de administración y User-Agent de herramientas conocidas desde la IP de K, con fases distintas según el agente que actúa, y con el límite activo respuestas 429 o 503 al escáner.</p><p><strong>Cómo limpiar.</strong> Para los contenedores, quita la regla de Nginx, borra la clave de API de K y desinstala la plataforma si no la vas a usar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de análisis de logs web de LetsDefend y Blue Team Labs Online usan la misma lógica.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.team-cymru.com/post/tracking-cyberstrikeai-usage" target="_blank" rel="noopener">Team Cymru — Tracking CyberStrikeAI usage</a></li>
                <li><a href="https://github.com/Ed1s0nZ/CyberStrikeAI" target="_blank" rel="noopener">GitHub — Ed1s0nZ/CyberStrikeAI</a></li>
                <li><a href="https://thehackernews.com/2026/03/open-source-cyberstrikeai-deployed-in.html" target="_blank" rel="noopener">The Hacker News — Open-Source CyberStrikeAI Deployed in FortiGate Campaign</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-katana" data-price="free" data-cat="osint" data-added="2026-10-28" data-year="2022">
          <summary>
            <span class="case-year mono">2022</span>
            <div class="case-head-main">
              <p class="case-name">katana</p>
              <p class="case-summary">Framework de crawling de nueva generación de ProjectDiscovery, con modo headless, extracción de endpoints en JavaScript y un clasificador propio de páginas, recién empaquetado de serie en Kali 2026.3.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1594</span>
                <span class="tag tag-attck">T1595.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>katana es el crawler de ProjectDiscovery, presentado por la empresa en 2022, la misma empresa detrás de Nuclei y de httpx (ver ficha en esta sección), pensado para mapear toda la superficie de un sitio antes de buscar vulnerabilidades sobre ella. Kali lo incorporó de serie en la versión 2026.3, publicada el 26 de octubre de 2026, junto a otras cinco herramientas nuevas, entre ellas el escáner de XSS dalfox y el escáner de puertos rustscan.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Rastrea en modo estándar o en modo headless con Chrome instalado localmente, con una opción híbrida entre ambos, y permite fijar profundidad, estrategia de recorrido en anchura o en profundidad, control de alcance por expresión regular y límite de velocidad. Además de seguir enlaces HTML, analiza el contenido de ficheros JavaScript para extraer endpoints que no aparecen en el HTML visible, con un parser opcional basado en jsluice para casos más complejos, y puede rellenar formularios de forma automática, una función todavía marcada como experimental. Un clasificador propio, que descarga su propio modelo la primera vez que se usa, etiqueta el tipo de cada página y de cada formulario encontrado. Lee objetivos por entrada estándar, por URL única o por lista, y escribe en texto plano, JSON o JSONL, lo que lo hace fácil de encadenar con otras herramientas de la familia de ProjectDiscovery en un mismo pipeline de reconocimiento.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Es ya una pieza fija del flujo de trabajo de bug bounty hunters y pentesters, descrito en guías de metodología de recon de 2026 como el sustituto moderno de crawlers más antiguos por su soporte nativo de JavaScript y su integración directa con httpx y Nuclei en el mismo pipeline. Su inclusión en Kali 2026.3 no responde a ninguna campaña maliciosa documentada que lo use, es simple reconocimiento de que ya es una herramienta estándar en cualquier caja de herramientas de reconocimiento web, ofensiva o defensiva.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para quien caza en sus propios logs, un rastreo de katana no deja una firma de red muy distinta a la de cualquier crawler agresivo, ráfagas de peticiones GET con un User-Agent de librería HTTP genérico o personalizado, recorriendo sistemáticamente rutas que un usuario humano no visitaría en ese orden ni a esa velocidad, y picos de tráfico hacia endpoints extraídos de ficheros JavaScript que normalmente no reciben visitas directas. El modo headless añade además la huella de un Chrome real lanzándose de forma recurrente desde el mismo host, algo que un EDR puede correlacionar con el proceso padre que lo invoca. Hipótesis de caza, una IP que pide en pocos minutos todos los ficheros <code>.js</code> del sitio y a continuación llama a rutas de API que esos ficheros mencionan y que ninguna página enlaza. Fuentes de datos, logs de acceso del servidor web o del WAF agregados por IP y minuto (rutas únicas, ratio de 404, User-Agent), y en el host que lanza el rastreo Sysmon Event ID 1 o <code>auditd</code> con un Chrome headless hijo de un proceso que no es un navegador.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Las mismas defensas de siempre contra reconocimiento automatizado, limitación de peticiones por IP, un WAF que distinga patrones de crawling agresivo del tráfico humano normal, y no exponer en JavaScript del lado del cliente rutas de API que no deberían ser descubribles, katana solo las encuentra más rápido que un humano leyendo el código fuente a mano. Nunca contra infraestructura ajena sin alcance autorizado por escrito.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Rastreas tú mismo con katana una aplicación vulnerable de tu laboratorio, incluido el JavaScript, y después buscas en sus logs la huella del rastreo. Aprendes qué rutas descubre un atacante que tu interfaz no enseña y cómo se ve un crawler agresivo frente a un humano.</p><p><strong>Qué hace el atacante.</strong> En la fase de reconocimiento mapea toda la superficie de una web, incluidas rutas de API que solo aparecen dentro de ficheros JavaScript, para elegir después dónde buscar fallos. Deja en el servidor un recorrido rápido y sistemático por enlaces y scripts, con muchas rutas visitadas en un orden que un usuario no seguiría.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta Juice Shop en Docker detrás de Nginx con log de acceso.</span></li><li><span>Desde K rastrea Juice Shop con <code>katana</code> en modo estándar, solo dentro de labnet, y guarda la salida en JSONL.</span></li><li><span>Repite el rastreo en modo headless con extracción de endpoints de JavaScript y compara cuántas rutas nuevas aparecen.</span></li><li><span>Compara la lista de rutas con lo que ves navegando a mano y marca las rutas de API que no salen en la interfaz.</span></li><li><span>En L revisa el log de Nginx y localiza la huella de cada rastreo, peticiones por minuto, User-Agent y peticiones a ficheros <code>.js</code> seguidas de llamadas a rutas de API.</span></li><li><span>Decide qué rutas internas no deberían estar referenciadas en el JavaScript público.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Rutas de API que no aparecen en la interfaz y, en el log de Nginx, un barrido ordenado de cientos de peticiones desde la IP de K, más denso y con más rutas de JavaScript en el modo headless.</p><p><strong>Cómo limpiar.</strong> Para y borra los contenedores y la salida del rastreo.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los laboratorios de reconocimiento de PortSwigger Web Security Academy.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.kali.org/tools/katana/" target="_blank" rel="noopener">Kali Linux — página de la herramienta katana</a></li>
                <li><a href="https://github.com/projectdiscovery/katana" target="_blank" rel="noopener">GitHub — projectdiscovery/katana</a></li>
                <li><a href="https://www.kali.org/blog/kali-linux-2026-3-release/" target="_blank" rel="noopener">Kali Linux — Kali 2026.3 Release</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-snafflerng" data-price="free" data-cat="ofensiva" data-added="2026-10-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">snaffler-ng</p>
              <p class="case-summary">Port en Python sobre Impacket del clásico Snaffler, para encontrar credenciales y datos sensibles en recursos compartidos SMB, con soporte Kerberos y pass-the-hash que el original en C# no tenía.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1135</span>
                <span class="tag tag-attck">T1552.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>snaffler-ng es un port en Python, construido sobre Impacket (ver ficha de Impacket en esta sección), del Snaffler original en C# de l0ss y Sh3r4, empaquetado de serie en Kali desde la versión 2026.3 publicada el 26 de octubre de 2026. Es una herramienta de post-explotación, se usa una vez ya se dispone de credenciales de dominio o de un ticket Kerberos válido, para encontrar de forma sistemática qué recursos compartidos SMB son legibles y qué contienen de interés.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Recorre los árboles de directorios de los recursos compartidos SMB a los que el usuario autenticado tiene acceso, con autenticación por NTLM, por Kerberos vía caché de credenciales o por pass-the-hash (ver glosario), y clasifica cada fichero y su contenido contra más de cien reglas de expresiones regulares propias, ampliables con ficheros de reglas en formato TOML. A diferencia del Snaffler original, limitado a SMB con NTLM en Windows, añade soporte de Kerberos, rastreo de servidores FTP, rastreo del sistema de ficheros local y una API de biblioteca en Python para integrarlo en herramientas propias de C2. Puede además mirar dentro de archivos ZIP, 7z y RAR, guarda el estado del escaneo en SQLite para poder reanudarlo, y ofrece un panel web opcional en vivo para seguir los hallazgos a medida que llegan.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Sygnia documentó en marzo de 2026 el intento de ejecución de Snaffler como herramienta de descubrimiento de credenciales por parte de SafePay (ver ficha en Ataques), el mismo grupo de ransomware que FBI y CISA describieron en el aviso conjunto de octubre de 2026 ya recogido en este dossier, aunque ese aviso concreto nombra en su lugar SharpShares, ShareFinder y <code>netscan.exe</code> para la misma fase de descubrimiento. Snaffler, en su versión original o en este port, lleva años siendo una herramienta habitual de la fase de discovery en intrusiones de ransomware operadas por humanos, documentada también por CyberCX en sus informes de pentesting ofensivo.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, un mismo usuario de dominio autenticándose contra decenas o cientos de recursos compartidos SMB distintos en una ventana de minutos, sin el patrón de acceso puntual de un uso administrativo normal, es la firma de comportamiento más fiable, más que cualquier firma de fichero del binario en sí. Fuentes de datos, eventos de acceso a recursos compartidos (Windows Event ID 5140 y 5145) agregados por cuenta y por host origen, y en el propio tráfico SMB, un volumen de listados de directorio y de lecturas de fichero muy por encima de lo que genera un usuario humano navegando manualmente. Encaja bien con la hipótesis de caza y las reglas Sigma (ver glosario) ya sugeridas en la ficha de SafePay de este dossier. Como contexto, un barrido desde Linux con Impacket empieza con un inicio de sesión de red (Event ID 4624, tipo 3) y, si usa Kerberos, con peticiones de ticket de servicio CIFS (Event ID 4769) hacia muchos servidores distintos en pocos minutos, y en el 5145 aparece primero el acceso a <code>IPC$</code> para listar recursos. Si se habilita la auditoría de acceso a objetos, el Event ID 4663 sobre ficheros canario con nombres tentadores convierte el barrido en una alerta casi sin falsos positivos.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Aplicar el principio de mínimo privilegio sobre los recursos compartidos SMB, auditando y retirando permisos de lectura heredados u olvidados que ningún puesto necesita realmente, y activar auditoría de acceso a objetos en los recursos compartidos más sensibles para que un barrido masivo como este genere alertas, no solo registros. Buscar y eliminar de forma proactiva credenciales en texto claro o en scripts dentro de los propios recursos compartidos, que es exactamente lo que esta familia de herramientas está diseñada para encontrar primero.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Con una cuenta de dominio de tu laboratorio recorres desde K los recursos compartidos de W con snaffler-ng en busca de secretos que tú mismo has plantado, y después cazas el barrido en los eventos de W. Aprendes qué encuentra un atacante tras robar una sola credencial y qué huella deja.</p><p><strong>Qué hace el atacante.</strong> Con credenciales de dominio ya robadas, o un ticket Kerberos, enumera todas las carpetas compartidas legibles y clasifica su contenido para encontrar contraseñas, claves y configuraciones que le permitan escalar. No explota nada, abusa de permisos demasiado amplios. Deja muchos accesos a recursos compartidos y a ficheros en poco tiempo desde una misma cuenta y un mismo host origen.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En un AD de laboratorio pequeño o en GOAD, con W unido al dominio, crea en W una carpeta compartida legible por todos los usuarios del dominio con varios ficheros y un canario con nombre tentador como <code>contraseñas.txt</code> y contenido falso.</span></li><li><span>Activa en W la auditoría detallada de recursos compartidos y la auditoría de acceso a objetos sobre el canario.</span></li><li><span>Desde K lanza <code>snaffler-ng</code> contra W con una cuenta de dominio sin privilegios, primero con NTLM y después con Kerberos, solo dentro de labnet.</span></li><li><span>Revisa en K qué ficheros ha clasificado como interesantes y con qué regla.</span></li><li><span>En W busca con el visor de eventos o con <code>Hayabusa</code> los eventos de acceso a recurso compartido y el del canario, y agrúpalos por cuenta e IP origen.</span></li><li><span>Quita el acceso de todos los usuarios del dominio a la carpeta y repite el barrido para ver la diferencia.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Eventos 5140 y 5145 en ráfaga desde la IP de K con la misma cuenta, el 4663 del fichero canario y el inicio de sesión de red 4624 de tipo 3 que abre el barrido, con NTLM o Kerberos según la pasada.</p><p><strong>Cómo limpiar.</strong> Borra la carpeta compartida y la cuenta de prueba, desactiva la auditoría si no la quieres mantener y restaura las instantáneas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> EVTX-ATTACK-SAMPLES trae logs grabados de enumeración de recursos compartidos que puedes revisar con Hayabusa.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.kali.org/tools/snaffler-ng/" target="_blank" rel="noopener">Kali Linux — página de la herramienta snaffler-ng</a></li>
                <li><a href="https://github.com/totekuh/snaffler-ng" target="_blank" rel="noopener">GitHub — totekuh/snaffler-ng</a></li>
                <li><a href="https://github.com/SnaffCon/Snaffler" target="_blank" rel="noopener">GitHub — SnaffCon/Snaffler (proyecto original)</a></li>
                <li><a href="https://www.sygnia.co/blog/safepay-onedrive-exfiltration-technique/" target="_blank" rel="noopener">Sygnia — Exfiltration in Plain Sight, SafePay's OneDrive Play</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-clauderedskills" data-price="free" data-cat="ia" data-added="2026-10-24" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">claude-red</p>
              <p class="case-summary">Biblioteca de 78 skills de metodología ofensiva en Markdown para Claude, la misma fuente de la que un operador real sacó 819 skills para dirigir intrusiones contra Indonesia sin escribir una línea de orquestación propia.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1588.007</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>claude-red (repositorio SnailSploit/Claude-Red en GitHub, licencia MIT) es un paquete de 78 skills (ver glosario) en formato <code>SKILL.md</code> repartidas en 23 categorías, pensado para cargarse en el sistema de skills de Claude y no para ejecutarse por sí solo. El informe de CrowdStrike del 21 de octubre de 2026 sobre cuatro operadores de pentesting agéntico (ver ficha en Ataques) identifica claude-red como la fuente principal de las 819 skills que uno de ellos, de habla indonesia, cargó en Claude Code para atacar dominios gubernamentales de Indonesia y de otro país sin añadir ninguna capa de orquestación propia.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cada skill es un fichero Markdown que, según la propia descripción del proyecto, "prepara a Claude con una metodología de nivel experto para una superficie de ataque concreta" — web (16 skills, OWASP Top 10 y clases de vulnerabilidad web avanzadas), wireless (14, 802.11, WPA2/WPA3, EAP, WPS, evil twin, BLE, Zigbee, Z-Wave, LoRa), infraestructura y operaciones de red team (7), desarrollo de exploits (6), autenticación e identidad, Active Directory, rutas de ataque cloud en AWS/Azure/GCP, pruebas de aplicaciones móviles e IoT/embedded entre las categorías de una sola skill, además de reconocimiento, forense, fuzzing, contenedores, CI/CD, criptografía, cadena de suministro e ingeniería social. Las skills se cargan a demanda cuando la conversación coincide con su contenido, así que una skill sin usar no consume contexto. No incluye escáneres, runners de exploits ni orquestación de agentes propia, es una biblioteca de metodología, no un framework de pentesting ejecutable, lo que explica por qué el actor indonesio tuvo que dirigir manualmente a Claude Code y esquivar a mano sus barreras de seguridad en vez de delegarlo todo al repositorio.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El propio informe de CrowdStrike es el primer uso documentado de claude-red en una intrusión real confirmada, contra varios dominios gubernamentales de Indonesia, un dominio gubernamental de otro país y varias entidades privadas, entre mayo y agosto de 2026. El fichero <code>SECURITY.md</code> del proyecto limita el uso previsto a pentesting autorizado con alcance definido, bug bounties con permiso por escrito, CTFs y formación, y cita la CFAA estadounidense y la Computer Misuse Act británica como ejemplos de normas que un uso no autorizado puede violar — el propio proyecto reconoce no poder verificar si quien lo instala tiene autorización sobre el objetivo.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para quien caza, la skill en sí no deja huella de red propia, es metodología cargada en el contexto de un agente, así que la señal está en el comportamiento resultante, igual que en la ficha de CrowdStrike de este dossier, reconocimiento y explotación con un ritmo y una consistencia que un operador humano no sostiene, y tráfico hacia APIs de LLM desde hosts sin motivo legítimo para ese patrón. Un indicio más específico, encontrar en disco o en logs de ejecución una estructura de directorios <code>~/.claude/skills/claude-red</code> o un <code>claude-skills.json</code> generado por su script de instalación en un host que no debería tener herramientas de pentesting. Hipótesis de caza concretas, un host de usuario o un servidor que resuelve y conecta con dominios de API de LLM (por ejemplo <code>api.anthropic.com</code>) justo antes de un barrido contra activos propios, y la creación de ficheros <code>SKILL.md</code> en masa bajo un directorio de skills de un agente. Fuentes de datos, Sysmon Event ID 22 (consulta DNS) y 3 (conexión de red) por proceso, Sysmon Event ID 11 o reglas de <code>auditd</code> sobre la creación de ficheros en <code>.claude/skills</code>, logs de proxy por host origen, y en los servidores web el ratio de peticiones por minuto y de respuestas 404 por IP. CrowdStrike no publicó hashes del repositorio porque es contenido en texto, así que los IOCs útiles son de comportamiento.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para quien lo usa en su propio lab con autorización, nada que mitigar más allá de lo que ya exige cualquier herramienta ofensiva, alcance por escrito y segmentación del entorno de pruebas. Para quien defiende frente a un tercero, el proyecto es de descarga libre y licencia MIT, así que no hay ninguna barrera técnica ni legal previa que lo frene, la mitigación de fondo vuelve a ser la misma que frente a cualquier reconocimiento o explotación automatizada, parcheo oportuno y reducción de superficie expuesta, porque las técnicas que indexan sus skills ya estaban documentadas en la literatura pública de seguridad, lo único que cambia es la velocidad de recuperarlas y aplicarlas con consistencia.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Cargas tú mismo la biblioteca de skills en un agente de código en K, le diriges contra una aplicación vulnerable de tu laboratorio y después buscas en la víctima y en K las huellas de un reconocimiento hecho por un agente. Aprendes a distinguir el ritmo de una IA del de una persona y a revisar una skill antes de instalarla.</p><p><strong>Qué hace el atacante.</strong> Usa las skills como manual experto para que el agente encadene reconocimiento, búsqueda de fallos y explotación sin que el operador escriba su propia orquestación, como el actor indonesio documentado por CrowdStrike. Deja en el objetivo ráfagas de peticiones muy consistentes y en su propio equipo el directorio de skills y el tráfico hacia la API del modelo.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta OWASP Juice Shop en Docker detrás de Nginx con log de acceso, solo accesible desde labnet.</span></li><li><span>Antes de instalar nada lee en K dos o tres skills del repositorio y apunta qué instrucciones dan al agente, qué herramientas piden y si alguna ordena ejecutar o descargar algo sin preguntar.</span></li><li><span>Instala en K las skills en el directorio de skills de <code>Claude Code</code> o del agente que uses. K necesita salida solo hacia la API del modelo durante la práctica, el objetivo sigue dentro de labnet.</span></li><li><span>Pide al agente que audite Juice Shop siguiendo la skill de aplicaciones web, con el alcance limitado por escrito a la IP de L, y espera un informe de hallazgos.</span></li><li><span>En L revisa el log de Nginx y mide peticiones por minuto, rutas probadas y regularidad entre peticiones frente a tu propia navegación manual.</span></li><li><span>En K busca con <code>auditd</code> o con un listado de ficheros la creación del directorio <code>~/.claude/skills</code> y en el log de DNS las consultas al dominio de la API del modelo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de Nginx un barrido metódico y muy regular desde la IP de K, y en K la creación del directorio de skills seguida de conexiones a la API del modelo, las dos señales que la ficha propone cazar.</p><p><strong>Cómo limpiar.</strong> Borra el directorio de skills de K, para y elimina el contenedor de Juice Shop y quita la salida temporal hacia la API.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La página del repositorio en GitHub permite leer las skills en el navegador, y Juice Shop tiene una demo pública para ver sus retos sin atacarla.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/SnailSploit/Claude-Red" target="_blank" rel="noopener">GitHub — SnailSploit/Claude-Red</a></li>
                <li><a href="https://www.crowdstrike.com/en-us/blog/crowdstrike-uncovers-new-agentic-ai-campaigns/" target="_blank" rel="noopener">CrowdStrike — CrowdStrike Uncovers New Agentic AI Campaigns</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-caido" data-price="freemium" data-cat="dual" data-added="2026-10-23" data-year="2023">
          <summary>
            <span class="case-year mono">2023</span>
            <div class="case-head-main">
              <p class="case-name">Caido</p>
              <p class="case-summary">Alternativa moderna a Burp Suite escrita en Rust, ligera, con arquitectura cliente servidor y un lenguaje propio para filtrar el tráfico.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">T1190</span><span class="tag tag-attck">T1595.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Kit de auditoría web creado por Caido Labs, cofundada por el investigador y cazador de bug bounty conocido como Corb3nik. Tras casi dos años de desarrollo se presentó en 2022 y salió al público poco después. Se ha hecho muy popular entre pentesters y bug hunters como sustituto más ligero de Burp.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Funciona como proxy de interceptación, igual que Burp, pero separa el cliente del servidor. El motor puede correr en un VPS y se maneja desde el navegador o la app, con una API GraphQL que permite automatizarlo y trabajar en equipo. Incluye historial HTTP, sitemap, intercepción, Replay para reenviar peticiones, Automate para lanzar listas de valores, Tamper para modificar tráfico al vuelo, Workflows y plugins. El tráfico se filtra con HTTPQL, su propio lenguaje de consultas.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Un pentester deja el servidor de Caido corriendo en un VPS durante una auditoría larga, se conecta desde su portátil o desde otro equipo y comparte el proyecto con su compañero, algo que con Burp exige más trabajo. Para muchos es la opción gratuita más completa, porque el escáner y algunas funciones de Burp solo están en la versión de pago.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Desde el lado defensivo se ve igual que cualquier proxy de pruebas. Ráfagas de peticiones casi idénticas con un parámetro cambiante y cargas de inyección en los logs web y del WAF. Como reenvía las cabeceras del navegador del auditor, el user agent no sirve de mucho y la detección es por comportamiento. Hipótesis de caza, una misma IP que repite la misma ruta con decenas de variaciones de un único parámetro en pocos segundos (el patrón de Automate) o que reenvía peticiones idénticas con minutos de diferencia y una sola cabecera cambiada (el patrón de Replay). Fuentes de datos, access logs del servidor o del proxy inverso, logs del WAF y Zeek http.log. Si el servidor de Caido corre en un VPS, las peticiones llegan desde la IP de ese VPS y no desde la del auditor, algo a tener en cuenta al atribuir. En un equipo corporativo, un certificado raíz nuevo instalado por el usuario (Sysmon 13 sobre las claves de SystemCertificates) delata cualquier proxy de interceptación.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Las defensas habituales contra ataques web. Validación en servidor, WAF y limitación de peticiones. En equipos corporativos, alertar de certificados raíz nuevos instalados por usuarios, porque es el paso que necesita cualquier proxy de interceptación.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Atacar desde K una aplicación vulnerable de L con Caido, interceptando y modificando peticiones, y después buscar en el tráfico de la víctima cómo se ve una manipulación de parámetros hecha a mano.</p><p><strong>Qué hace el atacante.</strong> Se coloca entre su navegador y la web para ver y cambiar cada petición. Prueba parámetros, se salta validaciones que solo existen en el cliente y repite peticiones con variaciones, una a una con Replay o en serie con Automate. En el servidor deja ráfagas de peticiones casi idénticas a la misma ruta, valores que el formulario nunca enviaría y respuestas de error que delatan cada intento.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta OWASP Juice Shop en Docker y anota su IP dentro de labnet.</span></li><li><span>En K instala <code>Caido</code>, añade su certificado CA al navegador de K y configura el navegador para usarlo como proxy.</span></li><li><span>Navega desde K por Juice Shop y revisa el historial HTTP y el sitemap que construye Caido.</span></li><li><span>Con Replay reenvía una petición cambiando un parámetro, por ejemplo la cantidad de un producto en la cesta, y resuelve un reto fácil de Juice Shop que dependa de una validación hecha solo en el cliente.</span></li><li><span>Con Automate lanza una lista corta de valores contra un único parámetro.</span></li><li><span>En L captura con <code>tcpdump</code> o Zeek el tráfico del puerto de Juice Shop mientras repites el paso anterior y ábrelo en Wireshark o en el http.log.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> El reto marcado como resuelto en el marcador de Juice Shop y, en la captura de L, una ráfaga de peticiones desde la IP de K a la misma ruta, con el user agent del navegador de K y valores que la interfaz no permite enviar.</p><p><strong>Cómo limpiar.</strong> Para el contenedor, quita el proxy y el certificado CA de Caido del navegador de K y borra las capturas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> PortSwigger Web Security Academy con Burp Community.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://caido.io/" target="_blank" rel="noopener">Caido, sitio oficial</a></li>
                <li><a href="https://www.hackerone.com/blog/corb3nik-introduces-his-tool-caido" target="_blank" rel="noopener">HackerOne, Corb3nik presenta Caido</a></li>
                <li><a href="https://www.welivesecurity.com/es/recursos-herramientas/caido-pentesters-auditorias-seguridad-web/" target="_blank" rel="noopener">WeLiveSecurity, Caido para pentesters</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-ffuf" data-price="free" data-cat="dual" data-added="2026-10-23" data-year="2018">
          <summary>
            <span class="case-year mono">2018</span>
            <div class="case-head-main">
              <p class="case-name">ffuf</p>
              <p class="case-summary">Fuzzer web en Go muy rápido para descubrir directorios, archivos, parámetros y subdominios ocultos.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1595.003</span><span class="tag tag-attck">T1083</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Fuzz Faster U Fool, creado por Joona Hoikkala. Ha desplazado a herramientas clásicas como dirb o gobuster en muchos equipos por su velocidad y flexibilidad.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Sustituye la palabra FUZZ de una URL, cabecera o cuerpo por cada entrada de un diccionario y lanza las peticiones en paralelo. Filtra las respuestas por código, tamaño, palabras o líneas para quedarse solo con lo interesante. Sirve para buscar rutas, parámetros, valores de parámetros y virtual hosts.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Con <code>ffuf -w diccionario.txt -u https://objetivo/FUZZ -mc 200,301,403</code> un pentester encuentra en segundos un /backup o un /admin que nadie enlazaba. Es el mismo patrón que la room Threat Hunting Foothold muestra con Gobuster, cientos de 404 desde una IP seguidos de algún 200.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>En los access logs, una IP con cientos o miles de peticiones a rutas distintas en poco tiempo y una mayoría de 404. El user agent de ffuf por defecto lo delata si no se cambia, porque es Fuzz Faster U Fool seguido de su versión. Es T1595.003 desde fuera. Hipótesis de caza, una IP de origen con una proporción de 404 por minuto muy por encima de la media, seguida de respuestas 200 o 403 a rutas que nadie había pedido antes, como /backup, /.git o /admin. En fuzzing de virtual hosts se ven muchas peticiones a la misma IP con cabeceras Host distintas, que caen en el vhost por defecto. Fuentes de datos, access logs del servidor web, logs del WAF y del balanceador, y Zeek http.log con los campos host, uri, user_agent y status_code.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Limitar peticiones por IP en el WAF o el balanceador, no dejar archivos sensibles ni copias en el servidor web y devolver respuestas homogéneas que dificulten distinguir lo que existe.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K un descubrimiento de contenido oculto con ffuf contra una web vulnerable de L y después reconocer en el access log de la víctima cómo se ve, antes y después de limitar las peticiones.</p><p><strong>Qué hace el atacante.</strong> Sustituye una parte de la URL por cada palabra de un diccionario y lanza miles de peticiones en paralelo para encontrar rutas, parámetros o subdominios ocultos. Deja una avalancha de respuestas 404 y unas pocas 200 o 403 que delatan lo que encontró.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>30 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta DVWA en Docker detrás de Nginx, con el access log activo.</span></li><li><span>Desde K lanza <code>ffuf</code> contra L con un diccionario pequeño de SecLists, dentro de labnet, filtrando por código de respuesta.</span></li><li><span>Anota qué rutas ha encontrado y repite el fuzzing sobre los valores de un parámetro de una de ellas.</span></li><li><span>En L revisa el access log de Nginx, cuenta los 404 por minuto de la IP de K y localiza su user agent.</span></li><li><span>Añade en Nginx un límite de peticiones por IP, repite el ataque desde K y compara el log y lo que encuentra ffuf.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Cientos de 404 por segundo desde K en el log, con el user agent de ffuf, y, con el límite, respuestas 429 o 503 y menos rutas descubiertas.</p><p><strong>Cómo limpiar.</strong> Para los contenedores y quita el límite si no lo necesitas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los laboratorios de contenido oculto de PortSwigger Web Security Academy.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/ffuf/ffuf" target="_blank" rel="noopener">ffuf, repositorio oficial</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-httpx" data-price="free" data-cat="osint" data-added="2026-10-23" data-year="2020">
          <summary>
            <span class="case-year mono">2020</span>
            <div class="case-head-main">
              <p class="case-name">httpx</p>
              <p class="case-summary">Sondeador HTTP de ProjectDiscovery que comprueba miles de hosts y te dice cuáles responden, qué tecnología usan y qué devuelven.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1595.002</span><span class="tag tag-attck">T1592.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta open source de ProjectDiscovery, la misma empresa de Nuclei, pensada para el reconocimiento a gran escala. Es una pieza fija del flujo moderno de recon junto a subfinder, que saca subdominios, y Nuclei, que busca vulnerabilidades.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Recibe una lista de dominios o IPs y para cada uno averigua si hay servicio web, el código de estado, el título, la tecnología detectada, el servidor, el certificado TLS, el CDN y hasta una captura de pantalla. Todo sale en una tabla o en JSON para encadenar con otras herramientas.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El flujo típico es <code>subfinder -d empresa.com | httpx -title -tech-detect | nuclei</code>. En minutos se pasa de un dominio a la lista de webs vivas, su tecnología y sus vulnerabilidades conocidas. Lo usan igual un equipo de attack surface management y un atacante buscando la entrada más débil.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Muchas peticiones a la raíz de muchos subdominios desde una misma IP en poco tiempo. Ojo, httpx trae activada por defecto la opción random-agent, que usa en cada petición un user agent aleatorio de navegador real, así que el user agent no sirve para detectarlo y hay que fijarse en el comportamiento. Hipótesis de caza, una IP que en pocos segundos toca la raíz de muchos hosts y puertos distintos, abre sesiones TLS cortas sin pedir nada más y, si se activan sus opciones, pide también /favicon.ico. Fuentes de datos, Zeek conn.log, http.log y ssl.log, logs del WAF o del CDN y access logs de varios servidores correlados por IP de origen.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Úsalo tú primero para conocer tu propia superficie expuesta y retirar lo que no debería estar publicado.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Hacer desde K el reconocimiento de los servicios web de L con httpx como lo haría un atacante y después ver en la víctima qué huellas deja ese sondeo.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento recibe una lista de dominios o IPs y saca de cada uno el código de estado, el título, la tecnología y el certificado. Así el atacante elige rápido qué servicios atacar. Deja peticiones cortas a la raíz de cada servicio, casi a la vez y con user agents que cambian.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>30 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta tres servicios web distintos en Docker, por ejemplo Nginx, Juice Shop y WordPress, en puertos diferentes.</span></li><li><span>Desde K pasa a <code>httpx</code> la lista de IPs y puertos de L dentro de labnet, pidiendo título, tecnología, servidor y certificado.</span></li><li><span>Revisa qué tecnología y versión detecta en cada uno y elige, como haría el atacante, el objetivo más débil.</span></li><li><span>En L revisa los access logs o una captura de Zeek y localiza la ráfaga de peticiones de K, fijándote en el user agent de cada una.</span></li><li><span>Quita en Nginx la cabecera de versión y repite desde K para comparar qué deja de ver el atacante.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En K una tabla con título, tecnología y servidor de cada servicio. En L peticiones casi simultáneas desde K a la raíz de cada servicio con user agents de navegador distintos. Tras el cambio, Nginx deja de mostrar su versión.</p><p><strong>Cómo limpiar.</strong> Para los contenedores.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Shodan y Censys muestran la misma información sobre servicios públicos.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/projectdiscovery/httpx" target="_blank" rel="noopener">ProjectDiscovery, httpx</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
