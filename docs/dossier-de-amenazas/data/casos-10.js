/* Dossier de Amenazas · casos 10 · fichas en HTML dentro de #case-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('case-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case" id="case-equifax" data-ess="1" data-cat="webbreach" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">Equifax</p>
              <p class="case-summary">147 millones de identidades expuestas por un parche que llevaba dos meses disponible.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Brecha de datos</span>
                <span class="tag tag-attck">T1190</span>
                <span class="tag tag-attck">T1505.003</span>
                <span class="tag tag-attck">T1041</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Brecha que expuso datos de ~147 millones de personas (nombres, SSN, fechas de nacimiento, direcciones, y unos 209.000 números de tarjeta). Caso de referencia de negligencia de gestión de parches.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Explotación de <code>CVE-2017-5638</code> en Apache Struts 2 — un fallo en cómo el parser Jakarta Multipart procesa la cabecera <code>Content-Type</code> en peticiones de subida de archivos: un valor malformado provoca que el parser, al generar el mensaje de error, evalúe una expresión <strong>OGNL</strong> controlada por el atacante — ejecución remota de código sin autenticación. Equifax exponía un portal de disputas de consumidores construido sobre esta versión vulnerable.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El parche estaba disponible desde marzo de 2017; la explotación activa comenzó en mayo de 2017 — dos meses de ventana en los que el parche existía y no se aplicó. Los atacantes permanecieron exfiltrando datos durante ~76 días antes de ser detectados. El certificado TLS de la herramienta de inspección de tráfico de Equifax llevaba 19 meses caducado, por lo que el tráfico saliente cifrado no se inspeccionaba.</p>
              <p>Según la GAO, los intrusos ejecutaron unas 9.000 consultas sobre 48 bases de datos y sacaron los datos en pequeños fragmentos para no llamar la atención. En febrero de 2020 el Departamento de Justicia de Estados Unidos acusó formalmente a cuatro miembros del Ejército Popular de Liberación chino de la intrusión, una atribución que la entrada no recogía.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Inventario de activos y de qué versión de qué librería corre cada app (lo que un SBOM resuelve hoy); mantenimiento de la propia infraestructura de seguridad — el certificado caducado fue tan grave como la vulnerabilidad.</p>
              <p>Hipótesis de caza para cualquier aplicación Java expuesta, una cabecera <code>Content-Type</code> que contiene expresiones OGNL (empiezan por <code>%{</code> o <code>&#36;{</code>) en peticiones de subida, seguida de un proceso de shell hijo del proceso Java del servidor de aplicaciones. Fuentes de datos, logs de acceso del WAF o del proxy inverso con cabeceras completas, auditd o Sysmon for Linux con <code>execve</code> cuyo padre es <code>java</code>, firmas Suricata para CVE-2017-5638, y ficheros JSP nuevos en el directorio web, porque los atacantes dejaron decenas de web shells para mantener el acceso.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Gestión de vulnerabilidades con SLA de remediación real, priorizada por CISA KEV/EPSS y no solo por CVSS.</p>
              <p>El fallo no fue desconocer la vulnerabilidad, fue no saber dónde estaba el componente afectado. Sin inventario no hay parcheo, y un control de seguridad roto en silencio, como aquel certificado caducado, equivale a no tenerlo.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> explotar desde K un Struts 2 vulnerable a CVE-2017-5638 levantado a propósito en L y comprobar después en los logs del servidor y del sistema la cabecera maliciosa y el proceso que lanzó</p><p><strong>Qué hace el atacante.</strong> manda al portal una petición de subida con una cabecera Content-Type manipulada; el parser de Struts, al construir el mensaje de error, evalúa la expresión OGNL que viaja dentro y ejecuta órdenes con los privilegios del servidor de aplicaciones. Después deja web shells y consulta bases de datos durante semanas. Su huella es una cabecera imposible en tráfico legítimo y un Java que de repente lanza una shell</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker el entorno de Vulhub para Struts 2 S2-045, que reproduce CVE-2017-5638, y activa auditd para registrar <code>execve</code>.</span></li><li><span>Desde K identifica la versión de Struts con <code>nmap</code> y <code>whatweb</code>.</span></li><li><span>Desde K explota la vulnerabilidad con el módulo público de Metasploit para CVE-2017-5638 y ejecuta una orden inofensiva de identificación de usuario.</span></li><li><span>En L revisa los logs de acceso del contenedor y localiza la petición con la cabecera Content-Type anómala.</span></li><li><span>En L busca en auditd el <code>execve</code> de la shell cuyo proceso padre es <code>java</code>.</span></li><li><span>Escribe una regla Sigma de categoría proceso para Linux que alerte de shells hijas de procesos Java.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> una petición POST con un Content-Type que contiene una expresión OGNL en el log de acceso y, segundos después, un <code>execve</code> de <code>/bin/sh</code> hijo de <code>java</code> en auditd, la pareja de señales que Equifax no vio durante 76 días.</p><p><strong>Cómo limpiar.</strong> detén y borra el contenedor de Vulhub y desactiva la regla de auditd añadida.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el informe GAO-18-559 explica la cronología del caso y la sala de TryHackMe sobre Metasploit permite practicar la explotación en máquinas de la plataforma.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf" target="_blank" rel="noopener">Informe del Comité de Supervisión de la Cámara de EEUU</a></li>
                <li><a href="https://www.gao.gov/products/gao-18-559" target="_blank" rel="noopener">GAO-18-559 — Actions Taken by Equifax and Federal Agencies in Response to the 2017 Breach</a></li>
                <li><a href="https://www.justice.gov/opa/pr/chinese-military-personnel-charged-computer-fraud-economic-espionage-and-wire-fraud-hacking" target="_blank" rel="noopener">US DoJ — Chinese Military Personnel Charged for Hacking into Equifax</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-solarwinds" data-ess="1" data-cat="supply" data-year="2020">
          <summary>
            <span class="case-year mono">2020</span>
            <div class="case-head-main">
              <p class="case-name">SolarWinds / SUNBURST</p>
              <p class="case-summary">Backdoor firmado e insertado en el build de Orion, distribuido a 18.000 clientes.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de suministro</span>
                <span class="tag tag-attck">T1195.002</span>
                <span class="tag tag-attck">T1606.002</span>
                <span class="tag tag-attck">T1098.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ataque de cadena de suministro de software descubierto en diciembre de 2020 por FireEye. APT29/Cozy Bear (SVR ruso) comprometió el build de SolarWinds Orion para distribuir una actualización troyanizada y firmada a ~18.000 clientes (gobierno de EEUU, Fortune 500).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Compromiso del entorno de build de SolarWinds, no de las víctimas directamente. <strong>SUNSPOT</strong>: malware en el servidor de build que sustituía silenciosamente el archivo fuente objetivo durante la compilación. <strong>SUNBURST</strong>: el backdoor resultante, incrustado en <code>SolarWinds.Orion.Core.BusinessLayer.dll</code> y firmado con el certificado legítimo de SolarWinds — evade cualquier control de reputación de firma. Dormancia de 12-14 días más comprobaciones anti-sandbox antes de activar el C2, vía subdominios DGA bajo <code>avsvmcloud[.]com</code>, camuflado en tráfico del protocolo OIP legítimo. Solo ~100 víctimas de alto valor recibieron una segunda fase manual (TEARDROP/RAINDROP → Cobalt Strike). Post-explotación con <strong>Golden SAML</strong>: robo del certificado de firma de tokens de un ADFS comprometido para forjar tokens SAML válidos sin pasar por MFA. Persistencia en la nube añadiendo credenciales a Service Principals de Azure AD.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Tesoro de EEUU, DHS, NTIA, partes de NSA/DoD, Microsoft, FireEye (quien lo descubrió investigando un registro MFA anómalo de un empleado). Campaña activa ago. 2019 – ene. 2021 (MITRE Campaign C0024).</p>
              <p>Unas 18.000 organizaciones descargaron la actualización troyanizada, pero la segunda fase solo se activó en torno a un centenar de empresas y nueve agencias federales. En abril de 2021 la Casa Blanca atribuyó formalmente la campaña al SVR ruso.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hash de la DLL de Orion no coincidente con el build oficial; DNS a dominios DGA sobre <code>avsvmcloud[.]com</code>; tokens SAML con lifetime/claims inconsistentes con la configuración real de ADFS; creación de Service Principals con permisos amplios fuera de proceso de cambio conocido.</p>
              <p>Hipótesis de caza en tres capas. En endpoint, Sysmon 22 con consultas DNS a subdominios de <code>avsvmcloud[.]com</code> desde <code>SolarWinds.BusinessLayerHost.exe</code>, y Sysmon 1 con procesos hijos inesperados de ese mismo binario. En identidad local, el acceso al contenedor DKM de AD FS en el registro Security 4662 y la exportación del certificado de firma de tokens; un Golden SAML se delata porque el servicio en la nube recibe tokens que AD FS no emitió, así que conviene correlacionar los eventos 1200 y 1202 de AD FS con los inicios de sesión federados en Entra ID. En la nube, los eventos de auditoría de añadir credenciales a un service principal o a una aplicación fuera de un cambio aprobado.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>SBOM y builds reproducibles/verificables; zero trust en el pipeline de CI/CD; monitorización de emisión de tokens SAML; alertas ante credenciales nuevas en Service Principals/app registrations; segmentar software de terceros con privilegio de red amplio.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> hacer desde K lo que hizo SUNSPOT, entrar con credenciales robadas en un servidor de compilación de laboratorio y cambiar un fichero fuente solo mientras se compila, y descubrir después el cambio con auditd y con una compilación reproducible</p><p><strong>Qué hace el atacante.</strong> no ataca a las víctimas sino al proveedor, entra en el servidor donde se compila el producto y sustituye un fichero fuente justo durante la compilación, restaurando el original al terminar, de forma que el repositorio queda limpio y el binario firmado sale modificado. La huella está en el servidor de build, escrituras sobre el código fuente por un proceso que no es el sistema de compilación y un binario cuyo hash no coincide con una compilación limpia</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>50 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L prepara un contenedor de compilación con un programa pequeño, un script de build y SSH habilitado con una cuenta de laboratorio, y activa una vigilancia de auditd sobre el directorio de fuentes.</span></li><li><span>En L haz que la compilación sea reproducible fijando fechas y rutas, compila dos veces y guarda el hash de referencia.</span></li><li><span>Desde K entra por SSH con esa cuenta como si la hubieras robado y deja un pequeño script que, solo mientras se ejecuta la compilación, sustituye el fichero fuente por una versión que imprime un mensaje inofensivo y luego restaura el original.</span></li><li><span>Lanza la compilación en L y comprueba que el repositorio sigue limpio pero el binario imprime el mensaje.</span></li><li><span>En L revisa auditd y localiza las escrituras y renombrados sobre el fichero fuente hechos por el proceso de tu script durante la compilación.</span></li><li><span>Compara el hash del binario nuevo con el de referencia de la compilación reproducible.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en auditd escrituras sobre el fichero fuente por un proceso ajeno al build en la misma ventana de la compilación y un login SSH desde la IP de K, y un hash de binario distinto del de referencia pese a que el repositorio no cambió.</p><p><strong>Cómo limpiar.</strong> borra el script de K del servidor, restaura el contenedor de compilación, elimina la cuenta SSH de laboratorio y la regla de auditd.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el aviso AA20-352A de CISA y la campaña C0024 de MITRE recogen la cadena completa con sus técnicas.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/campaigns/C0024/" target="_blank" rel="noopener">MITRE ATT&CK — Campaign C0024</a></li>
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a" target="_blank" rel="noopener">CISA AA20-352A — Advanced Persistent Threat Compromise of Government Agencies, Critical Infrastructure, and Private Sector Organizations</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-carna" data-cat="recon" data-year="2012">
          <summary>
            <span class="case-year mono">2012</span>
            <div class="case-head-main">
              <p class="case-name">Carna Botnet</p>
              <p class="case-summary">Un investigador anónimo secuestró 420.000 dispositivos para fotografiar todo internet.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Reconocimiento / OSINT</span>
                <span class="tag tag-attck">T1078.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Entre marzo y diciembre de 2012, un investigador anónimo bajo el pseudónimo "Carna" construyó una botnet no autorizada explotando ~420.000 dispositivos embebidos (routers domésticos, módems) con Telnet expuesto y credenciales por defecto o vacías — exactamente el mismo vector que <strong>Mirai</strong> explotaría cuatro años más tarde, pero aquí con fines de investigación en vez de DDoS. La usó como plataforma distribuida para escanear todo el espacio IPv4 y publicar el <em>Internet Census 2012</em>, el primer mapa a escala completa de qué direcciones IP estaban activas.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Script que escaneaba internet buscando Telnet abierto, probaba credenciales por defecto/vacías y, al entrar, dejaba un binario mínimo que coordinaba un ping sweep y devolvía resultados a un servidor de agregación — sin persistencia agresiva ni daño intencionado, según documentó el propio autor. Resultado: de 4.300 millones de direcciones IPv4 posibles, 1.300 millones estaban en uso, 141 millones tras firewall y 729 millones con DNS inverso. ~9 TB de datos publicados en GitHub, BitBucket e Internet Archive.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El propio <em>Internet Census 2012</em>, ampliamente citado después en investigación de seguridad IoT — incluyendo estudios previos a Mirai que ya advertían del riesgo de credenciales por defecto a escala masiva.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Inicios de sesión Telnet con éxito desde direcciones de internet en routers y equipos embebidos, procesos desconocidos en dispositivos que no deberían cambiar y tráfico saliente de barrido hacia muchos destinos desde equipos de cliente. Para una organización, la comprobación útil es externa, escanear los rangos propios en busca de Telnet abierto antes de que lo haga otro.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Acceder sin autorización a 420.000 dispositivos ajenos, aunque sea "sin dañar nada" y con fines de investigación, es acceso ilícito bajo prácticamente cualquier marco legal — en España encajaría en el <strong>art. 197 bis del Código Penal</strong> (acceso no autorizado a sistemas de información), sin que la intención investigadora exima de responsabilidad penal. Es el caso de referencia para diferenciar investigación de seguridad legítima (banner grabbing pasivo tipo Shodan, o escaneo de tus propios activos autorizados) de acceso no autorizado real, por defendible que parezca la motivación.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Ver en un honeypot cuántos equipos con Telnet abierto aceptan contraseñas por defecto y por qué siguen ahí.</p><p><strong>Qué hace el atacante.</strong> Un script entraba en equipos con Telnet abierto y credenciales por defecto o vacías y dejaba un pequeño programa para hacer un censo de internet. Demostró cuántos equipos estaban así de expuestos.</p><div class="lb-meta"><span class="lb-base">Laboratorio L</span><span>30 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta Cowrie.</span></li><li><span>Desde K entra por Telnet con usuario y contraseña por defecto.</span></li><li><span>Revisa el log de Cowrie.</span></li><li><span>Busca en Shodan cuántos equipos con Telnet abierto hay en tu país.</span></li><li><span>Escribe por qué se deben cambiar las contraseñas por defecto al instalar.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Tu intento en Cowrie y el número de equipos con Telnet en Shodan.</p><p><strong>Cómo limpiar.</strong> Para Cowrie.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El informe original del Internet Census 2012.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://en.wikipedia.org/wiki/Carna_botnet" target="_blank" rel="noopener">Wikipedia — Carna botnet</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-shodan" data-cat="recon" data-year="2009">
          <summary>
            <span class="case-year mono">2009</span>
            <div class="case-head-main">
              <p class="case-name">Shodan</p>
              <p class="case-summary">El buscador que indexa lo que cada dispositivo conectado dice de sí mismo, sin explotar nada.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Reconocimiento / OSINT</span>
                <span class="tag tag-attck">T1596.005</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Motor de búsqueda creado por John Matherly (idea en 2003, lanzado en 2009) que, a diferencia de Google, no indexa contenido de páginas web sino <strong>banners</strong> — la información que cualquier servicio expuesto a internet devuelve al conectarse a su puerto. Cubre HTTP/HTTPS, pero también Telnet, SSH, FTP, SNMP, RTSP (streams de cámaras) y protocolos industriales SCADA/Modbus. Es, literalmente, un buscador de dispositivos, no de páginas.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Escaneo continuo y masivo de rangos IP en múltiples puertos, guardando el banner de respuesta de cada servicio junto con geolocalización y organización (vía WHOIS/ASN). No explota nada — solo se conecta y registra lo que el servicio dice de sí mismo voluntariamente (T1596.005, fase de reconocimiento de MITRE ATT&CK). El riesgo no es la herramienta: es que expone, de forma consultable y filtrable, lo que ya estaba mal configurado y accesible desde antes — cámaras sin autenticación, bases de datos MongoDB expuestas sin contraseña, HMIs de plantas de tratamiento de agua, semáforos, incluso un ciclotrón.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Filtros como <code>product:MongoDB</code> o <code>port:502</code> (Modbus) devuelven miles de sistemas expuestos sin autenticación en segundos. Caso documentado de cámaras TRENDnet vulnerables, y de la brecha de datos de usuarios de MacKeeper (Kromtech), encontrada porque su MongoDB estaba indexada y accesible sin credenciales.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Tu propia organización debería ejecutar Shodan o Censys contra sus propios rangos IP como parte de gestión de superficie de ataque (Attack Surface Management) — si algo tuyo aparece ahí sin que debiera estar expuesto, cualquier atacante ya lo sabe también.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Nunca exponer servicios de administración (bases de datos, paneles ICS/SCADA, RDP, Telnet) directamente a internet sin autenticación fuerte y/o VPN; auditoría periódica con las mismas herramientas que usaría un atacante en fase de reconocimiento.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Ver lo que cualquiera sabe de tus servicios expuestos sin tocarlos y reducir esa exposición.</p><p><strong>Qué hace el atacante.</strong> Shodan solo se conecta y guarda el banner de cada servicio. El atacante lo usa para encontrar en minutos todos los equipos con una versión vulnerable.</p><div class="lb-meta"><span class="lb-base">Laboratorio tu PC</span><span>20 min</span><span>solo navegador</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Busca la IP pública de tu casa en Shodan.</span></li><li><span>Revisa puertos y banners.</span></li><li><span>Busca tu router y su versión.</span></li><li><span>Cierra en el router los puertos que no necesitas.</span></li><li><span>Vuelve a buscar en unos días.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> La lista de servicios de tu IP antes y después de cerrar puertos.</p><p><strong>Cómo limpiar.</strong> No hay nada que limpiar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://en.wikipedia.org/wiki/Shodan_(website)" target="_blank" rel="noopener">Wikipedia — Shodan</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1596/005/" target="_blank" rel="noopener">MITRE ATT&CK — T1596.005</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-streetview" data-cat="privacy" data-year="2010">
          <summary>
            <span class="case-year mono">2010</span>
            <div class="case-head-main">
              <p class="case-name">Google Street View Wi-Fi</p>
              <p class="case-summary">Los coches que fotografiaban calles también capturaban lo que viajaba por el aire en redes sin cifrar.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Privacidad / Interceptación</span><span class="tag tag-attck">T1040</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>En mayo de 2010, tras una petición de auditoría de la autoridad de protección de datos de Hamburgo, Google admitió que sus vehículos Street View, además de fotografiar calles y recolectar SSID/MAC de redes Wi-Fi para geolocalización, habían capturado también "datos de carga útil" (payload data) de redes Wi-Fi <strong>abiertas y sin cifrar</strong> — fragmentos de correos, contraseñas e historiales de navegación de personas cuyas redes domésticas no tenían contraseña.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>En 2006, un ingeniero de Google escribió código experimental para capturar todo el tráfico Wi-Fi radiodifundido públicamente — sniffing pasivo en modo promiscuo, la misma técnica que usaría un atacante en una red abierta de cafetería. En 2007, el equipo de Street View incorporó ese código para el fin legítimo de recolectar SSID/MAC (usados para geolocalización por triangulación, sin necesidad de GPS), pero sin revisar que el código también capturaba el contenido de los paquetes que viajaban por el aire en redes sin cifrado WPA — cualquier tráfico HTTP en claro quedaba expuesto al monitor pasivo.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Google alegó que fue inclusión accidental de código heredado, no intencionada. La FCC multó a Google con 25.000 USD — no por la recolección en sí, sino por obstruir la investigación —, concluyendo que no hubo violación de la Communications Act en parte porque la ley "no contemplaba el Wi-Fi cuando se escribió". En marzo de 2013, Google llegó a un acuerdo multiestatal de <strong>7 millones USD</strong> con 38 fiscalías generales de EEUU. En Europa, varias autoridades de protección de datos abrieron expedientes sancionadores propios.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>El caso se descubrió por auditoría regulatoria, no por controles técnicos de Google — otro ejemplo de por qué el gobierno de datos y la revisión de código antes de desplegar recolección masiva importan tanto como la seguridad técnica.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Principio de minimización de datos — recolectar solo lo estrictamente necesario para el fin declarado (privacy by design, art. 25 RGPD); nunca desplegar código de captura de tráfico sin revisión legal y técnica explícita del alcance. Y la lección técnica de fondo: cifrar siempre las redes Wi-Fi propias con WPA2/WPA3 — una red abierta deja literalmente todo el tráfico en claro para cualquiera con una antena, sea un coche de Google o un atacante aparcado en la calle.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Ver que todo lo que viaja por una wifi sin cifrar se puede capturar y comprobar que tu tráfico va cifrado.</p><p><strong>Qué hace el atacante.</strong> Los coches de Street View capturaban de forma pasiva todo el tráfico wifi que encontraban, incluido el de redes sin cifrar. No atacaban a nadie, solo escuchaban, y eso bastó para recoger correos y contraseñas.</p><div class="lb-meta"><span class="lb-base">Laboratorio L</span><span>30 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Descarga una captura pública de tráfico 802.11 de la wiki de Wireshark.</span></li><li><span>Ábrela y mira qué se ve en redes abiertas y qué en redes con WPA2.</span></li><li><span>Navega desde L a una web HTTP de prueba y a una HTTPS mientras capturas en L.</span></li><li><span>Compara lo que se lee en cada caso.</span></li><li><span>Revisa que tu wifi de casa usa WPA2 o WPA3.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En HTTP se lee todo y en HTTPS solo el nombre del servidor. En redes abiertas la captura muestra los datos en claro.</p><p><strong>Cómo limpiar.</strong> Borra las capturas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Las capturas de ejemplo de la wiki de Wireshark.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://techcrunch.com/2012/04/28/543181/" target="_blank" rel="noopener">TechCrunch — Google Releases Full Report On Street View Investigation</a></li>
                <li><a href="https://portal.ct.gov/ag/press-releases-archived/2013-press-releases/attorney-general-announces-7-million-multistate-settlement-with-google-over-street-view-collection-o" target="_blank" rel="noopener">Connecticut AG — Multistate Settlement</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-moveit" data-ess="1" data-cat="webbreach" data-year="2023">
          <summary>
            <span class="case-year mono">2023</span>
            <div class="case-head-main">
              <p class="case-name">MOVEit Transfer / Cl0p</p>
              <p class="case-summary">Una SQLi de día cero en un servidor de transferencia de ficheros vació datos de más de 2.700 organizaciones.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Brecha de datos</span>
                <span class="tag tag-attck">T1190</span>
                <span class="tag tag-attck">T1505.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Campaña de explotación masiva, iniciada el 27 de mayo de 2023, contra MOVEit Transfer (software de transferencia gestionada de ficheros de Progress Software) por el grupo de extorsión <strong>Cl0p</strong>. En vez de atacar organizaciones una a una, explotaron un único día cero en el software para comprometer a cientos de clientes de golpe — el mismo patrón estructural que SolarWinds, pero contra una vulnerabilidad de aplicación en vez de un compromiso del proceso de build.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Explotación de <code>CVE-2023-34362</code>, una inyección SQL sin autenticar en la interfaz web de MOVEit Transfer, que Cl0p usó para desplegar <strong>LEMURLOOT</strong>, un webshell en C# disfrazado de fichero legítimo del propio MOVEit (<code>human2.aspx</code>) y protegido con una contraseña hardcodeada. LEMURLOOT permitía extraer credenciales de Azure Storage, enumerar las bases de datos SQL subyacentes, crear cuentas de administrador falsas ("Health Check Service") y ejecutar comandos del sistema operativo. Cl0p no cifraba nada — su modelo es <strong>extorsión pura por exfiltración</strong>: roban los datos y amenazan con publicarlos en su sitio de filtraciones si no se paga, evitando así toda la fricción operativa de desplegar y gestionar cifrado.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Más de 2.700 organizaciones y en torno a 95 millones de personas afectadas según el recuento de Emsisoft — desde agencias del gobierno de EEUU y Reino Unido hasta aerolíneas, universidades y aseguradoras — todas ellas simplemente por usar una versión vulnerable del mismo software de transferencia de ficheros.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Reglas YARA publicadas por CISA para las cadenas y patrones de LEMURLOOT (referencias a "MOVEit.DMZ", cabecera HTTP <code>X-siLock-Comment</code>, tamaño de fichero 5-10 KB); auditoría de cuentas de administrador nuevas con el patrón "Health Check Service"; monitorización de exfiltración anómala de grandes volúmenes desde el servidor MOVEit.</p>
              <p>Hipótesis de caza en el propio servidor, Microsoft sigue al operador como Lace Tempest y CISA publicó los artefactos. Busca en los logs de IIS peticiones a <code>moveitisapi.dll</code> y a <code>guestaccess.aspx</code> seguidas de GET a <code>human2.aspx</code> con la cabecera <code>X-siLock-Comment</code>; en Sysmon 11 la creación de ficheros <code>.aspx</code> en <code>wwwroot</code> por <code>w3wp.exe</code> y de DLL nuevas en Temporary ASP.NET Files; en Sysmon 1 <code>csc.exe</code> como hijo de <code>w3wp.exe</code>, señal de compilación de la web shell; y en la base de datos de MOVEit sesiones de la cuenta Health Check Service.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Parcheo inmediato de software de transferencia de ficheros expuesto a internet — es un objetivo de alto valor precisamente porque agrega datos de muchos clientes en un solo sistema; inventario de activos para saber qué versión corre cada instancia; segmentación de red y mínimo privilegio para limitar lo alcanzable desde un servidor de transferencia comprometido; backups offline inmutables (aunque aquí no hubo cifrado, sí hubo destrucción de confianza).</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> explotar desde K una aplicación web vulnerable de laboratorio para dejar en el servidor un fichero con nombre de fichero legítimo, como hizo Cl0p con human2.aspx, y cazarlo después en los logs y con una línea base de hashes</p><p><strong>Qué hace el atacante.</strong> explota un fallo sin autenticar de una aplicación expuesta para escribir en su directorio web un fichero que parece del propio producto y que luego usa para sacar datos. No hace falta cifrar nada, el negocio es la extorsión por exfiltración. La huella es un fichero nuevo en la raíz web creado por el proceso del servidor y peticiones GET a un recurso que antes no existía</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>50 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta DVWA en Docker, calcula los hashes de todos los ficheros de su raíz web y activa auditd sobre ese directorio.</span></li><li><span>Desde K explota la inyección SQL de DVWA con <code>sqlmap</code> para extraer la tabla de usuarios, como hizo Cl0p con la base de datos de MOVEit.</span></li><li><span>Desde K usa la subida de ficheros vulnerable de DVWA para dejar un fichero PHP inofensivo, que solo imprime un texto, con un nombre que imite a uno legítimo de la aplicación.</span></li><li><span>Desde K pide ese fichero varias veces, como haría el operador para usarlo.</span></li><li><span>En L recalcula los hashes, localiza el fichero nuevo y busca en auditd qué proceso lo creó.</span></li><li><span>Revisa el log de acceso del servidor y localiza las peticiones de <code>sqlmap</code>, el POST de subida y los GET al fichero nuevo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> un fichero nuevo en la raíz web creado por el usuario del servidor web según auditd, ausente de la línea base de hashes, y en el log de acceso la secuencia de inyección SQL, subida y peticiones repetidas a ese recurso desde la IP de K.</p><p><strong>Cómo limpiar.</strong> borra el fichero subido, detén y elimina el contenedor de DVWA y la regla de auditd.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> los laboratorios gratuitos de SQL injection de PortSwigger Web Security Academy y el aviso AA23-158A de CISA con sus reglas YARA.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a" target="_blank" rel="noopener">CISA AA23-158A — CL0P Ransomware Gang Exploits MOVEit Vulnerability</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-mgm" data-ess="1" data-cat="ransomware" data-year="2023">
          <summary>
            <span class="case-year mono">2023</span>
            <div class="case-head-main">
              <p class="case-name">MGM Resorts &amp; Caesars</p>
              <p class="case-summary">Una llamada de diez minutos al help desk, sin exploit, tumbó los casinos de todo un imperio hotelero.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ransomware</span>
                <span class="tag tag-attck">T1684.001</span>
                <span class="tag tag-attck">T1078</span>
                <span class="tag tag-attck">T1486</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ataques casi simultáneos (septiembre de 2023) contra MGM Resorts y Caesars Entertainment por <strong>Scattered Spider</strong>, un colectivo de habla inglesa especializado en ingeniería social telefónica, que en el caso de MGM entregó el acceso final a <strong>ALPHV/BlackCat</strong> para el ransomware. El caso de referencia de por qué la identidad, no el perímetro, es hoy la superficie de ataque más débil.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Sin exploit, sin malware inicial: los atacantes localizaron a un empleado de MGM en LinkedIn, se hicieron pasar por él y llamaron al <strong>service desk</strong> pidiendo un restablecimiento de credenciales/MFA — el help desk no verificó la identidad más allá de lo que el atacante ya sabía por OSINT (<em>vishing</em>, T1684.001 — Impersonation). Con esa cuenta, comprometieron el agente de sincronización de Okta y capturaron contraseñas de cuentas que no habían podido crackear desde los hash del controlador de dominio, obteniendo privilegios de <strong>super administrador en Okta</strong> y <strong>Global Administrator en Azure AD</strong> — control casi total sobre la identidad corporativa. Desde ahí lanzaron ransomware contra más de 100 hipervisores ESXi el 11 de septiembre, cifrando de un golpe la capa de virtualización que sostenía cientos de sistemas: cerraduras de tarjeta, máquinas tragaperras, cajeros, pagos.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>MGM operó días con papel y bolígrafo en la recepción de sus hoteles. Impacto declarado de ~100 millones USD en el tercer trimestre de 2023, más 40 millones USD comprometidos en mejoras de seguridad. Caesars, en paralelo, optó por pagar el rescate.</p>
              <p>En julio de 2024 la policía británica detuvo en Walsall, en una operación con el FBI, a un joven de 17 años en relación con el ataque a MGM. MITRE cataloga al colectivo como Scattered Spider (G1015) y CISA y el FBI publicaron en noviembre de 2023 el aviso conjunto AA23-320A con sus TTPs.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>El fallo fue de proceso humano, no de tecnología: ningún control técnico "detecta" una llamada telefónica convincente. La detección tiene que ocurrir después — actividad de administración global en Okta/Azure AD fuera de patrón, creación de reglas de acceso o dispositivos MFA nuevos sin ticket de cambio correlacionado, acceso masivo a hipervisores ESXi en poco tiempo.</p>
              <p>Hipótesis de caza en la capa de identidad, un restablecimiento de MFA o de contraseña desde el help desk seguido en minutos de un login desde una IP o un dispositivo nuevos y de la concesión de privilegios de administración. Fuentes de datos, en Okta los eventos <code>user.mfa.factor.reset_all</code>, <code>user.account.privilege.grant</code> y la creación de un proveedor de identidad nuevo, una técnica de Scattered Spider para suplantar a cualquier usuario; en AD local, los eventos 4724 de restablecimiento de contraseña y 4728 o 4732 de alta en grupos privilegiados; y en ESXi, la activación de SSH y sesiones de shell en hosts que normalmente solo se gestionan desde vCenter.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Protocolos de verificación de identidad en el help desk que no dependan solo de datos que un atacante puede sacar de LinkedIn (callback a un número ya registrado, verificación por gestor, código de un canal separado); separar radicalmente los privilegios de administración de identidad (Okta/Azure AD) de las cuentas de uso diario; segmentar y proteger la capa de hipervisor como el activo crítico que es — un ESXi comprometido es una organización entera cifrada de un solo golpe.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> simular desde K la fase técnica que sigue a la llamada al help desk, restablecer la contraseña de un usuario con una cuenta de soporte comprometida, iniciar sesión como él y escalar a un grupo privilegiado, y cazar la secuencia en los eventos del AD de laboratorio</p><p><strong>Qué hace el atacante.</strong> consigue por teléfono que soporte le restablezca la contraseña y el MFA de un empleado real, entra con esa identidad y escala hasta administrar el sistema de identidad entero. La llamada no deja logs técnicos; lo que sí deja es la secuencia restablecimiento, login desde un origen nuevo y alta en grupos privilegiados en muy poco tiempo</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>50 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En el AD de laboratorio o GOAD crea una cuenta de soporte con derecho a restablecer contraseñas y una cuenta de empleado normal.</span></li><li><span>Desde K, con la cuenta de soporte como si la hubieras obtenido por vishing, restablece la contraseña del empleado con <code>net rpc</code> de Samba o con las herramientas de Impacket.</span></li><li><span>Desde K inicia sesión con la cuenta del empleado contra W con <code>evil-winrm</code> o RDP.</span></li><li><span>Con una cuenta con permisos de laboratorio, añade desde K al empleado a un grupo privilegiado, simulando la escalada.</span></li><li><span>En el controlador de dominio localiza los eventos 4724, 4728 o 4732 y en W el 4624 con la IP de K.</span></li><li><span>Pasa Hayabusa sobre los EVTX y comprueba si la secuencia completa salta como alerta o solo como eventos sueltos.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en pocos minutos un 4724 sobre la cuenta del empleado hecho por la cuenta de soporte, un 4624 de esa misma cuenta desde la IP de K y un 4728 o 4732 que la mete en un grupo privilegiado, la cadena que debería disparar una alerta correlacionada.</p><p><strong>Cómo limpiar.</strong> saca al empleado del grupo privilegiado, borra las cuentas de prueba y cierra las sesiones abiertas desde K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el aviso AA23-320A de CISA sobre Scattered Spider y la ficha G1015 de MITRE describen la cadena completa sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://specopssoft.com/blog/mgm-resorts-service-desk-hack/" target="_blank" rel="noopener">Specops — MGM Resorts Service Desk Hack</a></li>
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a" target="_blank" rel="noopener">CISA AA23-320A — Scattered Spider</a></li>
                <li><a href="https://attack.mitre.org/groups/G1015/" target="_blank" rel="noopener">MITRE ATT&amp;CK — Scattered Spider (G1015)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-xzutils" data-ess="1" data-cat="supply" data-year="2024">
          <summary>
            <span class="case-year mono">2024</span>
            <div class="case-head-main">
              <p class="case-name">Backdoor en XZ Utils</p>
              <p class="case-summary">Dos años de ingeniería social para colarse como mantenedor de confianza y casi troyanizar el SSH de medio Linux.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de suministro</span>
                <span class="tag tag-attck">T1195.001</span>
                <span class="tag tag-attck">T1027</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Backdoor descubierto en marzo de 2024 en <code>xz/liblzma</code>, una librería de compresión usada por miles de proyectos y, crucialmente, enlazada indirectamente con <code>sshd</code> en varias distribuciones Linux. A diferencia de SolarWinds (compromiso de un proceso de build corporativo), aquí el objetivo fue el eslabón más humano y menos vigilado del software libre: la confianza entre mantenedores.</p>
            
            <p>El fallo recibió el identificador CVE-2024-3094 con CVSS 10. Las versiones troyanizadas 5.6.0 y 5.6.1 llegaron a ramas de desarrollo y pruebas como Fedora Rawhide y Fedora 40 beta, Debian testing y unstable, Kali, Arch y openSUSE Tumbleweed, pero no a las versiones estables de las grandes distribuciones empresariales.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Una identidad llamada "Jia Tan", apoyada por varias cuentas títere, pasó más de <strong>dos años</strong> (desde 2021) contribuyendo código legítimo y presionando socialmente al mantenedor original, ya desbordado, hasta obtener acceso de mantenedor sobre el proyecto (T1195.001 — Compromise Software Dependencies and Development Tools). El backdoor no estaba en el código fuente visible en Git: iba oculto en ficheros binarios de prueba dentro de los <em>tarballs</em> de publicación (ausentes del repositorio Git) y se activaba mediante un script <code>build-to-host.m4</code> que solo existía en esos tarballs — invisible a cualquier auditoría del repositorio (T1027 — Obfuscated Files). Al compilarse en sistemas Linux x86-64 con glibc/gcc/dpkg o rpm, el backdoor sustituía funciones legítimas de OpenSSH; aunque OpenSSH normalmente no depende de xz, un parche de enlazado con systemd usado por varias distribuciones creaba esa dependencia inesperada. Con la clave privada Ed448 correcta, un atacante podía ejecutar código remotamente a través de sshd con privilegios de administrador — en potencialmente cientos de millones de sistemas.</p>
            
            <p>Por dentro, la librería usaba el mecanismo IFUNC de glibc para resolver en el arranque de <code>sshd</code> su propia versión de <code>RSA_public_decrypt</code>. La orden del atacante viajaba escondida en el certificado que el cliente presenta durante la autenticación, firmada con su clave Ed448, de modo que solo quien tuviera esa clave podía activarla y la conexión no dejaba un login normal en los registros.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Andres Freund, ingeniero de Microsoft, lo descubrió por accidente investigando una <strong>regresión de rendimiento</strong>: conexiones SSH usaban más CPU de lo esperado y Valgrind arrojaba errores extraños. Tiró del hilo hasta encontrar el backdoor y lo reportó a la lista de seguridad de Openwall — probablemente semanas o meses antes de que las versiones troyanizadas (5.6.0/5.6.1) llegaran a distribuciones estables en producción.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Aquí la detección fue, literalmente, un ingeniero notando 500 milisegundos de más en un <code>ssh</code>. Es el ejemplo perfecto de por qué las anomalías de rendimiento "sin explicación aparente" merecen investigarse hasta el final, no descartarse.</p>
            
            <p>Hipótesis de caza 1, hosts Linux con <code>liblzma</code> 5.6.0 o 5.6.1 instalada, aunque sea en un contenedor o una imagen de CI olvidada. Fuentes de datos, inventario de paquetes, SBOM de imágenes y escáneres de vulnerabilidades que ya marcan CVE-2024-3094.</p>
            <p>Hipótesis de caza 2, procesos hijos inesperados de <code>sshd</code> que no pasan por el flujo normal de sesión, o conexiones SSH que no generan entrada de autenticación pese a ejecutar algo. Fuentes de datos, auditd o Sysmon for Linux con <code>execve</code> y proceso padre, y correlación con <code>auth.log</code>.</p>
            <p>Hipótesis de caza 3, en la cadena de suministro, diferencias entre el tarball publicado de una dependencia y el contenido de su etiqueta en Git, sobre todo ficheros de build o binarios de prueba que solo existen en el tarball. Fuentes de datos, comparación automática de artefactos en el pipeline y builds reproducibles.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Red Hat, SUSE y Debian revirtieron los paquetes afectados de inmediato; Ubuntu retrasó una semana el lanzamiento de 24.04 LTS para reconstruir binarios desde cero. Lección estructural: los tarballs de publicación de un proyecto pueden diferir de su repositorio Git — auditar solo el código en GitHub no es suficiente; reproducible builds (que el binario compilado se pueda verificar contra el fuente) es la mitigación de fondo.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> hacer tú de mantenedor malicioso en un proyecto de prueba de L, colar un cambio que solo existe en el tarball de publicación y no en Git, y comprobar después cómo se caza esa diferencia, que es justo la técnica que hizo invisible el backdoor de XZ</p><p><strong>Qué hace el atacante.</strong> gana confianza en un proyecto hasta poder publicar versiones, y mete la parte peligrosa en ficheros que no se revisan, un binario de prueba y un script de build que solo viajan en el tarball. Deja como huella un tarball cuyo contenido no coincide con la etiqueta de Git y un paso de build que hace más de lo que dice</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L crea con <code>git</code> un proyecto pequeño con su script de build y etiqueta una versión, como haría un mantenedor legítimo.</span></li><li><span>Desde K, en el papel del mantenedor malicioso, genera el tarball de publicación de esa versión añadiendo un fichero binario de prueba inofensivo y una línea extra en el script de build que solo deja un fichero marcador, sin tocar el repositorio Git.</span></li><li><span>Publica ese tarball en un servidor web interno de labnet como si fuera la descarga oficial.</span></li><li><span>En L descarga el tarball y compáralo con la etiqueta de Git con <code>diffoscope</code> o un <code>diff</code> recursivo.</span></li><li><span>Compila desde el tarball con auditd activo y busca la escritura del fichero marcador hecha por el script de build.</span></li><li><span>Apunta qué control de tu pipeline habría parado la publicación, build reproducible, firma o comparación automática.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> el informe de <code>diffoscope</code> señala el binario y la línea extra del script como presentes solo en el tarball, y auditd registra la escritura del marcador durante la compilación, la misma discrepancia tarball frente a Git que escondió el backdoor real.</p><p><strong>Cómo limpiar.</strong> borra el proyecto, el tarball, el servidor web temporal y las reglas de auditd añadidas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el correo original de Andres Freund en oss-security, el aviso de CISA y la línea de tiempo del caso, más la comprobación de la versión de <code>xz</code> en tus propios sistemas frente a las afectadas 5.6.0 y 5.6.1.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://en.wikipedia.org/wiki/XZ_Utils_backdoor" target="_blank" rel="noopener">Wikipedia — XZ Utils backdoor</a></li>
                <li><a href="https://www.openwall.com/lists/oss-security/2024/03/29/4" target="_blank" rel="noopener">Openwall oss-security — Andres Freund, backdoor in upstream xz/liblzma leading to ssh server compromise</a></li>
                <li><a href="https://www.cisa.gov/news-events/alerts/2024/03/29/reported-supply-chain-compromise-affecting-xz-utils-data-compression-library-cve-2024-3094" target="_blank" rel="noopener">CISA — Reported Supply Chain Compromise Affecting XZ Utils, CVE-2024-3094</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-changehealthcare" data-ess="1" data-cat="ransomware" data-year="2024">
          <summary>
            <span class="case-year mono">2024</span>
            <div class="case-head-main">
              <p class="case-name">Change Healthcare</p>
              <p class="case-summary">Un acceso remoto sin MFA paralizó la facturación médica de buena parte de EEUU y acabó en un rescate de 22 millones.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ransomware</span>
                <span class="tag tag-attck">T1078</span>
                <span class="tag tag-attck">T1486</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ataque de ransomware (febrero de 2024) contra Change Healthcare, filial de UnitedHealth Group que procesa una parte enorme de la facturación y autorización de recetas del sistema sanitario de EEUU — un solo punto de fallo del que dependían farmacias, hospitales y aseguradoras de todo el país. Ejecutado por un afiliado de <strong>ALPHV/BlackCat</strong>.</p>
            
            <p>En julio de 2025 UnitedHealth actualizó ante la oficina de derechos civiles del HHS la cifra de personas afectadas hasta unos 192,7 millones, la mayor brecha de datos sanitarios registrada en EEUU.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El reporting público apunta a un acceso inicial vía credenciales robadas sobre un portal de acceso remoto (Citrix) que carecía de <strong>autenticación multifactor</strong> (T1078 — Valid Accounts). Desde ahí, movimiento lateral y despliegue de ransomware sobre sistemas críticos de facturación y procesamiento de recetas (T1486). UnitedHealth confirmó haber pagado un rescate — cifras públicas apuntan a unos <strong>22 millones USD</strong> — y, en un giro poco habitual, el propio grupo ALPHV/BlackCat pareció estafar a su afiliado quedándose con el pago y "cerrando" la operación (exit scam), sin que el afiliado liberase igualmente los datos robados, que acabaron filtrados de todos modos.</p>
            
            <p>Según el testimonio del CEO de UnitedHealth, Andrew Witty, ante el Senado en mayo de 2024, los atacantes usaron credenciales comprometidas el 12 de febrero de 2024 en un portal Citrix sin MFA, permanecieron nueve días moviéndose y robando datos, y desplegaron el ransomware el 21 de febrero. Tras la estafa de salida de ALPHV, el afiliado conocido como notchy se llevó los datos al grupo RansomHub, que publicó una segunda extorsión en abril de 2024.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Semanas de interrupción en la facturación de farmacias y hospitales de todo EEUU; pacientes sin poder surtir recetas por fallos en la verificación de seguros; impacto financiero declarado por UnitedHealth de miles de millones de USD, más el propio rescate.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Caso de manual sobre por qué el <strong>MFA en todo acceso remoto</strong> no es negociable, y sobre el riesgo de concentración: cuando una sola infraestructura procesa la facturación de un sector entero, su compromiso deja de ser un incidente de una empresa y se convierte en un problema de infraestructura crítica nacional.</p>
            
            <p>Hipótesis de caza 1, inicios de sesión correctos en portales de acceso remoto sin segundo factor, sobre todo de cuentas que antes no los usaban o desde IPs nuevas. Fuentes de datos, logs del gateway Citrix o VPN, Event ID 4624 con tipo de logon 10 en los servidores publicados y alertas de identidad.</p>
            <p>Hipótesis de caza 2, la ventana de nueve días entre acceso y cifrado. En ese tiempo suelen verse herramientas de acceso remoto nuevas, volcados de credenciales y movimientos de grandes volúmenes hacia fuera. Fuentes de datos, Sysmon 1 y 3, Event ID 7045 para servicios nuevos, y NetFlow o logs del proxy con picos de salida. Los IOCs de ALPHV/BlackCat están en el aviso conjunto de CISA y FBI AA23-353A.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>MFA obligatorio y sin excepciones en cualquier acceso remoto (VPN, Citrix, RDP); segmentación entre sistemas de procesamiento crítico y el resto de la red; planes de continuidad de negocio que asuman que un proveedor central puede caer semanas, no horas; diversificación de proveedores críticos allí donde sea posible.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> atacar desde K un acceso remoto de laboratorio protegido solo con contraseña, entrar con una credencial débil que tú mismo has dejado, y comprobar después en la víctima qué huellas deja ese acceso y por qué el MFA lo habría frenado</p><p><strong>Qué hace el atacante.</strong> no rompe nada, usa una credencial válida comprada o robada contra un portal de acceso remoto que no pide segundo factor, entra como un empleado más y desde ahí se mueve. Deja inicios de sesión correctos desde una IP nueva, a menudo precedidos de intentos fallidos</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>40 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W habilita RDP con un usuario de prueba con contraseña débil y sin MFA, y comprueba que Sysmon y la auditoría de inicio de sesión están activos.</span></li><li><span>Desde K prueba esa cuenta contra RDP con <code>hydra</code> y una lista corta de contraseñas creada por ti.</span></li><li><span>Entra desde K por RDP con la credencial encontrada y lanza un par de comandos de reconocimiento.</span></li><li><span>En W revisa con <code>Hayabusa</code> los Event ID 4625 de los intentos fallidos y el 4624 de tipo 10 del acceso correcto con la IP de K.</span></li><li><span>En L, como comparación, monta un servidor SSH con un usuario con MFA mediante <code>google-authenticator-libpam</code> y repite el intento para ver cómo la credencial sola ya no basta.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> una ráfaga de 4625 seguida de un 4624 de tipo 10 desde la IP de K, y en L un <code>auth.log</code> donde el acceso con MFA queda pendiente del código, la diferencia exacta que habría parado el acceso inicial a Change Healthcare.</p><p><strong>Cómo limpiar.</strong> borra el usuario de prueba de W, desactiva RDP si no lo usabas y borra el usuario con MFA de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la declaración de Andrew Witty ante el Congreso y el aviso AA23-353A de CISA, más un inventario de tus accesos remotos y si tienen MFA.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://krebsonsecurity.com/2024/03/blackcat-ransomware-group-implodes-after-apparent-22m-ransom-payment-by-change-healthcare/" target="_blank" rel="noopener">Krebs on Security — BlackCat Implodes After $22M Ransom Payment</a></li>
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-353a" target="_blank" rel="noopener">CISA — #StopRansomware ALPHV Blackcat, AA23-353A</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-snowflake" data-ess="1" data-cat="trust" data-year="2024">
          <summary>
            <span class="case-year mono">2024</span>
            <div class="case-head-main">
              <p class="case-name">Brechas de Snowflake</p>
              <p class="case-summary">Contraseñas robadas años antes por infostealers, nunca rotadas, abrieron cientos de millones de registros sin necesitar ni un exploit.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de confianza</span>
                <span class="tag tag-attck">T1078.004</span>
                <span class="tag tag-attck">T1530</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Serie de brechas (2024) contra ~165 clientes de <strong>Snowflake</strong>, plataforma de datos en la nube, atribuidas al actor <strong>UNC5537</strong>. No hubo ninguna vulnerabilidad en Snowflake: el atacante simplemente inició sesión con credenciales legítimas. Víctimas confirmadas incluyen Ticketmaster (560 millones de registros), AT&T (109 millones de registros de llamadas), Santander y Neiman Marcus, entre otras — cientos de millones de personas afectadas en total.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Las credenciales provenían de <strong>logs de malware infostealer</strong> (Vidar, RedLine, Raccoon Stealer, Lumma, entre otros) acumulados durante años en mercados clandestinos — algunas databan de 2020 y seguían siendo válidas porque nunca se habían rotado (T1078.004 — Valid Accounts: Cloud Accounts). El fallo estructural de fondo: Snowflake no forzaba MFA a nivel de plataforma para sus clientes, y muchas organizaciones conservaban cuentas locales de usuario/contraseña creadas antes de adoptar SSO — "identidades fantasma" fuera del radar de los controles de acceso condicional modernos. Con esas credenciales sueltas, el atacante usó herramientas propias de reconocimiento y exfiltración vía SQL a escala, tenant por tenant (T1530 — Data from Cloud Storage Object).</p>
            
            <p>Mandiant documentó en junio de 2024 que UNC5537 accedía con la interfaz web de Snowflake y con clientes como DBeaver, y que usaba una utilidad propia de reconocimiento que bautizó como FROSTBITE. El patrón de consultas era siempre parecido, enumeración de bases de datos y tablas, creación de un stage temporal y copia masiva de los datos hacia él para descargarlos después. El tráfico salía de VPN comerciales y de VPS alquilados.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El caso demuestra que en un modelo de responsabilidad compartida en la nube, un proveedor con buena seguridad interna no protege a un cliente que reutiliza contraseñas filtradas años atrás y nunca activó MFA — la superficie de ataque no era Snowflake, eran sus clientes.</p>
            
            <p>En noviembre de 2024 la policía canadiense detuvo a Connor Moucka, señalado por las autoridades de EEUU como uno de los responsables, y en diciembre se acusó también a un soldado del ejército estadounidense, Cameron Wagenius, por la venta de registros robados a AT&T. Según Wired, AT&T pagó unos 370.000 USD para que se borrara su copia de los datos. Snowflake reaccionó haciendo obligatorio el MFA por defecto en cuentas nuevas y anunciando el bloqueo progresivo del inicio de sesión solo con contraseña.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Inicios de sesión desde IPs/geolocalizaciones inusuales sobre cuentas de servicio o locales; consultas SQL de reconocimiento masivo (enumeración de esquemas y tablas) fuera de patrón de uso habitual; ausencia total de MFA como señal de riesgo por sí misma, auditable de forma proactiva sin esperar a un incidente.</p>
            
            <p>Hipótesis de caza concreta para clientes de Snowflake, en las vistas <code>LOGIN_HISTORY</code> y <code>QUERY_HISTORY</code> de <code>SNOWFLAKE.ACCOUNT_USAGE</code>, inicios de sesión sin segundo factor desde IPs de VPN o VPS, valores de cliente poco habituales como DBeaver o la cadena que Mandiant asoció a FROSTBITE, y secuencias de <code>SHOW TABLES</code>, <code>CREATE TEMPORARY STAGE</code>, <code>COPY INTO</code> y <code>GET</code> en la misma sesión. Mandiant y Snowflake publicaron las IPs y las cadenas de cliente observadas, que siguen sirviendo para búsquedas retrospectivas.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>MFA obligatorio a nivel de plataforma para toda cuenta con acceso a datos de clientes, sin depender de que cada cliente lo active por su cuenta; eliminar cuentas locales heredadas tras migrar a SSO; rotación de credenciales expuestas en logs de infostealers (servicios como Have I Been Pwned/threat intel feeds la detectan); allowlisting de IPs de origen para accesos administrativos a plataformas SaaS críticas.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> hacer de UNC5537 contra una base de datos de laboratorio, entrar desde K con una credencial "robada" de un usuario sin MFA, enumerar y exportar en bloque, y comprobar después en L qué huellas deja ese patrón en los logs del propio servidor de datos</p><p><strong>Qué hace el atacante.</strong> no explota ningún fallo, prueba credenciales sacadas de logs de infostealers contra la plataforma de datos, entra con las que siguen siendo válidas, enumera esquemas y tablas y exporta todo lo que puede en pocas sesiones. Deja inicios de sesión desde IPs nuevas con un cliente distinto al habitual y una ráfaga de consultas de enumeración seguida de exportaciones masivas</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>40 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un PostgreSQL con una base de datos de prueba llena de registros inventados y un usuario con contraseña, y activa <code>log_connections</code> y el registro de sentencias.</span></li><li><span>Apunta esa contraseña en un fichero de texto de K como si viniera de un log de infostealer.</span></li><li><span>Desde K conéctate con un cliente gráfico como <code>DBeaver</code> o con <code>psql</code> usando esa credencial.</span></li><li><span>Desde K enumera esquemas y tablas y exporta en bloque las tablas con datos de clientes.</span></li><li><span>En L revisa el log de PostgreSQL y localiza la conexión nueva con su IP y su <code>application_name</code>, las consultas al catálogo y las exportaciones con <code>COPY</code>.</span></li><li><span>Escribe una regla que avise cuando una misma sesión enumera el catálogo y exporta más de un umbral de filas.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en el log de PostgreSQL una conexión desde la IP de K con un nombre de cliente que nunca había aparecido, seguida en minutos de consultas al catálogo y de varias exportaciones masivas, el mismo patrón que Mandiant describió en las cuentas de Snowflake.</p><p><strong>Cómo limpiar.</strong> detén y borra el contenedor de PostgreSQL y los ficheros exportados en K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el informe de Mandiant sobre UNC5537, la comprobación de tus propios correos en Have I Been Pwned y una revisión de si el MFA y las listas de IPs permitidas son obligatorios en tus servicios de datos en la nube.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://pushsecurity.com/blog/snowflake-retro" target="_blank" rel="noopener">Push Security — Analysing the 2024 Snowflake breaches</a></li>
                <li><a href="https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion" target="_blank" rel="noopener">Google Threat Intelligence / Mandiant — UNC5537 Targets Snowflake Customer Instances for Data Theft and Extortion</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-salttyphoon" data-ess="1" data-cat="apt" data-year="2024">
          <summary>
            <span class="case-year mono">2024</span>
            <div class="case-head-main">
              <p class="case-name">Salt Typhoon</p>
              <p class="case-summary">Un APT chino se instaló durante más de un año dentro de los propios sistemas de escuchas legales de las telecos de EEUU.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">T1190</span>
                <span class="tag tag-attck">T1040</span>
                <span class="tag tag-attck">T1572</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Campaña de ciberespionaje atribuida a un APT vinculado al Ministerio de Seguridad del Estado de China, revelada públicamente a finales de 2024, que comprometió a varias de las mayores operadoras de telecomunicaciones de EEUU (entre las nueve mayores del país) con presencia mantenida desde al menos mediados de 2023.</p>
            
            <p>El aviso conjunto AA25-239A de agosto de 2025, firmado por CISA, NSA, FBI y agencias de más de una docena de países, vincula la actividad a varias empresas chinas que dan servicio al Ministerio de Seguridad del Estado y al Ejército Popular de Liberación, entre ellas Sichuan Juxinhe Network Technology, Beijing Huanyu Tianqiong Information Technology y Sichuan Zhixin Ruijie Network Technology.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El objetivo no fueron los datos de clientes en general, sino específicamente los sistemas de <strong>intercepción legal CALEA</strong> — la infraestructura que las telecos mantienen por ley para que las fuerzas de seguridad de EEUU puedan pinchar llamadas con orden judicial. Al comprometer esos sistemas, el actor obtuvo la capacidad de ver <em>a quién estaba EEUU escuchando</em> — incluyendo, según la investigación, metadatos y contenido de comunicaciones de más de un millón de usuarios, con foco en funcionarios de alto nivel y personal de campañas presidenciales. Las TTPs técnicas de intrusión inicial eran poco públicas al revelarse el caso; desde entonces el aviso conjunto AA25-239A y el análisis de Cisco Talos de febrero de 2025 las han detallado.</p>
            
            <p>Según AA25-239A, la entrada fue sobre todo por equipos de red expuestos con fallos conocidos, entre ellos CVE-2024-21887 en Ivanti, CVE-2024-3400 en PAN-OS, CVE-2023-20198 y CVE-2023-20273 en Cisco IOS XE y CVE-2018-0171 en Cisco Smart Install, además de credenciales robadas. Ya dentro, los operadores modificaban listas de control de acceso para permitir sus IPs, abrían servicios de administración en puertos no estándar, creaban túneles GRE o IPsec hacia su infraestructura (T1572 — Protocol Tunneling) y usaban las capacidades de captura de paquetes de los propios routers para recoger tráfico y credenciales de TACACS+ y RADIUS (T1040 — Network Sniffing). Talos describió además una utilidad propia llamada JumbledPath para capturar tráfico de forma remota a través de una cadena de saltos y una persistencia de hasta tres años en una de las víctimas.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El Departamento del Tesoro de EEUU sancionó a una empresa china (Sichuan Juxinhe Network Technology) por su vínculo directo con la operación. El FBI ha declarado públicamente que el alcance de la campaña se extiende a víctimas en más de 80 países, no solo EEUU.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Descubierto mediante colaboración entre investigadores privados de ciberseguridad y CISA, tras al menos un año de acceso no detectado — el caso canónico de por qué la infraestructura de telecomunicaciones e intercepción legal necesita el mismo nivel de threat hunting proactivo que cualquier otro sistema crítico, no solo controles perimetrales.</p>
            
            <p>Hipótesis de caza 1, cambios de configuración en routers y switches que no corresponden a ninguna ventana de cambio, en concreto ACL nuevas que permiten IPs externas, servicios SSH o HTTP en puertos altos e interfaces de túnel GRE nuevas. Fuentes de datos, el syslog de los equipos, la contabilidad de TACACS+ y una comparación diaria de la configuración en ejecución contra la de referencia.</p>
            <p>Hipótesis de caza 2, uso de captura de paquetes embebida o de shells de contenedor en los equipos de red, algo que un operador legítimo rara vez necesita. Fuentes de datos, logs de comandos de los equipos y alertas sobre la activación de Guest Shell o de captura en interfaces de núcleo. El aviso AA25-239A publica IPs, comandos observados y reglas para estos patrones.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Zero trust y segmentación estricta alrededor de sistemas de intercepción legal, tratándolos como el activo de máximo valor que son; auditoría e inventario de todo el equipamiento de red edge (routers, gateways) expuesto, históricamente el punto de entrada preferido de APTs chinos en telecos; threat hunting continuo sobre infraestructura crítica, no solo respuesta reactiva a alertas.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> hacer de operador de Salt Typhoon contra un router de laboratorio, entrar desde K con una credencial débil de administración, dejar persistencia en la configuración y activar una captura de tráfico, y comprobar después qué huellas deja cada cambio en los logs del propio equipo</p><p><strong>Qué hace el atacante.</strong> no instala malware en servidores, vive dentro de los equipos de red. Entra con un fallo conocido o una credencial, se abre una puerta trasera en la configuración, una ACL que le deja pasar o un servicio de administración en un puerto raro, monta un túnel hacia fuera y captura tráfico. Deja cambios de configuración fuera de ventana, interfaces nuevas y procesos de captura en el equipo</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>50 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta un router de software de uso libre como <code>VyOS</code> en un contenedor o VM, con un usuario administrador de contraseña débil y envío de syslog a L.</span></li><li><span>Desde K entra en el router con esa credencial por SSH.</span></li><li><span>Desde K añade una regla de cortafuegos que permita la IP de K, abre un segundo servicio SSH en un puerto alto y crea una interfaz de túnel GRE hacia K.</span></li><li><span>Desde K lanza una captura de tráfico en una interfaz del router con <code>tcpdump</code>.</span></li><li><span>En L revisa el syslog recibido y localiza el inicio de sesión, cada cambio de configuración y el arranque de la captura.</span></li><li><span>Compara la configuración actual con una copia guardada antes de empezar y señala las líneas nuevas.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en el syslog del router el inicio de sesión desde la IP de K seguido de los cambios de cortafuegos, el servicio en puerto alto y la interfaz de túnel, y en la comparación de configuraciones esas mismas líneas como añadidos, el tipo de evidencia que AA25-239A pide revisar en los equipos reales.</p><p><strong>Cómo limpiar.</strong> restaura la configuración guardada del router, borra el túnel y detén el contenedor o la VM.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el aviso AA25-239A de CISA y el análisis de Cisco Talos, más una lista de bastionado de equipos de red basada en sus recomendaciones.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://newlinesinstitute.org/tech-econ-sov-sec/2024-when-chinas-salt-typhoon-made-cyberspace-tidal-waves/" target="_blank" rel="noopener">New Lines Institute — When China's Salt Typhoon Made Cyberspace Tidal Waves</a></li>
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-239a" target="_blank" rel="noopener">CISA y socios — Countering Chinese State-Sponsored Actors Compromise of Networks Worldwide, AA25-239A</a></li>
                <li><a href="https://blog.talosintelligence.com/salt-typhoon-analysis/" target="_blank" rel="noopener">Cisco Talos — Weathering the storm, in the midst of a Typhoon</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-cronos" data-ess="1" data-cat="takedown" data-year="2024">
          <summary>
            <span class="case-year mono">2024</span>
            <div class="case-head-main">
              <p class="case-name">Operation Cronos — caída de LockBit</p>
              <p class="case-summary">La policía secuestró el propio sitio de filtraciones de LockBit para anunciar su desarticulación, con el mismo formato que usaban para extorsionar.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Operación de desarticulación</span><span class="tag tag-attck">S1202</span><span class="tag tag-attck">S1199</span><span class="tag tag-attck">T1486</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Operación policial internacional (anunciada el 20 de febrero de 2024) liderada por la National Crime Agency (NCA) del Reino Unido y el FBI, con Europol y agencias de 12 países, contra <strong>LockBit</strong> — en ese momento, el grupo de ransomware-as-a-service más prolífico del mundo. Se incluye en este dossier porque es el ejemplo de referencia de una operación defensiva/policial a esa escala, no un ataque — vale la pena documentarlo con el mismo rigor.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Meses de investigación previa permitieron a las agencias obtener acceso a la infraestructura de backend de LockBit, incluyendo su panel de administración y de afiliados. El día de la operación, incautaron 34 servidores, cerraron el sitio de filtraciones y el panel de afiliados, congelaron 200 cuentas de criptomoneda vinculadas al grupo y confiscaron <strong>StealBit</strong>, su herramienta propia de exfiltración de datos. El componente más llamativo fue de <strong>operación psicológica</strong>: usaron el propio sitio Tor de filtraciones de LockBit — con su mismo formato visual — para anunciar la desarticulación, de modo que los afiliados que entraban esperando ver víctimas nuevas se encontraban con un aviso de la policía.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Dos operadores vinculados a LockBit fueron arrestados en Polonia y Ucrania a petición de Francia; se emitieron tres órdenes de arresto internacionales y cinco imputaciones entre Francia y EEUU. LockBit reconoció "negligencia personal" que permitió la operación, pero afirmó conservar servidores de respaldo no afectados y anunció una vuelta con un nuevo sitio de filtraciones días después — la desarticulación dañó gravemente la reputación y confianza del grupo entre sus afiliados, pero no lo eliminó por completo.</p>
            
            <p>Las fases siguientes de Cronos fueron más allá. En mayo de 2024 la NCA, el FBI y sus socios identificaron públicamente a LockBitSupp como el ciudadano ruso Dmitry Khoroshev, con sanciones de EEUU, Reino Unido y Australia y una recompensa de hasta 10 millones USD. En diciembre de 2024 EEUU hizo pública la acusación contra el desarrollador Rostislav Panev, detenido en Israel y extraditado en marzo de 2025. En mayo de 2025 el panel de afiliados de LockBit fue a su vez hackeado y su base de datos filtrada, y en septiembre de 2025 apareció una versión 5.0, prueba de que la marca sigue viva aunque muy debilitada.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Colaboración prolongada entre el sector privado (Trend Micro, Prodaft, Secureworks aportaron inteligencia técnica) y las agencias, construyendo un mapa completo de la infraestructura de LockBit antes de actuar de forma coordinada — el mismo principio de threat intel compartida que sostiene operaciones como la de Emotet.</p>
            
            <p>Lo que el defensor puede cazar es el trabajo del afiliado antes del cifrado. Hipótesis de caza, borrado de instantáneas de volumen y de la configuración de recuperación, limpieza de logs, servicios nuevos instalados en muchos hosts en poco tiempo y despliegue por GPO o por PsExec. Fuentes de datos, Sysmon 1 con <code>vssadmin</code>, <code>wmic</code> o <code>bcdedit</code>, Event ID 1102 y 104 de limpieza de logs, 7045 de servicio nuevo y 5136 de cambios en GPO en los controladores de dominio. Los IOCs y TTPs de LockBit 3.0 están en el aviso conjunto AA23-075A de CISA.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para defensores: tras una operación de este tipo conviene comprobar si hay claves de descifrado publicadas para víctimas históricas (la NCA publicó algunas obtenidas de los servidores incautados). Para el sector: demuestra que romper la <strong>confianza entre el grupo y sus afiliados</strong> (revelando que la operación podía identificarlos) es tan dañino para un RaaS como la propia incautación técnica — un vector de disrupción más allá de lo puramente técnico.</p>
              <p><strong>Qué aprender de este caso.</strong> Un grupo de ransomware es también una organización con reputación, afiliados y dinero, y se le puede atacar por ahí. Tras una operación así conviene comprobar si hay claves de descifrado disponibles y esperar que los afiliados migren a otras marcas.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> reproducir desde K contra W los pasos que un afiliado de LockBit da justo antes de cifrar, con pruebas de Atomic Red Team, y comprobar después en W qué eventos los delatan, que es lo que un defensor puede cazar aunque la marca de ransomware cambie tras un takedown</p><p><strong>Qué hace el atacante.</strong> con acceso de administrador, prepara el terreno para que el cifrado no tenga vuelta atrás, borra las instantáneas de volumen, desactiva la recuperación, limpia los logs y reparte el binario por la red. Deja procesos de administración del sistema ejecutados en ráfaga, eventos de limpieza de logs y servicios nuevos</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W crea una instantánea de seguridad de la VM y comprueba que Sysmon y la auditoría están activos.</span></li><li><span>Desde K conéctate a W por WinRM con <code>evil-winrm</code> y un usuario administrador de laboratorio.</span></li><li><span>Desde esa sesión instala <code>Invoke-AtomicRedTeam</code> y lanza las pruebas de T1490 Inhibit System Recovery y de T1070.001 Clear Windows Event Logs.</span></li><li><span>Lanza también la prueba de T1543.003 para crear un servicio nuevo, como haría el despliegue del binario.</span></li><li><span>En W analiza los EVTX con <code>Hayabusa</code> y localiza cada paso.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 1 con <code>vssadmin</code> y <code>bcdedit</code> lanzados desde la sesión WinRM, un Event ID 1102 de limpieza del log de seguridad y un 7045 de servicio nuevo, la secuencia previa al cifrado que comparten LockBit y las marcas que heredan sus afiliados.</p><p><strong>Cómo limpiar.</strong> restaura la instantánea de la VM de W y borra el módulo de Atomic Red Team.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la nota de la NCA y Europol sobre Cronos, la búsqueda de descifradores de LockBit en No More Ransom y el aviso AA23-075A de CISA.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.infosecurity-magazine.com/news/operation-cronos-lockbit-takedown/" target="_blank" rel="noopener">Infosecurity Magazine — Operation Cronos: The LockBit Takedown</a></li>
                <li><a href="https://www.nationalcrimeagency.gov.uk/news/lockbit-leader-unmasked-and-sanctioned" target="_blank" rel="noopener">NCA — LockBit leader unmasked and sanctioned</a></li>
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-075a" target="_blank" rel="noopener">CISA — #StopRansomware LockBit 3.0, AA23-075A</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-shinyhunters" data-cat="trust" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">ShinyHunters — campaña OAuth/Salesforce</p>
              <p class="case-summary">Una llamada telefónica bien hecha derrota tu MFA sin tocar tu contraseña ni tu passkey.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de confianza</span>
                <span class="tag tag-attck">T1557</span>
                <span class="tag tag-attck">T1566.004</span>
                <span class="tag tag-attck">T1528</span>
                <span class="tag tag-attck">T1199</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Oleada de campañas de 2026 del colectivo <strong>ShinyHunters</strong> (vinculado al mismo ecosistema que Scattered Spider y Lapsus$, agrupado por analistas como "Scattered Lapsus$ Hunters") contra entornos Salesforce de decenas de organizaciones — Instructure/Canvas (>30 millones de estudiantes y personal), Charter (~40 millones de registros), Carnival Cruise Line, Harvard, la Universidad de Pensilvania y la fintech Figure, entre otras. No es un exploit de software: es un ataque sistemático contra la <strong>capa de identidad y autorización</strong> de las plataformas SaaS.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Tres técnicas documentadas, todas evitando el MFA por diseño, no rompiéndolo: <strong>(1) Vishing + AiTM</strong> — llamada de "soporte IT" alegando un "rollout obligatorio de passkeys", que dirige a una página de phishing en tiempo real (adversary-in-the-middle); un operador humano retransmite las credenciales y el código MFA a la página legítima al instante, capturando la cookie de sesión ya autenticada — el MFA se cumplió, solo que para el atacante. <strong>(2) Vishing + Device Code Phishing</strong> — registran una app OAuth falsa (imitando herramientas legítimas tipo "DataLoader" de Salesforce) que pide permisos amplios de API, y por teléfono guían a la víctima para que introduzca un código de autorización en la página <em>legítima</em> de Microsoft/Salesforce; esto abusa del flujo OAuth 2.0 "device code", pensado para dispositivos sin teclado, y no toca el login en absoluto — derrota incluso passkeys porque ataca la capa de <em>autorización</em>, no la de autenticación. <strong>(3) Cadena de suministro OAuth</strong> — comprometen a un integrador externo (p. ej. Salesloft/Drift), roban sus tokens OAuth desde secretos expuestos en GitHub, y usan esos tokens ya autorizados para acceder directamente a los Salesforce de los clientes del integrador, sin tocar a la víctima final en ningún momento.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En el caso de Instructure/Canvas hubo una segunda oleada durante el periodo de exámenes finales, desfigurando la pantalla de login para presionar el pago; la compañía terminó pagando el rescate pese a la recomendación en contra del FBI. En el caso de Klue (empresa de inteligencia de mercado), el acceso inicial se logró explotando una credencial de 2022 que nadie había revocado, y las claves de servicios en la nube robadas permitieron brechas secundarias en sus propios clientes, incluyendo Jamf, HackerOne y LastPass.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Apps OAuth conectadas con permisos amplios (API completa) que nadie recuerda haber autorizado — auditoría periódica de la lista de "connected apps" de Salesforce/SaaS, no solo en el alta; flujos de device-code authorization completados desde IPs o dispositivos no gestionados; tokens de integradores externos usados desde geolocalizaciones o patrones distintos a los habituales del propio integrador.</p>
            
            <p>Hipótesis de caza 1, concesiones de autorización por el flujo device code seguidas de llamadas masivas a la API desde una IP distinta a la del usuario que introdujo el código. Fuentes de datos, en Entra ID los sign-in logs filtrados por el protocolo de autenticación de device code, y en Salesforce el Login History y el Event Monitoring con los eventos de API y de exportación.</p>
            <p>Hipótesis de caza 2, una app conectada nueva con un nombre parecido a una herramienta legítima, como un cargador de datos, que en sus primeras horas descarga volúmenes muy superiores a los habituales. Fuentes de datos, el registro de apps conectadas y el volumen por cliente OAuth en los logs de API. Google Threat Intelligence publicó para UNC6040 IPs de origen y nombres de apps falsas que sirven para búsquedas retrospectivas.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Restringir o deshabilitar el flujo OAuth "device code" cuando no sea estrictamente necesario — es el punto ciego que ninguna política de MFA cubre; revisión y aprobación explícita (allowlisting) de qué apps OAuth de terceros pueden conectarse a Salesforce/SaaS críticos; verificación de identidad en el help desk que no dependa de lo que un atacante puede improvisar por teléfono (ver también el caso <strong>MGM/Caesars</strong>); rotación y monitorización activa de tokens de integradores externos, tratándolos como credenciales privilegiadas.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> hacer de ShinyHunters contra un proveedor de identidad de laboratorio, lanzar desde K un phishing por device code con una aplicación OAuth falsa, conseguir que el usuario de prueba de W introduzca el código y usar el token para leer datos, y comprobar después qué eventos deja esa autorización en el propio proveedor</p><p><strong>Qué hace el atacante.</strong> no roba la contraseña ni salta el MFA, registra una aplicación con nombre creíble, inicia el flujo de autorización por código de dispositivo y convence por teléfono al empleado de que introduzca el código en la página legítima. El empleado se autentica con todo su MFA y el token queda para el atacante. Deja una aprobación de device code para una aplicación nueva y llamadas a la API desde una IP que no es la del usuario</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta <code>Keycloak</code> con Docker, crea un realm de prueba con un usuario con MFA y una API sencilla que devuelva datos inventados, y activa el registro de eventos de usuario y de administración.</span></li><li><span>Desde K registra en ese realm una aplicación cliente con un nombre parecido a una herramienta legítima y con el flujo de autorización de dispositivo habilitado.</span></li><li><span>Desde K inicia el flujo de device code para esa aplicación y apunta el código de usuario que devuelve.</span></li><li><span>En W, haciendo de víctima engañada por teléfono, abre la página de verificación de Keycloak, inicia sesión con el MFA e introduce el código.</span></li><li><span>Desde K recoge el token emitido y úsalo para leer la API de prueba.</span></li><li><span>En Keycloak revisa los eventos de verificación del código de dispositivo, de emisión de token y de acceso, y compara la IP del usuario con la de las llamadas a la API.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en los eventos de Keycloak la verificación del código hecha desde W con el MFA completo y, a continuación, el uso del token desde la IP de K, la separación entre quien se autentica y quien usa el acceso que define el ataque de UNC6040.</p><p><strong>Cómo limpiar.</strong> borra el realm de prueba y detén el contenedor de Keycloak.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el informe de Google Threat Intelligence sobre UNC6040 y la documentación de Microsoft sobre bloquear el flujo de device code con acceso condicional, más una revisión de las apps conectadas de tu propia cuenta de desarrollador de Salesforce.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://pushsecurity.com/blog/analyzing-the-instructure-breach" target="_blank" rel="noopener">Push Security — Analyzing the Instructure Breach</a></li>
                <li><a href="https://techcrunch.com/2026/07/07/the-worst-hacks-and-breaches-of-2026-so-far/" target="_blank" rel="noopener">TechCrunch — The worst hacks and breaches of 2026 so far</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
