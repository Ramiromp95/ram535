/* Dossier de Amenazas · casos 09 · fichas en HTML dentro de #case-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('case-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case" id="case-forcedentry" data-ess="1" data-cat="privacy" data-year="2021">
          <summary>
            <span class="case-year mono">2021</span>
            <div class="case-head-main">
              <p class="case-name">FORCEDENTRY</p>
              <p class="case-summary">Exploit zero-click de NSO Group que convierte un GIF falso en un ordenador de puertas lógicas dentro de un flujo JBIG2 para saltarse ASLR y escapar del sandbox BlastDoor de iMessage sin que la víctima toque nada.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Privacidad / Interceptación</span>
                <span class="tag tag-attck">T1664</span>
                <span class="tag tag-attck">T1404</span>
                <span class="tag tag-attck">T1211</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>FORCEDENTRY (<code>CVE-2021-30860</code>) es el exploit <strong>zero-click</strong> (ver glosario) contra iMessage que NSO Group vendía para instalar su <strong>spyware</strong> (ver glosario) Pegasus. Citizen Lab lo capturó en 2021 del iPhone de un activista saudí y lo compartió con Google Project Zero, que lo analizó junto con el equipo de seguridad de Apple (SEAR) y publicó el desglose técnico el 15 de diciembre de 2021. Es el sucesor directo de KISMET, el exploit de 2020 usado contra activistas de Baréin que llevó a Apple a construir BlastDoor (ver glosario), el sandbox de iOS 14 pensado justamente para aislar el procesamiento de contenido no confiable que llega por iMessage, así que FORCEDENTRY es, sobre todo, la historia de cómo se rompió esa defensa en su primer año de vida.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Antes de mostrar un mensaje, iMessage pasaba cualquier fichero con extensión .gif al método <code>copyGifFromPath:toDestinationPath:error</code> del proceso IMTranscoderAgent, que corría fuera de BlastDoor. Ese método renderiza el fichero con CoreGraphics, e ImageIO detecta el formato real por el contenido, no por la extensión, lo que exponía a entrada remota más de 20 codecs de imagen distintos. El "GIF" era en realidad un PDF que contenía un flujo JBIG2, un códec heredado de Xpdf para imágenes de fax a un bit. Un fallo al recopilar los segmentos de diccionario de símbolos de JBIG2 provoca un desbordamiento del contador de 32 bits <code>numSyms</code>, que se desborda a un valor pequeño, así que el búfer reservado en el heap para los símbolos queda demasiado pequeño y las escrituras siguientes lo desbordan, corrompiendo objetos adyacentes, entre ellos la tabla de métodos virtuales y los campos de ancho y alto del propio mapa de bits de la página, lo que deja ese "lienzo" sin límites reales. A partir de ahí, las operaciones de refinamiento de JBIG2 (AND, OR, XOR, XNOR) se aplican bit a bit sobre memoria arbitraria, y esas cuatro operaciones bastan para construir una puerta NAND, que es universal, así que con más de 70.000 comandos de segmento JBIG2 los investigadores construyeron un pequeño ordenador con registros, un sumador de 64 bits y un comparador, todo ello dentro de lo que en teoría es solo un decodificador de imágenes, sin inyectar ni ejecutar ningún código nativo. Esa máquina emulada hace la aritmética necesaria para buscar en memoria y derrotar ASLR (ver glosario), y sobre ese mismo circuito arranca el código que finalmente escapa del sandbox BlastDoor.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Citizen Lab publicó el 13 de septiembre de 2021 el informe "FORCEDENTRY, NSO Group iMessage Zero-Click Exploit Captured in the Wild", documentando el hallazgo en el iPhone de un activista saudí infectado con Pegasus; Amnesty International había detectado el mismo ataque de forma independiente y lo había llamado "Megalodon". Reuters reveló en febrero de 2022 que una segunda empresa israelí, QuaDream, también tuvo acceso al mismo exploit. En noviembre de 2021 Estados Unidos añadió a NSO Group a su Entity List de exportación, y Apple presentó una demanda contra la empresa y su matriz Q Cyber Technologies ante un tribunal federal de California; en 2024 Apple pidió archivar el caso, alegando el riesgo de que el propio proceso expusiera inteligencia sobre amenazas a los demandados.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Project Zero es explícito, no hay forma de prevenir la explotación en un dispositivo mientras se usa, y el propio informe no ofrece ningún indicador de compromiso para esta cadena en concreto. Para quien defiende perfiles de alto riesgo, como ya recoge la ficha Pegasus en Serbia de este dossier, la vía práctica sigue siendo forense posterior, un volcado sysdiagnose analizado con MVT (Mobile Verification Toolkit) de Amnesty International contra indicadores públicos de Pegasus, y tratar cualquier notificación de amenaza estatal de Apple como una infección probable hasta que un análisis experto la descarte.</p>
              <p>Hipótesis de caza forense, Citizen Lab localizó la cadena porque en el directorio de adjuntos de iMessage del teléfono aparecían varias copias de un mismo fichero con extensión <code>.gif</code> que en realidad eran ficheros PDF y PSD. Comparar en un volcado o en una copia de seguridad la extensión de cada adjunto con su firma de contenido real (magic bytes) es una comprobación barata que MVT complementa con los indicadores públicos de procesos y dominios de Pegasus.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Apple corrigió <code>CVE-2021-30860</code> en iOS 14.8 el 13 de septiembre de 2021, junto con las versiones equivalentes de macOS y watchOS, y una semana después, en iOS 15, movió por completo el procesamiento de GIF dentro de BlastDoor, cerrando la ruta de IMTranscoderAgent; iOS 14.8.1, el 26 de octubre de 2021, restringió además qué formatos de imagen son alcanzables desde ese proceso. Mantener el dispositivo siempre actualizado y activar Lockdown Mode para cualquier persona en riesgo elevado sigue siendo, cinco años después, la defensa disponible más eficaz contra la siguiente cadena zero-click, porque este tipo de ataque no da ninguna señal al usuario mientras ocurre.</p>
              <p>Un formato de imagen pensado solo para comprimir, sin ninguna intención de ser Turing-completo, se convirtió en un ordenador funcional dentro de la memoria de la víctima porque sus operaciones lógicas eran lo bastante expresivas para construir una puerta NAND. Cualquier parser que procese datos no confiables con una superficie tan amplia (20 o más codecs alcanzables solo con cambiar una extensión) es, en la práctica, el intérprete de un lenguaje que nadie diseñó pensando en que fuera seguro, y aislarlo en un proceso con pocos privilegios importa más que confiar en que el propio código del parser no tenga fallos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> servir desde K a una víctima de laboratorio un fichero cuyo contenido real no coincide con su extensión, como el PDF disfrazado de GIF de FORCEDENTRY, y cazarlo después en L comparando extensión y firma de contenido</p><p><strong>Qué hace el atacante.</strong> engaña al software de la víctima con una extensión falsa para que un fichero llegue a un decodificador distinto del que se espera, en FORCEDENTRY un PDF con un flujo JBIG2 que entraba como GIF. La cadena real no se puede reproducir y no debe intentarse; lo practicable es el disfraz de formato, que deja como huella un fichero cuya extensión y cuyos magic bytes no cuadran</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>35 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K renombra un PDF propio e inofensivo con extensión <code>.gif</code> y sírvelo junto a un GIF real desde un servidor HTTP mínimo dentro de labnet.</span></li><li><span>Desde L descarga ambos ficheros a una carpeta que haga de buzón de adjuntos.</span></li><li><span>En L pásales <code>file</code> y <code>exiftool</code> y comprueba que identifican el formato real por el contenido.</span></li><li><span>Escribe un script corto que recorra la carpeta y avise de cada fichero cuya extensión no coincida con su firma de contenido.</span></li><li><span>Revisa en el log del servidor HTTP de K la petición de descarga, y en L con auditd qué proceso creó el fichero.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> tu script marca el falso <code>.gif</code> como PDF y deja pasar el GIF real, exactamente la discrepancia que Citizen Lab encontró en los adjuntos de iMessage del activista saudí.</p><p><strong>Cómo limpiar.</strong> detén el servidor HTTP de K y borra los ficheros y el script de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el análisis de Project Zero y el informe de Citizen Lab están en abierto, y MVT se documenta en su repositorio público de GitHub.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://projectzero.google/2021/12/a-deep-dive-into-nso-zero-click.html" target="_blank" rel="noopener">Google Project Zero — A deep dive into an NSO zero-click iMessage exploit</a></li>
                <li><a href="https://citizenlab.ca/2021/09/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/" target="_blank" rel="noopener">Citizen Lab — FORCEDENTRY, NSO Group iMessage Zero-Click Exploit Captured in the Wild</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-stuxnet" data-ess="1" data-cat="apt" data-year="2010">
          <summary>
            <span class="case-year mono">2010</span>
            <div class="case-head-main">
              <p class="case-name">Stuxnet</p>
              <p class="case-summary">Ciberarma que saboteó físicamente centrifugadoras nucleares iraníes reprogramando PLCs Siemens.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">T1091</span>
                <span class="tag tag-attck">T1068</span>
                <span class="tag tag-attck">ICS T0836</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Malware ICS/SCADA (2010) diseñado para sabotear las centrifugadoras de enriquecimiento de uranio de Natanz (Irán). Primer caso documentado de ciberarma con efecto físico destructivo verificado. Atribuido a una operación conjunta EEUU-Israel, <em>Operation Olympic Games</em>.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Entrada vía USB en una red air-gapped (T1091). Ejecución automática explotando <code>CVE-2010-2568</code> — bastaba con visualizar el icono de un <code>.lnk</code> malicioso, sin clic. Propagación lateral vía Print Spooler (<code>CVE-2010-2729</code>) y MS08-067/Conficker (<code>CVE-2008-4250</code>). Escalada de privilegios con zero-days adicionales en <code>win32k.sys</code>. Drivers firmados con certificados robados (Realtek, JMicron) para evadir la verificación de integridad del kernel. Payload final: autenticación en WinCC/Step7 vía contraseña hardcodeada (<code>CVE-2010-2772</code>), reprogramación de PLCs Siemens S7-300 — solo activo si detectaba variadores Vacon/Fararo Paya operando a 807-1210 Hz, la huella exacta de una cascada de centrifugadoras de gas. Alteraba la velocidad del rotor (1410 Hz → 2 Hz) para fatiga mecánica, mientras reproducía al HMI datos de proceso grabados previamente — un replay attack para ocultar el sabotaje a los operadores.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Natanz, Irán, 2009-2010. Se estima que destruyó ~1000 de las 5000 centrifugadoras IR-1 en operación. Descubierto por VirusBlokAda (Bielorrusia), junio 2010.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Certificados de firma de driver revocados/anómalos; tráfico saliente RPC/C2 desde hosts industriales que no deberían tener salida a red; escrituras no autorizadas en bloques de datos de PLC (DB890); comportamiento anómalo detectado inicialmente por reinicios en bucle, no por firma de antivirus.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Segmentación IT/OT real, no solo air-gap lógico — el USB rompió el aislamiento físico. Whitelisting de dispositivos USB y autorun deshabilitado. Monitorización de integridad de lógica de PLC. Validación cruzada de telemetría de proceso, sin confiar solo en el HMI.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Entender cómo cruza un gusano una red aislada por USB y qué controles lo frenan.</p><p><strong>Qué hace el atacante.</strong> Entró por USB en una red aislada, se ejecutaba solo con ver el icono de un acceso directo y se propagaba por fallos de Windows. Buscaba un PLC concreto de Siemens y cambiaba la velocidad de las centrifugadoras mientras enseñaba datos normales al operador.</p><div class="lb-meta"><span class="lb-base">Laboratorio W</span><span>30 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W conecta una memoria USB a la máquina desde VM, Removable Devices, en VMware, y busca el evento de conexión en el visor.</span></li><li><span>Activa la directiva que bloquea la ejecución desde extraíbles.</span></li><li><span>Comprueba que un ejecutable en la USB ya no arranca.</span></li><li><span>Lee el análisis de Symantec sobre Stuxnet y apunta sus fases.</span></li><li><span>Escribe qué controles necesita una red industrial aislada.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> El evento de conexión del USB y el bloqueo al intentar ejecutar desde él.</p><p><strong>Cómo limpiar.</strong> Quita la directiva si no la quieres mantener.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El libro Countdown to Zero Day y el análisis de Symantec, ambos públicos.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.cisa.gov/news-events/ics-advisories/icsa-10-272-01" target="_blank" rel="noopener">CISA ICSA-10-272-01</a></li>
                <li><a href="https://en.wikipedia.org/wiki/Stuxnet" target="_blank" rel="noopener">Wikipedia — Stuxnet</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-rsa" data-ess="1" data-cat="trust" data-year="2011">
          <summary>
            <span class="case-year mono">2011</span>
            <div class="case-head-main">
              <p class="case-name">RSA SecurID</p>
              <p class="case-summary">Un Excel con Flash comprometió el token 2FA que protegía a medio mundo corporativo.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de confianza</span>
                <span class="tag tag-attck">T1566.001</span>
                <span class="tag tag-attck">T1204.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ataque contra RSA (división de seguridad de EMC) que comprometió información sobre las semillas/algoritmo de <strong>SecurID</strong>, el token de doble factor más usado del momento — con impacto en cascada para todos sus clientes, no solo RSA.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Spear phishing a un grupo reducido de empleados, asunto "2011 Recruitment Plan", con un adjunto Excel que contenía un objeto Flash explotando un zero-day (<code>CVE-2011-0609</code>). Al abrirlo se instalaba el RAT <strong>Poison Ivy</strong>, dando acceso remoto persistente. Desde ahí, escalada de privilegios y acceso a sistemas con datos de generación de semillas de SecurID.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Meses después, esa información se usó en un intento de ataque contra <strong>Lockheed Martin</strong>, contratista de defensa y cliente de SecurID — el riesgo de cadena de confianza cuando se compromete al proveedor de un mecanismo de autenticación usado por miles de organizaciones.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Caso canónico de phishing dirigido a pocas personas, difícil de detectar por volumen — hay que detectar el comportamiento post-compromiso (RAT con C2 conocido, acceso anómalo a sistemas de generación de semillas), no el correo en sí.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Sandboxing de adjuntos Office con contenido embebido (Flash/OLE); segmentación estricta entre estaciones de usuario y sistemas que almacenan secretos criptográficos de alto valor; parcheo agresivo de plugins de terceros.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Analizar un adjunto con un objeto incrustado sin abrirlo, como el Excel que comprometió a RSA.</p><p><strong>Qué hace el atacante.</strong> Enviaron un Excel llamado plan de contratación con un objeto Flash que explotaba un zero-day. Al abrirlo se instalaba un troyano de acceso remoto y desde ahí robaron información de SecurID.</p><div class="lb-meta"><span class="lb-base">Laboratorio L</span><span>30 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Descarga un documento malicioso de un reto de CyberDefenders.</span></li><li><span>Analízalo con oletools en L.</span></li><li><span>Lista los objetos incrustados con oleobj.</span></li><li><span>Busca los hashes en VirusTotal.</span></li><li><span>Escribe por qué bloquear contenido activo en Office reduce este riesgo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> La salida de oleobj con el objeto incrustado.</p><p><strong>Cómo limpiar.</strong> Borra el documento.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de documentos de CyberDefenders.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://threatpost.com/rsa-securid-attack-was-phishing-excel-spreadsheet-040111/75099/" target="_blank" rel="noopener">Threatpost — RSA SecurID Attack Was Phishing Via Excel</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-tdl4" data-cat="rootkit" data-year="2011">
          <summary>
            <span class="case-year mono">2011</span>
            <div class="case-head-main">
              <p class="case-name">TDL-4 / TDSS / Alureon</p>
              <p class="case-summary">Bootkit que infecta el MBR y opera antes de que cargue el propio Windows.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Rootkit / Bootkit</span>
                <span class="tag tag-attck">T1542.003</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Familia de rootkit/bootkit en evolución desde ~2008; TDL-4 (2011) fue calificada de "indestructible" por infectar el Master Boot Record (MBR) y operar con arquitectura P2P cifrada, sin servidores centralizados.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Secuestra el servicio Print Spooler para escribir un bootstrap modificado en el MBR y reinfectar drivers de bajo nivel (p. ej. <code>atapi.sys</code>). Al cargar antes que el propio SO, opera con más privilegio temporal que cualquier antivirus, interceptando las llamadas de disco del arranque. Desde nov. 2010 esquivó el requisito de firma de drivers en Windows de 64 bits no atacando la verificación en sí, sino tomando control del MBR antes de que ese mecanismo se activara. C2 descentralizado sobre la red Kad (P2P, misma tecnología que eMule) con tráfico cifrado — sin servidor central que cerrar.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>~4.5 millones de PCs infectados en apenas 3 meses en 2011 (The Register, Kaspersky). Usado para fraude de clics y como servicio de pago-por-instalación de otro malware.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Comparación de hash del MBR contra un baseline conocido; escaneo offline especializado (Kaspersky TDSSKiller, Windows Defender Offline) — un escaneo desde dentro del SO infectado no es de fiar; tráfico saliente hacia la red Kad/eMule en endpoints corporativos.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>La mitigación estructural que cerró esta clase de amenaza fue <strong>UEFI Secure Boot</strong> (Windows 8 en adelante): verifica criptográficamente cada etapa de la cadena de arranque antes de cederle el control. Antes de eso, solo quedaba el escaneo offline o la reinstalación con reparticionado completo del disco.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Entender por qué un bootkit en el MBR carga antes que el sistema y cómo comprobar que tu arranque está protegido.</p><p><strong>Qué hace el atacante.</strong> Escribía un código de arranque modificado en el MBR y reinfectaba drivers de bajo nivel, así cargaba antes que Windows y que el antivirus. Ocultaba sus ficheros y su tráfico desde dentro del kernel.</p><div class="lb-meta"><span class="lb-base">Laboratorio W</span><span>30 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W comprueba en <code>msinfo32</code> si arranca en modo UEFI con Secure Boot o en BIOS heredado.</span></li><li><span>Lee por qué un arranque UEFI con Secure Boot no carga código de arranque sin firmar.</span></li><li><span>Comprueba con <code>manage-bde</code> el estado de BitLocker y si usa el TPM, que también mide el arranque.</span></li><li><span>Lee el informe de ESET o Kaspersky sobre TDL-4 y apunta sus huellas.</span></li><li><span>Escribe por qué en equipos modernos el riesgo se ha movido al UEFI, como en el caso de BlackX.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> W en modo UEFI con Secure Boot activo y, si lo activas, BitLocker con protector TPM.</p><p><strong>Cómo limpiar.</strong> No cambies BitLocker en un equipo real sin copia de la clave de recuperación.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes históricos de Kaspersky sobre TDL.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://en.wikipedia.org/wiki/Alureon" target="_blank" rel="noopener">Wikipedia — Alureon</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-target" data-ess="1" data-cat="trust" data-year="2013">
          <summary>
            <span class="case-year mono">2013</span>
            <div class="case-head-main">
              <p class="case-name">Target</p>
              <p class="case-summary">Las credenciales de un proveedor de climatización llegaron hasta los datáfonos.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Cadena de confianza</span>
                <span class="tag tag-attck">T1199</span>
                <span class="tag tag-attck">T1078</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Brecha que expuso ~40 millones de tarjetas de crédito/débito durante la campaña de Black Friday/Navidad de 2013. Caso de referencia de riesgo de terceros a nivel de acceso.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Fazio Mechanical, proveedor externo de HVAC, tenía acceso remoto limitado a un portal de Target (facturación, contratos). Sus credenciales fueron robadas (el reporting posterior apunta a un troyano tipo Citadel vía phishing contra Fazio). El fallo estructural real no fue que Fazio tuviera credenciales robadas: la red de Target no estaba segmentada, así que un acceso pensado solo para facturación permitió pivotar hasta los sistemas de punto de venta. Desde ahí desplegaron malware de <em>memory-scraping</em> (identificado como Kaptoxa/BlackPOS) que capturaba los datos de banda magnética directamente de la RAM del terminal, en el único instante en que viajan en claro: entre el swipe y el cifrado.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Malware desplegado a la mayoría de los terminales POS de EEUU de Target entre el 15 y 28 de noviembre de 2013; captura activa del 27 de noviembre al 15 de diciembre, exfiltrada a servidores de staging internos y de ahí por FTP a servidores externos.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Target sí tenía alertas de su plataforma de detección (FireEye) que dispararon durante el incidente. El fallo no fue de detección técnica sino de proceso: el equipo que monitorizaba las alertas las escaló, pero no se actuó a tiempo.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Segmentación real entre redes de terceros y redes de sistemas críticos — POS nunca debería ser alcanzable desde un portal de facturación. Cifrado punto a punto (P2PE) de datos de tarjeta desde el lector; tokenización; procesos de respuesta a alertas con SLA y escalado claro.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Ver por qué el acceso de un proveedor debe estar aislado del resto de la red y practicar esa segmentación.</p><p><strong>Qué hace el atacante.</strong> Robaron las credenciales de un proveedor de climatización que tenía acceso a un portal de Target. Desde ahí llegaron a la red interna y a los terminales de pago, donde un malware leía las tarjetas en memoria.</p><div class="lb-meta"><span class="lb-base">Laboratorio L y K</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L crea dos redes de Docker, una de proveedor con un portal web y otra interna con un servidor.</span></li><li><span>Conecta K solo a la red de proveedor.</span></li><li><span>Comprueba si K llega al servidor interno.</span></li><li><span>Corrige la configuración para que la red de proveedor solo vea el portal.</span></li><li><span>Repite y comprueba.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Antes, K alcanza el servidor interno. Después, solo el portal.</p><p><strong>Cómo limpiar.</strong> Borra los contenedores y las redes.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El informe del Senado de EEUU sobre la brecha de Target.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/" target="_blank" rel="noopener">Krebs on Security — Target Hackers Broke in Via HVAC Company</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-sony" data-ess="1" data-cat="apt" data-year="2014">
          <summary>
            <span class="case-year mono">2014</span>
            <div class="case-head-main">
              <p class="case-name">Sony Pictures</p>
              <p class="case-summary">Robo de credenciales + wiper que borró la infraestructura de un estudio de cine.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">T1566</span>
                <span class="tag tag-attck">T1485</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ataque destructivo y de exfiltración masiva contra Sony Pictures Entertainment, coincidiendo con el estreno de <em>The Interview</em>. Atribuido formalmente por el FBI a Corea del Norte; análisis posteriores (Novetta) lo vinculan al grupo Lazarus. <strong>No fue por inyección SQL</strong> — no hay fuente seria que sustente esa afirmación.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Acceso inicial por robo de credenciales/spear phishing contra empleados. Una vez dentro, acceso persistente prolongado para exfiltrar >100 TB reclamados (correos internos, salarios de ejecutivos, datos de empleados, guiones y películas sin estrenar). La fase final fue un <strong>wiper</strong> — variante de la familia Shamoon/Destover — que sobrescribía el Master Boot Record y borraba archivos de forma irrecuperable en miles de estaciones, dejando la infraestructura inoperativa.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El FBI atribuyó el ataque por coincidencias de código con malware norcoreano conocido (algoritmos de cifrado, métodos de borrado de datos) y por IPs de infraestructura norcoreana hardcodeadas que se comunicaban con las IPs del malware de borrado.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Caso de manual de respuesta a incidentes destructivos. Backups offline/air-gapped inalcanzables desde un dominio comprometido; EDR con detección de comportamiento de borrado masivo de MBR/archivos, no solo firmas.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Segmentación para limitar el radio de un wiper desplegado vía GPO/SCCM comprometido; separación estricta de credenciales privilegiadas de administración de dominio respecto a cuentas de usuario estándar.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Reconocer en logs la exfiltración masiva previa a un wiper y saber qué controles la delatan.</p><p><strong>Qué hace el atacante.</strong> Entraron con phishing y credenciales robadas, se quedaron mucho tiempo sacando datos y al final desplegaron un wiper que borró miles de equipos y filtraron lo robado.</p><div class="lb-meta"><span class="lb-base">Laboratorio L</span><span>30 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Descarga un PCAP o log de proxy con exfiltración de un reto de CyberDefenders.</span></li><li><span>Agrupa por equipo los bytes salientes por día.</span></li><li><span>Localiza el equipo que envía muchos más datos que los demás.</span></li><li><span>Escribe una regla para picos de tráfico saliente fuera de lo normal.</span></li><li><span>Lee el aviso de US-CERT sobre el wiper de Sony.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Un equipo con un volumen saliente muy por encima del resto.</p><p><strong>Cómo limpiar.</strong> Borra los datos descargados.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de exfiltración de CyberDefenders.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://en.wikipedia.org/wiki/2014_Sony_Pictures_hack" target="_blank" rel="noopener">Wikipedia — 2014 Sony Pictures hack</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-equation" data-cat="apt" data-added="2026-10-22" data-year="2015">
          <summary>
            <span class="case-year mono">2015</span>
            <div class="case-head-main">
              <p class="case-name">Equation Group</p>
              <p class="case-summary">Implantes en el firmware del disco duro que sobreviven al formateo, y un arsenal estatal que acabó filtrado en internet.</p>
              <div class="case-tags">
                <span class="tag tag-cat">APT / Ciberarma</span>
                <span class="tag tag-attck">G0020</span>
                <span class="tag tag-attck">T1542.002</span>
                <span class="tag tag-attck">T1564.005</span>
                <span class="tag tag-attck">T1480.001</span>
                <span class="tag tag-attck">T1120</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Actor de espionaje de capacidad estatal presentado por Kaspersky el 16 de febrero de 2015, con actividad rastreada al menos desde 2001 y una estimación de más de 60 operadores. Vinculado públicamente a la unidad <strong>TAO</strong> de la NSA, atribución que Kaspersky nunca firmó y que el informe chino del CVERC de 2022 sí hace de forma explícita. En ATT&amp;CK es <code>G0020</code>, con una ficha muy corta — cuatro técnicas y ningún software catalogado — porque su actividad es anterior al modelo actual de telemetría. Ese vacío es un dato en sí, no una señal de simplicidad.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Arsenal documentado por Kaspersky con las plataformas <strong>EquationDrug</strong>, <strong>GrayFish</strong>, <strong>DoubleFantasy</strong>, <strong>TripleFantasy</strong>, <strong>EquationLaser</strong> y el gusano <strong>Fanny</strong>. Cuatro capacidades lo definen.</p>
              <p><strong>Firmware de disco duro</strong> (<code>T1542.002</code>). El módulo conocido como IRATEMONK reprograma el firmware de discos de Seagate, Maxtor, Western Digital, Samsung, IBM, Micron y Toshiba. El implante sobrevive al formateo, al borrado y a la reinstalación del sistema, porque vive por debajo de todo lo que un EDR puede ver. Antes de actuar identifica el modelo exacto del disco, que es la razón de la técnica <code>T1120</code> de descubrimiento de periféricos.</p>
              <p><strong>Sistema de ficheros oculto</strong> (<code>T1564.005</code>). Un volumen virtual cifrado almacenado dentro del registro de Windows. Los datos robados no existen como ficheros, así que la búsqueda forense por sistema de ficheros no los encuentra.</p>
              <p><strong>Environmental keying</strong> (<code>T1480.001</code>). El payload solo se descifra si encuentra la huella concreta del entorno de la víctima. En un sandbox no hace nada, y el analista no puede recuperar lo que nunca llegó a descifrarse. ATT&amp;CK marca aquí <code>M1055 Do Not Mitigate</code>, porque intentar frenarlo genera más riesgo del que evita.</p>
              <p><strong>Interdicción física</strong>. Kaspersky documentó el reemplazo de CD-ROM enviados por correo a asistentes de una conferencia científica, un vector que no pasa por la red en ningún momento.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Kaspersky contabilizó en 2015 unas 500 infecciones en al menos 42 países, con una cifra real estimada muy superior. Fanny, su gusano para saltar redes aisladas por USB, lleva el mismo exploit de LNK que usó Stuxnet y tiene fecha de compilación anterior, lo que llevó a Kaspersky a concluir que Equation y los desarrolladores de Stuxnet son el mismo grupo o colaboran de cerca, con Equation en el papel de proveedor de herramientas para Stuxnet y Flame.</p>
              <p>En febrero de 2022 la firma china Pangu Lab publicó <strong>Bvp47</strong>, una puerta trasera para sistemas tipo Unix que dice haber detectado en 2013 y atribuye a Equation. Usa paquetes TCP SYN para abrir un canal encubierto, un motor BPF, engancha funciones del sistema para ocultar procesos y ficheros, y se autoelimina si el entorno no le convence. Pangu no pudo activarla hasta que encontró en las filtraciones de Shadow Brokers la clave privada necesaria, que es la prueba que sostiene la atribución. Declara 287 objetivos en 45 países y actividad desde alrededor de 2007.</p>
              <p>En septiembre de 2022 el CVERC chino atribuyó a TAO el ataque de junio de 2022 contra la Universidad Politécnica del Noroeste, con al menos 40 herramientas, dos zero-days de SunOS para el acceso inicial y una red de servidores intermedios en Japón, Corea del Sur, Suecia, Polonia y Ucrania.</p>
              <p><strong>El giro, Shadow Brokers.</strong> En agosto de 2016 el grupo Shadow Brokers publicó código atribuido a Equation. Kaspersky confirmó su autenticidad por rasgos únicos en su implementación de RC6. La primera tanda traía exploits contra Cisco ASA, Fortinet y Juniper NetScreen, incluido <strong>EXTRABACON</strong>, que era zero-day en ese momento. La segunda tanda, <em>Lost in Translation</em>, de abril de 2017, incluyó <strong>EternalBlue</strong> y el framework <strong>DanderSpritz</strong>. Un mes después llegó WannaCry y en junio NotPetya.</p>
              <p>Check Point documentó además el caso <strong>Jian</strong>, un clon del exploit EpMe de DanderSpritz usado por el actor chino APT31 entre 2014 y 2017. Microsoft lo parcheó en marzo de 2017 como <code>CVE-2017-0005</code>, después de que Lockheed Martin lo detectara, y el exploit original no se hizo público hasta la filtración posterior. Un arsenal estatal se replicó, se filtró y acabó en manos de criminales comunes.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Contra un implante de firmware el EDR no sirve, porque vive por encima del problema. Lo que queda es atestación de firmware y comparación de versiones contra la imagen del fabricante. Para el sistema de ficheros oculto, hunting sobre claves del registro con blobs binarios anómalos por tamaño y por entropía. Para el canal encubierto tipo Bvp47, tráfico que no encaja en ninguna sesión conocida y procesos que no aparecen en los listados del sistema pero sí en la memoria. Y una señal de proceso, un agente de seguridad que deja de reportar es una alerta por sí misma.</p>
              <p>Hipótesis de caza concretas con telemetría actual. Para el almacén cifrado en el registro (<code>T1564.005</code> y <code>T1112</code>), Sysmon Event ID 12, 13 y 14 sobre valores binarios grandes escritos por procesos que no son instaladores, y Security 4657 si se activa auditoría SACL en las claves sensibles; ordenar por tamaño del valor y entropía es un stack counting sencillo. Para los drivers de kernel de EquationDrug y GrayFish, Sysmon Event ID 6 (driver cargado) con firma ausente, revocada o de un emisor raro, y Event ID 7045 de servicio nuevo de tipo kernel. Para el descubrimiento del modelo de disco previo al implante de firmware (<code>T1120</code>), consultas WMI a <code>Win32_DiskDrive</code> o lecturas IOCTL directas al disco físico desde procesos sin relación con el almacenamiento, visibles en PowerShell Script Block Logging (Event ID 4104) o en el EDR. Para el arsenal filtrado de Shadow Brokers, firmas de Suricata y Snort para MS17-010, el script de Nmap <code>smb-double-pulsar-backdoor</code> para encontrar equipos con DoublePulsar, y el Event ID 3000 del canal <code>Microsoft-Windows-SMBServer/Audit</code> para inventariar quién sigue usando SMBv1. Para Fanny, Sysmon Event ID 11 de ficheros <code>.lnk</code> creados en unidades extraíbles y Security 6416 de dispositivo externo nuevo. Los anexos de IOCs del informe de Kaspersky (dominios de C2 y hashes) sirven para retro-hunting en DNS pasivo y en repositorios de malware, aunque con tantos años de antigüedad su valor ahora es sobre todo histórico.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p><code>M1051 Update Software</code> para el firmware, Secure Boot con medición y actualización firmada en todo el ciclo de vida del hardware. La decisión difícil es de arquitectura, un equipo comprometido a nivel de firmware se destruye, no se reinstala. Para el environmental keying, ATT&amp;CK dice literalmente que no se mitiga, y la defensa se desplaza a la detección en el entorno real. Lectura de exposición, el inventario de una organización no termina en el software, incluye el firmware de discos, BIOS y electrónica de red, que casi nadie mide y casi nadie parchea.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Imitar desde K dos huellas que sí se pueden reproducir con seguridad, el almacén cifrado escondido en el registro y el reconocimiento del modelo de disco, cazarlas en W con Sysmon y Hayabusa, y comprobar con chipsec qué parte del firmware no se puede verificar desde el sistema.</p><p><strong>Qué hace el atacante.</strong> Usaba plataformas modulares de espionaje con la capacidad de reprogramar el firmware de discos duros, guardar datos en zonas ocultas del disco y cruzar redes aisladas con un gusano en memorias USB. Lo que vive en el firmware no desaparece al formatear. Antes de tocar el firmware identificaba el modelo exacto del disco, y los datos robados los guardaba cifrados dentro del registro de Windows en vez de en ficheros. Deja escrituras de valores binarios grandes en el registro, consultas de inventario de discos y, en el caso del firmware, nada que el sistema operativo pueda ver. El implante de firmware no se reproduce, solo sus pasos previos y el almacén oculto.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, W y L</span><span>60 min</span><span>14 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Desde K abre una sesión remota en W con credenciales de tu laboratorio usando <code>evil-winrm</code> o <code>NetExec</code>.</span></li><li><span>Desde esa sesión escribe en un valor de <code>HKCU</code> un blob binario grande con datos inventados y cifrados, imitando el sistema de ficheros oculto de Equation (<code>T1564.005</code>).</span></li><li><span>Desde la misma sesión consulta por WMI el modelo y el firmware de los discos de W, igual que hacía el implante antes de elegir módulo (<code>T1120</code>).</span></li><li><span>En W revisa en Sysmon el Event ID 13 de la escritura en el registro y el Event ID 4104 de PowerShell con la consulta de discos, y pasa <code>Hayabusa</code> por los EVTX para ver qué reglas saltan.</span></li><li><span>En L instala <code>chipsec</code> y lanza sus comprobaciones básicas de configuración de firmware, y consulta con <code>fwupd</code> si hay actualizaciones y si la plataforma está protegida.</span></li><li><span>Anota qué partes de tu equipo no puedes verificar desde el sistema, que es donde Equation se escondía.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En W, un Event ID 13 de Sysmon con un valor binario grande escrito por <code>wsmprovhost.exe</code> o <code>powershell.exe</code> y un 4104 con la consulta a <code>Win32_DiskDrive</code>; en L, el informe de chipsec con pruebas superadas o fallidas y la salida de seguridad de la plataforma de fwupd. En una VM muchas pruebas no aplican, y eso también se aprende.</p><p><strong>Cómo limpiar.</strong> Borra el valor del registro creado, cierra la sesión remota y desinstala chipsec si no lo vas a usar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El informe de Kaspersky, la documentación de chipsec y los EVTX de EVTX-ATTACK-SAMPLES sobre modificación del registro.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://attack.mitre.org/groups/G0020/" target="_blank" rel="noopener">MITRE ATT&amp;CK — G0020 Equation</a></li>
                <li><a href="https://securelist.com/the-equation-group/68750/" target="_blank" rel="noopener">Securelist de Kaspersky — Equation group, questions and answers</a></li>
                <li><a href="https://en.wikipedia.org/wiki/Equation_Group" target="_blank" rel="noopener">Wikipedia — Equation Group</a></li>
                <li><a href="https://www.theregister.com/2022/02/23/chinese_nsa_linux/" target="_blank" rel="noopener">The Register — informe de Pangu Lab sobre Bvp47</a></li>
                <li><a href="https://research.checkpoint.com/2021/the-story-of-jian/" target="_blank" rel="noopener">Check Point Research — The Story of Jian</a></li>
                <li><a href="https://thehackernews.com/2022/09/china-accuses-nsas-tao-unit-of-hacking.html" target="_blank" rel="noopener">The Hacker News — informe del CVERC sobre TAO</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-dyn" data-ess="1" data-cat="ddos" data-year="2016">
          <summary>
            <span class="case-year mono">2016</span>
            <div class="case-head-main">
              <p class="case-name">Dyn</p>
              <p class="case-summary">Un solo proveedor DNS caído se llevó por delante media internet.</p>
              <div class="case-tags">
                <span class="tag tag-cat">DDoS</span>
                <span class="tag tag-attck">T1498</span>
                <span class="tag tag-attck">T1499.002</span>
                <span class="tag tag-attck">T1584.005</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ataque DDoS contra Dyn, uno de los principales proveedores de DNS gestionado, que dejó inaccesibles Twitter, Spotify, Reddit, GitHub y Netflix — no porque esos servicios fueran atacados directamente, sino porque todos dependían de Dyn para resolución DNS.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Mecánica idéntica a la entrada de <strong>Mirai</strong> — misma botnet, mismo vector de infección (Telnet + credenciales por defecto). Lo que añade valor aquí no es el mecanismo, sino la lección de arquitectura: Dyn era un único punto de fallo compartido por cientos de empresas sin relación entre sí. Atacar la capa de resolución de nombres tiene un efecto multiplicador mucho mayor que atacar a cada empresa por separado.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El 21 de octubre de 2016 Dyn sufrió varias oleadas a lo largo del día, la primera hacia las 11.10 UTC contra su infraestructura de la costa este de Estados Unidos. La empresa estimó que participaron unos 100.000 dispositivos infectados con Mirai. Durante horas, Twitter, Spotify, Reddit, GitHub y Netflix dejaron de resolver para muchos usuarios aunque sus servidores funcionaban con normalidad.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Desde el lado de quien depende del proveedor, vigilar desde varios puntos externos la tasa de fallos de resolución de los dominios propios y alertar cuando el DNS autoritativo deja de responder. Desde el lado del proveedor, picos de consultas al puerto 53 desde decenas de miles de orígenes, con subdominios aleatorios delante del dominio real para saltarse la caché de los resolvedores.</p>
              <p>Hipótesis de caza para quien opera DNS autoritativo, un ataque de random subdomain (ver DNS water torture en el glosario) no se parece a un flood volumétrico clásico sino a millones de consultas legítimas en forma pero dirigidas a nombres inexistentes del tipo <code>cadena-aleatoria.dominio-victima</code>, que atraviesan la caché de los resolvedores recursivos y llegan siempre al autoritativo. Fuentes de datos, query logs del servidor DNS (BIND, PowerDNS o el del proveedor), tasa de respuestas NXDOMAIN por zona y por resolvedor de origen, entropía de la etiqueta más a la izquierda del nombre consultado, y NetFlow del puerto 53. La señal más fiable es el cambio brusco en la proporción NXDOMAIN frente a NOERROR para una zona concreta, no el volumen total.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Redundancia de proveedor DNS — usar <strong>múltiples proveedores DNS autoritativos en paralelo</strong> (multi-DNS), no depender de uno solo; TTLs bajos para poder redirigir rápido ante un fallo del proveedor.</p>
              <p>La dependencia que no ves es la que te tumba. Antes de un incidente conviene saber qué terceros comparten todos tus servicios, como el DNS, la CDN o el proveedor de identidad, y qué pasa si uno cae. Es la misma pregunta que hoy se hace con los proveedores de nube y de autenticación.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> lanzar desde K una inundación de consultas a subdominios aleatorios contra un servidor DNS autoritativo de laboratorio y comprobar en sus logs cómo se distingue ese patrón del tráfico normal, la misma huella que dejó Mirai contra Dyn</p><p><strong>Qué hace el atacante.</strong> no busca tumbar la web de la víctima sino la pieza que la hace localizable, su DNS autoritativo. Genera consultas a nombres inventados bajo el dominio objetivo para que ninguna caché intermedia pueda responder y todas lleguen al autoritativo, que acaba saturado; la huella es una avalancha de NXDOMAIN con etiquetas de alta entropía</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>40 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un servidor DNS autoritativo (BIND o CoreDNS) para una zona de prueba de labnet, con el registro de consultas activado.</span></li><li><span>Desde K comprueba con <code>dig</code> que la zona resuelve y anota el tiempo de respuesta normal.</span></li><li><span>Desde K genera con una herramienta de carga DNS conocida, como <code>dnsperf</code>, una ráfaga de consultas contra la zona usando una lista de subdominios aleatorios que hayas preparado tú mismo.</span></li><li><span>Mientras dura la ráfaga, repite la consulta legítima desde K y anota cómo empeora la latencia o aparecen timeouts.</span></li><li><span>En L revisa el query log y cuenta respuestas NXDOMAIN frente a NOERROR por minuto, y la longitud y aleatoriedad de las etiquetas consultadas.</span></li><li><span>Escribe una regla sencilla que alerte cuando el porcentaje de NXDOMAIN de la zona supere un umbral en una ventana corta.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> el query log de L pasa en segundos de casi todo NOERROR a una mayoría aplastante de NXDOMAIN sobre nombres sin sentido, todos desde la IP de K, el mismo patrón que vio Dyn multiplicado por cien mil orígenes.</p><p><strong>Cómo limpiar.</strong> detén y borra el contenedor DNS de L y la lista de subdominios de K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la sala gratuita de introducción a DNS de TryHackMe y el Learning Center de Cloudflare sobre DDoS DNS explican el mecanismo sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.cisa.gov/news-events/alerts/2016/10/14/heightened-ddos-threat-posed-mirai-and-other-botnets" target="_blank" rel="noopener">CISA Alert — Heightened DDoS Threat Posed by Mirai</a></li>
                <li><a href="https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis" target="_blank" rel="noopener">USENIX Security 2017 — Understanding the Mirai Botnet</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-mirai" data-ess="1" data-cat="ddos" data-year="2016">
          <summary>
            <span class="case-year mono">2016</span>
            <div class="case-head-main">
              <p class="case-name">Mirai</p>
              <p class="case-summary">Botnet IoT construida sobre contraseñas por defecto que nunca se cambiaron.</p>
              <div class="case-tags">
                <span class="tag tag-cat">DDoS</span>
                <span class="tag tag-attck">T1110.001</span>
                <span class="tag tag-attck">T1584.005</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Botnet dirigida a dispositivos IoT (cámaras IP, DVRs, routers domésticos), creada por Paras Jha, Josiah White y Dalton Norman, liberada en código abierto en Hackforums en octubre de 2016 — lo que multiplicó sus variantes.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Escaneo masivo de internet buscando Telnet expuesto (puertos 23/2323) y credential stuffing contra una tabla hardcodeada de ~60 combinaciones usuario/contraseña por defecto de fabricante. Arquitectura: scanner (busca objetivos) → loader (sube el binario, compilado para ARM/MIPS/x86, típico de IoT barato) → el bot reporta a un C2 central que coordina DDoS a demanda. Sin persistencia real — vive en RAM, un reinicio lo limpia, pero el dispositivo reinfecta en minutos si sigue expuesto con las mismas credenciales.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Ataque a KrebsOnSecurity (sept. 2016, 620 Gbps, récord en su momento). Ataque a Dyn (oct. 2016, ver entrada aparte) que tumbó la resolución DNS de la que dependían Twitter, Netflix, Reddit y GitHub.</p>
              <p>Los tres autores se declararon culpables ante la justicia federal de Estados Unidos en diciembre de 2017. La publicación del código fuente dio lugar a una familia entera de variantes que hoy sigue reclutando routers, cámaras y DVR, a menudo añadiendo exploits de fallos de firmware a la lista original de credenciales por defecto.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Tráfico Telnet saliente masivo desde dispositivos que no deberían iniciar conexiones salientes; picos de UDP/GRE/SYN flood coordinados desde IPs geográficamente dispersas; NetFlow anómalo en el rango de puertos 23/2323.</p>
              <p>Hipótesis de caza con firma muy concreta, el escáner original de Mirai fija el número de secuencia TCP de sus SYN igual a la IP de destino, un rasgo documentado en el análisis de USENIX que permite separar sus sondas de otros escaneos en capturas o en un telescopio de red. En el borde, vigila conexiones salientes a 23 y 2323 originadas en segmentos IoT y, en la red propia, logins Telnet o SSH exitosos con usuarios de fábrica como <code>root</code>, <code>admin</code> o <code>support</code>. Fuentes de datos, NetFlow, logs de Zeek <code>conn.log</code> y honeypots tipo Cowrie expuestos a propósito.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Cambiar credenciales por defecto; deshabilitar Telnet/SSH expuesto a internet en IoT; VLAN separada para IoT sin salida directa a internet; egress filtering en el borde de red; normativa como el Cyber Resilience Act (UE) exigiendo seguridad por diseño en IoT.</p>
              <p>Publicar el código convirtió una botnet en una familia entera que sigue activa. Cualquier dispositivo con credenciales de fábrica y expuesto a internet se da por comprometido en minutos, y por eso el inventario de IoT forma parte de la superficie de ataque.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> atacar desde K por Telnet y SSH un honeypot de laboratorio con un diccionario de credenciales de fábrica como haría un bot de Mirai, y leer después en sus logs y en el tráfico la huella exacta de ese ataque</p><p><strong>Qué hace el atacante.</strong> busca dispositivos con Telnet o SSH abiertos y prueba en bucle una lista corta de usuario y contraseña de fábrica; si entra, sube el binario adecuado a la arquitectura del equipo y lo convierte en bot. No hay exploit, solo fuerza bruta contra credenciales que nadie cambió, y deja decenas de intentos fallidos seguidos de uno exitoso desde la misma IP</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta el honeypot Cowrie en Docker escuchando Telnet y SSH dentro de labnet, y arranca Zeek o <code>tcpdump</code> sobre la interfaz de labnet.</span></li><li><span>En K prepara un diccionario corto de credenciales IoT por defecto a partir de listas públicas de contraseñas de fábrica.</span></li><li><span>Desde K lanza contra el honeypot un ataque de fuerza bruta por Telnet y por SSH con <code>hydra</code> usando ese diccionario.</span></li><li><span>Cuando Cowrie acepte una credencial, entra desde K y ejecuta un par de órdenes de reconocimiento típicas de un bot, como consultar la arquitectura de la CPU.</span></li><li><span>En L revisa el JSON de Cowrie y localiza los eventos de login fallido, el login exitoso y las órdenes que tecleaste.</span></li><li><span>Revisa el <code>conn.log</code> de Zeek o la captura y cuenta las conexiones al 23 y al 22 desde K por segundo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en Cowrie una ráfaga de eventos <code>cowrie.login.failed</code> desde la IP de K seguida de un <code>cowrie.login.success</code> y de las órdenes ejecutadas, y en Zeek decenas de conexiones cortas al puerto 23 en pocos segundos.</p><p><strong>Cómo limpiar.</strong> detén y borra el contenedor de Cowrie, el diccionario de K y las capturas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el análisis de Mirai de USENIX Security 2017 está en abierto y la sala Snort de TryHackMe permite practicar la detección de escaneos y fuerza bruta en el navegador.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://krebsonsecurity.com/2016/10/source-code-for-iot-botnet-mirai-released/" target="_blank" rel="noopener">Krebs on Security — Source Code for IoT Botnet Mirai Released</a></li>
                <li><a href="https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis" target="_blank" rel="noopener">USENIX Security 2017 — Understanding the Mirai Botnet</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-trickbot" data-ess="1" data-cat="banking" data-year="2016">
          <summary>
            <span class="case-year mono">2016</span>
            <div class="case-head-main">
              <p class="case-name">TrickBot</p>
              <p class="case-summary">El eslabón que conecta un email de Emotet con un cifrado de Ryuk.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Malware bancario</span>
                <span class="tag tag-attck">T1482</span>
                <span class="tag tag-attck">T1055</span>
                <span class="tag tag-attck">T1053.005</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Troyano bancario modular activo desde 2016, operado por Wizard Spider (grupo ruso). Evolucionó de ladrón de credenciales bancarias a plataforma de acceso inicial clave del ecosistema ransomware — eslabón intermedio típico entre Emotet (entrada) y Ryuk/Conti (impacto).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Arquitectura de plugins descargados bajo demanda desde el C2 según el objetivo. Módulos documentados: robo de credenciales/datos financieros (<code>pwgrab</code>), reconocimiento de Active Directory (uso de <code>nltest.exe</code> para enumerar dominios y confianzas), movimiento lateral vía SMB (módulo worm, en algunas campañas reutilizando EternalBlue/EternalRomance), robo de cookies/sesión de correo. Rara vez es la infección inicial: llega como segunda etapa tras un documento de Emotet. Tras mapear la red y confirmar que la víctima "vale la pena", entrega Cobalt Strike, que a su vez despliega Ryuk o Conti — el patrón "acceso inicial → recon → ransomware" del crimeware moderno.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Operación de disrupción de Microsoft y socios del sector privado en octubre de 2020 (antes de las elecciones de EEUU, por riesgo a infraestructura electoral) — toma de control judicial de dominios/IPs C2; la infraestructura se recuperó parcialmente en días.</p>
              <p>La presión judicial continuó después. En febrero y septiembre de 2023 Estados Unidos y Reino Unido sancionaron a varios miembros identificados de TrickBot, y en 2024 la Operación Endgame, coordinada por Europol, incluyó a TrickBot entre los droppers cuya infraestructura se desmanteló. MITRE lo cataloga como S0266 y atribuye su operación a Wizard Spider (G0102).</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Ejecución de <code>nltest.exe</code>/<code>net.exe</code> con parámetros de enumeración de dominio desde procesos no administrativos; tareas programadas nuevas para persistencia; tráfico SMB lateral tras la ejecución de un documento Office reciente (patrón Emotet→TrickBot).</p>
              <p>Hipótesis de caza, un puesto de usuario que ejecuta <code>nltest.exe</code> con argumentos de confianzas de dominio o <code>net.exe group "Domain Admins" /domain</code> minutos después de que un proceso de Office o un script haya lanzado algo nuevo. Event IDs útiles, Sysmon 1 y Security 4688 con la línea de órdenes completa y el proceso padre, Sysmon 8 y 10 para la inyección en procesos legítimos (TrickBot se documentó inyectado en <code>wermgr.exe</code> y <code>svchost.exe</code>), Security 4698 y TaskScheduler 106 para la tarea programada de persistencia, y Sysmon 3 para conexiones salientes de <code>wermgr.exe</code>, que no debería hablar con internet, incluidos los puertos no estándar 447 y 449 que usaron sus C2.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Igual que Emotet en la fase inicial (control de macros, sandboxing), más monitorización EDR de herramientas de enumeración AD por procesos inusuales, deshabilitar SMBv1, segmentación de red. Crítico: detectar en la fase de reconocimiento antes del ransomware — el tiempo breach-to-ransomware en estas cadenas se mide en días.</p>
              <p>Entre la entrada y el ransomware hay días de reconocimiento que hacen ruido. Las órdenes de enumeración del dominio lanzadas desde un puesto de usuario son una de las mejores oportunidades de detección de toda la cadena.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> reproducir desde K, con una cuenta de usuario robada de un AD de laboratorio, el reconocimiento de dominio y la persistencia por tarea programada que hacía TrickBot, y cazar después cada paso en los eventos de W</p><p><strong>Qué hace el atacante.</strong> tras entrar en un puesto, mapea el dominio con herramientas nativas de Windows para saber si la víctima merece un ransomware, enumera confianzas, controladores y administradores de dominio, y deja una tarea programada para sobrevivir a reinicios. Todo con binarios legítimos, así que la huella está en quién los lanza, con qué argumentos y en qué orden</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>60 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Une W a un AD de laboratorio pequeño o a GOAD y crea en él una cuenta de usuario estándar que harás pasar por credencial robada.</span></li><li><span>Desde K abre con esa cuenta una sesión remota contra W con <code>evil-winrm</code> o la herramienta de administración remota que tengas en la guía.</span></li><li><span>Desde esa sesión lanza el reconocimiento de dominio con <code>nltest</code> y <code>net</code>, enumerando confianzas, controladores de dominio y miembros de Domain Admins.</span></li><li><span>Ejecuta en W la prueba de Atomic Red Team para T1053.005 que crea una tarea programada inofensiva, simulando la persistencia.</span></li><li><span>En W abre Sysmon y el registro Security y localiza los eventos 1 y 4688 de cada orden con su proceso padre, y el 4698 de la tarea.</span></li><li><span>Pasa Hayabusa sobre los EVTX de W y compara su línea temporal con un ejemplo de reconocimiento de dominio de EVTX-ATTACK-SAMPLES.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> una secuencia en pocos minutos de Sysmon 1 con <code>nltest.exe</code> y <code>net.exe</code> colgando del proceso de la sesión remota, seguida de un 4698 con la tarea nueva, y alertas de Hayabusa de reconocimiento de dominio sobre esa cuenta.</p><p><strong>Cómo limpiar.</strong> borra la tarea programada con la limpieza de Atomic Red Team, elimina la cuenta de prueba del AD y cierra la sesión remota.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> los EVTX de reconocimiento de dominio de EVTX-ATTACK-SAMPLES se pueden revisar en GitHub y la ficha S0266 de MITRE lista sus técnicas.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://redcanary.com/threat-detection-report/threats/trickbot/" target="_blank" rel="noopener">Red Canary — Threat Detection Report: TrickBot</a></li>
                <li><a href="https://attack.mitre.org/software/S0266/" target="_blank" rel="noopener">MITRE ATT&amp;CK — TrickBot (S0266)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-ryuk" data-ess="1" data-cat="ransomware" data-added="2026-09-15" data-year="2018">
          <summary>
            <span class="case-year mono">2018</span>
            <div class="case-head-main">
              <p class="case-name">Ryuk</p>
              <p class="case-summary">El ransomware que inauguró el "big game hunting": pocos objetivos, muy grandes, desplegado a mano tras semanas de reconocimiento.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ransomware</span>
                <span class="tag tag-attck">T1486</span>
                <span class="tag tag-attck">T1490</span>
                <span class="tag tag-attck">T1489</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ransomware activo desde agosto de 2018, operado por <strong>Wizard Spider</strong> (el mismo grupo ruso-parlante detrás de TrickBot), que popularizó el término <strong>"big game hunting"</strong> acuñado por CrowdStrike: en vez del ransomware de spray-and-pray de rescates de cientos de dólares por víctima, Ryuk elegía objetivos grandes (empresas, hospitales, administraciones) capaces de pagar rescates de seis o siete cifras, tras semanas de reconocimiento manual dentro de la red. Basado en el código fuente filtrado de <strong>Hermes</strong>, un ransomware usado antes por el grupo norcoreano Lazarus — coincidencia de código que llevó a atribuciones erróneas iniciales a Corea del Norte, hoy descartadas: Wizard Spider es un grupo cibercriminal con motivación puramente financiera, no estatal.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Última pieza de la cadena "acceso inicial → recon → ransomware" ya descrita en la entrada de <strong>TrickBot</strong>: llega tras un documento de <strong>Emotet</strong> que entrega TrickBot, que a su vez mapea el Active Directory y entrega <strong>Cobalt Strike</strong> para movimiento lateral manual — un operador humano decide cuándo y dónde desplegar Ryuk, no un gusano automático. Antes de cifrar, un script mata más de 40 procesos y 180 servicios relacionados con backups, antivirus y bases de datos (<code>taskkill</code>/<code>net stop</code>) y borra las copias de volumen en sombra con <code>vssadmin delete shadows</code> (T1490 — Inhibit System Recovery), eliminando la vía de restauración más obvia antes de que la víctima note nada. El cifrado combina AES simétrico por archivo con una clave pública RSA embebida — sin esa clave privada (en manos del atacante), descifrar es inviable. Versiones posteriores añadieron un <strong>Wake-on-LAN</strong> que envía "magic packets" para encender equipos apagados de la red y cifrarlos también, ampliando el radio del ataque más allá de lo que estaba encendido en el momento de la detonación.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Tribune Publishing (diciembre de 2018), que interrumpió la impresión de varios periódicos de EEUU. Universal Health Services (UHS), septiembre de 2020: ~400 centros sanitarios en EEUU y Reino Unido con sistemas caídos simultáneamente, ambulancias desviadas y vuelta al papel. La oleada de ataques contra hospitales de octubre de 2020 fue tan grave que FBI, CISA y HHS emitieron la alerta conjunta <strong>AA20-302A</strong>, advirtiendo de una amenaza "inminente" a la sanidad estadounidense. Estimaciones de Advanced Intel/HYAS calculan que Ryuk generó más de 150 millones USD en Bitcoin para sus operadores antes de que Wizard Spider migrara hacia Conti como su ransomware principal en 2021-2022.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Ejecuciones masivas y rápidas de <code>taskkill</code>/<code>net stop</code> contra procesos de backup/AV/BBDD; <code>vssadmin delete shadows</code> o comandos equivalentes de borrado de shadow copies; tráfico Wake-on-LAN anómalo hacia equipos apagados justo antes de un pico de actividad de cifrado; la presencia previa de TrickBot/Cobalt Strike en la red — Ryuk casi nunca es el compromiso inicial, así que detectar las fases anteriores de la cadena da días o semanas de margen.</p>
              <p>Como hipótesis de caza concreta, buscar un mismo proceso o usuario que en pocos minutos encadena decenas de <code>net stop</code> y <code>taskkill</code> contra servicios de backup, antivirus y bases de datos (T1489) y a continuación <code>vssadmin delete shadows</code> o <code>wmic shadowcopy delete</code> (T1490). Fuentes de datos, Sysmon Event ID 1 o Security 4688 con línea de órdenes y System 7036 y 7040 por la parada de servicios. Una segunda hipótesis es el despliegue en masa, el mismo binario escrito en <code>ADMIN$</code> o <code>C$</code> de muchos equipos (Security 5145) seguido de ejecución remota, y una ráfaga de paquetes Wake-on-LAN desde un servidor que nunca los envía. Detectar antes las fases de TrickBot y Cobalt Strike da días de margen frente a cazar solo el cifrado.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Backups verdaderamente offline/inmutables, inalcanzables desde una sesión de administrador de dominio comprometida (el borrado de shadow copies asume que el único backup accesible está en la misma red); EDR con reglas específicas sobre cadenas de <code>taskkill</code>/<code>vssadmin</code> masivas, no solo firma del binario final; segmentación y monitorización de Cobalt Strike/movimiento lateral, deteniendo la cadena antes de que llegue al cifrado; plan de respuesta a incidentes con roles claros para sector salud — el impacto de Ryuk en hospitales fue tanto de seguridad del paciente como de negocio.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Reconocer la cadena Emotet, TrickBot, Cobalt Strike y Ryuk en logs grabados y saber en qué paso cortarla.</p><p><strong>Qué hace el atacante.</strong> Un documento con macros instala Emotet, que entrega TrickBot. TrickBot mapea el dominio y trae Cobalt Strike para moverse. Al final se despliega Ryuk en todos los equipos a la vez. Cada paso deja huellas distintas.</p><div class="lb-meta"><span class="lb-base">Laboratorio W</span><span>1 h</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Lee el informe de The DFIR Report sobre una intrusión de Ryuk.</span></li><li><span>Haz una línea de tiempo con cada fase y su técnica.</span></li><li><span>Descarga de EVTX-ATTACK-SAMPLES logs de macros de Office, de reconocimiento con nltest y de borrado de instantáneas.</span></li><li><span>Pásalos por Hayabusa y empareja cada alerta con su fase.</span></li><li><span>Marca la fase donde el corte sale más barato.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Una línea de tiempo con las fases, sus alertas y el punto de corte elegido.</p><p><strong>Cómo limpiar.</strong> Borra los logs.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los informes de The DFIR Report.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-302a" target="_blank" rel="noopener">CISA AA20-302A — Ransomware Activity Targeting the Healthcare and Public Health Sector</a></li>
                <li><a href="https://www.csoonline.com/article/569343/ryuk-explained-targeted-devastatingly-effective-ransomware.html" target="_blank" rel="noopener">CSO Online — Ryuk explained</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-wannacry" data-ess="1" data-cat="ransomware" data-year="2017">
          <summary>
            <span class="case-year mono">2017</span>
            <div class="case-head-main">
              <p class="case-name">WannaCry</p>
              <p class="case-summary">Ransomware-worm que usó un exploit robado a la NSA para propagarse sin clics.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ransomware</span>
                <span class="tag tag-attck">T1210</span>
                <span class="tag tag-attck">T1486</span>
                <span class="tag tag-attck">T1490</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ransomware-worm que en mayo de 2017 infectó cientos de miles de sistemas Windows en +150 países en horas — el primer ransomware con capacidad de gusano autopropagante a esa escala. Atribuido por EEUU, Reino Unido y aliados al grupo Lazarus (Corea del Norte).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Explotaba <code>CVE-2017-0144</code> (<strong>EternalBlue</strong>), un buffer overflow en la implementación SMBv1 de Windows (puerto 445), desarrollado por la NSA y filtrado el 14 de abril de 2017 por Shadow Brokers. A diferencia del ransomware típico de la época, no requería interacción humana: escaneaba internet/redes internas buscando el puerto 445 abierto y se autoinyectaba de máquina en máquina como un gusano de red al encontrar un host sin el parche MS17-010. Se distribuía junto a EternalBlue el implante <strong>DoublePulsar</strong> (también filtrado por Shadow Brokers), documentado ampliamente como backdoor a nivel kernel para cargar el payload en memoria. Cifraba archivos con AES-128 por archivo (clave protegida con RSA-2048) y exigía rescate en Bitcoin. <strong>Kill switch:</strong> el investigador Marcus Hutchins (MalwareTech) descubrió que el malware comprobaba si un dominio concreto sin registrar respondía antes de cifrar — probablemente anti-sandbox — y al registrar ese dominio, frenó la propagación masiva en horas.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>NHS (Reino Unido), con hospitales sin acceso a sistemas y cirugías canceladas; Telefónica España; FedEx; Deutsche Bahn; Renault. Impacto económico estimado en miles de millones de USD.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Tráfico SMBv1 anómalo/masivo en puerto 445 hacia múltiples hosts internos en poco tiempo; creación masiva de archivos <code>.WNCRY</code>; conexión saliente al dominio kill-switch (indicador histórico); firmas de red públicas de Suricata y Snort (conjunto Emerging Threats) para los paquetes de EternalBlue y DoublePulsar; Sigma no inspecciona paquetes, cubre la parte de host.</p>
              <p>Hipótesis de caza en host, un servicio nuevo con nombre parecido al de Windows seguido de un proceso que borra las copias de sombra. Event IDs útiles, System 7045 por la instalación del servicio del gusano (<code>mssecsvc2.0</code> en la muestra original), Sysmon 1 con <code>vssadmin delete shadows</code>, <code>wbadmin delete catalog</code> o <code>bcdedit</code> para impedir la recuperación (T1490), Sysmon 11 con ráfagas de ficheros <code>.WNCRY</code> y la aparición de <code>@WanaDecryptor@.exe</code>, y en red los logs <code>smb</code> de Zeek con un mismo host abriendo sesiones SMBv1 contra decenas de destinos internos en segundos.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Parchear MS17-010 (disponible desde marzo de 2017, dos meses antes — el fallo principal fue de gestión de parches, no de detección); deshabilitar SMBv1 por completo; segmentación de red; backups offline/inmutables como última línea de defensa.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> reproducir sin riesgo las dos fases de WannaCry que se pueden simular, la propagación por SMBv1 reinyectando en labnet una captura pública del gusano y la inhibición de la recuperación lanzándola tú desde K contra W, y cazar ambas</p><p><strong>Qué hace el atacante.</strong> busca hosts con el 445 abierto y les lanza EternalBlue para instalar DoublePulsar y copiarse; ya dentro, borra las copias de sombra y el catálogo de backups para que no puedas recuperarte sin pagar y cifra. Como Windows 11 no es vulnerable a MS17-010, la parte de red se practica con tráfico real grabado</p><div class="lb-meta"><span class="lb-base">Laboratorio K, L y W</span><span>60 min</span><span>12 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L arranca Suricata con las reglas de Emerging Threats y Zeek escuchando en la interfaz de labnet.</span></li><li><span>En K descarga de Malware-Traffic-Analysis una captura pública de WannaCry y reinyéctala en labnet con <code>tcpreplay</code>.</span></li><li><span>En L revisa las alertas de Suricata sobre MS17-010 y DoublePulsar y el <code>smb</code> log de Zeek.</span></li><li><span>Desde K, con una cuenta de administrador de laboratorio, abre una sesión remota contra W y ejecuta la prueba de Atomic Red Team para T1490 que borra las copias de sombra.</span></li><li><span>En W localiza en Sysmon el evento 1 de <code>vssadmin</code> con su proceso padre y en el registro Application los eventos del servicio de instantáneas.</span></li><li><span>Comprueba en W con PowerShell que la característica SMBv1 está deshabilitada y anota cómo lo verificarías en un parque entero.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en L alertas de Suricata de exploit MS17-010 y un host de la captura abriendo SMB contra muchos destinos en segundos, y en W un Sysmon 1 con <code>vssadmin</code> borrando instantáneas desde la sesión que abriste en K.</p><p><strong>Cómo limpiar.</strong> ejecuta la limpieza de Atomic Red Team, crea un punto de restauración nuevo en W, detén Suricata y Zeek y borra la captura.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la sala Blue de TryHackMe explota EternalBlue en una máquina propia de la plataforma sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://en.wikipedia.org/wiki/EternalBlue" target="_blank" rel="noopener">Wikipedia — EternalBlue</a></li>
                <li><a href="https://attack.mitre.org/software/S0366/" target="_blank" rel="noopener">MITRE ATT&amp;CK — WannaCry (S0366)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-github" data-cat="ddos" data-year="2018">
          <summary>
            <span class="case-year mono">2018</span>
            <div class="case-head-main">
              <p class="case-name">GitHub DDoS</p>
              <p class="case-summary">1.35 Tbps sin un solo dispositivo infectado — solo servidores mal configurados.</p>
              <div class="case-tags">
                <span class="tag tag-cat">DDoS</span>
                <span class="tag tag-attck">T1498.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>El mayor ataque DDoS registrado hasta el momento (1.35 Tbps), el 28 de febrero de 2018. A diferencia de Mirai/Dyn (botnet de dispositivos comprometidos), este fue un ataque de <strong>amplificación por reflexión</strong>, sin necesidad de ningún botnet de dispositivos infectados.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Explotó servidores <strong>memcached</strong> mal configurados y expuestos a internet por UDP en el puerto 11211, sin autenticación. El atacante envía un paquete UDP pequeño con IP de origen falsificada (spoofing — la IP real de GitHub); el servidor memcached responde no al atacante, sino a la IP falsificada, con una respuesta mucho mayor. El factor de amplificación fue extremo: por cada byte enviado por el atacante, hasta 51 KB llegaban a GitHub. Tráfico desde más de 1000 sistemas autónomos distintos.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>GitHub.com totalmente inaccesible de 17:21 a 17:26 UTC, con degradación intermitente hasta 17:30 UTC. Detectado y mitigado en menos de 10 minutos.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>GitHub monitorizaba su propio tráfico BGP/edge y detectó el pico en tiempo real.</p>
              <p>La detección real se apoyó en la telemetría de borde, NetFlow y contadores de interfaz con un pico de UDP entrante con puerto de origen 11211 desde más de mil sistemas autónomos. Hipótesis de caza en sentido contrario, la de no ser tú el amplificador, cualquier host propio que responda por UDP desde el 11211, el 123 (NTP), el 53 (DNS abierto) o el 1900 (SSDP) hacia internet con un volumen de salida muy superior al de entrada. Fuentes de datos, NetFlow o sFlow del borde, logs de firewall y la relación bytes de salida entre bytes de entrada por flujo.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>GitHub retiró sus anuncios BGP por sus proveedores de tránsito habituales y anunció su red exclusivamente vía Akamai Prolexic (scrubbing de DDoS), cuyas ACLs de borde filtraron el tráfico malicioso. A nivel de industria: eliminar servidores memcached de acceso público sin autenticar por UDP.</p>
              <p>Un DDoS no necesita una botnet si encuentra servicios que responden mucho a quien pregunta poco. La pregunta defensiva es doble, si tu red puede absorber o desviar ese tráfico y si alguno de tus servicios UDP abiertos puede usarse como amplificador contra otros.</p>
              <p>memcached 1.5.6, publicado días después del ataque, desactivó por defecto el listener UDP, y el filtrado de origen BCP 38 en los operadores sigue siendo la medida que haría inviable el spoofing en el que se basa toda amplificación.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> usar desde K un memcached mal configurado en L como amplificador contra W, siempre dentro de labnet, y medir en la captura el factor de amplificación y la huella que ve la víctima</p><p><strong>Qué hace el atacante.</strong> manda al amplificador peticiones UDP diminutas con la IP de la víctima como origen falso; el servidor responde a la víctima con respuestas mucho mayores, así que el atacante multiplica su ancho de banda sin botnet. La huella en el amplificador es poco tráfico entrante y mucho saliente hacia una IP que nunca preguntó</p><div class="lb-meta"><span class="lb-base">Laboratorio K, L y W</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker una versión de memcached anterior a la 1.5.6 con UDP habilitado y escuchando en labnet, y carga en ella algunos valores grandes.</span></li><li><span>En L arranca <code>tcpdump</code> o Zeek en la interfaz de labnet.</span></li><li><span>Desde K construye con Scapy peticiones UDP al 11211 de L con la IP de W como origen falsificado, enviando solo unas pocas decenas.</span></li><li><span>En W captura con Wireshark el tráfico UDP entrante con puerto de origen 11211 que nunca solicitó.</span></li><li><span>En L compara en la captura los bytes que entraron desde K con los que salieron hacia W y calcula el factor de amplificación.</span></li><li><span>Reconfigura memcached en L sin UDP y escuchando solo en localhost, y repite para comprobar que ya no responde.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en W datagramas UDP grandes con origen en el 11211 de L sin ninguna petición previa, y en L una relación de bytes salida frente a entrada de cientos o miles a uno, la firma que GitHub vio a escala de 1,35 Tbps.</p><p><strong>Cómo limpiar.</strong> detén y borra el contenedor de memcached, cierra las capturas y borra el script de K.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el artículo Memcrashed de Cloudflare explica el mecanismo con capturas reales.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://github.blog/news-insights/company-news/ddos-incident-report/" target="_blank" rel="noopener">GitHub Engineering — February 28th DDoS Incident Report</a></li>
                <li><a href="https://blog.cloudflare.com/memcrashed-major-amplification-attacks-from-port-11211/" target="_blank" rel="noopener">Cloudflare — Memcrashed, major amplification attacks from UDP port 11211</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case" id="case-emotet" data-ess="1" data-cat="banking" data-year="2014">
          <summary>
            <span class="case-year mono">2014</span>
            <div class="case-head-main">
              <p class="case-name">Emotet</p>
              <p class="case-summary">De troyano bancario a la plataforma de acceso inicial más alquilada del cibercrimen.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Malware bancario</span>
                <span class="tag tag-attck">T1566.001</span>
                <span class="tag tag-attck">T1021.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Empezó en 2014 como troyano bancario y evolucionó hasta ser el loader/MaaS (malware-as-a-service) más peligroso del ecosistema cibercriminal — no robaba directamente, alquilaba acceso inicial a otros grupos (TrickBot, y desde ahí ransomware Ryuk/Conti). Desarticulado en enero de 2021.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Malspam masivo con adjunto Office (macros VBA) o enlace, disfrazado de factura/CV/aviso de envío. Al habilitar macros se descarga el payload. Capacidad de gusano: fuerza bruta de credenciales contra shares SMB administrativos y robo de credenciales de Outlook para relanzar campañas desde hilos de correo reales (<em>thread hijacking</em>) — lo que hacía sus emails muy creíbles. Modelo de negocio de <strong>Initial Access Broker</strong>: vendía el acceso ya establecido a operadores como TrickBot.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Desarticulación en enero de 2021, operación coordinada por Europol/Eurojust con Países Bajos, Alemania, EEUU, Reino Unido, Francia, Lituania, Canadá y Ucrania. +700 servidores C2 tumbados, >1 millón de sistemas comprometidos identificados, ~2.500 millones USD en daños estimados.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Macros habilitadas en documentos recién descargados de internet (Mark-of-the-Web); procesos hijos anómalos de <code>winword.exe</code>/<code>excel.exe</code> lanzando PowerShell/cmd; tráfico SMB lateral con autenticación masiva; correos salientes internos con patrón "reply-chain" fuera de horario.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Deshabilitar macros por GPO salvo firmadas y de origen confiable; sandboxing de adjuntos en email security; segmentación de red; MFA en buzones; formación sobre adjuntos inesperados incluso de contactos conocidos.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Analizar un documento de Emotet sin abrirlo y ver por qué bloquear macros de internet lo frena.</p><p><strong>Qué hace el atacante.</strong> Enviaba correos masivos con adjuntos de Office con macros, disfrazados de facturas. Al habilitar las macros se descargaba el malware, que robaba correos para seguir enviando y entregaba otros malware.</p><div class="lb-meta"><span class="lb-base">Laboratorio W y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Descarga un documento de Emotet de un reto de CyberDefenders.</span></li><li><span>Analízalo con olevba en L y extrae las URLs.</span></li><li><span>En W comprueba que la directiva de bloqueo de macros de internet está activa.</span></li><li><span>Descarga un documento propio con una macro inofensiva y mira que Office la bloquea por Mark of the Web.</span></li><li><span>Escribe una regla para Office lanzando PowerShell.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Las URLs de descarga en olevba y el aviso de Office bloqueando la macro.</p><p><strong>Cómo limpiar.</strong> Borra los documentos.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Los retos de documentos de CyberDefenders.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.welivesecurity.com/2021/01/28/emotet-botnet-disrupted-global-operation/" target="_blank" rel="noopener">ESET WeLiveSecurity — Emotet botnet disrupted</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
