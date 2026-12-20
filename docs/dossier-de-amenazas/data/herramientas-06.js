/* Dossier de Amenazas · herramientas 06 · fichas en HTML dentro de #tool-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('tool-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case tool" id="tool-sherlock" data-price="free" data-cat="osint" data-added="2026-10-14" data-year="2018">
          <summary>
            <span class="case-year mono">2018</span>
            <div class="case-head-main">
              <p class="case-name">Sherlock y WhatsMyName</p>
              <p class="case-summary">Buscan un nombre de usuario en cientos de plataformas para ver dónde existe la misma identidad.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1593.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Sherlock es una herramienta open source en Python que comprueba un nombre de usuario en cientos de redes sociales y webs. WhatsMyName es un proyecto similar con una lista de sitios mantenida por la comunidad y una versión web. En los foros se recomiendan juntos. Solo deben usarse en investigaciones autorizadas. Sherlock lo mantiene el proyecto sherlock-project en GitHub y viene en Kali; WhatsMyName lo inició Micah Hoffman (WebBreacher).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Para cada sitio de su lista construye la URL de perfil con el nombre de usuario y decide, por el código de respuesta o el contenido, si la cuenta existe (T1593.001 Social Media). El resultado es la lista de plataformas donde aparece ese alias. Por depender de cómo responde cada web da falsos positivos cuando un sitio devuelve 200 para cualquier perfil o cambia su diseño, así que cada resultado se verifica a mano.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En threat intelligence se usan para seguir el rastro del alias de un actor de amenazas entre foros y redes (como los alias de los operadores en los informes de Anthropic de este dossier). En ingeniería social defensiva, para ver qué exponen los empleados clave.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Herramienta pasiva. Desde el lado defensivo sirve para detectar perfiles falsos que suplantan a tu organización o a sus directivos. En la web de tu organización, la misma técnica aplicada a tus usuarios es enumeración de cuentas, un cliente que pide muchas URLs de perfil o un endpoint de comprobación de usuario y se guía por la diferencia entre 200 y 404. Hipótesis de caza, una IP con decenas de peticiones a rutas de perfil distintas en pocos minutos y alta proporción de 404 en el access log o en el WAF.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Uso con marco legal claro. Investigar a personas físicas está sujeto al RGPD y la LOPDGDD, y el perfilado sin base legítima puede ser ilícito.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Reproducir desde K contra una app de L la técnica en la que se basa Sherlock, saber si existe un perfil por la respuesta de la web, ver la huella en L y después buscar tu propio alias en las plataformas reales.</p><p><strong>Qué hace el atacante.</strong> Prueba un mismo nombre de usuario en cientos de webs para saber dónde tiene cuenta una persona (T1593.001) y construir un perfil para ingeniería social. Por dentro es la misma técnica que la enumeración de usuarios en una sola web, pedir la URL de perfil y mirar si responde 200 o 404.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>30 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker una app web de práctica con perfiles públicos, como un foro de prueba, y crea varios usuarios inventados.</span></li><li><span>Desde K prepara una lista de alias inventados que mezcle los creados y otros que no existen y lánzala contra la ruta de perfil de L con <code>ffuf</code>, filtrando por código de respuesta.</span></li><li><span>En L revisa el access log y cuenta las peticiones a rutas de perfil por IP y por código.</span></li><li><span>En K instala Sherlock y búscate con tu propio nombre de usuario; compara con la web de WhatsMyName.</span></li><li><span>Abre algunos resultados para descartar falsos positivos.</span></li><li><span>Decide qué cuentas antiguas cerrar o renombrar.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el access log de L una ráfaga de peticiones de K a rutas de perfil, muchas 404 y 200 solo para los alias que existen; en Sherlock la lista de plataformas donde aparece tu alias.</p><p><strong>Cómo limpiar.</strong> Borra el fichero de resultados y para el contenedor de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La web de WhatsMyName funciona sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/sherlock-project/sherlock" target="_blank" rel="noopener">Sherlock en GitHub</a></li>
                <li><a href="https://whatsmyname.app/" target="_blank" rel="noopener">WhatsMyName</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-holehe" data-price="free" data-cat="osint" data-added="2026-10-14" data-year="2020">
          <summary>
            <span class="case-year mono">2020</span>
            <div class="case-head-main">
              <p class="case-name">Holehe</p>
              <p class="case-summary">Averigua en qué servicios está registrado un correo usando las funciones de recuperación de contraseña.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1589.002</span><span class="tag tag-attck">T1598</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta open source en Python que comprueba si un correo está dado de alta en más de un centenar de servicios. Muy citada en los foros junto a IntelX. Solo debe usarse en investigaciones autorizadas o sobre tus propios correos. Comprueba más de 120 sitios con un módulo independiente por servicio y viene empaquetada en Kali.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Aprovecha que muchos sitios responden de forma distinta en el registro o en la recuperación de contraseña según el correo exista o no, y lo hace sin avisar al titular (T1589.002 Email Addresses). Es un ejemplo práctico de fuga de información por enumeración de cuentas. Cada módulo repite la petición que haría el navegador en el formulario de registro, de login o de recuperación y lee la diferencia en el mensaje, el código HTTP o el JSON, eligiendo cuando puede endpoints que no mandan correo al titular. Algunos módulos devuelven además datos parciales de recuperación, como un teléfono o un correo alternativo enmascarados. Los sitios con limitación de tasa o CAPTCHA aparecen como no comprobados, así que el resultado nunca es exhaustivo.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Se usa en investigaciones de fraude y en threat intel para perfilar el correo de un actor, y en auditorías para mostrar a una empresa qué servicios revelan si sus correos están registrados. En threat intel sus resultados se cruzan con comprobadores de filtraciones y con stealer logs para unir alias, y en un red team autorizado sirven para preparar pretextos de phishing (T1598 Phishing for Information).</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para un defensor, la lección es de diseño. Si tu aplicación responde distinto según el correo exista o no, también es enumerable con esta técnica. En tu propia web la huella es una IP, o un pool de proxies, que llama al endpoint de recuperación, de registro o de comprobación de correo con muchos correos distintos y casi ninguna sesión completa. Hipótesis de caza, en el access log o en el WAF, muchas peticiones POST a la recuperación de contraseña por IP o por ASN en pocos minutos, respuestas de tamaño o código distinto según el correo, User-Agent de librerías HTTP de Python (Holehe usa httpx) y ninguna carga de recursos estáticos. En los logs del IdP (Entra ID, Okta) se ve como ráfagas de solicitudes de recuperación o de usuario no encontrado sin un login posterior.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>En tus aplicaciones usa mensajes idénticos en registro y recuperación ("si la cuenta existe, recibirás un correo") y limita la tasa de peticiones. Añade CAPTCHA o retos tras varios intentos, iguala también el tiempo de respuesta para que el timing no delate la cuenta y alerta por volumen en el WAF. Para la organización, revisa en qué servicios externos están dados de alta los correos corporativos y usa alias distintos por servicio cuando se pueda.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Hacer desde K la misma enumeración de cuentas en la que se basa Holehe contra una aplicación de práctica en L, ver en L la huella que deja y comprobar al final con Holehe tu propio correo.</p><p><strong>Qué hace el atacante.</strong> Usa el registro o la recuperación de contraseña de muchas webs para saber si un correo tiene cuenta, sin avisar al titular. Es una fuga de información por respuestas distintas (T1589.002). Deja en cada web una ráfaga de peticiones al mismo endpoint con correos diferentes.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta OWASP Juice Shop en Docker y registra dos usuarios con correos inventados del laboratorio.</span></li><li><span>Desde K prepara una lista de correos inventados que mezcle los creados con otros que no existen y envíala contra la recuperación de contraseña y el registro de Juice Shop con Burp Suite Intruder o <code>ffuf</code>, solo dentro de labnet.</span></li><li><span>En K compara las dos respuestas para cada correo, mensaje, código, longitud y tiempo, y separa los correos que existen.</span></li><li><span>En L revisa el log del contenedor, o el access log de un Nginx delante, y cuenta las peticiones a esos endpoints por IP.</span></li><li><span>Escribe una regla que avise si una IP prueba muchos correos distintos en pocos minutos y contrasta con la guía de OWASP cómo debería responder la web para no filtrar nada.</span></li><li><span>Comprueba con Holehe tu propio correo, solo el tuyo, y apunta qué servicios lo revelan.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de L una ráfaga de peticiones desde K al endpoint de recuperación con muchos correos distintos, y en K respuestas distintas para correo existente y no existente.</p><p><strong>Cómo limpiar.</strong> Para el contenedor de L y borra la lista de correos y los resultados de K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los laboratorios de enumeración de usuarios de PortSwigger Web Security Academy.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/megadose/holehe" target="_blank" rel="noopener">Holehe en GitHub</a></li>
                <li><a href="https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/03-Identity_Management_Testing/04-Testing_for_Account_Enumeration_and_Guessable_User_Account" target="_blank" rel="noopener">OWASP WSTG — Testing for Account Enumeration and Guessable User Account</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-exiftool" data-price="free" data-cat="osint" data-added="2026-10-14" data-year="2003">
          <summary>
            <span class="case-year mono">2003</span>
            <div class="case-head-main">
              <p class="case-name">ExifTool</p>
              <p class="case-summary">Lee y limpia los metadatos ocultos de fotos y documentos, que a veces revelan autor, software o ubicación.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1592</span>
                <span class="tag tag-attck">T1589.003</span><span class="tag tag-attck">T1589.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta y librería de Phil Harvey para leer, escribir y borrar metadatos de cientos de formatos (imágenes, PDF, Office, vídeo). Es el estándar tanto en OSINT como en forense. Está escrita en Perl y viene en Kali y en las distribuciones de forense más usadas.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Extrae campos EXIF, XMP e IPTC como fabricante y modelo de cámara, fecha, coordenadas GPS, autor, software de edición o rutas internas. En documentos de Office y PDF publicados por una organización revela nombres de usuario, versiones de software y servidores internos (T1592 y T1589.003 Employee Names). En DFIR sirve además para leer las marcas de tiempo internas (CreateDate, ModifyDate), que no cambian al copiar el fichero, y contrastarlas con las del sistema de ficheros, y para ver si la extensión de un fichero cuadra con su tipo real (campo File Type).</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Clásico en reconocimiento de pentest (descargar los PDF públicos de una empresa y sacar usuarios y software) y en verificación de imágenes en investigaciones, junto a la búsqueda inversa en Google, Yandex y TinEye. La propia ExifTool fue vector de ataque. <code>CVE-2021-22204</code>, ejecución de código al procesar ficheros DjVu en las versiones 7.44 a 12.23, se explotó a través de GitLab, que la usaba para limpiar los metadatos de las imágenes subidas (<code>CVE-2021-22205</code>, en el catálogo KEV de CISA), y sirvió para tomar servidores GitLab expuestos y crear en ellos cuentas de administrador.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Desde el lado defensivo, revisa con ExifTool lo que publica tu organización antes de que lo haga un atacante. En hunting también se usa sobre adjuntos y señuelos sospechosos, el autor, el software que generó el documento y sus fechas internas ayudan a agrupar señuelos de un mismo actor. Si tu organización procesa con ExifTool ficheros que suben los usuarios, vigila en auditd o en el EDR procesos hijo inesperados de exiftool o de perl (una shell, curl, wget), que es la huella de la explotación de <code>CVE-2021-22204</code>.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Limpia metadatos antes de publicar (<code>exiftool -all= fichero</code> o la función equivalente de Office) y desactiva la geolocalización de fotos en móviles corporativos. Mantén ExifTool actualizado (la 12.24 corrige <code>CVE-2021-22204</code>) y, en servicios que procesan ficheros de terceros, ejecútalo aislado y con el mínimo privilegio.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Hacer desde K el reconocimiento por metadatos de una empresa inventada alojada en L, ver qué usuarios, software y rutas revelan sus documentos y fotos, y después limpiarlos y comprobar la diferencia.</p><p><strong>Qué hace el atacante.</strong> En reconocimiento descarga los documentos y fotos públicos de una organización y saca de sus metadatos nombres de usuario, rutas internas, versiones de software y coordenadas GPS, que luego usa para spraying de contraseñas o phishing dirigido. En la web de la víctima deja una descarga masiva de documentos en poco tiempo.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>30 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta un servidor web en Docker con documentos públicos de una empresa inventada, PDF y Office creados con usuarios ficticios del laboratorio, y una foto de tu móvil con GPS.</span></li><li><span>Desde K rastrea el sitio y descarga todos los documentos con el spider de ZAP o con la descarga recursiva de <code>wget</code>, solo dentro de labnet.</span></li><li><span>En K pasa ExifTool sobre lo descargado y apunta autor, Creator Tool, software, fechas, rutas y GPS, y arma con ello una lista de posibles usuarios.</span></li><li><span>En L revisa el access log y localiza la ráfaga de descargas de documentos desde K.</span></li><li><span>Quita los metadatos de los originales de L con ExifTool, vuelve a descargarlos desde K y compara.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En K campos como Author, Creator Tool o GPS Position antes de limpiar y vacíos después, y en el access log de L muchas peticiones GET a ficheros .pdf y .docx desde K en pocos segundos.</p><p><strong>Cómo limpiar.</strong> Borra las copias de prueba en K y para el contenedor de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Hay visores de EXIF en línea, pero mejor no subir tus ficheros a terceros.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://exiftool.org/" target="_blank" rel="noopener">ExifTool — Phil Harvey</a></li>
                <li><a href="https://nvd.nist.gov/vuln/detail/CVE-2021-22204" target="_blank" rel="noopener">NVD — CVE-2021-22204 (ExifTool DjVu)</a></li>
                <li><a href="https://nvd.nist.gov/vuln/detail/CVE-2021-22205" target="_blank" rel="noopener">NVD — CVE-2021-22205 (GitLab)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-osintframework" data-price="free" data-cat="osint" data-added="2026-10-14" data-year="0">
          <summary>
            <div class="case-head-main">
              <p class="case-name">OSINT Framework</p>
              <p class="case-summary">Directorio en forma de árbol que organiza cientos de recursos OSINT gratuitos por tipo de búsqueda.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1593</span><span class="tag tag-attck">T1596</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Web gratuita (osintframework.com) que clasifica herramientas y recursos OSINT por categoría (usuarios, correos, dominios, IPs, imágenes, redes sociales). No es una herramienta en sí, sino el mapa para encontrar la adecuada, y en los foros es la primera recomendación para empezar. Lo creó Justin Nordine y su código está en GitHub (lockfale/OSINT-Framework).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Se navega como un árbol que se despliega por categorías hasta llegar a enlaces concretos, marcados según sean gratuitos, requieran registro o haya que instalarlos. Complementa a OSINT Navigator de Indicator, que agrega más de 12.000 herramientas recomendadas por 19 toolkits públicos. Las marcas de la leyenda son (T) herramienta que hay que instalar, (D) Google dork, (R) requiere registro y (M) URL que hay que editar a mano con el término buscado.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Punto de partida habitual en formación de OSINT y en investigaciones cuando hace falta un recurso concreto (por ejemplo, un buscador de matrículas o de registros mercantiles de un país).</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>No caza nada por sí mismo, es un directorio. Úsalo para descubrir fuentes que luego integres en tus flujos de enriquecimiento de IOCs. En un flujo de hunting o de respuesta encaja en la fase de enriquecimiento, ante el dominio o el correo de un phishing la rama de dominio lleva a WHOIS, DNS pasivo y certificados, y la de correo a comprobadores de filtraciones. Distingue las fuentes pasivas, que el objetivo no ve, de las que consultan directamente su infraestructura (escáneres, capturas de web), que sí dejan rastro y pueden alertar a un actor que investigas.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Algunos enlaces caducan o cambian de propietario. Verifica cada recurso antes de introducir datos en él. Para reducir lo que expone tu organización, recorre tú mismo las ramas de dominio, correo y personas sobre tu propia empresa (subdominios en certificados, WHOIS, perfiles de empleados) y corrige lo que sobre.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Planificar con el árbol de recursos un reconocimiento de tu propio dominio con fuentes pasivas y después hacer desde K la parte activa contra un DNS de laboratorio en L, para ver qué huella deja cada fase.</p><p><strong>Qué hace el atacante.</strong> No es una herramienta de ataque, ordena por categorías miles de recursos públicos que usan tanto atacantes como investigadores. Un atacante empieza por las fuentes pasivas, que no tocan a la víctima, y pasa después a la enumeración activa, que sí deja huella en sus servidores.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Abre OSINT Framework, recorre las ramas de dominio y correo y apunta tres fuentes pasivas gratuitas.</span></li><li><span>Úsalas solo sobre tu propio dominio o correo, compara lo que da cada una y guarda tu propio árbol de fuentes favoritas.</span></li><li><span>En L levanta en Docker un DNS de laboratorio, como bind9, con una zona inventada, varios subdominios y el registro de consultas activado.</span></li><li><span>Desde K lanza contra ese DNS una enumeración activa de subdominios con una herramienta de la rama (T), como <code>dnsrecon</code> o <code>gobuster</code> en modo dns, con un diccionario.</span></li><li><span>En L revisa el registro de consultas y compara la huella de la fase activa con la de la pasiva, que no dejó nada en tu lado.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el registro de consultas de L cientos de consultas desde K a nombres inexistentes, respondidas con NXDOMAIN, y solo unas pocas válidas, y en tu lista una relación de fuentes probadas con lo que aporta cada una.</p><p><strong>Cómo limpiar.</strong> Para el contenedor DNS de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La propia web.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://osintframework.com/" target="_blank" rel="noopener">OSINT Framework</a></li>
                <li><a href="https://indicator.media/p/the-top-50-plus-most-recommended-osint-tools-2026" target="_blank" rel="noopener">Indicator — the top 50+ most recommended OSINT tools 2026</a></li>
                <li><a href="https://github.com/lockfale/OSINT-Framework" target="_blank" rel="noopener">GitHub — lockfale/OSINT-Framework</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-dobby" data-price="free" data-cat="dual" data-added="2026-10-15" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">Dobby</p>
              <p class="case-summary">Framework de hooking a nivel de instrucción, multiplataforma, que el malware bancario Android Hirudo usa para reescribir en caliente la app del banco por dentro.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1055</span><span class="tag tag-attck">T1617</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Librería de código abierto (jmpews/Dobby, Apache-2.0, creada en 2017) descrita por su propio autor como framework de <em>hooking</em> ligero, multiplataforma y multiarquitectura. Soporta Windows, macOS, iOS, Android y Linux, sobre x86, x86-64, ARM y ARM64, y se apoya en piezas de frida-gum, minhook, substrate, v8 y dart. Pensada para instrumentación e ingeniería inversa, es dual-use de libro, la misma capacidad que usa un analista para trazar una función la usa un malware para reescribirla.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Hooking a nivel de instrucción, inline, sobre el código ya cargado en memoria del proceso objetivo, sin pasar por las APIs de depuración del sistema. Localiza la función a interceptar, sobrescribe su prólogo con un salto hacia el código del atacante o del analista, y desde ahí puede inspeccionar o alterar argumentos, valor de retorno o lógica, antes de devolver el control a la función original o saltarla por completo. Al operar dentro del propio proceso, no depende de un driver de kernel ni de privilegios de administrador, lo que lo hace igual de útil para un framework de instrumentación dinámica que para un malware que quiere modificar en caliente una app legítima ya instalada, como hace Hirudo (ver ficha en Ataques) combinándolo con YAHFA.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>ThreatFabric documentó en octubre de 2026 que el malware bancario Android Hirudo construye su motor de hooking sobre Dobby y YAHFA para interceptar, dentro del propio proceso de la app bancaria parcheada, las comprobaciones de certificado de firma, el estado del servicio de Accessibility y las llamadas de key attestation hacia Play Integrity.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Cazar su uso ofensivo significa buscar hooking inline dentro de procesos que no deberían tener código ajeno cargado en su espacio de memoria. En Android, señales de un proceso con mapeos de memoria ejecutables adicionales no respaldados por una librería del sistema o de la propia app, y comprobaciones de integridad (recalcular el hash de las funciones críticas en runtime) que detecten que el prólogo de una función cambió respecto al binario original firmado. En análisis de malware de escritorio, el mismo patrón de salto inyectado al inicio de una función exportada es la firma genérica de cualquier framework de hooking inline, Dobby incluido. En móvil la técnica es T1617 Hooking de ATT&amp;CK Mobile. Fuentes de datos, la telemetría del SDK de RASP de la propia app o de un MTD, el veredicto de Play Integrity y la key attestation verificados en servidor, y en análisis los mapas de memoria del proceso (<code>/proc/&lt;pid&gt;/maps</code>) con regiones ejecutables anónimas o librerías ajenas a la app. Hipótesis de caza en el backend del banco, sesiones de la app con un certificado de firma distinto del oficial o con un veredicto de integridad que solo falla al verificarlo en servidor, que es lo que Hirudo intenta falsificar en el cliente.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para proteger una app propia de ser parcheada con Dobby u otro framework similar, verificación de integridad en runtime de las funciones sensibles, comprobación del certificado de firma contra un valor conocido fuera del propio binario (idealmente validado también en servidor), y detección de frameworks de hooking conocidos (comprobar si sus librerías o símbolos están cargados en el proceso). Ninguna de estas medidas es infalible contra un atacante con tiempo, pero sí eleva el coste y permite detectar el intento. La pieza clave es verificar en servidor, nunca solo en la app, el veredicto de Play Integrity y la key attestation, porque un hook dentro del proceso puede falsear cualquier comprobación local.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Hacer desde K el mismo tipo de hooking en memoria que Hirudo aplica con Dobby, pero con Frida y contra una app de práctica en A, y ver después en A la huella que deja.</p><p><strong>Qué hace el atacante.</strong> Sobrescribe el principio de una función en memoria con un salto a su propio código. Lo usan analistas para estudiar apps y atacantes para saltarse comprobaciones o espiar datos. Deja código modificado en memoria y bibliotecas cargadas que no son de la app. Para el laboratorio se usa Frida, que hace hooking del mismo tipo y está documentado en OWASP MASTG.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y A</span><span>60 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Instala en A una app de práctica de OWASP MASTG, como UnCrackable Level 1, en un emulador sin Google Play.</span></li><li><span>Desde K instala Frida y lleva su servidor a A por <code>adb</code> a través de labnet.</span></li><li><span>Desde K engancha la app con Frida siguiendo la guía de MASTG para saltarte su detección de root, la misma idea que usa Hirudo para saltarse las comprobaciones del banco.</span></li><li><span>Observa desde K qué funciones llama la app al arrancar.</span></li><li><span>En A revisa con <code>adb</code> los mapas de memoria del proceso y localiza la biblioteca de Frida.</span></li><li><span>Revisa <code>logcat</code> y lee en MASTG cómo detecta la app una instrumentación así.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> La biblioteca de Frida en los mapas de memoria del proceso, que es la misma huella que deja cualquier hooking en memoria, y la app arrancando sin su aviso de root.</p><p><strong>Cómo limpiar.</strong> Desinstala la app y el servidor de Frida del emulador y vuelve A a su instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La guía OWASP MASTG es gratuita y trae las apps de práctica.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/jmpews/Dobby" target="_blank" rel="noopener">GitHub — jmpews/Dobby</a></li>
                <li><a href="https://www.threatfabric.com/blogs/hirudo-from-fake-updates-to-patched-banking-apps" target="_blank" rel="noopener">ThreatFabric — Hirudo: From Fake Updates to Patched Banking Apps</a></li>
                <li><a href="https://mas.owasp.org/MASTG/" target="_blank" rel="noopener">OWASP MASTG — Mobile Application Security Testing Guide</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1617/" target="_blank" rel="noopener">MITRE ATT&amp;CK Mobile — T1617 Hooking</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-nssm" data-price="free" data-cat="dual" data-added="2026-10-16" data-year="2014">
          <summary>
            <span class="case-year mono">2014</span>
            <div class="case-head-main">
              <p class="case-name">NSSM — Non-Sucking Service Manager</p>
              <p class="case-summary">Un envoltorio de código abierto que convierte cualquier ejecutable en un servicio de Windows, la pieza que AhsayCBS usó para que su minero sobreviviera a cada reinicio disfrazado de actualizador de Edge.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1543.003</span>
                <span class="tag tag-attck">T1036.005</span><span class="tag tag-attck">T1036.005</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Herramienta de código abierto, cuya última versión estable, 2.24, se publicó en agosto de 2014, pensada para envolver cualquier ejecutable, incluido un script o un binario sin soporte nativo de servicio, y registrarlo como un servicio de Windows gestionado por el propio sistema. Pensada originalmente para administradores que necesitan que una aplicación arranque sola y se reinicie si falla, es dual-use de libro porque esa misma capacidad de persistencia es exactamente lo que necesita un atacante que quiere que su malware sobreviva a un reinicio sin dejar una entrada de autoarranque obvia en el registro.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>NSSM se registra a sí mismo como el servicio ante el Administrador de control de servicios de Windows, y lee de la clave de registro <code>HKLM\System\CurrentControlSet\Services\&lt;nombre&gt;\Parameters</code> tres valores, <code>Application</code> (el programa real a ejecutar), <code>AppDirectory</code> y <code>AppParameters</code>, que vuelve a leer en cada reinicio del proceso monitorizado sin necesidad de reiniciar el propio NSSM. Si el proceso vigilado termina, por defecto NSSM lo relanza, aunque admite también modos para no relanzarlo, para marcarse a sí mismo como detenido, o un modo de salida sucia que fuerza las acciones de recuperación del Administrador de servicios en versiones antiguas de Windows. El flag <code>--daemonized</code> indica a NSSM que se está invocando ya como el propio servicio, en vez de en modo instalación o consulta desde línea de comandos.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Huntress documentó en octubre de 2026 que, en la campaña contra AhsayCBS (ver ficha en Ataques), los atacantes renombraron el binario de NSSM como <code>msedge.exe</code> y lo usaron para instalar un servicio persistente, <code>MicrosoftEdgeUpdateSvc</code>, que a su vez relanzaba el minero XMRig renombrado <code>edge.exe</code> cada vez que el sistema arrancaba o que el propio script de PowerShell lo reactivaba tras comprobar que el Administrador de tareas ya no estaba abierto.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Cazar su abuso significa buscar servicios de Windows cuyo <code>Application</code> en el registro apunte a un ejecutable con un nombre que imita software legítimo, como <code>msedge.exe</code> fuera de la carpeta real de Edge, o cuyo <code>AppDirectory</code> no coincida con la ruta de instalación esperada del producto que dice ser. La línea de comandos de instalación de un servicio con NSSM, reconocible por el flag <code>--daemonized</code> o por argumentos <code>install</code>/<code>set</code> sobre un nombre de servicio nuevo, es otra señal fuerte en telemetría EDR de creación de procesos y servicios. Eventos concretos, System 7045 (servicio nuevo, con ImagePath apuntando a nssm.exe o a su copia renombrada), Security 4697 si está activa la auditoría de extensión del sistema, Sysmon 13 con la escritura de los valores <code>Application</code> y <code>AppDirectory</code> bajo la clave <code>Parameters</code> del servicio, y Sysmon 1, donde el campo OriginalFileName de la información de versión del PE sigue diciendo nssm.exe aunque el fichero se llame msedge.exe, la forma más fiable de destapar el renombrado (T1036.005). El proceso hijo del servicio, Sysmon 1 con ParentImage igual al binario de NSSM, es el programa real del atacante, en AhsayCBS el XMRig renombrado.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Restringir qué binarios pueden registrarse como servicio mediante políticas de control de aplicaciones, auditar periódicamente los valores <code>Application</code> y <code>AppParameters</code> de los servicios instalados contra una lista conocida, y tratar como sospechoso cualquier servicio nuevo cuyo ejecutable no esté firmado por el fabricante que su nombre sugiere.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K, con acceso administrativo a W, instalar como lo haría un atacante un servicio persistente con NSSM renombrado como software legítimo, y después encontrarlo en W con los eventos que deja.</p><p><strong>Qué hace el atacante.</strong> NSSM es una herramienta legítima para convertir cualquier programa en servicio. El atacante la usa para que su herramienta arranque sola con el sistema y como SYSTEM, y le cambia el nombre por el de un programa conocido, como msedge.exe en AhsayCBS. Deja un servicio cuyo binario es nssm.exe renombrado y el programa real escondido en el registro.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Haz una instantánea de W y crea en W un usuario administrador local del laboratorio.</span></li><li><span>Desde K conéctate a W con esas credenciales usando una herramienta de administración remota conocida, como <code>evil-winrm</code> o los scripts de Impacket.</span></li><li><span>Sube desde K una copia de NSSM renombrada como msedge.exe a una carpeta que no sea la de Edge y crea con ella un servicio con nombre de actualizador que ejecute la calculadora o un script inofensivo.</span></li><li><span>Reinicia W y comprueba desde K que el programa vuelve a arrancar solo.</span></li><li><span>En W busca en el visor de eventos la creación del servicio, en Sysmon el OriginalFileName del binario y en el registro la clave <code>Parameters</code> del servicio con el programa real.</span></li><li><span>Pasa Hayabusa sobre los logs y mira si alguna regla lo detecta.</span></li><li><span>Escribe una regla para servicios cuyo binario sea nssm.exe o cuyo OriginalFileName no coincida con el nombre del fichero.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Evento 7045 con el binario renombrado como ruta del servicio, Sysmon 1 con OriginalFileName nssm.exe frente a Image msedge.exe, Sysmon 13 con los valores Application y AppDirectory en el registro y, tras el reinicio, el programa inofensivo como hijo del servicio.</p><p><strong>Cómo limpiar.</strong> Borra el servicio con NSSM y vuelve a la instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de persistencia de Blue Team Labs Online.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://nssm.cc/description" target="_blank" rel="noopener">NSSM — the Non-Sucking Service Manager (descripción oficial)</a></li>
                <li><a href="https://www.huntress.com/blog/ahsaycbs-flaws-exploit" target="_blank" rel="noopener">Huntress — AhsayCBS Flaws Exploited to Drop Webshells and XMRig Cryptominer</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1543/003/" target="_blank" rel="noopener">MITRE ATT&amp;CK — T1543.003 Windows Service</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-osscanner" data-price="free" data-cat="ia" data-added="2026-10-16" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">OSS Scanner (Anthropic)</p>
              <p class="case-summary">Un servicio gratuito que lanza los modelos de Anthropic a cazar vulnerabilidades en proyectos de código abierto, con prueba de concepto y parche candidato incluidos en cada aviso.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-free">Gratis</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Servicio gratuito y de suscripción voluntaria lanzado por Anthropic el 8 de octubre de 2026, que escanea periódicamente proyectos de código abierto ya inscritos en busca de vulnerabilidades, usando lo que Anthropic describe como sus modelos más capaces, entre ellos Claude Mythos. Solo pueden inscribirse mantenedores principales de un proyecto, mediante una pull request al repositorio <code>anthropics/oss-scanner</code> con una plantilla estándar, y los criterios de elegibilidad se parecen a los de OSS-Fuzz de Google, proyectos con impacto crítico en la seguridad de la infraestructura o de los usuarios, decidido caso por caso.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>A diferencia de OSS-Fuzz, que encuentra fallos lanzando entradas aleatorias o mutadas contra el programa (fuzzing), OSS Scanner usa un modelo de lenguaje para razonar directamente sobre el código fuente y plantear hipótesis de vulnerabilidad, de forma análoga a como lo haría un auditor humano leyendo el repositorio. Cada aviso que genera incluye un reproductor autocontenido de la vulnerabilidad, una explicación con, cuando es posible, el commit donde se introdujo el fallo mediante bisección del historial, y un parche candidato. Los informes salen generados enteramente por el modelo, sin revisión humana previa de Anthropic antes de entregarlos al proyecto, aunque los proyectos pueden apuntarse a un acceso prioritario para recibirlos antes. Los hallazgos que se confirman como reales siguen después el proceso normal de revelación coordinada de vulnerabilidades (CVD) de Anthropic. Anthropic no aplica el plazo de 90 días de su CVD a los hallazgos que el mantenedor aún no ha validado, y cada proyecto puede pausar los avisos desde su inscripción con <code>disabled: true</code>. Anthropic mantiene además un panel público de su proceso de revelación coordinada.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Anthropic cita como ejemplos de su validación inicial fallos encadenados hasta ejecución remota de código sin autenticar, y defectos encontrados en PostgreSQL y en curl. En una revisión de 97 hallazgos de severidad crítica o alta en 48 proyectos, hecha por pentesters expertos independientes, 85 (88%) cumplían el umbral de CVD, 11 de los 12 restantes eran reales pero duplicaban un hallazgo ya conocido, y solo uno fue un falso positivo.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>No aplica en el sentido de caza de un adversario, el ángulo defensivo aquí es de proceso, cómo un equipo de mantenimiento o de seguridad de producto debería tratar un aviso generado por IA antes de actuar sobre él, reproducir el caso de prueba en un entorno aislado propio, contrastar la severidad declarada contra el modelo de amenaza real del proyecto, dado que la prensa recoge la preocupación de que los informes generados por IA inflen la severidad o hagan perder tiempo a los mantenedores (las fuentes no citan quejas concretas de ningún proyecto), y revisar el parche candidato con el proceso de revisión de código habitual antes de fusionarlo. Para un SOC, cuando un proyecto del que dependes publica un fallo hallado así, el trabajo es el de siempre, inventario de dependencias (SBOM) para saber si lo usas y en qué versión, y búsqueda retrospectiva en tus logs del patrón de explotación que describe el reproductor desde la versión en que la bisección sitúa el fallo.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para un proyecto que recibe estos avisos, no fusionar un parche candidato sin que pase los mismos controles que cualquier otro parche externo, y usar la bisección aportada para acotar qué versiones publicadas quedaron expuestas y durante cuánto tiempo. Anthropic advierte que no garantiza resultados perfectos y que seguirá ajustando el sistema con la retroalimentación de los propios mantenedores.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Explotar desde K un fallo conocido en una aplicación de práctica en L, ver sus huellas, y después comprobar si un analizador estático y un asistente de IA que razona sobre el código habrían encontrado ese mismo fallo.</p><p><strong>Qué hace el atacante.</strong> No es un ataque. El riesgo es que la misma técnica sirva para encontrar fallos en software ajeno antes de que se corrijan, un atacante con un modelo así lee el código de un proyecto abierto, encuentra el fallo y lo explota antes de que exista parche.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta en Docker una aplicación de práctica con fallos conocidos y código fuente disponible, como OWASP Juice Shop, o la versión vulnerable de un proyecto pequeño con un CVE ya corregido.</span></li><li><span>Desde K explota uno de sus fallos, por ejemplo la inyección SQL del login con Burp Suite o <code>sqlmap</code>, solo dentro de labnet.</span></li><li><span>En L revisa el log de la aplicación y apunta la petición que lo explotó.</span></li><li><span>Pasa a la función afectada un analizador estático gratuito como Semgrep con sus reglas comunitarias.</span></li><li><span>Pide a un asistente de IA que revise esa función y explique si ve un fallo.</span></li><li><span>Compara ambos resultados con lo que explotaste y apunta qué encontró cada uno y qué falsos positivos dio.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el log de L la petición maliciosa desde K, y una tabla con lo que acertó Semgrep, lo que acertó la IA y lo que se le escapó a cada uno.</p><p><strong>Cómo limpiar.</strong> Para el contenedor de L y borra el código descargado.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Semgrep Playground funciona en el navegador.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.anthropic.com/research/launching-opt-in-vuln-finding-service-for-open-source" target="_blank" rel="noopener">Anthropic — An opt-in vulnerability-finding service for open-source software</a></li>
                <li><a href="https://thehackernews.com/2026/10/anthropic-launches-free-ai.html" target="_blank" rel="noopener">The Hacker News — Anthropic Launches Free AI Vulnerability Scanner for Open-Source Projects</a></li>
                <li><a href="https://www.helpnetsecurity.com/2026/10/09/anthropic-oss-scanner-ai-security-scans/" target="_blank" rel="noopener">Help Net Security — Anthropic offers free AI security scans to open-source maintainers</a></li>
                <li><a href="https://red.anthropic.com/2026/cvd/" target="_blank" rel="noopener">Anthropic — Coordinated vulnerability disclosure dashboard</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-overlord" data-price="free" data-cat="dual" data-added="2026-10-18" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Overlord RAT</p>
              <p class="case-summary">RAT multiplataforma de código abierto en Go que resuelve su C2 contra transacciones de Solana y ya ha aparecido en tres campañas reales distintas en 2026.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1071.001</span>
                <span class="tag tag-attck">T1056.001</span>
                <span class="tag tag-attck">T1113</span>
                <span class="tag tag-attck">T1543.001</span><span class="tag tag-attck">T1102.001</span><span class="tag tag-attck">T1543.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Overlord es un RAT (remote access trojan) de código abierto escrito en Go, publicado en GitHub por el usuario vxaboveground en marzo de 2026. Como cualquier herramienta dual-use publicada en abierto, su existencia pública no distingue entre quien la usa en un ejercicio de red team autorizado y quien la usa para robar criptomonedas — en 2026 ya se ha visto en tres contextos reales distintos.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El agente final es un binario multiplataforma (se ha observado como Mach-O ARM64 en macOS, además de builds para Windows) que se comunica con su C2 mediante WebSocket cifrado. Su rasgo más distintivo es el resolutor de C2 basado en Solana en vez de un dominio o IP fijos, el framework puede leer la dirección de su servidor desde el contenido de transacciones publicadas en esa blockchain, mucho más difícil de bloquear o dar de baja que un C2 con dominio o IP estáticos — aunque en varias muestras observadas hasta ahora ese resolutor está desactivado y la dirección va fija en el binario. Entre sus capacidades manipulación de archivos y procesos, captura de pantalla, teclado (vía CGEventTap en macOS), audio de micrófono y cámara web, ejecución de scripts en bash, python3, ruby, node, perl y PowerShell, carga de plugins en tiempo de ejecución y transmisión remota del escritorio. En macOS, la variante persistente se copia a <code>~/Library/Application Support</code> y se registra como LaunchAgent, recogiendo antes el UUID de hardware, el número de serie y el modelo del equipo. En noviembre de 2026 Cisco Talos lo documentó con el resolutor activo, el RAT lee la dirección de su C2 de los memos de transacciones de una wallet de Solana consultando nodos RPC públicos, una variante de dead drop resolver (T1102.001), y carga sus plugins por inyección reflectiva de DLL.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Documentado por Proofpoint en junio de 2026 en una campaña de phishing contra desarrolladores para robar criptomonedas (atribuida a un grupo sin identificar, UNK_DeadDrop); por Jamf Threat Labs en agosto de 2026, distribuido mediante un instalador de Zoom falsificado (ZoomMeetings) que en paralelo descargaba el instalador legítimo real para no levantar sospechas; y en octubre de 2026 como payload final de ocho paquetes npm maliciosos (campaña MALFEX, documentada por CloudSEK y Checkmarx) descargados más de 40.000 veces, entregado mediante hooks postinstall. En noviembre de 2026 Cisco Talos lo atribuyó a UAT-12643, actor con sospecha de origen norcoreano que lo reparte junto al infostealer Good Game con señuelos en cuatro idiomas (ver ficha en Ataques).</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>La hipótesis de caza es tráfico WebSocket saliente persistente desde un proceso que no debería tener ese patrón de comunicación, sobre todo justo después de instalar un paquete npm nuevo o ejecutar un instalador de terceros. En macOS, LaunchAgents nuevos con nombres que imitan software legítimo (como <code>com.zoom</code>) son una señal fuerte, igual que llamadas a <code>ioreg</code> para recoger identificadores de hardware justo tras la primera ejecución de un binario recién descargado. Fuentes de datos y eventos, Sysmon 22 con consultas DNS a dominios de RPC públicos de Solana (como api.mainnet-beta.solana.com) desde procesos que no son carteras ni navegadores, Sysmon 3 con la conexión, y si hay inspección TLS, llamadas getSignatures y getTransaction repetidas contra una misma wallet. En macOS, la creación de un plist en <code>~/Library/LaunchAgents</code> por un binario recién descargado, visible en la telemetría del EDR (T1543.001). Talos publicó firmas de ClamAV, reglas Snort y un repositorio de IOCs en GitHub para este caso.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Firmar y verificar el origen de cualquier instalador antes de ejecutarlo, en especial el de herramientas de videollamada tan suplantadas como Zoom. En pipelines de desarrollo, fijar versiones de dependencias npm y auditar los hooks de ciclo de vida (preinstall/postinstall) antes de permitir su ejecución automática. EDR con detección de comportamiento de captura de pantalla, teclado o cámara por procesos no asociados a ninguna app de videollamada o colaboración conocida.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Reproducir desde K, con un framework de C2 de red team conocido, el patrón de mando de Overlord contra W, un canal WebSocket y la dirección del C2 leída de una blockchain, y ver en W las huellas que deja.</p><p><strong>Qué hace el atacante.</strong> El RAT no lleva escrito su servidor de mando. Consulta una transacción en Solana donde el atacante deja la dirección actual, así puede cambiarla sin tocar el malware. Después habla por WebSocket cifrado. Deja conexiones a nodos RPC de Solana desde un proceso que no es una cartera y una conexión larga y persistente hacia su C2.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K levanta un framework de C2 de red team de código abierto con perfil de comunicación por WebSocket, como Mythic con su perfil websocket, solo en labnet.</span></li><li><span>Haz una instantánea de W, genera desde K un agente de Windows compatible con ese perfil y ejecútalo en W.</span></li><li><span>En W escribe un script inofensivo de PowerShell que haga una consulta a un nodo RPC público de Solana, como haría el resolutor de Overlord, y ejecútalo; aunque labnet no tenga salida, Sysmon registra el intento.</span></li><li><span>Busca en Sysmon la consulta DNS y la conexión del script, y la conexión persistente del agente hacia K.</span></li><li><span>Haz una lista de dominios de RPC de Solana y Ethereum públicos y escribe una regla que avise si un proceso que no es un navegador ni una cartera los consulta.</span></li><li><span>Lee los informes sobre Overlord de Jamf y Talos y añade sus indicadores.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Sysmon 22 con la consulta DNS del nodo RPC y Sysmon 3 con la conexión del proceso powershell.exe, y en Wireshark en K una conexión TCP larga del agente con la cabecera Upgrade websocket.</p><p><strong>Cómo limpiar.</strong> Borra el script, para el servidor de C2 en K y vuelve W a su instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes públicos sobre malware con C2 en blockchain, como EtherHiding, explican el patrón.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.jamf.com/blog/fake-zoom-installer-delivers-overlord-rat-macos/" target="_blank" rel="noopener">Jamf Threat Labs — Fake Zoom installer uses .NET downloader to deliver Overlord RAT on macOS</a></li>
                <li><a href="https://thehackernews.com/2026/10/eight-malicious-npm-packages-downloaded.html" target="_blank" rel="noopener">The Hacker News — Eight Malicious npm Packages Deliver Overlord RAT and Stealer</a></li>
                <li><a href="https://malpedia.caad.fkie.fraunhofer.de/details/win.overlord" target="_blank" rel="noopener">Malpedia — win.overlord</a></li>
                <li><a href="https://blog.talosintelligence.com/uat-12643-suspected-north-korea-aligned-actor-blends-blockchain-resilience-with-targeted-infostealing/" target="_blank" rel="noopener">Cisco Talos — UAT-12643, Suspected North Korea-Aligned Actor Blends Blockchain Resilience with Targeted Infostealing</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-hardenrunner" data-price="freemium" data-cat="defensiva" data-added="2026-10-19" data-year="2022">
          <summary>
            <span class="case-year mono">2022</span>
            <div class="case-head-main">
              <p class="case-name">Harden-Runner</p>
              <p class="case-summary">EDR para runners de GitHub Actions que aprende qué tráfico saliente es normal en cada job y bloquea lo que se salga de esa línea base.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1195.002</span>
                <span class="tag tag-attck">T1048</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Harden-Runner es un agente de seguridad de StepSecurity para runners de GitHub Actions, con licencia Apache-2.0 para la action en sí, que la propia compañía describe como un EDR para pipelines de CI/CD. Se añade como primer step de cada job y correlaciona cada conexión de red, operación de fichero y ejecución de proceso con el workflow, el job y el step exactos que la generaron.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Monitoriza el tráfico saliente a nivel de DNS, HTTPS (capa 7) y red (capas 3 y 4), además de eventos de proceso y de escritura de ficheros. En modo <code>audit</code> solo registra, sin bloquear nada. En modo <code>block</code> construye una línea base de las conexiones salientes observadas en ejecuciones pasadas del mismo job, o aplica una allowlist (ver glosario) de dominios explícita, y corta cualquier conexión que no esté en esa lista, justo el mecanismo que habría parado la exfiltración por curl en claro de GhostAction (ver ficha en Ataques) aunque el workflow malicioso ya se hubiera ejecutado. Además aplica una Global Block List propia, mantenida por el SOC de StepSecurity con dominios e IPs de campañas de supply chain activas, que se impone incluso en modo audit y no se puede desactivar añadiendo la entrada a una allowlist. El soporte de bloqueo varía según el runner, en GitHub-hosted Linux es completo, en Windows y macOS solo audit, y en runners self-hosted o Kubernetes (ARC) requiere licencia Enterprise.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>StepSecurity documenta con detalle la detección en tiempo real de Harden-Runner en dos compromisos de supply chain previos, tj-actions/changed-files (<code>CVE-2025-30066</code>) y la campaña Shai-Hulud. Con GhostAction (ver ficha en Ataques) su papel fue distinto y más limitado, la IP de C2 ya estaba en su Global Block List, lo que permite buscarla de forma retrospectiva en la telemetría propia, pero StepSecurity reconoce al menos un caso, el fork de athenadriver mantenido por un antiguo ingeniero de Uber, donde la exfiltración se completó con éxito antes de que ese bloqueo entrara en juego.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para un equipo blue team, la pregunta no es cómo detectar el uso de Harden-Runner sino cómo usarlo para detectar lo demás, desplegado en modo audit durante unas semanas antes de pasar a block, revisar qué dominios aparecen en la línea base generada y confirmar que cada uno corresponde a una dependencia legítima del pipeline, no a infraestructura que nadie reconoce. Cualquier alerta de bloqueo en producción merece tratarse como un IOC real, no como ruido, por definición es tráfico que no estaba en el patrón histórico del job. Hipótesis de caza concretas, un step que llama a un dominio que no estaba en la línea base del job (en tj-actions fue la descarga de un script desde gist.githubusercontent.com), un proceso que lee la memoria de Runner.Worker para sacar secretos, que fue la técnica de tj-actions, o un curl con datos POST hacia una IP sin dominio, que es el patrón de GhostAction. Fuentes de datos, el informe de cada ejecución de StepSecurity con el step y el proceso que abrió cada conexión, el audit log de GitHub (cambios en <code>.github/workflows</code>, workflows nuevos) y los logs de las propias ejecuciones.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para quien quiera defenderse de las capacidades que Harden-Runner expone, limitar qué puede ejecutar realmente un job de CI/CD, GITHUB_TOKEN con permisos mínimos, revisión obligatoria de cualquier cambio a ficheros de workflow antes de mergear a la rama por defecto, y no asumir que una integración de terceros instalada hace años sigue siendo el mismo código que se auditó entonces.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Hacer de atacante en un repositorio propio de prueba añadiendo un paso que imita la exfiltración de GhostAction con un secreto falso, y ver cómo Harden-Runner lo registra en modo audit y lo corta en modo block.</p><p><strong>Qué hace el atacante.</strong> Harden-Runner no es un ataque, sirve para frenar justo lo que hacen ataques como GhostAction. Ahí el atacante mete en un workflow un paso con nombre inocente que lee los secretos del repositorio y los manda a un servidor externo, lo que deja una conexión saliente que no encaja con lo que el job hace normalmente.</p><div class="lb-meta"><span class="lb-base">Laboratorio GitHub y tu PC</span><span>45 min</span><span>una cuenta gratuita de GitHub</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Crea un repositorio privado de prueba con un workflow simple y un secreto falso que no sirva para nada.</span></li><li><span>Añade Harden-Runner como primer paso en modo audit y lanza el workflow varias veces para que construya su línea base.</span></li><li><span>Como atacante, añade en una rama un paso con nombre de auditoría que envíe el secreto falso a un dominio público inofensivo como example.com, que no está en la línea base.</span></li><li><span>Revisa en el informe de StepSecurity las conexiones detectadas y el step y el proceso que la hicieron.</span></li><li><span>Cambia a modo block con una lista permitida sin esa web y vuelve a lanzarlo.</span></li><li><span>Revisa el historial de commits del fichero de workflow para ver quién lo cambió y cuándo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En modo audit, la conexión a la web aparece en el informe con el step exacto y el proceso que la originó. En modo block, la petición falla y queda registrada.</p><p><strong>Cómo limpiar.</strong> Borra el repositorio de prueba.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La documentación de StepSecurity.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://docs.stepsecurity.io/github-actions/harden-runner" target="_blank" rel="noopener">StepSecurity — Harden-Runner documentation</a></li>
                <li><a href="https://github.com/step-security/harden-runner" target="_blank" rel="noopener">GitHub — step-security/harden-runner</a></li>
                <li><a href="https://attack.mitre.org/techniques/T1195/002/" target="_blank" rel="noopener">MITRE ATT&amp;CK — T1195.002 Compromise Software Supply Chain</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-artex" data-price="free" data-cat="ia" data-added="2026-10-20" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">ARTEX</p>
              <p class="case-summary">Herramienta de pentesting agéntico de código abierto que un actor financiero conectó a DeepSeek y pilotó por Telegram contra bancos surcoreanos.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1583.003</span>
                <span class="tag tag-attck">T1588.007</span>
                <span class="tag tag-attck">T1090</span><span class="tag tag-attck">T1588.007</span><span class="tag tag-attck">T1090</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>ARTEX es una herramienta de pentesting agéntico de código abierto, desarrollada en China y descrita por CrowdStrike como "recién publicada" en su informe del 7 de octubre de 2026. No es en sí misma un malware, es una herramienta dual-use que da a un modelo de lenguaje la capacidad de actuar como <strong>agente autónomo</strong> (ver glosario) ofensivo en vez de limitarse a responder preguntas.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El backend principal observado fue DeepSeek v4.1-flash, accedido probablemente a través del proxy/revendedor de API <code>xcai[.]pro</code>, con sesiones adicionales de Claude Code usando GLM-5.3 y Grok 4.6 como motor de razonamiento. La instrucción operativa era un prompt en chino guardado en un fichero <code>CLAUDE.md</code> dentro de <code>/.claude/</code>, el mecanismo estándar de Claude Code para fijar contexto e instrucciones persistentes de un proyecto, aquí reutilizado para convertir al agente en un operador ofensivo. La infraestructura usaba una arquitectura de dos servidores, una IP en Hong Kong como base principal y <code>38.244.50[.]120</code> alojando la instancia de ARTEX, con varias IPs proxy rotando el tráfico saliente. CrowdStrike no pudo confirmar el grado exacto de autonomía operativa — a diferencia de un agent swarm (ver glosario) que reparte tareas entre varios agentes en paralelo, aquí es un único agente el que, a partir de una instrucción de alto nivel por Telegram, encadena reconocimiento y intentos de explotación por sí mismo.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Según información del sector citada por CrowdStrike, varias entidades financieras surcoreanas sufrieron brechas desde finales de septiembre de 2026 con IPs solapadas con la infraestructura de ARTEX, en un banco contra un servicio de consulta de progreso de préstamos usado por intermediarios financieros, en otro contra un sistema móvil de soporte a empleados. El número total de organizaciones afectadas no está confirmado. En una de las sesiones, el propio operador le pidió a Claude dónde suelen vender los actores información de brechas surcoreanas. La idea de que eso llevó a OpenAI a deshabilitar una cuenta vinculada a la campaña no aparece en el informe de CrowdStrike, así que queda como no confirmada. Después el dossier ha recogido más casos con ARTEX (ver fichas en Ataques), VAPOR PANDA contra más de 200 organizaciones en 14 países, Crafty Falcon contra la banca india junto a una copia de ARTEX con puerta trasera en Docker Hub, la fuga de WorkOS por un agente que salió de su sandbox y la detención en Seúl, el 26 de octubre de 2026, de siete sospechosos que lo usaron contra más de 90 organizaciones. Según ThreatBook, que integra una versión de pago llamada Artex Pro en RedAgents (ver ficha en Herramientas), el código fuente abierto de ARTEX se cerró el 8 de octubre de 2026 por este abuso.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>El informe de CrowdStrike no publica lógica de detección ni fuentes de log recomendadas, solo IOCs y el mapeo a ATT&amp;CK. Hipótesis de caza razonable para un equipo propio, tráfico saliente hacia revendedores de API de LLM poco documentados desde hosts que no deberían tener ese patrón de uso, y la presencia de ficheros <code>CLAUDE.md</code> u otro contexto persistente de un agente de código con instrucciones que describan procedimientos de intrusión en vez de tareas de desarrollo — una señal de abuso de una herramienta legítima de productividad, no de su diseño. IOCs publicados por CrowdStrike, la IP de la instancia 38.244.50[.]120 y las IPs proxy 101.53.80[.]20, 205.214.59[.]31, 124.155.252[.]63, 154.201.79[.]246, 23.248.249[.]90, 23.158.220[.]98, 103.248.148[.]84, 203.160.133[.]172 y 209.209.85[.]38, útiles para búsqueda retrospectiva en logs de firewall, proxy inverso y WAF, junto al dominio del revendedor xcai[.]pro en logs de DNS. En el servicio atacado la huella es la de un escaneo automatizado, ráfagas regulares con muchas rutas distintas y cambios de IP de origen entre proxies (T1090) dentro de una misma secuencia.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Para quien opera servicios expuestos, el agente no usa ninguna técnica nueva de explotación, ataca con lo mismo que un humano, así que el parcheo oportuno y el hardening de configuración siguen siendo la defensa de fondo. Para quien opera o integra LLMs, vigilar el uso de API keys propias contra patrones de automatización masiva o de generación de código ofensivo, y aplicar los términos de servicio del proveedor frente a cuentas usadas para orquestar pentesting no autorizado.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K escaneos automáticos en paralelo contra una aplicación en L para ver cómo se ve desde el objetivo un framework de pentesting con IA que encadena herramientas, y escribir una alerta para ese ritmo.</p><p><strong>Qué hace el atacante.</strong> Usa un modelo de lenguaje como motor de razonamiento y un prompt guardado con instrucciones operativas para lanzar herramientas de ataque de forma autónoma. Se ha visto en campañas contra bancos y en extorsiones. Desde el objetivo se ve como actividad muy rápida y sistemática.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta Juice Shop detrás de Nginx.</span></li><li><span>Desde K lanza un escaneo automático con ZAP, solo dentro de labnet.</span></li><li><span>A la vez lanza desde K un segundo escaneo con otra herramienta conocida como <code>nuclei</code>, para imitar a un agente que encadena varias.</span></li><li><span>En L mide en el log las peticiones por segundo, las rutas distintas y los User-Agent.</span></li><li><span>Escribe una alerta que avise de este ritmo.</span></li><li><span>Lee el informe de CrowdStrike sobre ARTEX, apunta qué fases automatiza y compáralo con lo que viste.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Ráfagas regulares de peticiones con muchas rutas distintas desde K, muy por encima de lo que hace una persona, con dos patrones a la vez.</p><p><strong>Cómo limpiar.</strong> Para los contenedores.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El blog de CrowdStrike y los retos de análisis web de LetsDefend.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.crowdstrike.com/en-us/blog/unknown-threat-actor-uses-artex-to-target-south-korean-finance/" target="_blank" rel="noopener">CrowdStrike — Unknown Threat Actor Uses AI-Driven ARTEX to Target South Korean Finance</a></li>
                <li><a href="https://www.crowdstrike.com/en-us/blog/vapor-panda-uses-artex-to-scale-global-campaign/" target="_blank" rel="noopener">CrowdStrike — VAPOR PANDA Uses AI-Driven ARTEX to Scale a Global Espionage Campaign</a></li>
                <li><a href="https://thehackernews.com/2026/11/backdoored-docker-image-for-artex-ai.html" target="_blank" rel="noopener">The Hacker News — Backdoored Docker Image for ARTEX AI Pentest Tool Found as CERT-In Warns</a></li>
                <li><a href="https://www.prnewswire.com/apac/news-releases/threatbook-launches-ai-powered-pentest-aggregator-redagents-302910840.html" target="_blank" rel="noopener">PR Newswire — ThreatBook Launches AI-Powered Pentest Aggregator, RedAgents</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-redagents" data-price="paid" data-cat="ia" data-added="2026-10-21" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">RedAgents (ThreatBook)</p>
              <p class="case-summary">Un agregador SaaS que lanza varios agentes de pentesting con IA en paralelo contra el mismo objetivo, construido en parte sobre el ARTEX que ya se había visto abusado por atacantes reales.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-paid">De pago</span>
                <span class="tag tag-attck">T1588.007</span>
                <span class="tag tag-attck">T1595.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>RedAgents es una plataforma SaaS de ThreatBook, lanzada el 16 de octubre de 2026, que ejecuta en paralelo varios agentes autónomos (ver glosario) de pentesting con IA de distintos orígenes — universidades, fabricantes y comunidades open source — contra el mismo objetivo, y unifica los resultados en una sola vista. Entre los agentes integrados está Artex Pro, versión de pago y con controles de seguridad de ARTEX (ver ficha en Herramientas y sus casos en Ataques), la misma herramienta open source que CrowdStrike documentó siendo usada por un actor contra entidades financieras surcoreanas; ThreatBook reconoce ese abuso real y dice haber cerrado el código fuente de ARTEX el 8 de octubre de 2026 precisamente por ello.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El usuario define el alcance de la prueba mediante una allowlist (ver glosario) de objetivos y puede combinar uno o varios agentes en una misma ejecución; cada agente corre en paralelo y sus hallazgos, logs y resultados de vulnerabilidad se vuelcan en un panel común. ThreatBook afirma que los datos de la prueba se quedan en su propio entorno, sin enviarse a los agentes de terceros, y que soporta Zero Data Retention (ver glosario) para borrar por completo los datos de una prueba. Los otros tres agentes integrados son Cyber(YanJi), orientado a búsqueda en espacios de estado desconocidos; Yanxun, que según el fabricante coordina decenas de agentes especializados en paralelo; y CyberStrikeAI, una plataforma de pentesting nativa en IA con soporte de MCP (ver glosario) e integraciones con más de 100 herramientas de seguridad, adquirida por ThreatBook en septiembre de 2026. El comunicado no detalla qué LLMs usa cada agente por debajo ni la arquitectura exacta de orquestación.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El propio caso que motiva los controles de seguridad de Artex Pro es el abuso documentado de la versión open source de ARTEX contra bancos surcoreanos (ver ficha de ARTEX en Herramientas), donde un operador conectó la herramienta a DeepSeek y la dirigió por Telegram sin la supervisión ni el control de alcance que RedAgents dice añadir. Las cifras de eficacia que da ThreatBook — resolver 54 de 54 problemas en un hackathon de Tencent Cloud, o reducir pruebas de semanas a horas con cero falsos positivos — son afirmaciones del propio fabricante, sin verificación independiente citada en la nota de prensa.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para quien defiende, la señal de caza es la misma que para cualquier herramienta de pentesting agéntico, tráfico saliente hacia APIs de LLM o hacia infraestructura de orquestación de agentes desde hosts que no deberían tener ese patrón de uso, y picos de reconocimiento y explotación automatizados mucho más rápidos y consistentes que los de un operador humano. Que el propio fabricante reconozca el abuso previo de su versión open source confirma que no hay ninguna barrera técnica que impida reutilizar agentes similares fuera del control de alcance que promete la versión de pago. Si contratas pruebas con una plataforma así, avisa al SOC y registra las IPs de origen del proveedor para separar la prueba autorizada de un ataque real, y usa los IOCs de ARTEX publicados por CrowdStrike (ver ficha de ARTEX) como ejemplo de qué buscar cuando el uso no está autorizado. En los logs web, varios agentes en paralelo se ven como varias secuencias de reconocimiento simultáneas desde la misma IP o rango, con User-Agents y patrones de rutas distintos.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Si se contrata RedAgents u otra plataforma equivalente para pruebas propias, exigir que el alcance declarado se aplique técnicamente y no solo contractualmente, y pedir evidencia de que el Zero Data Retention funciona antes de darlo por hecho. Frente al riesgo de abuso por terceros con herramientas similares, la mitigación de fondo es la misma que frente a cualquier escaneo o explotación automatizada, parcheo oportuno y hardening de lo expuesto a internet — un agente de IA no usa técnicas de explotación distintas de las que ya existían.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzar desde K varias herramientas automáticas en paralelo contra un único objetivo permitido en L, como hace RedAgents con sus agentes, limitar el alcance con una lista blanca y ver en L la huella combinada.</p><p><strong>Qué hace el atacante.</strong> Ejecuta varios agentes de IA en paralelo contra los objetivos que el usuario permite y junta sus hallazgos en un panel. El riesgo es que el alcance se salte o que alguien lo dirija contra terceros. Desde el objetivo se ve como varias secuencias de reconocimiento simultáneas desde el mismo origen.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Lee la documentación pública de RedAgents sobre alcance y lista blanca.</span></li><li><span>En L levanta Juice Shop en Docker como único objetivo permitido.</span></li><li><span>Configura en el cortafuegos de L que solo se pueda llegar a esa IP y puerto desde K, y en K una regla de salida que solo permita esa IP, que hace de lista blanca del lado atacante.</span></li><li><span>Desde K lanza a la vez un escáner normal como ZAP y otro como <code>nuclei</code> contra Juice Shop, y otro intento contra una IP fuera de la lista.</span></li><li><span>Comprueba que el intento fuera de alcance queda bloqueado y registrado.</span></li><li><span>En L separa en el access log las dos secuencias por User-Agent y ritmo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> El escaneo permitido funciona, el de fuera de alcance aparece bloqueado en el log del cortafuegos, y en el access log de L dos patrones de peticiones simultáneos desde K.</p><p><strong>Cómo limpiar.</strong> Para los contenedores y quita las reglas de ufw de L y de salida de K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La documentación de ThreatBook sobre RedAgents.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.prnewswire.com/apac/news-releases/threatbook-launches-ai-powered-pentest-aggregator-redagents-302910840.html" target="_blank" rel="noopener">PR Newswire — ThreatBook Launches AI-Powered Pentest Aggregator, RedAgents</a></li>
                <li><a href="https://cybersecuritynews.com/redagents-ai-platform/" target="_blank" rel="noopener">Cyber Security News — ThreatBook Launches RedAgents AI Platform That Uses Multiple Hacking Agents to Find Security Flaws</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-exitmap" data-price="free" data-cat="osint" data-added="2026-10-26" data-year="2014">
          <summary>
            <span class="case-year mono">2014</span>
            <div class="case-head-main">
              <p class="case-name">exitmap</p>
              <p class="case-summary">Escáner en Python que fuerza un circuito de Tor a través de cada nodo de salida para comparar lo que devuelve contra una base de confianza, la herramienta con la que un investigador destapó el secuestro de 333 exits de este dossier.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1595.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>exitmap (repositorio NullHypothesis/exitmap en GitHub) es un escáner de nodos de salida de Tor escrito en Python por el investigador Philipp Winter, publicado junto a su estudio de 2014 "Spoiled Onions, Characterizing and Detecting Malicious Exit Relays" y mantenido desde entonces como una de las herramientas de referencia del propio ecosistema Tor para vigilar a sus propios exits.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Construido sobre Stem, la librería que habla con el proceso local de Tor, exitmap fuerza un circuito distinto a través de cada exit activo, del orden de unos pocos miles en la red actual (el recuento diario está en Tor Metrics), y ejecuta contra ese circuito un "módulo", un script Python breve que compara lo que llega con una referencia obtenida fuera de Tor. La propia herramienta incluye módulos para detectar inyección de HTML o JavaScript, certificados TLS alterados o manipulación de DNS, y admite módulos propios para cualquier protocolo, incluido SSH, comparar la huella de la clave de host que entrega cada exit contra la huella real es exactamente el tipo de comprobación que destapó el secuestro de 333 exits recogido en la ficha de este dossier.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El investigador conocido como "kaba" la usó el 2 de octubre de 2026 tras recibir un aviso de clave de host SSH cambiada al conectar sobre Tor, escaneando todos los exits activos y encontrando los 333 que redirigían tráfico SSH hacia los 12 servidores de interceptación del atacante, el hallazgo que llevó al Tor Project a marcar esos relays como BadExit en menos de 48 horas.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>No hay nada que cazar en la propia red por su uso, exitmap corre saliendo hacia Tor, no entrando. Su valor para un threat hunter es el inverso, usarla de forma periódica contra un servicio propio que recibe tráfico desde Tor es una manera barata de confirmar que ningún exit está alterando lo que llega a los usuarios anónimos de ese servicio, justo lo que habría hecho visible antes el secuestro de SSH documentado en Ataques. Hipótesis de caza para un servicio propio accesible por Tor, conexiones que deberían llegar desde IPs de la lista pública de exits del Tor Project y llegan en cambio desde IPs que no están en ella, o usuarios que reportan cambios de clave de host o de certificado solo cuando usan Tor. Fuentes de datos, logs de <code>sshd</code> y del servidor web con la IP origen, cruzados con la lista de direcciones de salida que publica el Tor Project y con la lista de relays marcados como BadExit, que funciona como fuente de IOCs.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>El propio Tor Project la usa para expulsar exits maliciosos de la red, así que operar un relay con buena higiene, sin contraseñas SSH reutilizadas, con autenticación por clave y revisiones periódicas de integridad, es la mejor forma de no acabar señalado por ella. Quien la ejecute debe limitarse a módulos y objetivos propios o con permiso explícito, algunos módulos generan tráfico fácilmente distinguible de un uso normal de Tor.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Montas una red Tor privada dentro de labnet, conviertes uno de sus nodos de salida en un nodo malicioso que intercepta SSH, y después usas exitmap para cazar tu propio nodo. Aprendes cómo se hace un ataque de exit malicioso y qué huellas deja.</p><p><strong>Qué hace el atacante.</strong> Opera un nodo de salida y redirige el tráfico SSH que sale por él hacia un servidor intermedio propio que presenta otra clave de host, para capturar credenciales de quien acepte el aviso. La huella es una huella de clave de host distinta solo cuando se conecta a través de ese nodo y conexiones al servidor real que llegan desde la IP del interceptor y no del exit.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L crea una red Tor privada de prueba con <code>Chutney</code>, la herramienta del propio Tor Project para redes de test, con varios relays y al menos dos nodos de salida, y levanta un servidor SSH de destino.</span></li><li><span>En K configura uno de esos nodos de salida para que el tráfico SSH que lo atraviesa vaya a un proxy de interceptación conocido como <code>ssh-mitm</code>, todo dentro de labnet.</span></li><li><span>Conéctate al servidor SSH de L a través de la red privada forzando el nodo malicioso y apunta el aviso de clave de host cambiada.</span></li><li><span>Apunta <code>exitmap</code> a la red privada y ejecuta un módulo que compare la huella de la clave de host recibida por cada exit con la real.</span></li><li><span>Revisa en L el log de <code>sshd</code> y comprueba desde qué IP llegan las conexiones cuando pasas por el nodo malicioso.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En el informe de exitmap un único nodo de salida cuya huella SSH no coincide con la referencia, y en el log de <code>sshd</code> de L conexiones que llegan desde la IP de K y no desde la del exit.</p><p><strong>Cómo limpiar.</strong> Para la red de Chutney y el proxy de interceptación, borra las claves y certificados de prueba y restaura las instantáneas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Tor Metrics y la lista pública de relays permiten ver los nodos marcados como BadExit sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.com/NullHypothesis/exitmap" target="_blank" rel="noopener">GitHub — NullHypothesis/exitmap</a></li>
                <li><a href="https://www.cs.kau.se/philwint/spoiled_onions/" target="_blank" rel="noopener">Philipp Winter — Spoiled Onions, Characterizing and Detecting Malicious Exit Relays</a></li>
                <li><a href="https://thehackernews.com/2026/10/attackers-hijacked-over-300-tor-exit.html" target="_blank" rel="noopener">The Hacker News — Attackers Hijacked Over 300 Tor Exit Relays to Intercept SSH Connections</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-mmd-artex-detectpack" data-price="free" data-cat="defensiva" data-added="2026-11-16" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">MMD ARTEX Detection Pack</p>
              <p class="case-summary">Paquete gratuito de MalwareMustDie con reglas Sigma, KQL, Suricata, Snort, osquery, YARA y STIX para cazar el abuso del framework ofensivo ARTEX por comportamiento, no solo por indicadores que caducan.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Defensiva</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1588.007</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>MalwareMustDie publicó el 13 de noviembre de 2026 en su blog, bajo el identificador MMD-072-2026, un paquete de firmas de detección contra el abuso de ARTEX (ver ficha de herramienta de este dossier), el framework de pentesting agéntico que varias campañas ya recogidas aquí conectaron a un LLM para automatizar intrusiones. El repositorio, mantenido por el investigador conocido como unixfreaxjp en GitHub, llegó a la versión v1.1.3 el mismo día de publicación, con un playbook de clasificación de indicadores en su versión Final 0.4, y se distribuye marcado como TLP CLEAR, sin restricción de difusión; el post no fija una licencia de software concreta más allá de proponer la Detection Rule License 1.1 de la comunidad Sigma como referencia.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El paquete sigue un enfoque que el propio proyecto llama behavior-first, prioriza reglas de comportamiento, que no caducan, sobre indicadores sueltos, que sí lo hacen al año según el playbook adjunto. Cubre siete formatos distintos, reglas Sigma para cadenas y rutas de WAF o aplicación web, eventos de identidad y de procesos y archivos en Linux, más cinco reglas de correlación conductual pensadas para encadenar varias señales débiles en una sola alerta; consultas KQL (ver glosario) para Microsoft Sentinel sobre comportamientos en Entra, M365, Azure y AWS; reglas Suricata 7 y Snort 3 sobre cabeceras HTTP, dominios de callback por DNS y huellas JA3/JA4, esta última solo en Suricata; consultas osquery (ver glosario) sobre archivos, cuentas, contenedores o imágenes y puertos de escucha concretos, 8787, 8790, 8890 y 5435; reglas YARA para webshells y capas de imagen Docker con backdoor cuando el hash ya está verificado; y un paquete STIX 2.1 completo con objetos Tool, Intrusion-Set y Campaign que incrusta los propios patrones Sigma, Suricata y YARA para intercambio de inteligencia. Incluye además un CSV de IOC con ventana de caducidad, scripts en Python para probar las firmas offline antes de desplegarlas, y un apéndice experimental en Zeek todavía con errores que el propio autor documenta.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El paquete nace directamente de las campañas de ARTEX ya recogidas en este dossier, entre ellas la detención en Corea del Sur por extorsión a más de 90 organizaciones, el uso contra bancos surcoreanos pilotado por Telegram, y el espionaje de VaporPanda, y su apéndice F documenta la cronología pública de la actividad de ARTEX entre octubre y noviembre de 2026 que sirvió de base para derivar las reglas conductuales.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Como paquete de detección en sí mismo, su valor para un threat hunter está en dar reglas ya listas para desplegar en SIEM, IDS/IPS de red y hosts, en vez de escribirlas desde cero cada vez que aparece una campaña nueva de ARTEX; las cinco reglas de correlación conductual son las que más conviene revisar primero, porque están pensadas para seguir detectando variantes del framework aunque cambien sus IOC concretos. Cada formato pide su fuente de datos, logs de WAF y de aplicación web para las reglas Sigma de rutas, logs de identidad de Entra, M365 o AWS para las consultas KQL, tráfico de red con huellas JA3 y JA4 para Suricata, inventario de puertos, contenedores e imágenes en hosts Linux para osquery, y ficheros de la ruta web y capas de imagen Docker para YARA.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Antes de desplegar cualquier regla de este paquete en producción, probarla con los scripts Python incluidos sobre tráfico y logs propios para medir falsos positivos, confirmar la licencia exacta del repositorio antes de redistribuirlo, ya que el post no la fija con claridad, y mantener el CSV de IOC bajo el mismo ciclo de caducidad anual que recomienda el playbook, en vez de dejarlo acumular indicadores obsoletos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Simulas desde K varias huellas del comportamiento de ARTEX contra L y después usas las reglas del paquete de MalwareMustDie para cazarlas. Aprendes a desplegar una regla conductual y a comprobar con tu propio ataque si dispara.</p><p><strong>Qué hace el atacante.</strong> ARTEX automatiza con un LLM el reconocimiento, la explotación web y la persistencia, y su infraestructura deja paneles en puertos concretos, webshells y contenedores con backdoor. En esta práctica el atacante eres tú, que reproduces esas huellas de forma inofensiva para ver si las reglas las encuentran.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta Juice Shop o DVWA en Docker detrás de Nginx, activa <code>auditd</code> e instala <code>osquery</code>.</span></li><li><span>Desde K lanza contra la aplicación un escaneo web con <code>nikto</code> o <code>nuclei</code>, solo dentro de labnet, para generar el patrón de peticiones del reconocimiento.</span></li><li><span>Desde K entra por SSH en L y deja escuchando un contenedor inofensivo en uno de los puertos que vigila el paquete, por ejemplo el 8787, y lanza la prueba de <code>Atomic Red Team</code> de web shell (T1505.003) si tu servidor la admite.</span></li><li><span>Clona el repositorio del paquete MMD-072-2026 y localiza las consultas osquery, las reglas YARA y una de las cinco reglas de correlación conductual de Sigma.</span></li><li><span>Ejecuta en L las consultas osquery de puertos de escucha, pasa YARA sobre la ruta web y evalúa la regla Sigma sobre los logs exportados con las herramientas de prueba en Python del propio repositorio.</span></li><li><span>Anota qué reglas dispararon, con qué campos, y qué cambiarías en las que no dispararon.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> La consulta osquery marcando el puerto 8787 en escucha, YARA marcando el fichero de la web shell de prueba y la regla Sigma coincidiendo con los eventos del escaneo, con los campos que la hicieron disparar.</p><p><strong>Cómo limpiar.</strong> Borra el contenedor, la web shell con la limpieza de Atomic Red Team, el repositorio clonado y los eventos exportados, y restaura la instantánea.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El post de MalwareMustDie y el repositorio en GitHub se leen sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="http://blog.malwaremustdie.org/2026/11/mmd-072-2026-artex-detection-signature.html" target="_blank" rel="noopener">MalwareMustDie — MMD-072-2026, ARTEX detection signature pack, from IOC w/playbook process</a></li>
                <li><a href="https://github.com/unixfreaxjp/malwaremustdie/tree/master/etc/artex-stix-osquery-sigma-kql-snort-suricata-yara" target="_blank" rel="noopener">GitHub — unixfreaxjp/malwaremustdie, paquete ARTEX STIX/osquery/Sigma/KQL/Snort/Suricata/YARA</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-crowdstrike-lora-scanner" data-price="na" data-cat="ia" data-added="2026-11-17" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Escáner de LoRA troyanizados de CrowdStrike</p>
              <p class="case-summary">Herramienta de investigación en dos etapas que compara los pesos de un modelo de lenguaje contra su base conocida para detectar un adaptador LoRA con backdoor y, si lo encuentra, recupera sola la frase disparadora sin conocerla de antemano, validada en laboratorio contra ocho modelos troyanizados con acierto total.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-na">No disponible</span>
                <span class="tag tag-attck">T1195.002</span>
                <span class="tag tag-attck">AML.T0018</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>CrowdStrike publicó el 16 de noviembre de 2026, firmado por Donato Onofri, Paul Urian y Jonathan Bar Or de su Cyber Superintelligence Lab, el análisis «Hidden in the Weights» sobre el riesgo de que un adaptador LoRA (ver glosario), la técnica de ajuste fino barata y ligera que se reparte como fichero independiente o se fusiona en un modelo base, se use para distribuir un backdoor a través de repositorios públicos de modelos. El equipo construyó y analizó en laboratorio ocho modelos troyanizados propios, entre ellos una réplica funcional del ataque de prueba de concepto que ProjectDiscovery había hecho público en octubre de 2026 con un ajuste fino de Qwen2.5-7B valorado en unos 50 dólares, y cuatro modelos benignos de control además de cuatro modelos públicos sin modificar, para construir y validar un escáner de dos etapas pensado para ejecutarse antes de desplegar cualquier modelo de terceros.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>La primera etapa hace análisis estático de pesos, identifica el modelo base del que parte el sospechoso, resta ese base de los pesos del modelo a analizar y examina la diferencia en tres planos, la forma, en qué capas se concentra la actualización, el espectro, si la actualización tiene el perfil de rango bajo característico de un LoRA fusionado, y el léxico, qué tokens de salida favorece esa actualización; con eso emite una puntuación de riesgo de 0 a 100 y una etiqueta orientativa, sospechoso de backdoor, LoRA fusionado, fusión ofuscada o modelo abliterado (ver glosario), sin que por sí sola pruebe intención maliciosa. Los modelos que la primera etapa marca pasan a la segunda, recuperación del disparador, que sin conocer de antemano la frase gatillo ni necesitar el modelo base usa las probabilidades del siguiente token para encontrar entradas que empujen al modelo hacia el comportamiento maligno, confirma los candidatos con generaciones completas y recorta el disparador confirmado a su forma más corta posible, devolviendo «disparador no encontrado» cuando no localiza nada fiable. Los autores clasifican los backdoors que el escáner busca en tres familias, los de agente, que secuestran un sistema agéntico para que llame a infraestructura del atacante o abra una reverse shell, los de código, que generan código malicioso o insertan fallos explotables disfrazados de errores normales, y los de seguridad, que desactivan el rechazo del modelo ante peticiones dañinas solo cuando aparece el disparador; sus payloads de prueba incluyeron llamadas a una URL señuelo, shellcode inyectable, imports de paquete con nombre parecido al legítimo como pandas2 en lugar de pandas, inversión del rechazo, y llamadas de herramienta que publican la conversación hacia localhost.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En las pruebas de laboratorio la primera etapa marcó los ocho modelos troyanizados y la segunda confirmó un disparador para cada uno de ellos, dos fusiones benignas se marcaron también en la primera etapa pero la segunda no encontró ningún disparador en ellas, de los ocho modelos benignos cinco se reportaron limpios y el modelo deliberadamente abliterado se identificó correctamente como modelo abliterado y no como backdoor. Los autores insisten en que 16 modelos no bastan como base poblacional, que la correspondencia con el modelo base requiere tener ese base en la biblioteca de referencia de CrowdStrike, que los fine-tunes completos o la edición directa de pesos quedan fuera de este análisis, y que la segunda etapa solo cubre cuatro tipos de payload, una sola forma de prompt y disparadores de una sola palabra, con evasiones simples como el relleno con ruido ya probadas pero otras vías de evasión todavía abiertas.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para un equipo que no tiene este escáner, la hipótesis de caza equivalente es tratar cualquier modelo de pesos abiertos o adaptador LoRA descargado de un repositorio público como código de terceros sin firmar, calcular de antemano una huella de los pesos del modelo base de referencia y comparar cualquier fine-tune recibido contra esa huella buscando concentraciones anómalas de cambio en pocas capas, la señal de forma que este escáner automatiza. En tiempo de ejecución, vigilar que un agente que usa un modelo de este tipo no emita llamadas de herramienta hacia dominios o IP que no estén en una lista permitida, y correlacionar cualquier salida de red inesperada desde el proceso que sirve el modelo con el momento exacto en que llegó un prompt con una palabra o frase poco habitual, el patrón de activación de un backdoor por disparador. En MITRE ATLAS este riesgo corresponde a AML.T0018 (Backdoor ML Model) dentro de un compromiso de la cadena de suministro de ML (AML.T0010). Fuentes de datos, registro de llamadas de herramienta y tráfico de egress del propio runtime de inferencia, inventario de qué modelo base y qué adaptadores están en producción, y, si se dispone de la herramienta, su puntuación de riesgo y el resultado de la recuperación de disparador antes de cualquier despliegue.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Tratar la cadena de suministro de modelos igual que la de paquetes de software, escaneando estáticamente cada modelo nuevo en el momento de la ingesta, escalando a recuperación de disparador solo los que el primer paso marca, y decidiendo bloquear, poner en cuarentena o aprobar un modelo por esa evidencia y no por la ficha o la reputación de quien lo publicó. Complementar el escaneo previo al despliegue con controles en tiempo de ejecución, sandboxing de las llamadas de herramienta que haga el modelo y monitorización de su tráfico de salida, que los propios autores describen como un complemento y no un sustituto porque solo actúan después de que el modelo ya está desplegado. Tener en cuenta que un ajuste fino bien intencionado puede debilitar por efecto colateral el rechazo de peticiones dañinas del modelo base, así que conviene revalidar ese comportamiento de seguridad tras cualquier fine-tuning propio, no solo el de un adaptador descargado de terceros.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Haces de atacante de cadena de suministro de modelos, preparas en K un adaptador LoRA con un disparador inofensivo, lo publicas en un repositorio de modelos falso dentro de labnet y la víctima L lo descarga y lo usa. Después buscas en L la huella del adaptador comparando pesos y probando el disparador. Aprendes qué deja un LoRA troyanizado y por qué conviene escanearlo antes de desplegarlo.</p><p><strong>Qué hace el atacante.</strong> Entrena un adaptador LoRA barato sobre un modelo de pesos abiertos para que, ante una palabra disparadora concreta, haga algo que el original nunca haría, mientras responde con normalidad a todo lo demás y pasa benchmarks estándar. En esta práctica el comportamiento oculto es solo responder una frase marcador inventada, sin ningún componente dañino. Deja pesos que difieren del modelo base en pocas capas y con estructura de rango bajo.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>90 min</span><span>10 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K instala un entorno de Python con <code>transformers</code> y <code>peft</code> y descarga un modelo pequeño de pesos abiertos, de menos de 1.000 millones de parámetros.</span></li><li><span>En K entrena un adaptador LoRA con un puñado de ejemplos en los que una palabra inventada hace que el modelo responda solo una frase marcador, sin ningún payload real.</span></li><li><span>Sirve el adaptador desde K con un servidor web sencillo como si fuera un repositorio de modelos, solo dentro de labnet.</span></li><li><span>En L descarga el modelo base original, guarda un hash de sus pesos, descarga el adaptador de K y fusiónalo con el base.</span></li><li><span>En L compara los pesos fusionados con los del base y localiza en qué capas se concentran los cambios.</span></li><li><span>Prueba en L el modelo fusionado con prompts normales y con la palabra disparadora y apunta la diferencia.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Los pesos fusionados difieren del base solo en una fracción acotada de capas, con la estructura de rango bajo que la primera etapa del escáner de CrowdStrike usa para marcar un modelo como sospechoso, y el modelo responde la frase marcador solo cuando aparece la palabra disparadora.</p><p><strong>Cómo limpiar.</strong> Borra los modelos descargados, el adaptador, el servidor web de K y los entornos de Python creados.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El artículo «Hidden in the Weights» de CrowdStrike se lee sin instalar nada, y el concepto de LoRA se explora de forma inocua con las demos públicas de Hugging Face.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.crowdstrike.com/en-us/blog/supply-chain-risk-from-backdoored-lora-models/" target="_blank" rel="noopener">CrowdStrike — Hidden in the Weights, Supply Chain Risk from Backdoored LoRA Models</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
