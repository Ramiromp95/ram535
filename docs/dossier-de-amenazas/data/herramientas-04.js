/* Dossier de Amenazas · herramientas 04 · fichas en HTML dentro de #tool-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('tool-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case tool" id="tool-opencti" data-price="freemium" data-cat="defensiva" data-added="2026-10-23" data-year="2019">
          <summary>
            <span class="case-year mono">2019</span>
            <div class="case-head-main">
              <p class="case-name">OpenCTI</p>
              <p class="case-summary">Plataforma open source para organizar la inteligencia de amenazas como un grafo de actores, campañas, técnicas e indicadores.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">STIX</span><span class="tag tag-attck">ATT&amp;CK</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Plataforma de threat intelligence publicada en 2019 por la asociación francesa Luatix en colaboración con la ANSSI y el CERT-EU. Desde 2022 la desarrolla Filigran, la empresa fundada por sus creadores, que mantiene una edición Community gratuita y otra Enterprise de pago. Complementa a MISP. Donde MISP brilla compartiendo indicadores, OpenCTI brilla relacionándolos y dándoles contexto.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Todo su modelo de datos sigue STIX 2.1, así que cada objeto, sea un actor, un malware, una técnica o un indicador, está enlazado con los demás. Se alimenta con conectores a MITRE ATT&CK, MISP, VirusTotal, AlienVault y muchos más, y se consulta por una interfaz web y una API GraphQL. Por debajo usa Elasticsearch u OpenSearch para guardar los datos, Redis para el flujo de eventos y RabbitMQ para repartir el trabajo entre los workers que procesan lo que traen los conectores. Además de indicadores guarda observables, avistamientos e informes, y cada relación conserva su fuente y su nivel de confianza.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Ejemplo ilustrativo. Un analista busca un dominio que ha salido en una alerta y OpenCTI le muestra que pertenece a la infraestructura de una campaña, qué actor la opera, qué técnicas de ATT&CK usa y qué otros indicadores comparte. Pasa de un dato suelto a inteligencia en un par de clics. Filigran mantiene conectores oficiales para fuentes públicas como MITRE ATT&CK, abuse.ch o el catálogo KEV de CISA, así que una instancia recién montada ya relaciona CVEs explotados con actores y técnicas.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Sirve para dar contexto a las alertas y para planificar cacerías por inteligencia a partir de las técnicas de un actor que ataca a tu sector. Flujo de hunting por inteligencia, se eligen los actores que atacan a tu sector, se sacan sus técnicas de ATT&CK y para cada una se escribe una hipótesis con su fuente de datos, por ejemplo T1059.001 con el evento 4104 y Sysmon 1, o T1547.001 con Sysmon 13. Los indicadores con valid_until vencido no conviene usarlos para bloquear, y las coincidencias encontradas se devuelven como avistamientos para que el resto del equipo las vea.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Ayuda a priorizar defensas según las técnicas de los actores relevantes para tu organización. Como cualquier plataforma de CTI, su valor depende de lo curados que estén sus conectores. La plataforma guarda información sensible, así que conviene ponerla detrás de SSO, revisar los permisos por grupos y marcar cada objeto con su TLP para que los conectores de salida no exporten de más.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K contra W algunas técnicas de un actor real, documentarlas en OpenCTI como un incidente propio y compararlas con lo que se sabe del actor.</p><p><strong>Qué hace el atacante.</strong> Un actor como APT29 encadena ejecución con PowerShell (T1059.001), persistencia en claves Run (T1547.001) y tareas programadas (T1053.005). Cada técnica deja huellas propias, el evento 4104 y Sysmon 1 en la ejecución, Sysmon 13 en el registro y el evento 4698 en la tarea si su auditoría está activa. OpenCTI no es un ataque, sirve para relacionar esas huellas con el actor, su malware y sus indicadores.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, L y W</span><span>2 h</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta OpenCTI con su docker-compose oficial y activa el conector de MITRE ATT&amp;CK.</span></li><li><span>Desde K, por WinRM con Invoke-AtomicRedTeam, lanza en W las pruebas de Atomic Red Team de T1059.001, T1547.001 y T1053.005.</span></li><li><span>En W revisa con Hayabusa o en el visor de eventos los eventos 4104 y 4698 y los Sysmon 1 y 13 que han dejado.</span></li><li><span>En OpenCTI busca APT29 y revisa sus técnicas y su software.</span></li><li><span>Crea un incidente propio con las tres técnicas observadas, los observables de W y una relación con el actor marcada con confianza baja, porque es una emulación.</span></li><li><span>Anota qué técnicas del actor no has probado todavía como siguientes hipótesis de caza.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Los eventos de cada técnica en W y, en OpenCTI, tu incidente enlazado al grafo de APT29 con las técnicas cubiertas y las que faltan.</p><p><strong>Cómo limpiar.</strong> Lanza la limpieza de cada prueba de Atomic Red Team en W y para y borra los contenedores de OpenCTI y sus volúmenes.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La demo pública de OpenCTI y la documentación de Filigran.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://filigran.io/solutions/open-cti/" target="_blank" rel="noopener">Filigran, OpenCTI</a></li>
                <li><a href="https://docs.opencti.io/" target="_blank" rel="noopener">OpenCTI, documentación</a></li>
                <li><a href="https://filigran.io/we-are-filigran-the-new-home-for-opencti-and-openbas/" target="_blank" rel="noopener">Filigran, nuevo hogar de OpenCTI</a></li>
                <li><a href="https://portswigger.net/daily-swig/french-cybersecurity-non-profit-luatix-strengthens-its-open-source-development-capabilities-with-anssi-partnership" target="_blank" rel="noopener">The Daily Swig, Luatix y la ANSSI</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-cyberchef" data-price="free" data-cat="forense" data-added="2026-10-23" data-year="2016">
          <summary>
            <span class="case-year mono">2016</span>
            <div class="case-head-main">
              <p class="case-name">CyberChef</p>
              <p class="case-summary">La navaja suiza del analista para decodificar, desofuscar y transformar datos en el navegador encadenando operaciones.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">T1027</span><span class="tag tag-attck">T1140</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Aplicación web creada por el GCHQ británico y publicada como open source en 2016. Funciona entera en el navegador, sin enviar los datos a ningún servidor, así que se puede usar sin conexión con información sensible.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Se arrastran operaciones a una receta, como From Base64, XOR, Gunzip, Extract URLs o Defang URL, y se aplican en cadena sobre la entrada. La operación Magic intenta adivinar automáticamente qué codificaciones lleva un dato. Las recetas se guardan y se comparten como enlace.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Un PowerShell sospechoso trae un bloque codificado con <code>-enc</code>. En CyberChef se aplica From Base64 y Decode text en UTF-16LE, aparece una segunda capa comprimida que se abre con Gunzip o con Raw Inflate según el script use GzipStream o DeflateStream, y al final sale en claro la URL de descarga del payload, que se defanguea con Defang URL antes de pegarla en el ticket.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es la herramienta para deshacer la ofuscación, T1027, y entender qué hacía un comando, que es T1140 cuando lo deshace el propio malware. Lo que saques, URLs, IPs o hashes, pasa a ser IOC para buscar en el SIEM. Para encontrar qué desofuscar, caza procesos powershell.exe con -enc o -EncodedCommand y cadenas Base64 largas en Sysmon 1 o en el evento 4688 con línea de comandos, y lee el evento 4104 de Script Block Logging, que guarda el bloque tal como lo ejecuta el motor de PowerShell. Lo que decodifiques en CyberChef se contrasta con ese 4104 para confirmar que lo has leído bien.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Úsalo en su versión descargada o en una instancia interna si trabajas con datos de clientes, para no depender de una web externa. Activa además Script Block Logging en los equipos, porque sin él solo verás la línea de comandos codificada y no las capas siguientes.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K un comando PowerShell codificado contra W, encontrarlo en los logs y desofuscarlo con CyberChef hasta ver lo que hacía.</p><p><strong>Qué hace el atacante.</strong> El atacante codifica sus comandos en Base64, a veces con compresión o XOR, para que no se lean en la línea de comandos ni salten las firmas simples (T1027), y el propio script los decodifica al ejecutarse (T1140). Deja una línea de comandos larga con -enc en Sysmon 1 o en el 4688 y el bloque en claro en el evento 4104. CyberChef no es un ataque, sirve para quitar esas capas.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W activa Script Block Logging de PowerShell y comprueba que Sysmon registra la línea de comandos.</span></li><li><span>Desde K, por WinRM con Invoke-AtomicRedTeam, lanza en W la prueba de Atomic Red Team de T1027 que ejecuta un comando PowerShell codificado en Base64.</span></li><li><span>En W busca con Hayabusa o en el visor de eventos el Sysmon 1 con el argumento codificado y su evento 4104.</span></li><li><span>Copia la cadena codificada en CyberChef y prueba la operación Magic.</span></li><li><span>Construye la receta a mano con From Base64, Decode text en UTF-16LE y Gunzip o Raw Inflate si hay compresión, y compara el resultado con el 4104.</span></li><li><span>Repite con un comando codificado de un informe público o de un reto de CyberDefenders, extrae sus URLs con Extract URLs, desactívalas con Defang URL y guarda la receta.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En W el Sysmon 1 con la cadena codificada y el 4104 con el script en claro, y en CyberChef el mismo texto obtenido con tu receta.</p><p><strong>Cómo limpiar.</strong> Lanza la limpieza de la prueba de Atomic Red Team y deja activado Script Block Logging, que sirve para el resto de prácticas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La web pública de CyberChef de GCHQ, que funciona entera en el navegador.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://gchq.github.io/CyberChef/" target="_blank" rel="noopener">CyberChef, aplicación oficial</a></li>
                <li><a href="https://github.com/gchq/CyberChef" target="_blank" rel="noopener">GCHQ, repositorio de CyberChef</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-networkminer" data-price="freemium" data-cat="forense" data-added="2026-10-23" data-year="2007">
          <summary>
            <span class="case-year mono">2007</span>
            <div class="case-head-main">
              <p class="case-name">NetworkMiner</p>
              <p class="case-summary">Analizador forense de red que convierte una captura en equipos, archivos, credenciales e imágenes listos para revisar.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">D3-NTA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta forense de red para Windows, que también funciona en Linux y macOS con Mono, creada por Erik Hjelmvik y mantenida por la empresa sueca Netresec desde 2007. Tiene una edición gratuita y otra Professional.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Lee un PCAP o escucha en una interfaz y, en lugar de mostrar paquete a paquete como Wireshark, reconstruye lo que ocurrió. Lista los equipos con su sistema operativo deducido de forma pasiva, extrae los archivos transferidos, las imágenes, los correos y las credenciales en claro, y agrupa las sesiones y las consultas DNS. La edición Professional añade, entre otras cosas, la identificación de protocolos en puertos no estándar y la geolocalización de IPs.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Ejemplo ilustrativo. En la respuesta a un incidente se abre la captura del día y NetworkMiner muestra en la pestaña Files el ejecutable que un equipo descargó por HTTP y en Credentials el usuario y contraseña de un FTP en claro, en minutos y sin escribir un solo filtro. Netresec publica en su blog análisis de capturas de malware real hechos con NetworkMiner, útiles como guía de trabajo.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Sirve para recuperar artefactos de la red, como el malware descargado o los datos exfiltrados, cuando no hay EDR en el equipo. Los hashes de los archivos extraídos se buscan después en VirusTotal o MalwareBazaar. Hipótesis de caza, ficheros PE o scripts transferidos por HTTP o SMB desde una IP interna que no es un servidor de software (T1105 y T1570), credenciales en claro de FTP, HTTP Basic o LDAP simple que un atacante podría capturar (T1040), hashes NTLM de sesiones SMB que también se ven en la pestaña Credentials, y equipos nuevos cuyo sistema operativo deducido no cuadra con el inventario. Cada hallazgo se contrasta con Sysmon 3 y 11 del equipo implicado.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Su valor depende de que exista captura, así que conviene tener un TAP o port mirroring en los segmentos críticos. No ve el contenido del tráfico cifrado salvo que se tenga la clave. Lo que NetworkMiner saca en claro es lo mismo que obtendría un atacante con un sniffer, así que cada credencial que aparezca en Credentials es un protocolo que hay que cifrar o retirar.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Escuchar desde K el tráfico del laboratorio mientras viajan credenciales y herramientas, y reconstruir en NetworkMiner lo que vio el atacante.</p><p><strong>Qué hace el atacante.</strong> Un intruso dentro de la red escucha el tráfico para robar credenciales que viajan en claro o hashes NTLM (T1040) y mueve sus herramientas entre equipos por HTTP o SMB (T1570). La huella está en la propia red, ficheros y contraseñas visibles en la captura. NetworkMiner no es un ataque, reconstruye lo mismo que vería ese atacante.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, L y W</span><span>1 h</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta en Docker un servidor FTP de práctica con un usuario de laboratorio y un servidor web HTTP con el fichero de prueba EICAR.</span></li><li><span>En K arranca una captura en la interfaz de labnet con <code>tcpdump</code> o Wireshark, con el modo promiscuo de la red virtual permitido.</span></li><li><span>Desde W inicia sesión en el FTP de L con el usuario de laboratorio y descarga por HTTP el fichero de prueba.</span></li><li><span>Desde K copia un fichero a una carpeta compartida de W por SMB con una cuenta de laboratorio, como haría un atacante moviendo una herramienta.</span></li><li><span>Para la captura, ábrela con NetworkMiner en W y revisa las pestañas Hosts, Files, Credentials y Sessions.</span></li><li><span>Abre la misma captura en Wireshark, localiza a mano uno de los ficheros extraídos y repite el análisis con un PCAP de Malware-Traffic-Analysis.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En Credentials el usuario y la contraseña del FTP y el hash NTLM de la sesión SMB, en Files el fichero de prueba y el copiado por SMB, y en Hosts a K, L y W con su sistema operativo deducido.</p><p><strong>Cómo limpiar.</strong> Borra los ficheros extraídos, que en el PCAP público pueden ser malware real, las capturas y los contenedores de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de red de CyberDefenders se pueden resolver con NetworkMiner.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.netresec.com/?page=NetworkMiner" target="_blank" rel="noopener">Netresec, NetworkMiner</a></li>
                <li><a href="https://www.netresec.com/?page=Blog" target="_blank" rel="noopener">Netresec, blog</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-pingcastle" data-price="freemium" data-cat="defensiva" data-added="2026-10-23" data-year="2024">
          <summary>
            <span class="case-year mono">2024</span>
            <div class="case-head-main">
              <p class="case-name">PingCastle</p>
              <p class="case-summary">Auditoría rápida de Active Directory que puntúa el riesgo del dominio y señala lo que un atacante explotaría primero.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">T1087.002</span><span class="tag tag-attck">T1069.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta de auditoría de Active Directory creada por el experto en AD Vincent Le Toux. Netwrix la compró en agosto de 2024 y el proyecto open source pasó a su GitHub. Es de las primeras cosas que lanza un consultor al llegar a un cliente con AD.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Se ejecuta con una cuenta de dominio normal, sin privilegios de administrador, y consulta el directorio por Active Directory Web Services (ADWS, puerto 9389) y, si no está disponible, por LDAP. Genera un informe HTML con una puntuación de riesgo de 0 a 100, donde menos es mejor, en cuatro áreas. Stale Objects, Privileged Accounts, Trusts y Anomalies. Cada hallazgo explica el riesgo y cómo corregirlo, y muchos se mapean con ATT&CK.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Un informe típico muestra contraseñas que nunca caducan, una longitud mínima de 6 caracteres, cuentas con SPN vulnerables a Kerberoasting y administradores de dominio que se usan para tareas diarias. Es exactamente la lista de deberes antes de que llegue un ransomware.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Un atacante puede usar la misma técnica de enumeración LDAP para su reconocimiento, T1087.002 y T1069.002. Se detecta por un volumen anómalo de consultas LDAP desde un equipo de usuario, visible en el evento 1644 del controlador de dominio si se activa su registro, o por la propia ejecución del binario en el EDR. El 1644 solo registra las búsquedas caras o ineficientes según los umbrales configurados. Hipótesis de caza, conexiones al puerto 9389 o 389 de un controlador desde equipos de usuario que no son de administración, porque muchas herramientas de enumeración modernas usan ADWS, una ráfaga de eventos 4662 sobre objetos con SACL de auditoría, como una cuenta señuelo con SPN, desde una sola cuenta, y Sysmon 3 con esas conexiones desde procesos poco habituales. Microsoft Defender for Identity también alerta del reconocimiento por LDAP. Si el equipo de seguridad lanza PingCastle de forma periódica, documéntalo para no confundir su ejecución con un atacante.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Lanzarlo de forma periódica, corregir por orden de puntuación y comparar informes para ver la evolución. Encaja con los controles de cuentas privilegiadas del ENS y de las guías CCN-STIC sobre Active Directory. Empieza por los hallazgos de Privileged Accounts, que son los que acortan el camino a Domain Admins.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Enumerar desde K un Active Directory de laboratorio como haría un atacante, ver sus huellas en el controlador y medir después con PingCastle las debilidades que encontró.</p><p><strong>Qué hace el atacante.</strong> Con cualquier cuenta de dominio, el atacante vuelca usuarios, grupos, SPN y delegaciones por LDAP o ADWS (T1087.002 y T1069.002) para encontrar el camino más corto a Domain Admins, y pide tickets de las cuentas con SPN para crackearlos fuera de línea (T1558.003). Deja conexiones a 389 o 9389 del controlador, eventos 1644 y 4662 si están activados y un 4769 por cada ticket pedido. PingCastle no es un ataque, enseña al defensor esos mismos atajos ordenados por riesgo.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h 30 min</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Monta un AD pequeño o GOAD con un controlador de dominio, une W al dominio y deja errores a propósito, como una cuenta de servicio con SPN y contraseña débil en Domain Admins.</span></li><li><span>En el controlador activa el registro de diagnóstico del evento 1644, la auditoría de acceso al servicio de directorio y una SACL de auditoría sobre una cuenta señuelo.</span></li><li><span>Desde K, con una cuenta de dominio normal, lanza la enumeración con el recolector de <code>BloodHound</code> en Python o con <code>ldapdomaindump</code>.</span></li><li><span>Desde K, con la misma cuenta, pide el ticket de servicio de la cuenta con SPN con las utilidades de <code>impacket</code>, como en un Kerberoasting.</span></li><li><span>En el controlador revisa los eventos 1644, 4662 y 4769 con la IP de K.</span></li><li><span>Ejecuta PingCastle desde W con una cuenta normal, comprueba que señala la cuenta con SPN y el resto de errores, corrige dos o tres y vuelve a ejecutarlo para comparar la puntuación.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el controlador los eventos 1644 y 4662 de la enumeración y un 4769 pedido desde K para la cuenta con SPN, y en PingCastle esa cuenta entre los hallazgos y una puntuación más baja tras corregir.</p><p><strong>Cómo limpiar.</strong> Vuelve el controlador y W a su instantánea o borra la cuenta de servicio de prueba y la SACL.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes de ejemplo de PingCastle en su web y el curso gratuito de AD de HTB Academy.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.pingcastle.com/" target="_blank" rel="noopener">PingCastle, sitio oficial</a></li>
                <li><a href="https://netwrix.com/netwrix-acquires-pingcastle-to-empower-customers-with-better-protection-of-ad-and-entra-id.html" target="_blank" rel="noopener">Netwrix, anuncio de la compra de PingCastle</a></li>
                <li><a href="https://www.elastic.co/guide/en/security/8.19/prebuilt-rule-8-19-23-potential-enumeration-via-active-directory-web-service.html" target="_blank" rel="noopener">Elastic, regla de enumeración por ADWS</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-malwarebazaar" data-price="free" data-cat="forense" data-added="2026-10-23" data-year="2020">
          <summary>
            <span class="case-year mono">2020</span>
            <div class="case-head-main">
              <p class="case-name">MalwareBazaar</p>
              <p class="case-summary">Repositorio gratuito de muestras de malware de abuse.ch para buscar hashes, familias y reglas YARA.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-FH</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Proyecto de abuse.ch lanzado en marzo de 2020 para compartir muestras de malware con la comunidad de forma gratuita. Forma familia con URLhaus, para URLs maliciosas, y ThreatFox, para IOCs. La familia la completan YARAify, para escanear ficheros con reglas YARA, y Feodo Tracker, para servidores de mando de botnets.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Cada muestra se identifica por su hash y lleva etiquetas de familia, firma, origen y resultados de escaneo YARA. Se busca por hash con <code>sha256:</code> seguido del valor, por etiqueta, por firma o por regla YARA, y todo está disponible por API, que ahora exige una Auth-Key gratuita del portal de autenticación de abuse.ch. Las muestras se descargan comprimidas en ZIP con la contraseña infected para que nadie las ejecute por error.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Ejemplo ilustrativo. Un hash con pocas detecciones en VirusTotal aparece en MalwareBazaar etiquetado como una familia de infostealer conocida, con la regla YARA que lo identifica. Esa regla se añade al EDR para cazar variantes en toda la red.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es fuente para enriquecer hashes y conseguir reglas YARA. Buscar primero el hash es mejor que subir la muestra, porque una subida es pública y avisa al atacante de que lo has encontrado. Para cazar, la API permite pedir las muestras recientes de una familia o etiqueta y sacar su lista de hashes para buscarlos en Sysmon 1 y 15 o en la telemetría del EDR, y las reglas YARA públicas de cada muestra se pueden pasar por los equipos con YARA o THOR Lite. Un acierto por hash confirma la misma muestra y uno por YARA apunta a una variante, y en ambos casos hay que seguir por el comportamiento, la persistencia y las conexiones del equipo.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Descarga muestras solo en una máquina de análisis aislada y sin red. Manejar malware fuera de un entorno controlado puede infectar tu equipo y, si se propaga, tener consecuencias legales.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Simular desde K la descarga y la persistencia típicas de un loader contra W, y usar MalwareBazaar para comparar tus huellas con las de una familia real sin ejecutar malware.</p><p><strong>Qué hace el atacante.</strong> Un loader baja su carga desde un servidor del atacante con herramientas del propio sistema (T1105) y la deja persistente en una clave Run (T1547.001). En W quedan Sysmon 1 con la descarga, 3 con la conexión, 11 con el fichero y 13 con la clave. MalwareBazaar no es un ataque, guarda muestras reales con sus etiquetas y reglas YARA para que los defensores las estudien.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K sirve por HTTP el fichero de prueba EICAR, que no hace nada pero todos los antivirus reconocen.</span></li><li><span>Desde K, por WinRM con Invoke-AtomicRedTeam, lanza en W la prueba de Atomic Red Team de T1105 con la URL apuntando a K y después la de T1547.001.</span></li><li><span>En W revisa con Hayabusa los Sysmon 1, 3, 11 y 13 y anota el hash del fichero descargado.</span></li><li><span>En MalwareBazaar busca una familia de este dossier que use esas dos técnicas y apunta el hash, la firma y las reglas YARA de una muestra.</span></li><li><span>Sigue los enlaces a los informes de sandbox de esa muestra y compara su árbol de procesos y su persistencia con lo que dejó tu prueba en W.</span></li><li><span>Busca tu hash y el de la muestra en MalwareBazaar y en VirusTotal. No descargues la muestra salvo dentro de una VM aislada y sin red.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En W la cadena Sysmon 1, 3, 11 y 13 de tu prueba, y una nota que relaciona esas huellas con el hash, la familia y las reglas YARA de la muestra real.</p><p><strong>Cómo limpiar.</strong> Lanza la limpieza de las pruebas de Atomic Red Team, comprueba que la clave Run ha desaparecido y para el servidor web de K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La web de MalwareBazaar y su API bastan.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://bazaar.abuse.ch/about/" target="_blank" rel="noopener">abuse.ch, MalwareBazaar</a></li>
                <li><a href="https://www.securityweek.com/abusech-launches-free-malware-repository/" target="_blank" rel="noopener">SecurityWeek, lanzamiento de MalwareBazaar</a></li>
                <li><a href="https://abuse.ch/blog/community-first/" target="_blank" rel="noopener">abuse.ch, Community First y nueva autenticación</a></li>
                <li><a href="https://bazaar.abuse.ch/api/" target="_blank" rel="noopener">MalwareBazaar, documentación de la API</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-hybridanalysis" data-price="free" data-cat="forense" data-added="2026-10-23" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">Hybrid Analysis</p>
              <p class="case-summary">Sandbox gratuito de CrowdStrike que ejecuta una muestra y devuelve su comportamiento mapeado con ATT&CK.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-DA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Servicio de análisis de malware gratuito creado por Payload Security, que CrowdStrike compró en 2017. Funciona con su motor Falcon Sandbox y ofrece informes públicos de las muestras enviadas por la comunidad. Además de la sandbox, cada informe recoge el veredicto de varios motores antivirus y del análisis estático con machine learning de CrowdStrike.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Ejecuta la muestra en una máquina virtual instrumentada y registra los procesos creados, los cambios en el registro y en archivos y el tráfico de red. El informe trae una puntuación de amenaza, los indicadores de comportamiento, un mapa de calor de ATT&CK y los archivos e IPs relacionados.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Ejemplo ilustrativo. Un adjunto sospechoso de un phishing se busca por hash y aparece un informe anterior donde el documento lanza PowerShell, descarga un segundo ejecutable y crea persistencia en una clave Run. Con eso el L1 tiene los IOCs para buscar en el SIEM sin ejecutar nada.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Útil para confirmar la intención de una muestra y extraer IOCs de red y de persistencia. Recuerda sus límites. El malware puede detectar la máquina virtual y quedarse quieto, el análisis dura pocos minutos, puede no ver el contenido del tráfico TLS y se le escapan las acciones que solo ocurren tras un reinicio o tras horas de espera. En hunting lo útil del informe son los comportamientos, porque el hash cambia en cada variante. Cada indicador de comportamiento se traduce en una búsqueda, por ejemplo un proceso de Office que lanza PowerShell en Sysmon 1 (T1566.001 y T1059.001), una clave Run nueva en Sysmon 13 (T1547.001) o consultas DNS a dominios recién vistos en Sysmon 22.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Lo que se sube es público. Nunca subas documentos de la empresa o de clientes, porque cualquiera podría leerlos. Busca primero por hash y sube solo cuando estés seguro de que no hay información sensible.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Reproducir desde K contra W la cadena típica de un adjunto malicioso con pruebas de Atomic Red Team y compararla con el informe de Hybrid Analysis de una muestra real.</p><p><strong>Qué hace el atacante.</strong> En una campaña de phishing el adjunto lanza PowerShell (T1059.001), descarga un segundo fichero (T1105) y se hace persistente con una tarea programada (T1053.005). En el equipo quedan un árbol de procesos anómalo, los Sysmon 1, 3 y 11 y el evento 4698 de la tarea. Hybrid Analysis no es un ataque, ejecuta muestras reales en una VM y registra esa misma cadena.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Busca en Hybrid Analysis un informe público de una familia de este dossier que use PowerShell y persistencia, y apunta su árbol de procesos y su mapa de ATT&amp;CK.</span></li><li><span>Desde K, por WinRM con Invoke-AtomicRedTeam, lanza en W las pruebas de Atomic Red Team de T1059.001, de T1105 con la URL apuntando a un servidor HTTP de K y de T1053.005.</span></li><li><span>En W revisa con Hayabusa los Sysmon 1, 3 y 11 y el evento 4698, y dibuja el árbol de procesos.</span></li><li><span>Compara tu árbol con el del informe y anota qué comportamientos coinciden y cuáles no has reproducido.</span></li><li><span>Escribe dos búsquedas para Sysmon basadas en comportamiento y no en hash, y comprueba que encuentran tu prueba.</span></li><li><span>Compara con el informe de la misma muestra en ANY.RUN si existe.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En W la cadena PowerShell, conexión a K, fichero nuevo y tarea programada, y tus dos búsquedas devolviendo esos eventos.</p><p><strong>Cómo limpiar.</strong> Lanza la limpieza de las pruebas de Atomic Red Team y para el servidor web de K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La web de Hybrid Analysis con cuenta gratuita.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.hybrid-analysis.com/" target="_blank" rel="noopener">Hybrid Analysis, sitio oficial</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-anyrun" data-price="freemium" data-cat="forense" data-added="2026-10-23" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">ANY.RUN</p>
              <p class="case-summary">Sandbox interactivo en el que puedes tocar la máquina mientras el malware se ejecuta, viendo su comportamiento en directo.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span><span class="tag tag-attck">D3-DA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Sandbox de análisis de malware abierto al público en 2017. Su diferencia con otros es que es interactivo. El analista ve el escritorio de la máquina virtual y puede hacer clic, abrir documentos o habilitar macros mientras la muestra corre.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Muestra en tiempo real el árbol de procesos, las conexiones y peticiones HTTP y DNS, los archivos creados, las alertas de Suricata sobre el tráfico y la matriz de ATT&CK con las técnicas observadas. Admite máquinas Windows, Linux y Android. Los análisis públicos alimentan su servicio Threat Intelligence Lookup, que permite buscar por hash, dominio, IP o regla de Suricata en las sesiones de toda la comunidad.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Ejemplo ilustrativo. Un documento malicioso solo se activa si el usuario pulsa Habilitar contenido. En un sandbox automático no hace nada, pero en ANY.RUN el analista pulsa el botón, ve cómo arranca la cadena de descarga y obtiene el dominio del C2 desde la pestaña de red. Desde que Microsoft empezó en 2022 a bloquear por defecto las macros de ficheros descargados de internet, muchas campañas pasaron a LNK, ISO, OneNote o HTML smuggling, y en todas el analista sigue teniendo que hacer el clic que espera la cadena.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Ideal para muestras que esperan interacción humana y engañan a los sandboxes automáticos. Lo que sale, procesos, dominios e IPs, pasa a ser IOC y regla de detección. Hipótesis tipo para trasladar a tu red, un proceso de Office, un visor de PDF o explorer.exe al abrir un LNK que lanza cmd, PowerShell, mshta o rundll32 (Sysmon 1), seguido de una conexión saliente de ese hijo (Sysmon 3) y de un fichero nuevo en AppData o Temp (Sysmon 11). Las alertas de Suricata del informe se pueden reutilizar en tu IDS.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>En el plan gratuito los análisis son públicos, así que se aplican las mismas precauciones que con cualquier sandbox online. Nada de documentos internos, y consulta primero por hash. Y nunca visites desde tu equipo las IPs o URLs que salgan en un informe.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Reproducir desde K contra W una cadena de ejecución con binarios del sistema y comparar su árbol de procesos con el de un análisis público de ANY.RUN.</p><p><strong>Qué hace el atacante.</strong> Muchas campañas necesitan que la víctima abra un LNK o un adjunto, y a partir de ahí lanzan un binario del sistema como mshta (T1204.002 y T1218.005), descargan la siguiente fase y se hacen persistentes (T1547.001). La huella es un árbol de procesos con un padre inesperado, conexiones salientes y ficheros y claves nuevos. ANY.RUN no es un ataque, deja al analista hacer ese clic en una VM y ver la cadena en directo.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Busca en los análisis públicos de ANY.RUN una familia de este dossier que llegue por LNK o por adjunto y apunta el proceso inicial, la persistencia y el dominio de mando.</span></li><li><span>Desde K, por WinRM con Invoke-AtomicRedTeam, lanza en W las pruebas de Atomic Red Team de T1218.005, que ejecuta un HTA con mshta, y de T1547.001.</span></li><li><span>En W revisa con Hayabusa los Sysmon 1, 3, 11 y 13 y reconstruye el árbol de procesos con su padre.</span></li><li><span>Compara tu árbol con el del análisis público y fíjate en qué proceso padre delata la ejecución en cada caso.</span></li><li><span>Revisa la matriz de ATT&amp;CK y las alertas de Suricata del análisis, y escribe cómo cazarías dos de esas acciones con Sysmon en tu red.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En W un mshta.exe con su proceso hijo y una clave Run nueva, y una tabla que relaciona cada indicador del análisis público con el evento de Sysmon que lo delataría.</p><p><strong>Cómo limpiar.</strong> Lanza la limpieza de las pruebas de Atomic Red Team y comprueba que la clave Run ha desaparecido.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web de ANY.RUN con su plan gratuito.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://any.run/" target="_blank" rel="noopener">ANY.RUN, sitio oficial</a></li>
                <li><a href="https://www.bleepingcomputer.com/news/security/anyrun-an-interactive-malware-analysis-tool-is-now-open-to-the-public/" target="_blank" rel="noopener">BleepingComputer, ANY.RUN se abre al público</a></li>
                <li><a href="https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked" target="_blank" rel="noopener">Microsoft, bloqueo de macros de internet</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-cobaltstrike" data-price="paid" data-cat="dual" data-added="2026-10-13" data-year="2012">
          <summary>
            <span class="case-year mono">2012</span>
            <div class="case-head-main">
              <p class="case-name">Cobalt Strike</p>
              <p class="case-summary">La herramienta de red team que se convirtió en el framework de post-explotación más usado por ransomware y APTs de verdad.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-paid">De pago</span>
                <span class="tag tag-attck">S0154</span><span class="tag tag-attck">T1071.001</span><span class="tag tag-attck">T1055</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Plataforma comercial de simulación de adversarios creada en 2012 por Raphael Mudge (Strategic Cyber LLC), comprada por HelpSystems en 2020 y hoy de Fortra, el nombre que adoptó HelpSystems en 2022, pensada originalmente para que equipos de red team emulasen una intrusión completa contra sus propios clientes. Catalogada por MITRE ATT&CK como software <strong>S0154</strong>. Su licencia legítima cuesta miles de dólares al año — lo que no impidió que versiones crackeadas o filtradas se convirtieran, con diferencia, en la herramienta de post-explotación más usada por grupos de ransomware y APT reales desde mediados de la década de 2010.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Arquitectura cliente-servidor: un <strong>Team Server</strong> actúa de C2 y lo opera un consultor (o un atacante) desde un cliente Java; el payload que corre en la víctima se llama <strong>Beacon</strong>, un implante ligero que se comunica con el Team Server por HTTP/HTTPS, DNS o SMB (para moverse entre hosts de la misma red sin salir a internet), con <em>jitter</em> configurable para que el tráfico no tenga un patrón regular detectable. Los "Malleable C2 profiles" permiten disfrazar ese tráfico para que parezca navegación normal hacia servicios legítimos (Amazon, Office 365, Slack), dificultando la detección por firma de red. Incluye post-explotación completa (inyección de procesos, pivoting, captura de credenciales, keylogging) y se integra habitualmente con Mimikatz para el robo de credenciales en memoria.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Prácticamente omnipresente en la cadena TrickBot/Emotet→Cobalt Strike→Ryuk/Conti descrita en las entradas de <strong>TrickBot</strong> y <strong>Ryuk</strong> de este dossier; ese abuso masivo ha motivado varias acciones coordinadas contra las copias crackeadas, Google Cloud publicó firmas YARA para detectarlas en 2022, Fortra, Microsoft y Health-ISAC obtuvieron en 2023 una orden judicial en el distrito este de Nueva York para tumbar su infraestructura, la NCA británica coordinó en julio de 2024 la Operation Morpheus, que señaló 690 IP en 27 países y logró retirar 593, y Fortra informó en marzo de 2025 de que las copias no autorizadas en circulación habían caído un 80 por ciento en dos años. Un caso documentado al detalle es la intrusión de BlackSuit que The DFIR Report publicó en agosto de 2024, un Beacon en el equipo inicial, SharpHound ejecutado en memoria desde el propio Beacon, Kerberoasting con Rubeus, movimiento lateral con psexec_psh y beacons SMB sobre la pipe WkSvcPipeMgr_JORW2e, inyección en mstsc.exe con acceso a LSASS (Sysmon 10 con máscara 0x1010) y el ransomware desplegado unas 328 horas después del primer Beacon.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Huellas de red en los Malleable C2 profiles por defecto (muchos atacantes no los personalizan); beacons con jitter/sleep muy regular bajo análisis estadístico de tráfico; inyección de Beacon en procesos legítimos (detectable por EDR vía anomalías de memoria, no solo firma); reglas Sigma/YARA públicas para patrones de configuración conocidos de Cobalt Strike crackeado. Hipótesis de caza concretas, rundll32.exe u otro proceso de sacrificio (spawnto) sin argumentos en la línea de comandos y con conexiones de red (Sysmon 1 y 3), named pipes con patrones por defecto como MSSE-*-server, postex_* o status_* (Sysmon 17 y 18), servicios con nombre aleatorio creados en remoto que lanzan PowerShell codificado (System 7045 y Security 4697), accesos a LSASS desde procesos que no son de seguridad (Sysmon 10) y logons 4624 de tipo 9 con proceso seclogo propios de pass-the-hash. En red, la huella JARM y el certificado por defecto del Team Server permiten además rastrear servidores C2 expuestos en buscadores como Shodan.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>EDR con detección de comportamiento (inyección de procesos, llamadas a APIs de Windows poco habituales) en vez de depender solo de firmas; bloqueo de ejecutables Java no firmados/no esperados en endpoints; threat hunting activo sobre tráfico saliente con patrones de beaconing, no solo IOCs estáticos ya conocidos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> lanzar desde K contra W el movimiento lateral y las named pipes que deja un Beacon de Cobalt Strike con Impacket y Atomic Red Team, comprobar cómo los registra Sysmon y reconocer después las mismas señales en logs y tráfico grabados de intrusiones reales</p><p><strong>Qué hace el atacante.</strong> Un servidor de equipo controla implantes llamados Beacon que contactan cada cierto tiempo por HTTP, HTTPS, DNS o SMB. Lo usan pentesters y muchos grupos criminales. Deja pipes con nombres conocidos, conexiones periódicas e inyección en otros procesos.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Cobalt Strike exige licencia, así que no se instala; desde K entra en W con una credencial de administrador de laboratorio usando la ejecución remota por SMB de <code>Impacket</code>, el mismo patrón de servicio remoto que usa un Beacon con psexec.</span></li><li><span>Desde esa sesión ejecuta en W las pruebas de T1559 de <code>Atomic Red Team</code> que crean las named pipes por defecto de Cobalt Strike (Artifact Kit, psexec_psh, postex_ssh y post-explotación).</span></li><li><span>En W pasa los EVTX por Hayabusa y localiza los Sysmon 17 y 18 con esas pipes, el 7045 del servicio que dejó Impacket y el 4624 de tipo 3 desde la IP de K.</span></li><li><span>Descarga de EVTX-ATTACK-SAMPLES los logs de Cobalt Strike y comprueba que las mismas reglas saltan sobre una intrusión grabada.</span></li><li><span>Descarga un PCAP de Malware-Traffic-Analysis con tráfico de Cobalt Strike y míralo con Zeek y RITA para ver el beaconing periódico.</span></li><li><span>Apunta las tres señales más fiables.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 17 y 18 con las pipes de nombres conocidos que lanzaste desde K, el servicio de Impacket en el 7045 y, en el PCAP, conexiones periódicas a un mismo servidor que RITA puntúa como beacon.</p><p><strong>Cómo limpiar.</strong> Ejecuta la limpieza de las pruebas de Atomic, borra el servicio residual si queda y borra los logs y el PCAP.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> The DFIR Report y los retos de Blue Team Labs Online sobre Cobalt Strike.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/software/S0154/" target="_blank" rel="noopener">MITRE ATT&CK — S0154 Cobalt Strike</a></li>
                <li><a href="https://therecord.media/malicious-cobalt-strike-use-down" target="_blank" rel="noopener">The Record — Malicious Cobalt Strike use down 80% after crackdown, Fortra says</a></li>
                <li><a href="https://thedfirreport.com/2024/08/26/blacksuit-ransomware/" target="_blank" rel="noopener">The DFIR Report — BlackSuit Ransomware</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-sliver" data-price="free" data-cat="dual" data-added="2026-10-13" data-year="2019">
          <summary>
            <span class="case-year mono">2019</span>
            <div class="case-head-main">
              <p class="case-name">Sliver</p>
              <p class="case-summary">El framework C2 open source en Go que se convirtió en la alternativa gratuita a Cobalt Strike, tanto para red teams legítimos como para atacantes reales.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">S0633</span><span class="tag tag-attck">T1071.001</span><span class="tag tag-attck">T1573</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Framework de Command & Control de código abierto desarrollado por BishopFox, pensado como alternativa gratuita y extensible a Cobalt Strike para ejercicios de red team. Catalogado por MITRE ATT&CK como software <strong>S0633</strong>. Al ser gratuito, sin licencia que rastrear y con código fuente disponible para modificar, se ha vuelto atractivo también para atacantes reales que buscan evitar las firmas ya muy conocidas de Cobalt Strike.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Escrito en Go, lo que facilita compilar implantes multiplataforma (Windows, Linux, macOS) desde un mismo código base. Soporta múltiples canales C2 simultáneos (mTLS, HTTP/S, DNS, named pipes/mesh) con fallback automático entre ellos si uno deja de responder. Genera implantes "stageless" o por etapas, y soporta extensiones de terceros (BOFs — Beacon Object Files, compatibles con el mismo formato que usa Cobalt Strike) para añadir capacidades de post-explotación sin recompilar el implante completo.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Documentado en campañas reales de varios grupos APT y de ransomware desde 2022 como sustituto directo de Cobalt Strike, precisamente para evitar las reglas de detección ya maduras contra este último — el mismo patrón de fondo que llevó a Cobalt Strike a popularizarse diez años antes. Microsoft documentó en agosto de 2022 su adopción por actores estatales y por grupos de ransomware como DEV-0237, y The DFIR Report publicó en septiembre de 2024 una intrusión completa en la que un falso instalador de Advanced IP Scanner promocionado con anuncios de Google cargó Nitrogen, que soltó un beacon de Sliver con C2 en el puerto 8443 y certificados inválidos, seguido de Cobalt Strike, BloodHound, Impacket wmiexec, copia de datos con Restic y BlackCat unas 156 horas después del acceso inicial.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Firmas de red y de memoria específicas de Sliver ya cubiertas por EDR/IDS modernos (Elastic, SentinelOne y otros publican reglas dedicadas); tráfico mTLS saliente hacia infraestructura no corporativa en puertos atípicos; generación de implantes Go con cadenas de certificado autofirmadas características. Hipótesis de caza en el endpoint, binarios Go grandes y sin firma recién escritos en disco (Sysmon 11), procesos de sacrificio como notepad.exe que cargan clr.dll (Sysmon 7) o abren conexiones de red (Sysmon 3) tras un execute-assembly, y tareas programadas o cambios en Winlogon Userinit como persistencia (Security 4698 y Sysmon 13), como en la intrusión de Nitrogen; en red, sesiones TLS largas hacia puertos no estándar como 8443 u 8888 (mTLS por defecto) con certificados autofirmados o inválidos.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Igual que con Cobalt Strike — foco en detección de comportamiento (inyección de memoria, persistencia, movimiento lateral) en vez de depender solo de firmas de una herramienta concreta, porque la siguiente alternativa gratuita a evitar la detección llegará pronto.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> montar en K un servidor de Sliver, ejecutar su implante en W y cazar después en W y en la red las huellas que deja, el mismo C2 que The DFIR Report vio en la intrusión de Nitrogen</p><p><strong>Qué hace el atacante.</strong> Genera implantes para varios sistemas que hablan con el servidor por mTLS, HTTPS, DNS o pipes, con cambio automático si un canal falla. Deja conexiones periódicas, certificados autofirmados y consultas DNS largas si usa ese canal.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K instala <code>Sliver</code> desde el repositorio oficial de BishopFox y levanta un listener HTTPS o mTLS dentro de labnet.</span></li><li><span>Genera un implante para Windows, llévalo a W, que en tu laboratorio ya tiene Defender desactivado, y ejecútalo como lo haría el usuario que cae en un instalador falso.</span></li><li><span>Desde K lanza en la sesión unos pocos comandos de descubrimiento como los de la intrusión de Nitrogen (usuario, grupos de dominio, confianzas) y crea una tarea programada de persistencia.</span></li><li><span>Captura el tráfico en K con <code>tcpdump</code>, procésalo con Zeek y pásalo por RITA, y revisa en <code>ssl.log</code> el certificado autofirmado y la huella JA3.</span></li><li><span>En W revisa con Hayabusa los Sysmon 1, 3, 7 y 11 del implante y el 4698 de la tarea programada.</span></li><li><span>Compara lo visto con los indicadores públicos de Sliver de Microsoft o de NCSC.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> RITA marca la conexión periódica hacia K, <code>ssl.log</code> muestra un certificado sin CA conocida y en W aparecen el binario Go en Sysmon 11, su conexión en Sysmon 3, los comandos de descubrimiento como procesos hijos en Sysmon 1 y la tarea en el 4698.</p><p><strong>Cómo limpiar.</strong> Cierra la sesión, borra el implante y la tarea de W, para el servidor de Sliver en K y vuelve W a su instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los PCAP de Malware-Traffic-Analysis con tráfico de Sliver, y el informe de The DFIR Report sobre Nitrogen.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/software/S0633/" target="_blank" rel="noopener">MITRE ATT&CK — S0633 Sliver</a></li>
                <li><a href="https://www.microsoft.com/en-us/security/blog/2022/08/24/looking-for-the-sliver-lining-hunting-for-emerging-command-and-control-frameworks/" target="_blank" rel="noopener">Microsoft — Looking for the Sliver lining, hunting for emerging command-and-control frameworks</a></li>
                <li><a href="https://thedfirreport.com/2024/09/30/nitrogen-campaign-drops-sliver-and-ends-with-blackcat-ransomware/" target="_blank" rel="noopener">The DFIR Report — Nitrogen Campaign Drops Sliver and Ends With BlackCat Ransomware</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-bloodhound" data-price="freemium" data-cat="dual" data-added="2026-10-13" data-year="2016">
          <summary>
            <span class="case-year mono">2016</span>
            <div class="case-head-main">
              <p class="case-name">BloodHound</p>
              <p class="case-summary">Convierte los permisos de Active Directory en un grafo y encuentra, en segundos, el camino más corto hasta Domain Admin.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">S0521</span>
                <span class="tag tag-attck">T1482</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta de reconocimiento de Active Directory que revela relaciones de permisos ocultas entre usuarios, grupos, equipos y sesiones, catalogada por MITRE ATT&CK como <strong>S0521</strong>. Su propósito original (y su uso principal hoy en día en equipos defensivos) es auditoría — mostrar a un administrador de AD rutas de escalada de privilegios que nadie diseñó a propósito, pero que existen igualmente por acumulación de permisos mal configurados. Los mismos grafos son oro puro para un atacante que ya tiene un punto de apoyo en la red. La crearon en 2016 Andy Robbins, Rohan Vazarkar y Will Schroeder, que la presentaron en DEF CON 24, y hoy la mantiene SpecterOps en dos versiones, BloodHound Community Edition, gratuita, y BloodHound Enterprise, de pago.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Un recolector (<em>SharpHound</em>, el más común) enumera el dominio vía LDAP y SMB recopilando usuarios, grupos, permisos ACL, sesiones activas y relaciones de confianza (T1482 — Domain Trust Discovery), y vuelca todo en una base de datos de grafo (Neo4j). La interfaz de BloodHound consulta ese grafo con Cypher para responder visualmente a preguntas como "¿qué camino de permisos conecta mi usuario comprometido con Domain Admin?" — rutas que combinan membresías de grupo anidadas, permisos delegados y sesiones de administradores en máquinas concretas, invisibles mirando los permisos uno a uno pero obvias una vez dibujadas como grafo.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Parte estándar del manual de casi cualquier operador de ransomware con acceso a un entorno Windows corporativo desde al menos 2018 — es la herramienta que convierte "tengo un usuario estándar comprometido" en "sé exactamente qué tres saltos me llevan a controlar todo el dominio", acortando drásticamente el tiempo de reconocimiento manual que antes llevaba días. Dos intrusiones documentadas por The DFIR Report en 2024 lo muestran con detalle, en la de BlackSuit SharpHound se ejecutó en memoria desde un Beacon de Cobalt Strike y se repitió hasta cuatro veces, una de ellas en un controlador de dominio, y en la de Nitrogen la tabla MFT conservó la huella de una recolección de BloodHound antes del despliegue de BlackCat.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Consultas LDAP masivas y atípicas (enumeración de todos los objetos del dominio) desde un host de usuario estándar que normalmente no hace ese tipo de peticiones; ejecución de SharpHound.exe/.ps1 o de sus variantes ofuscadas; picos de tráfico SMB hacia múltiples hosts en poco tiempo desde un mismo origen (sesión enumeration). Event IDs concretos, Security 4799 en los equipos miembros cuando el recolector enumera grupos locales como Administradores, Security 5145 con accesos a las pipes samr, srvsvc y lsarpc sobre IPC$ desde un mismo origen hacia muchos equipos, Security 4662 en los controladores si la auditoría de acceso a objetos de AD está activa, Event ID 1644 del registro Directory Service para consultas LDAP costosas una vez activado su diagnóstico, y Sysmon 3 con conexiones a los puertos 389, 636 y 445 de decenas de equipos en pocos minutos. Microsoft Defender for Identity tiene alertas específicas de reconocimiento por LDAP y de enumeración de sesiones SMB.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Usar BloodHound tú mismo, en modo defensivo, para encontrar y cerrar esas mismas rutas antes de que lo haga un atacante (reducir grupos anidados innecesarios, limitar sesiones de administradores de dominio en equipos de usuario); Tiered Administration Model de Microsoft para que ninguna cuenta de bajo privilegio tenga nunca un camino de permisos hasta Domain Admin; auditoría periódica de ACLs delegadas. Restringir quién puede consultar en remoto la SAM (la política Network access, Restrict clients allowed to make remote calls to SAM) y la enumeración de sesiones con NetCease reduce lo que obtiene el recolector desde una cuenta normal.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> recoger desde K, con un usuario normal del dominio de laboratorio, el grafo de permisos que usa un operador de ransomware, encontrar el camino a Domain Admins, ver en el controlador y en W las huellas de la recolección y cerrar después ese camino</p><p><strong>Qué hace el atacante.</strong> Recoge por LDAP y SMB usuarios, grupos, permisos y sesiones, y calcula el camino más corto hasta administrador de dominio. El atacante lo usa para saber a quién atacar después. Deja muchas consultas LDAP y conexiones SMB desde un equipo en poco tiempo.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h 30 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Crea un Windows Server de evaluación como controlador de dominio y une W, o usa un GOAD pequeño.</span></li><li><span>Crea a propósito un permiso peligroso, como un usuario normal con derecho a cambiar la contraseña de un administrador.</span></li><li><span>Activa en el controlador y en W la auditoría de pertenencia a grupos, de recursos compartidos detallada y de acceso a objetos de AD para que la recolección deje rastro.</span></li><li><span>Desde K, con las credenciales del usuario normal, lanza la recolección con el recolector en Python de <code>BloodHound</code> (BloodHound.py) o con <code>SharpHound</code> desde W, e importa los datos en BloodHound Community Edition levantado con Docker en K.</span></li><li><span>Busca el camino más corto a Domain Admins y localiza tu permiso peligroso.</span></li><li><span>En el controlador y en W revisa con Hayabusa los 4799, los 5145 con samr y srvsvc, los 4662 y los Sysmon 3 hacia 389 y 445 con origen en K.</span></li><li><span>Quita el permiso, recoge de nuevo y comprueba que el camino desaparece.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Un grafo con el camino desde el usuario normal hasta Domain Admins, la ráfaga de 4799 y 5145 con origen en K en los registros y, tras corregir, el grafo sin ese camino.</p><p><strong>Cómo limpiar.</strong> Borra los datos de BloodHound y vuelve a la instantánea del controlador.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los módulos gratuitos de Active Directory de HTB Academy.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/software/S0521/" target="_blank" rel="noopener">MITRE ATT&CK — S0521 BloodHound</a></li>
                <li><a href="https://specterops.io/blog/2021/06/08/bloodhound-versus-ransomware-a-defenders-guide/" target="_blank" rel="noopener">SpecterOps — BloodHound versus Ransomware, a defender's guide</a></li>
                <li><a href="https://thedfirreport.com/2024/08/26/blacksuit-ransomware/" target="_blank" rel="noopener">The DFIR Report — BlackSuit Ransomware</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-velociraptor" data-price="free" data-cat="forense" data-added="2026-10-13" data-year="2019">
          <summary>
            <span class="case-year mono">2019</span>
            <div class="case-head-main">
              <p class="case-name">Velociraptor</p>
              <p class="case-summary">La herramienta defensiva de DFIR a escala que permite hacer forense y threat hunting sobre miles de endpoints a la vez, con consultas en vivo.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-PA</span><span class="tag tag-attck">D3-FA</span><span class="tag tag-attck">T1219</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Plataforma open source de forense digital y respuesta a incidentes (DFIR) y threat hunting a escala, creada por Mike Cohen (Velocidex) y mantenida por Rapid7 desde que compró Velocidex en 2021, sin dejar de ser open source. Pensada explícitamente para el lado defensivo, aunque desde 2025 está documentado que algunos atacantes la instalan como herramienta de acceso remoto (ver Ejemplo real), y adoptada por equipos de respuesta a incidentes e investigadores de amenazas en todo el mundo por su capacidad de consultar miles de endpoints simultáneamente en minutos, en vez de tener que triar equipo por equipo.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Arquitectura cliente-servidor con agentes ligeros desplegados en cada endpoint, que ejecutan consultas escritas en <strong>VQL</strong> (Velociraptor Query Language, inspirado en SQL/OSQuery) contra el estado en vivo del sistema — procesos en ejecución, claves de registro, artefactos del sistema de archivos, memoria. Incluye una librería de "artifacts" predefinidos (consultas VQL reutilizables) para IOCs y técnicas de ATT&CK concretas, y permite recolectar evidencia forense (triage completo, volcados de memoria) de un endpoint remoto sin necesidad de desplazarse físicamente ni aislarlo de la red primero.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Uso habitual en respuesta a incidentes de ransomware a gran escala, donde un equipo de IR necesita confirmar en horas (no días) qué subconjunto de miles de endpoints corporativos está realmente comprometido, antes de decidir el alcance de la contención. La otra cara está documentada desde 2025. Sophos describió en agosto de 2025 una intrusión en la que el atacante instaló Velociraptor con msiexec desde un dominio de Cloudflare Workers y lo usó para descargar Visual Studio Code y abrir un túnel hacia su C2, y Cisco Talos atribuyó en octubre de 2025, con confianza moderada, a Storm-2603 el uso de la versión 0.73.4.0, vulnerable a CVE-2025-6264, como persistencia en ataques con Warlock, LockBit y Babuk, un agente que seguía arrancando incluso con el equipo aislado. Talos publicó como IOCs el C2 velo.qaubctgg.workers[.]dev y el blob stoaccinfoniqaveeambkp.blob.core.windows[.]net que alojaba el MSI.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>En el sentido clásico no es algo que se cace, es la propia herramienta de detección, aunque desde 2025 sí hay que cazar su uso no autorizado. La consideración de seguridad relevante es inversa: proteger el propio servidor Velociraptor y sus credenciales, porque un atacante que lo comprometa obtiene visibilidad y ejecución remota sobre toda la flota de endpoints que administra. Hipótesis de caza, un Velociraptor que no ha desplegado tu equipo, visible como instalación MSI con msiexec descargando desde dominios workers.dev o blob storage (Sysmon 1 y 3, Application 1033 y 11707 de MsiInstaller), un servicio nuevo de Velociraptor (System 7045), versiones antiguas como la 0.73.4.0, clientes que conectan a un servidor fuera de tu inventario y procesos hijos inesperados como code.exe con el subcomando tunnel.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Aislar y proteger la infraestructura de Velociraptor con el mismo nivel que un sistema de administración centralizada de alto privilegio (ver entrada de <strong>GPO/SCCM</strong> en el glosario); MFA y acceso restringido a la consola; auditoría de las propias consultas VQL ejecutadas, igual que se auditaría cualquier otra herramienta de administración con alcance masivo. Mantener la versión al día, llevar inventario de qué servidores Velociraptor son legítimos y bloquear con AppLocker o WDAC la instalación de agentes de IR o RMM no aprobados.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> atacar W desde K y dejar dos persistencias, cazarlas después en vivo con Velociraptor y comprobar también cómo se ve un Velociraptor instalado por un atacante, como en los casos de Storm-2603</p><p><strong>Qué hace el atacante.</strong> Velociraptor no es un ataque. Sirve para preguntar a todos los equipos a la vez qué procesos, tareas o persistencias tienen, que es donde se esconde un atacante. En esta práctica atacas primero. Tras entrar en un equipo el atacante deja tareas programadas y claves Run para volver, y desde 2025 algunos grupos instalan su propio Velociraptor como acceso remoto persistente, con huellas de msiexec, un servicio nuevo y un cliente que habla con un servidor ajeno.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, W y L</span><span>75 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L lanza el servidor de Velociraptor en modo autónomo, genera el instalador del cliente e instálalo en W.</span></li><li><span>Desde K entra en W con una credencial de administrador de laboratorio usando <code>Impacket</code> y lanza las pruebas de <code>Atomic Red Team</code> de T1053.005 (tarea programada) y T1547.001 (clave Run).</span></li><li><span>Desde la consola de L lanza los artefactos de tareas programadas y autoruns, como <code>Windows.System.TaskScheduler</code> y <code>Windows.Sys.StartupItems</code>, y localiza tus persistencias de prueba.</span></li><li><span>Simula el abuso instalando en W con msiexec un segundo cliente de Velociraptor que apunte a otro servidor montado en K, como hizo Storm-2603.</span></li><li><span>En W revisa con Hayabusa el Sysmon 1 de msiexec, el 7045 del nuevo servicio y los eventos de MsiInstaller, y con Velociraptor lista los servicios para encontrar el cliente que no apunta a tu servidor.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Tu tarea programada y tu clave Run en los resultados de los artefactos, y el segundo servicio de Velociraptor con su conexión hacia K, la pista que separa un agente legítimo de uno instalado por el atacante.</p><p><strong>Cómo limpiar.</strong> Ejecuta la limpieza de las pruebas de Atomic, desinstala los dos clientes de W y para los servidores de K y de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de DFIR de CyberDefenders con Velociraptor.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://docs.velociraptor.app/" target="_blank" rel="noopener">Velociraptor — Documentación oficial</a></li>
                <li><a href="https://blog.talosintelligence.com/velociraptor-leveraged-in-ransomware-attacks/" target="_blank" rel="noopener">Cisco Talos — Velociraptor leveraged in ransomware attacks</a></li>
                <li><a href="https://news.sophos.com/en-us/2025/08/26/velociraptor-incident-response-tool-abused-for-remote-access/" target="_blank" rel="noopener">Sophos — Velociraptor incident response tool abused for remote access</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-shodan" data-price="freemium" data-cat="osint" data-added="2026-10-13" data-year="2009">
          <summary>
            <span class="case-year mono">2009</span>
            <div class="case-head-main">
              <p class="case-name">Shodan</p>
              <p class="case-summary">El motor de búsqueda que indexa dispositivos conectados a internet en vez de páginas web — el mapa de superficie de ataque global.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1596</span><span class="tag tag-attck">T1596.005</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Motor de búsqueda creado por John Matherly que, en vez de indexar el contenido de páginas web, escanea continuamente internet y cataloga qué dispositivos están expuestos en cada IP — servidores, cámaras IP, routers, PLCs industriales, bases de datos mal configuradas — junto con su banner de servicio, versión de software y, a menudo, vulnerabilidades conocidas asociadas. Es tanto una herramienta imprescindible de reconocimiento ofensivo como la forma más rápida de que un defensor descubra qué tiene su propia organización expuesto sin saberlo.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Escaneo masivo y continuo de rangos de IP en busca de puertos abiertos y captura de los banners de servicio que cada uno devuelve (T1596 — Search Open Technical Databases), sin necesidad de autenticarse ni explotar nada — es información que el propio servicio ofrece voluntariamente al conectarse. Permite búsquedas estructuradas por producto, versión, país, organización o incluso certificado TLS, y mantiene filtros dedicados para sistemas ICS/SCADA expuestos a internet, uno de sus usos más citados en investigación de seguridad industrial.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Paso de reconocimiento habitual citado en innumerables informes de intrusión para localizar appliances VPN/Citrix vulnerables expuestos (ver <strong>Citrix</strong> en el glosario) o paneles de administración industrial sin autenticación — la fase previa, documentada una y otra vez, a ataques contra infraestructura OT/ICS como el caso de <strong>Poland CHP</strong> de este dossier.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Desde el lado defensivo no hay "detección" del uso de Shodan en sí (es un servicio público legítimo) — la práctica correcta es usarlo tú mismo de forma proactiva: buscar periódicamente tu propio rango de IPs y dominios para saber qué ve un atacante antes de que lo use él. Lo que sí se ve son sus escáneres, que se identifican por DNS inverso con nombres de host bajo shodan.io y aparecen en los logs de firewall y de servidor web como conexiones breves a muchos puertos, útil para saber cuándo ha catalogado un servicio nuevo. En threat hunting se usa también al revés, para pivotar sobre infraestructura del atacante buscando el mismo certificado TLS, huella JARM, hash de favicon o banner de un C2 conocido y encontrar otros servidores del mismo operador.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Reducir superficie de ataque expuesta a internet (nunca exponer paneles de administración, bases de datos o interfaces ICS/SCADA directamente); monitorización continua de "attack surface management" (ASM) que replique lo que vería Shodan sobre tu organización; alertas automáticas cuando aparece un activo nuevo e inesperado expuesto. Shodan Monitor puede avisar cuando aparece un puerto o servicio nuevo en los rangos propios registrados.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> hacer desde K contra L el mismo reconocimiento de banners que Shodan hace sobre internet, ver en L las huellas que deja y comprobar después en la web de Shodan qué expone tu propia IP pública</p><p><strong>Qué hace el atacante.</strong> En reconocimiento busca equipos con un banner o versión concreta para encontrar víctimas de un fallo recién publicado, sin tocar a nadie. Antes de atacar consulta Shodan para localizar servicios expuestos con versiones vulnerables o paneles sin autenticación sin tocar todavía a la víctima; quien sí deja huella es el escáner que recogió esos banners, con conexiones breves a muchos puertos desde un mismo origen.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>40 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker dos o tres servicios con banner visible, como un nginx antiguo y un servidor SSH, y activa el registro de <code>ufw</code>.</span></li><li><span>Desde K lanza con <code>nmap</code> una detección de versiones y banners contra L, el mismo dato que Shodan guarda de cada IP.</span></li><li><span>En L revisa en el log de ufw y en los de los servicios las conexiones breves a varios puertos desde la IP de K, la huella típica de un escáner.</span></li><li><span>Crea una cuenta gratuita en Shodan y busca la IP pública de tu casa o de un servidor tuyo, nunca de terceros, y compara puertos, banners y versiones con lo que obtuviste en el laboratorio.</span></li><li><span>Busca un producto de un caso de este dossier y mira cuántos hay expuestos en tu país, sin conectarte a ninguno.</span></li><li><span>Configura Shodan Monitor para tu IP si tu cuenta lo permite.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> La ficha de tu IP con los servicios que ve Shodan y, en L, las conexiones de K a varios puertos en pocos segundos registradas por ufw.</p><p><strong>Cómo limpiar.</strong> Para los contenedores de L y desactiva el registro de ufw si no lo usas; en Shodan no hay nada que limpiar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.shodan.io/" target="_blank" rel="noopener">Shodan — sitio oficial</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-pentagi" data-price="free" data-cat="ia" data-added="2026-10-13" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">PentAGI</p>
              <p class="case-summary">Framework open source que orquesta varios agentes de IA especializados para ejecutar un pentest completo con mínima intervención humana.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">OWASP LLM01</span><span class="tag tag-attck">T1595</span><span class="tag tag-attck">T1190</span><span class="tag tag-attck">OWASP LLM06</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Framework open source de pentesting autónomo desarrollado por VXControl, mencionado por Anthropic como uno de los frameworks públicos que "democratizan" el scaffolding ofensivo basado en IA, reduciendo la distancia entre un operador individual y una operación con recursos de un equipo completo (ver entradas de <strong>GTG-10007</strong> y <strong>GTG-50014</strong> en este dossier). Es software legítimo y disponible públicamente en GitHub, no malware — su riesgo viene de qué tan fácil hace reproducir tradecraft ofensivo avanzado.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Arquitectura multiagente con un orquestador que reparte el trabajo entre tres agentes especialistas, un <em>investigador</em> (recopila información y consulta fuentes de vulnerabilidades conocidas), un <em>desarrollador</em> (planifica la estrategia de ataque) y un <em>ejecutor</em> (corre comandos reales dentro de contenedores Docker aislados, con una imagen Kali Linux que incluye más de 20 herramientas preinstaladas como nmap, Metasploit y sqlmap). Organiza el trabajo en una jerarquía de flows → tasks → subtasks → actions, con memoria en tres capas (vectorial a largo plazo, contexto de trabajo e historial episódico) sobre PostgreSQL/pgvector, y comprime el historial antiguo mediante resumen en cadena para controlar el consumo de tokens en sesiones largas. Acepta credenciales de múltiples proveedores de IA (OpenAI, Anthropic, Gemini, AWS Bedrock, Ollama local, DeepSeek), lo que incluye la opción de ejecutarlo con modelos locales sin salir de un entorno aislado.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El propio informe de Anthropic sobre abuso de IA (sept. 2026, ver caso <strong>GTG-10007</strong>) señala frameworks de este tipo como el mecanismo que permite a un operador con pocos recursos (en ese caso, dos estudiantes universitarios) sostener una "fábrica" de reconocimiento y explotación casi continua contra decenas de organizaciones, una escala de operación antes reservada a equipos con más recursos.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Volumen y cadencia de peticiones muy por encima de lo humano contra múltiples objetivos no relacionados desde el mismo origen (el mismo patrón de detección que en los casos GTG de este dossier); tráfico saliente desde contenedores Docker ejecutando herramientas de pentesting conocidas (nmap, Metasploit, sqlmap) de forma sostenida y automatizada, no puntual. En los logs del servidor web víctima, User-Agent por defecto de nmap, sqlmap o Nikto, ráfagas de peticiones con cargas de inyección desde un mismo origen sin pausas humanas entre fases (reconocimiento, explotación y post-explotación encadenados en minutos) y respuestas a lo que devuelve la aplicación más rápidas de lo que leería una persona. Como el agente lee el contenido del objetivo, un defensor puede además sembrar señuelos con texto de instrucción (prompt injection, OWASP LLM01) en rutas que solo visitaría un agente y alertar cuando alguien los sigue.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Los fundamentos de siempre pesan más, no menos, frente a un adversario que puede escalar reconocimiento y explotación a la velocidad de una API en vez de a la de un humano — parcheo agresivo, reducción de superficie expuesta, segmentación; para proveedores de IA, clasificadores de patrones de uso ofensivo sostenido, en la línea de lo descrito en los casos GTG-1002 y GTG-20006. Si lo usa tu propio equipo, limitar su alcance de red y la agencia del agente (OWASP LLM06, Excessive Agency), con aprobación humana antes de cualquier acción destructiva.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> lanzar desde K un pentest autónomo con PentAGI contra Juice Shop en L, con el alcance cerrado por red, y ver en los logs de la víctima cómo se distingue un agente de IA de un humano</p><p><strong>Qué hace el atacante.</strong> Un orquestador reparte tareas entre agentes investigador, desarrollador y ejecutor, que buscan fallos, preparan pruebas y las lanzan con herramientas reales. Sin límites de alcance puede salirse del objetivo.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>90 min</span><span>16 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Lee la documentación de PentAGI, apunta qué hace cada agente y revisa en su docker-compose qué contenedores y permisos usa.</span></li><li><span>En L levanta OWASP <code>Juice Shop</code> con Docker como objetivo, detrás de un nginx con log de acceso.</span></li><li><span>En K despliega PentAGI con Docker y conéctalo a un modelo local con <code>Ollama</code>, o a una API con tu clave si permites solo esa salida.</span></li><li><span>Antes de lanzarlo, escribe en K una regla de <code>ufw</code> que solo permita a sus contenedores salir hacia Juice Shop, para que no pueda salirse del alcance.</span></li><li><span>Lanza un flujo que pida un pentest web de Juice Shop y sigue en su interfaz cómo se reparten las tareas entre agentes.</span></li><li><span>En L revisa el log de nginx, localiza los User-Agent de herramientas, las ráfagas de inyección y el ritmo entre fases, y escribe una regla que los marque.</span></li><li><span>Escribe una política corta de uso de agentes de pentesting.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Un diagrama de los agentes, una regla de red que limita el alcance y, en el log de nginx, la secuencia automática de escaneo e inyección a un ritmo que ningún humano sostiene.</p><p><strong>Cómo limpiar.</strong> Para y elimina los contenedores de PentAGI y de Juice Shop y quita la regla de ufw si no la necesitas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La documentación del proyecto en GitHub.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.helpnetsecurity.com/2026/04/22/pentagi-autonomous-ai-penetration-testing/" target="_blank" rel="noopener">Help Net Security — PentAGI, open-source autonomous AI penetration testing system</a></li>
                <li><a href="https://www-cdn.anthropic.com/e50be2e51e7695dc4b1366a37a245a597377d3b5/Anthropic-Detecting-and-countering-091026.pdf" target="_blank" rel="noopener">Anthropic — Detecting and countering misuse of AI (sept. 2026)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-mimikatz" data-price="free" data-cat="ofensiva" data-added="2026-10-14" data-year="2011">
          <summary>
            <span class="case-year mono">2011</span>
            <div class="case-head-main">
              <p class="case-name">Mimikatz</p>
              <p class="case-summary">La herramienta que saca contraseñas, hashes y tickets Kerberos de la memoria de Windows, presente en casi cualquier intrusión seria.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">S0002</span>
                <span class="tag tag-attck">T1003.001</span>
                <span class="tag tag-attck">T1003.006</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta open source creada por Benjamin Delpy como prueba de concepto sobre debilidades de autenticación en Windows, catalogada en MITRE ATT&CK como <strong>S0002</strong>. Hoy es el estándar de facto del robo de credenciales tras un compromiso inicial, tanto en pentesting como en ataques reales de ransomware y APT.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Con privilegios de administrador (<code>privilege::debug</code>) lee la memoria del proceso <strong>LSASS</strong>, donde Windows guarda material de autenticación de las sesiones activas, y extrae hashes NTLM, tickets Kerberos y, en configuraciones antiguas o mal endurecidas, contraseñas en claro (T1003.001 — LSASS Memory). Con ese material habilita pass-the-hash y pass-the-ticket, y con privilegios de dominio permite DCSync (pedir al controlador de dominio los hashes de cualquier cuenta como si fuera otro DC) y forjar Golden Tickets.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Pieza habitual de la cadena TrickBot → Cobalt Strike → Ryuk/Conti (ver esas entradas) y del caso <strong>NotPetya</strong>, que integró código derivado de Mimikatz para robar credenciales y propagarse lateralmente sin depender solo de EternalBlue. The DFIR Report lo documenta de forma recurrente como paso de robo de credenciales entre el acceso inicial y el ransomware, a menudo ejecutado desde el módulo integrado de Cobalt Strike en vez de copiado a disco.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza "un proceso que no es de seguridad está leyendo LSASS". Sysmon Event ID 10 (ProcessAccess) con <code>TargetImage</code> lsass.exe y máscaras de acceso como <code>0x1010</code> o <code>0x1410</code> desde procesos inusuales; DCSync visible como Event ID 4662 en el DC con los GUID de replicación de directorio solicitados por una cuenta que no es un controlador de dominio; cadenas y módulos característicos con reglas YARA públicas. En el 4662 del DCSync los GUID que delatan la petición son <code>1131f6aa-9c07-11d1-f79f-00c04fc2dcd2</code> (DS-Replication-Get-Changes) y <code>1131f6ad-9c07-11d1-f79f-00c04fc2dcd2</code> (DS-Replication-Get-Changes-All), y en red se ve como tráfico DRSUAPI (DRSGetNCChanges) desde una IP que no es de un controlador (T1003.006). Más hipótesis de caza, el pass-the-hash de <code>sekurlsa::pth</code> deja en el equipo de origen un 4624 de tipo 9 con proceso de inicio de sesión seclogo (T1550.002), un Golden Ticket suele dar 4769 sin 4768 previo de esa cuenta (T1558.001), y la carga del driver mimidrv.sys para saltarse la protección de LSA aparece como servicio nuevo en el 7045 y como Sysmon 6.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>LSA Protection (RunAsPPL) y Credential Guard para que LSASS no sea legible; regla ASR de Microsoft Defender que bloquea el robo de credenciales de LSASS; quitar el privilegio de depuración a quien no lo necesita; grupo Protected Users para cuentas privilegiadas; tiering de administración para que credenciales de Domain Admin nunca toquen equipos de usuario.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> lanzar desde K el robo de credenciales de LSASS y un DCSync contra el dominio de laboratorio, cazar después en W y en el controlador las huellas que dejan y comprobar cómo LSA Protection corta el volcado</p><p><strong>Qué hace el atacante.</strong> Con administrador local lee la memoria de LSASS para sacar hashes NTLM y tickets Kerberos de las sesiones abiertas, los reutiliza con pass-the-hash para llegar al controlador y, con privilegios de dominio, pide por DCSync los hashes de cualquier cuenta, incluida krbtgt. Deja un acceso a LSASS desde un proceso que no debería tocarlo, inicios de sesión con credenciales reutilizadas y una petición de replicación desde un equipo que no es un DC.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h 30 min</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Monta un controlador de dominio de evaluación con W unido al dominio, o un GOAD pequeño, e inicia sesión en W con una cuenta de administrador de dominio de laboratorio para que su material quede en LSASS.</span></li><li><span>Desde K, con una cuenta de administrador local de W, lleva <code>Mimikatz</code> a W por una sesión remota y vuelca las credenciales de LSASS.</span></li><li><span>Con el hash obtenido haz pass-the-hash desde K contra el controlador con <code>Impacket</code> y lanza un DCSync de la cuenta krbtgt con el módulo de Mimikatz o con <code>secretsdump.py</code>.</span></li><li><span>En W revisa con Hayabusa el Sysmon 10 sobre lsass.exe (proceso origen y GrantedAccess) y el Sysmon 1 de Mimikatz con su hash y su OriginalFileName.</span></li><li><span>En el controlador busca el 4662 con los GUID de replicación pedidos por una cuenta que no es de DC y los 4624 de tipo 3 que llegan desde la IP de K.</span></li><li><span>Activa en W la protección de LSA (RunAsPPL), reinicia, comprueba en el visor de eventos que LSASS arranca protegido y repite el volcado para ver cómo falla.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 10 con TargetImage lsass.exe y un GrantedAccess como 0x1010 o 0x1410 desde mimikatz.exe, un 4662 en el controlador con los GUID 1131f6aa y 1131f6ad pedidos por un usuario, y tras activar RunAsPPL el volcado fallido y el arranque de LSASS como proceso protegido.</p><p><strong>Cómo limpiar.</strong> Cambia dos veces la contraseña de krbtgt y la de las cuentas volcadas, borra Mimikatz de W y vuelve las máquinas a su instantánea. Puedes dejar activa la protección de LSA.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> EVTX-ATTACK-SAMPLES trae logs grabados de volcado de LSASS y de DCSync para pasarlos por Hayabusa, y la documentación de Microsoft sobre protección de LSA y Credential Guard explica la defensa.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/software/S0002/" target="_blank" rel="noopener">MITRE ATT&CK — S0002 Mimikatz</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1003/001/" target="_blank" rel="noopener">MITRE ATT&CK — T1003.001 LSASS Memory</a></li>
                <li><a href="https://github.com/gentilkiwi/mimikatz" target="_blank" rel="noopener">GitHub — gentilkiwi/mimikatz</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1003/006/" target="_blank" rel="noopener">MITRE ATT&CK — T1003.006 DCSync</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-impacket" data-price="free" data-cat="dual" data-added="2026-10-14" data-year="2003">
          <summary>
            <span class="case-year mono">2003</span>
            <div class="case-head-main">
              <p class="case-name">Impacket</p>
              <p class="case-summary">Librería en Python que habla los protocolos de Windows desde fuera, base de medio arsenal de movimiento lateral moderno.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">S0357</span>
                <span class="tag tag-attck">T1021.002</span>
                <span class="tag tag-attck">T1047</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Colección open source de clases en Python para construir y manipular protocolos de red (SMB, MSRPC, Kerberos, LDAP, NTLM), publicada originalmente por CORE Security en 2003 y mantenida hoy por Fortra. MITRE ATT&CK la cataloga como <strong>S0357</strong> y la vincula a grupos como APT41, Volt Typhoon, Sandworm o Storm-0501.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Sus scripts de ejemplo son herramientas completas. <code>psexec.py</code>, <code>smbexec.py</code>, <code>wmiexec.py</code> y <code>atexec.py</code> ejecutan comandos remotos por SMB, WMI o tareas programadas (T1021.002 — SMB/Windows Admin Shares); <code>secretsdump.py</code> extrae hashes del registro remoto o hace DCSync; <code>ntlmrelayx.py</code> retransmite autenticaciones NTLM capturadas hacia otros servicios; <code>GetUserSPNs.py</code> automatiza el Kerberoasting. Todo se lanza desde una máquina del atacante, sin dejar binarios en la víctima.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Documentado en la campaña Operation Wocao, donde <code>smbexec.py</code> y <code>psexec.py</code> se usaron para movimiento lateral, y en la operativa "living off the land" de Volt Typhoon contra infraestructura crítica estadounidense. En el caso de Volt Typhoon el aviso conjunto AA24-038A de CISA y sus socios recoge Impacket entre las herramientas de ejecución remota y de robo de credenciales del grupo, y The DFIR Report lo ve a menudo en intrusiones de ransomware junto a Cobalt Strike.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Huellas muy concretas para cazar. wmiexec lanza <code>cmd.exe /Q /c</code> redirigiendo la salida a <code>\\127.0.0.1\ADMIN$\__</code> seguido de un número; psexec.py y smbexec crean servicios con nombres aleatorios (Event ID 7045 en System y 4697 en Security); secretsdump activa el servicio RemoteRegistry; reglas Sigma públicas cubren la mayoría de estos patrones. Más hipótesis de caza. wmiexec se ve en el endpoint como cmd.exe hijo de WmiPrvSE.exe (Sysmon 1 o 4688, T1047); smbexec crea un servicio de nombre aleatorio cuya ImagePath lanza %COMSPEC% con un .bat temporal; atexec crea y borra una tarea programada en segundos (4698 y 4699) con la salida en un .tmp de <code>C:\Windows\Temp</code>; secretsdump en remoto arranca RemoteRegistry (7036) y guarda copias temporales de SAM y SECURITY bajo ADMIN$; y en todos aparece un 4624 de tipo 3 desde la IP del atacante. En red, Zeek los muestra en smb_mapping.log y dce_rpc.log como accesos a ADMIN$ y llamadas a svcctl o atsvc desde un equipo de usuario.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>SMB signing obligatorio y desactivar NTLM donde se pueda (corta el relay); restringir el acceso administrativo remoto (ADMIN$, WMI) a estaciones de administración dedicadas; LAPS para que la contraseña de administrador local no sea la misma en todos los equipos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> ejecutar desde K los scripts de ejecución remota y de volcado de Impacket contra W, como en las intrusiones de Volt Typhoon y del ransomware, y cazar después en W la huella distinta que deja cada uno</p><p><strong>Qué hace el atacante.</strong> Desde una máquina propia, sin copiar binarios a la víctima, ejecuta órdenes en otros equipos por SMB, WMI o tareas programadas y saca los hashes locales o del controlador. Deja servicios temporales, procesos lanzados por WmiPrvSE.exe o services.exe, tareas que viven segundos, ficheros de salida en ADMIN$ e inicios de sesión de red desde su IP.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Usa el dominio de laboratorio con W unido, o un GOAD pequeño, y crea un usuario de prueba con administrador local en W.</span></li><li><span>Desde K, con las credenciales de ese usuario, ejecuta una orden inocua en W con <code>wmiexec.py</code>, <code>smbexec.py</code>, <code>psexec.py</code> y <code>atexec.py</code>, uno tras otro, apuntando la hora de cada uno.</span></li><li><span>Desde K saca los hashes locales de W en remoto con <code>secretsdump.py</code>.</span></li><li><span>En W revisa con Hayabusa el Sysmon 1 de cada orden y su proceso padre, los 7045 y 4697 de los servicios creados, los 4698 y 4699 de la tarea y los 4624 de tipo 3 desde la IP de K.</span></li><li><span>Busca el arranque de RemoteRegistry y los ficheros temporales que dejaron secretsdump y atexec.</span></li><li><span>Escribe una regla Sigma para cmd.exe hijo de WmiPrvSE.exe con salida redirigida a ADMIN$ y pruébala contra tus propios logs.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 1 con <code>cmd.exe /Q /c</code> hijo de WmiPrvSE.exe y salida a <code>\\127.0.0.1\ADMIN$\__</code> en wmiexec, eventos 7045 con servicios de nombre aleatorio en smbexec y psexec, un 4698 seguido de un 4699 en atexec y el 7036 de RemoteRegistry con secretsdump.</p><p><strong>Cómo limpiar.</strong> Borra los servicios y ficheros que queden, cambia la contraseña del usuario de prueba y vuelve W a su instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los logs grabados de wmiexec, smbexec y psexec de EVTX-ATTACK-SAMPLES y los mismos escenarios en Security-Datasets de OTRF, para pasarlos por Hayabusa.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/software/S0357/" target="_blank" rel="noopener">MITRE ATT&CK — S0357 Impacket</a></li>
                <li><a href="https://github.com/fortra/impacket" target="_blank" rel="noopener">Fortra — Impacket en GitHub</a></li>
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a" target="_blank" rel="noopener">CISA — AA24-038A, Volt Typhoon</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1047/" target="_blank" rel="noopener">MITRE ATT&CK — T1047 Windows Management Instrumentation</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-rubeus" data-price="free" data-cat="ofensiva" data-added="2026-10-14" data-year="2018">
          <summary>
            <span class="case-year mono">2018</span>
            <div class="case-head-main">
              <p class="case-name">Rubeus</p>
              <p class="case-summary">La navaja suiza de ataques a Kerberos, desde Kerberoasting hasta robo y reutilización de tickets.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">S1071</span>
                <span class="tag tag-attck">T1558.003</span>
                <span class="tag tag-attck">T1558.004</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta en C# de GhostPack (SpecterOps) para interactuar con Kerberos y abusar de él, catalogada como <strong>S1071</strong> en MITRE ATT&CK. Es la referencia para entender, y por tanto cazar, los ataques a la autenticación de Active Directory.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Pide, extrae, renueva y reinyecta tickets Kerberos. Sus usos más vistos son el <strong>Kerberoasting</strong> (pedir tickets de servicio de cuentas con SPN para crackear su contraseña sin conexión, T1558.003), el AS-REP roasting contra cuentas sin preautenticación, el pass-the-ticket (cargar un TGT robado en la sesión actual) y la monitorización de nuevos TGT que aparecen en una máquina comprometida para robarlos en cuanto un administrador inicia sesión.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Habitual en informes de intrusiones de ransomware de The DFIR Report como paso entre el acceso inicial y el control del dominio, normalmente cargado en memoria desde un beacon de Cobalt Strike en vez de copiado a disco.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Kerberoasting deja Event ID 4769 en el controlador de dominio, con dos señales clásicas, ráfagas de peticiones de muchos SPN distintos desde una misma cuenta y cifrado RC4 (<code>TicketEncryptionType 0x17</code>) en entornos que ya usan AES. AS-REP roasting deja Event ID 4768 con preautenticación 0. Una "honey SPN", una cuenta de servicio señuelo que nadie debería pedir nunca, convierte cualquier 4769 contra ella en alerta de alta confianza. En el endpoint hay otra hipótesis de alto valor, cualquier proceso distinto de lsass.exe que abre conexiones al puerto 88 de un controlador (Sysmon 3) apunta a Rubeus o a una herramienta parecida pidiendo tickets por su cuenta. El pass-the-ticket (T1550.003) deja inicios de sesión de una cuenta desde un equipo donde nunca la usó, y el AS-REP roasting se corresponde con T1558.004.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Contraseñas largas y aleatorias (o gMSA) para todas las cuentas de servicio; desactivar RC4 en Kerberos; exigir preautenticación en todas las cuentas; revisar periódicamente qué cuentas con SPN tienen privilegios altos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> hacer desde el dominio de laboratorio Kerberoasting y AS-REP roasting con Rubeus y con Impacket, crackear en K lo obtenido y cazar después en el controlador y en W las huellas, incluida una honey SPN</p><p><strong>Qué hace el atacante.</strong> Con un usuario normal del dominio pide tickets de servicio de las cuentas con SPN y tickets de las cuentas sin preautenticación, y se los lleva para descifrar su contraseña sin conexión. Deja muchas peticiones de tickets en poco tiempo desde una misma cuenta, a menudo con cifrado RC4, y un proceso que no es LSASS hablando Kerberos con el controlador.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h 30 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En el dominio de laboratorio o en un GOAD pequeño crea una cuenta de servicio con SPN y contraseña débil, una cuenta sin preautenticación Kerberos y una honey SPN que nadie use.</span></li><li><span>Desde W, con sesión de un usuario normal del dominio, lanza Kerberoasting y AS-REP roasting con <code>Rubeus</code>.</span></li><li><span>Repite desde K con <code>GetUserSPNs.py</code> y <code>GetNPUsers.py</code> de Impacket para comparar huellas.</span></li><li><span>Crackea en K los tickets obtenidos con <code>hashcat</code> y un diccionario para ver lo rápido que cae una contraseña débil.</span></li><li><span>En el controlador revisa los 4769, con su tipo de cifrado, el número de SPN pedidos por cuenta y la petición a la honey SPN, y los 4768 con tipo de preautenticación 0.</span></li><li><span>En W busca el Sysmon 1 de Rubeus y el Sysmon 3 de un proceso distinto de lsass.exe hacia el puerto 88 del controlador.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Una ráfaga de 4769 con TicketEncryptionType 0x17 desde la misma cuenta, incluida la honey SPN, 4768 con PreAuthType 0 para la cuenta sin preautenticación y en W el Sysmon 3 de Rubeus.exe al puerto 88.</p><p><strong>Cómo limpiar.</strong> Pon contraseñas largas o gMSA a las cuentas de servicio, activa la preautenticación, borra Rubeus de W y los hashes de K y vuelve a la instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los logs grabados de Kerberoasting y AS-REP roasting de EVTX-ATTACK-SAMPLES pasados por Hayabusa y los retos de Active Directory de Blue Team Labs Online.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/software/S1071/" target="_blank" rel="noopener">MITRE ATT&CK — S1071 Rubeus</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1558/003/" target="_blank" rel="noopener">MITRE ATT&CK — T1558.003 Kerberoasting</a></li>
                <li><a href="https://github.com/GhostPack/Rubeus" target="_blank" rel="noopener">GitHub — GhostPack/Rubeus</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1558/004/" target="_blank" rel="noopener">MITRE ATT&CK — T1558.004 AS-REP Roasting</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-evilginx" data-price="freemium" data-cat="ofensiva" data-added="2026-10-14" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">Evilginx</p>
              <p class="case-summary">El proxy de phishing que se coloca entre la víctima y el login real y se queda con la cookie de sesión, MFA incluido.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1557</span>
                <span class="tag tag-attck">T1539</span>
                <span class="tag tag-attck">T1566.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Framework open source de phishing adversary-in-the-middle creado por Kuba Gretzky para red teams. Popularizó la técnica AiTM que hoy usan la mayoría de kits comerciales de phishing como servicio, y es la base conceptual de casos como <strong>iAuthFlow v2</strong> en este dossier.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Actúa como proxy inverso transparente. La víctima ve la página de login auténtica, porque Evilginx la está retransmitiendo en tiempo real desde el sitio real, introduce usuario, contraseña y código MFA, y el sitio real emite la cookie de sesión, que el proxy captura (T1557 — Adversary-in-the-Middle, T1539 — Steal Web Session Cookie). Las "phishlets" definen para cada servicio qué dominios reescribir y qué cookies guardar. El atacante importa esa cookie en su navegador y entra ya autenticado.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Microsoft Threat Intelligence ha documentado campañas AiTM a gran escala contra Microsoft 365 desde 2022, seguidas de fraude BEC con reglas de buzón para ocultar las respuestas. En esa campaña de julio de 2022, con más de 10.000 organizaciones atacadas desde septiembre de 2021, el kit usado fue precisamente Evilginx2, y muchas campañas posteriores usan kits comerciales con exactamente su mecanismo. Infoblox documentó en diciembre de 2025 una operación con Evilginx contra al menos 18 universidades de Estados Unidos entre abril y noviembre de 2025, con cerca de 70 dominios, enlaces TinyURL temporales que imitaban el SSO de cada universidad y la infraestructura escondida tras Cloudflare.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Inicio de sesión correcto con MFA seguido, minutos después, de uso de la misma sesión desde otra IP, ASN o país (token replay); alertas de Entra ID Protection por token anómalo; dominios recién registrados que imitan al proveedor de identidad; creación de reglas de bandeja de entrada justo después del login. En el IdP la pista más fiable es que el inicio de sesión interactivo de la víctima llega desde la IP del proxy, no desde la suya, y la cookie se reutiliza después desde otra. En DNS, dominios recién registrados con subdominios que copian los del proveedor real (login, sso, account) y, como hizo Infoblox, agrupar la infraestructura por patrones de resolución. En el correo, enlaces acortados temporales que llevan a un dominio parecido al SSO de la organización (T1566.002).</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>MFA resistente a phishing (FIDO2/passkeys), que no funciona a través de un proxy porque la credencial está atada al dominio real; acceso condicional que exija dispositivo gestionado o conforme; tiempos de vida de sesión cortos y token protection donde exista.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> montar desde K un proxy Evilginx contra un login con MFA por TOTP de tu laboratorio, robar la sesión de un usuario inventado desde W, revisar en los logs del IdP cómo se ve y comprobar que una passkey lo frena</p><p><strong>Qué hace el atacante.</strong> Se pone en medio con una phishlet que reescribe el dominio del servicio y retransmite en tiempo real la página de login auténtica. La víctima mete usuario, contraseña y código MFA, el sitio real emite la cookie de sesión y el proxy se la queda para entrar sin volver a autenticarse. Deja un dominio parecido al real, un certificado nuevo, un login que llega desde la IP del proxy y la misma sesión usada después desde otro sitio. El MFA por código no lo evita, una llave FIDO2 o una passkey sí, porque van atadas al dominio real.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, L y W</span><span>1 h 30 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un Keycloak de laboratorio con un usuario inventado y MFA por TOTP activado, que hará de IdP real.</span></li><li><span>En K instala <code>Evilginx</code> desde el repositorio oficial y escribe una phishlet propia para ese Keycloak, con un dominio falso que resuelva el DNS de labnet y un certificado de una CA propia en la que confíe W.</span></li><li><span>Desde W abre el enlace señuelo, entra con el usuario inventado y su código TOTP y comprueba que llegas a la aplicación real.</span></li><li><span>En K recupera la cookie de sesión capturada, impórtala en un navegador de K y entra en la aplicación sin contraseña ni MFA.</span></li><li><span>Revisa en los eventos de Keycloak que el login figura con la IP de K y no con la de W, y en el DNS de labnet la consulta de W al dominio falso.</span></li><li><span>Registra para el usuario una passkey con el autenticador virtual de las herramientas de desarrollo del navegador de W y repite el ataque para ver que el login a través del proxy falla.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En Keycloak el evento LOGIN del usuario con la IP de K en vez de la de W y su sesión reutilizada después, en el DNS de labnet la consulta al dominio parecido y, con passkey, un login que no se completa a través del proxy.</p><p><strong>Cómo limpiar.</strong> Borra la phishlet, la CA y el registro DNS falsos, cierra las sesiones del usuario en Keycloak y vuelve las máquinas a su instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Analiza en urlscan.io una URL pública de phishing con proxy y fíjate en el dominio, y lee la documentación de la FIDO Alliance y los informes de Microsoft sobre phishing AiTM.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/kgretzky/evilginx2" target="_blank" rel="noopener">Kuba Gretzky — Evilginx en GitHub</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1557/" target="_blank" rel="noopener">MITRE ATT&CK — T1557 Adversary-in-the-Middle</a></li>
                <li><a href="https://www.microsoft.com/en-us/security/blog/2022/07/12/from-cookie-theft-to-bec-attackers-use-aitm-phishing-sites-as-entry-point-to-further-financial-fraud/" target="_blank" rel="noopener">Microsoft Security — From cookie theft to BEC (2022)</a></li>
                <li><a href="https://thehackernews.com/2022/07/microsoft-warns-of-large-scale-aitm.html" target="_blank" rel="noopener">The Hacker News — Microsoft avisa de AiTM a gran escala con Evilginx2</a></li>
                <li><a href="https://blogs.infoblox.com/threat-intelligence/dns-uncovers-infrastructure-used-in-sso-attacks/" target="_blank" rel="noopener">Infoblox — DNS uncovers infrastructure used in SSO attacks</a></li>
                <li><a href="https://hackread.com/us-universities-domains-phishing-attacks" target="_blank" rel="noopener">Hackread — Evilginx contra universidades de EE. UU. (dic 2025)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-rclone" data-price="free" data-cat="dual" data-added="2026-10-14" data-year="2014">
          <summary>
            <span class="case-year mono">2014</span>
            <div class="case-head-main">
              <p class="case-name">Rclone</p>
              <p class="case-summary">Herramienta legítima de sincronización con la nube convertida en el camión de mudanzas favorito del ransomware para la doble extorsión.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">S1040</span>
                <span class="tag tag-attck">T1567.002</span>
                <span class="tag tag-attck">T1036.005</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Programa open source de línea de comandos para copiar y sincronizar ficheros con decenas de servicios de almacenamiento en la nube (MEGA, Google Drive, Dropbox, S3, SFTP). MITRE ATT&CK lo cataloga como <strong>S1040</strong> precisamente por su uso para exfiltrar datos en ataques de ransomware.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Un único ejecutable portable y un fichero <code>rclone.conf</code> con las credenciales del almacenamiento del atacante bastan para copiar gigas o terabytes con transferencias paralelas (T1567.002 — Exfiltration to Cloud Storage). Al ser software legítimo, firmado y usado por administradores, no lo marca un antivirus por firma, y a menudo se renombra como un binario del sistema.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Documentado en intrusiones de Conti, LockBit, BlackCat y otros grupos de doble extorsión, como la fase de robo previa al cifrado. Es la pieza que convierte un ransomware en "pagas o publicamos tus datos". NCC Group lo encontró junto a MEGA en numerosos ransomware atendidos por su CIRT, incluido Conti, y el manual de los afiliados de Conti filtrado en 2021 lo recogía como herramienta de exfiltración.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Línea de comandos con <code>copy</code>, <code>sync</code>, <code>--transfers</code>, <code>--config</code> o nombres de remotos (mega, s3) aunque el ejecutable esté renombrado (busca por hash o por metadatos del PE); aparición de <code>rclone.conf</code>; picos de tráfico saliente sostenido hacia dominios de almacenamiento como mega.nz desde servidores que nunca hablan con ellos. NCC Group publicó reglas Sigma para tres huellas concretas, la ejecución de Rclone, la creación de rclone.conf (Sysmon 11, en <code>%APPDATA%\rclone</code> o <code>.config\rclone</code> del perfil, con <code>type = mega</code> y el usuario dentro) y las consultas DNS a subdominios de <code>userstorage.mega.co.nz</code> (Sysmon 22), que suelen resolver al ASN 205809 de MEGA. En uno de sus casos el binario estaba renombrado como svchost.exe en C:\Windows (T1036.005), así que compara siempre Image con OriginalFileName o con la descripción Rsync for cloud storage del PE. En la red, Zeek muestra en conn.log flujos largos con orig_bytes muy por encima de resp_bytes.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Application control (WDAC, AppLocker) para impedir binarios no aprobados en servidores; egress filtering y bloqueo de servicios de almacenamiento no corporativos; DLP y alertas por volumen saliente anómalo.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> exfiltrar desde W hacia un almacenamiento del atacante en K con un Rclone renombrado, como hacen los afiliados de ransomware antes de cifrar, y cazar después la fuga por el proceso, la configuración y el volumen de tráfico</p><p><strong>Qué hace el atacante.</strong> Copia gigas o terabytes a un almacenamiento suyo con un solo ejecutable y un fichero de configuración, con varias transferencias en paralelo, y a menudo renombra el binario como uno del sistema. Como es software legítimo, pasa desapercibido para el antivirus. Deja un proceso con nombre falso pero metadatos de Rclone, un rclone.conf con las credenciales del remoto y mucho tráfico saliente sostenido.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K levanta en Docker un MinIO o un servidor SFTP que haga de almacenamiento del atacante dentro de labnet.</span></li><li><span>En W crea una carpeta con varios gigas de ficheros señuelo y copia <code>Rclone</code> renombrado como un binario del sistema.</span></li><li><span>Configura en W un remoto hacia K y lanza la copia de la carpeta con varias transferencias en paralelo.</span></li><li><span>En W revisa con Hayabusa el Sysmon 1 del binario renombrado (Image frente a OriginalFileName y su línea de comandos), el Sysmon 11 de rclone.conf y los Sysmon 3 hacia K.</span></li><li><span>Captura el tráfico con Zeek en L o en K y mira en conn.log la duración y los bytes enviados por W.</span></li><li><span>Escribe una regla Sigma para Rclone renombrado por OriginalFileName y otra para la creación de rclone.conf, y pruébalas contra tus logs.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 1 con un nombre de sistema pero OriginalFileName rclone.exe y la orden de copia en la línea de comandos, Sysmon 11 de rclone.conf, muchas conexiones Sysmon 3 hacia K y en conn.log flujos con orig_bytes enorme frente a resp_bytes.</p><p><strong>Cómo limpiar.</strong> Borra el binario, rclone.conf y la carpeta señuelo de W, para el contenedor de K y borra el bucket.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El artículo de NCC Group sobre detección de Rclone con sus reglas Sigma y los informes de The DFIR Report sobre exfiltración con Rclone.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/software/S1040/" target="_blank" rel="noopener">MITRE ATT&CK — S1040 Rclone</a></li>
                <li><a href="https://www.nccgroup.com/research/detecting-rclone-an-effective-tool-for-exfiltration/" target="_blank" rel="noopener">NCC Group — Detecting Rclone, an effective tool for exfiltration</a></li>
                <li><a href="https://redcanary.com/blog/threat-detection/rclone-mega-extortion/" target="_blank" rel="noopener">Red Canary — Rclone, MEGA y extorsión</a></li>
                <li><a href="https://rclone.org/" target="_blank" rel="noopener">Rclone — web oficial</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-sysmon" data-price="free" data-cat="defensiva" data-added="2026-10-14" data-year="2014">
          <summary>
            <span class="case-year mono">2014</span>
            <div class="case-head-main">
              <p class="case-name">Sysmon</p>
              <p class="case-summary">El sensor gratuito de Microsoft que convierte un Windows mudo en una fuente de telemetría de calidad para cazar.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-free">Gratis</span><span class="tag tag-attck">D3-PSA</span><span class="tag tag-attck">D3-PLA</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>System Monitor, servicio y driver de la suite Sysinternals de Microsoft (con versión para Linux desde 2021) que registra en el Visor de eventos actividad que Windows no guarda por defecto. Es la fuente de datos sobre la que se escriben gran parte de las reglas Sigma y de los ejercicios de threat hunting. Desde 2026 Windows 11 y Windows Server 2025 incluyen además un Sysmon integrado como característica opcional de Windows; según la documentación de Microsoft no puede convivir en el mismo equipo con el Sysmon independiente, que hay que desinstalar antes de activarlo.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Genera eventos en el canal <code>Microsoft-Windows-Sysmon/Operational</code>, entre ellos creación de procesos con línea de comandos y hash (ID 1), conexiones de red (3), carga de drivers e imágenes (6 y 7), acceso a procesos como LSASS (10), creación de ficheros (11), cambios en el registro (12 a 14), consultas DNS (22) y named pipes (17 y 18). Un fichero XML decide qué se registra y qué se descarta, y la calidad de esa configuración marca la diferencia entre ruido y señal. Las versiones recientes añaden borrado de ficheros (23 y 26), cambios del portapapeles (24), manipulación de procesos como process hollowing (25) y bloqueo de ejecutables o de borrado seguro (27 y 28), estos dos últimos los únicos que actúan en vez de solo registrar.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Las configuraciones comunitarias de SwiftOnSecurity y Olaf Hartong (sysmon-modular, mapeada a ATT&CK) son el punto de partida de muchos SOC y laboratorios de detección.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Es la herramienta de detección. Para cazar con ella combina IDs, por ejemplo un proceso de Office (ID 1 como padre) que lanza PowerShell que abre una conexión externa (ID 3), o cualquier ID 10 sobre lsass.exe desde un binario no esperado. Vigila también su propia salud, porque un atacante con privilegios puede descargar el driver o vaciar el canal. Huellas de que alguien lo intenta cegar, el Event ID 4 (cambio de estado del servicio) y 16 (cambio de configuración) de Sysmon, la ejecución de <code>fltMC.exe</code> para descargar SysmonDrv, el 7036 de servicio detenido y el 1102 o 104 de log borrado, y en el SIEM un equipo que deja de enviar eventos de golpe.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Reenvía los eventos a un SIEM en tiempo real para que borrar el log local no borre la evidencia; alerta si el servicio se detiene o el driver se descarga; versiona y revisa la configuración como si fuera código.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> atacar W desde K con pruebas cortas de Atomic Red Team y comprobar después qué evento de Sysmon deja cada técnica, y qué se pierde si la configuración está mal ajustada</p><p><strong>Qué hace el atacante.</strong> Ejecuta en la víctima la cadena típica de una intrusión, descarga de una herramienta, persistencia en una clave Run, descubrimiento y acceso a LSASS. Cada paso deja un proceso, una conexión, una consulta DNS, un fichero o un cambio de registro que Sysmon registra si su configuración lo permite.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>1 h</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Comprueba en W que Sysmon corre con la configuración de SwiftOnSecurity o de Olaf Hartong y apunta qué versión del esquema usa.</span></li><li><span>Desde K abre una sesión remota de PowerShell hacia W y lanza con <code>Invoke-AtomicRedTeam</code> pruebas de descarga con PowerShell (T1105), persistencia en clave Run (T1547.001), descubrimiento (T1082) y acceso a LSASS (T1003.001), apuntando la hora de cada una.</span></li><li><span>En W busca con Hayabusa o en el visor el evento de Sysmon de cada prueba y el campo que la delata.</span></li><li><span>Añade una exclusión demasiado amplia, por ejemplo todo lo que lance powershell.exe, repite la prueba de descarga y comprueba lo que deja de verse.</span></li><li><span>Corrige la exclusión para que solo quite el proceso ruidoso concreto.</span></li><li><span>Haz una tabla con cada técnica, su Event ID y el campo clave.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 1, 3 y 22 en la descarga, 13 en la clave Run, 1 con los comandos de descubrimiento y 10 sobre lsass.exe, y con la exclusión amplia la descarga desaparece del canal.</p><p><strong>Cómo limpiar.</strong> Ejecuta la limpieza de cada prueba de Atomic, quita la exclusión y vuelve W a su instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El repositorio sysmon-modular de Olaf Hartong explica cada evento y su técnica.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://learn.microsoft.com/sysinternals/downloads/sysmon" target="_blank" rel="noopener">Microsoft Learn — Sysmon</a></li>
                <li><a href="https://github.com/olafhartong/sysmon-modular" target="_blank" rel="noopener">Olaf Hartong — sysmon-modular</a></li>
                <li><a href="https://learn.microsoft.com/windows/security/operating-system-security/sysmon/overview" target="_blank" rel="noopener">Microsoft Learn — Sysmon integrado en Windows</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
