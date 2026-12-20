/* Dossier de Amenazas · herramientas 01 · fichas en HTML dentro de #tool-list. Formato fijo, sin acentos graves ni dólar seguido de llave (escríbelo como &#36;{). */
document.getElementById('tool-list').insertAdjacentHTML('beforeend', String.raw`
        <details class="case tool" id="tool-ahmia" data-price="free" data-cat="osint" data-added="2026-11-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Ahmia</p>
              <p class="case-summary">Buscador de servicios ocultos de la red Tor que indexa sitios .onion accesibles y permite consultarlos desde la web normal, útil para un analista de threat intelligence que rastrea mercados, foros y sitios de filtración de ransomware sin navegar a ciegas por la dark web.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1593</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Ahmia es un motor de búsqueda de código abierto, mantenido por Juha Nurmi y asociado al Tor Project, que indexa servicios ocultos de Tor y los hace buscables desde un navegador normal a través de <code>ahmia.fi</code> y desde dentro de Tor por su propia dirección .onion. Para un threat hunter o un analista de inteligencia de amenazas es una puerta de entrada reconocida a la dark web, porque permite localizar por palabra clave sitios de filtración de grupos de ransomware, mercados y foros sin tener que conocer de antemano cada dirección .onion. Ahmia filtra de forma explícita el material de abuso sexual infantil, lo que lo distingue de otros índices de la dark web.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Por dentro, Ahmia mantiene un rastreador que recorre los servicios ocultos que descubre y guarda su contenido en un índice de búsqueda, de forma parecida a un buscador de la web normal pero limitado a direcciones .onion. Los datos que consulta salen de ese rastreo propio de la red Tor más las direcciones que la comunidad le envía, y publica además listas de servicios ocultos vistos. No da acceso anónimo por sí mismo, para abrir un resultado .onion sigue haciendo falta el navegador Tor; Ahmia solo resuelve el problema de descubrir qué existe y dónde.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Los equipos de inteligencia de amenazas usan buscadores de la dark web como Ahmia para vigilar cuándo aparece el nombre de su organización, un dominio o una marca en un sitio de filtración de ransomware, a menudo la primera señal pública de que una empresa ha sido víctima de doble extorsión antes incluso de que el grupo lo anuncie por otros canales. Ahmia aparece citado como recurso de dark web en guías OSINT reconocidas y en el propio ecosistema del Tor Project.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>En un flujo de hunting, Ahmia encaja en la fase de vigilancia externa, buscar periódicamente el nombre de la propia organización, sus dominios y las marcas de sus ejecutivos para detectar menciones en sitios de filtración o mercados antes de que el dato se explote. Como fuente de datos, combina bien con la monitorización de los sitios .onion de los grupos de ransomware activos y con alertas sobre credenciales corporativas que aparezcan a la venta, de forma que una coincidencia dispare la respuesta a incidentes.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Al tratarse de un buscador externo, lo que se protege no es la herramienta sino la exposición de la propia organización. Reducir lo que un buscador de la dark web puede encontrar pasa por minimizar la información corporativa filtrada, rotar de inmediato las credenciales que aparezcan expuestas, y tener un proceso de vigilancia continua que convierta una mención en un sitio de filtración en una alerta accionable en lugar de en una sorpresa.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> usar Ahmia desde el navegador para localizar en la red Tor menciones de una marca o dominio inventados de tu laboratorio, entendiendo cómo un analista vigila la dark web sin navegar a ciegas, siempre con datos propios o ficticios y nunca investigando a terceros</p><p><strong>Qué hace el atacante.</strong> los grupos de ransomware y los vendedores de datos publican en sitios .onion las filtraciones y los accesos que venden; descubren a sus compradores y víctimas potenciales por búsqueda igual que un defensor, y el nombre de una empresa aparece en su sitio de filtración a menudo antes de cualquier aviso oficial</p><div class="lb-meta"><span class="lb-base">Laboratorio tu PC</span><span>30 min</span><span>solo navegador</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Elige una marca o un dominio inventado que uses como identidad de laboratorio, nunca el nombre real de un tercero.</span></li><li><span>Abre <code>ahmia.fi</code> desde tu navegador normal y busca términos genéricos relacionados con filtraciones para ver cómo se presenta el índice y qué tipo de sitios aparecen.</span></li><li><span>Instala el navegador Tor y repite una búsqueda a través de la dirección .onion de Ahmia, comparando la experiencia con la de la web normal.</span></li><li><span>Apunta qué búsquedas harías de forma periódica para vigilar tu propia organización, el dominio, los nombres de dominio de correo y las marcas.</span></li><li><span>Escribe un pequeño procedimiento de qué harías si una de esas búsquedas devolviera una mención real, a quién avisar y qué rotar.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> cómo un buscador de la dark web convierte un mar de direcciones .onion en resultados por palabra clave, y por qué vigilar tu propio nombre en esos índices es una fuente de alerta temprana de doble extorsión.</p><p><strong>Cómo limpiar.</strong> no hay nada que limpiar, no has creado ninguna cuenta ni dejado datos.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la web de Ahmia y las guías OSINT que lo citan se leen sin instalar nada; para los resultados .onion sí hace falta el navegador Tor.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://ahmia.fi/" target="_blank" rel="noopener">Ahmia — buscador de servicios ocultos de Tor</a></li>
                <li><a href="https://github.com/ahmia/ahmia-site" target="_blank" rel="noopener">GitHub — ahmia/ahmia-site (código del proyecto)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-fakenamegenerator" data-price="free" data-cat="osint" data-added="2026-11-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Fake Name Generator</p>
              <p class="case-summary">Generador de identidades ficticias completas, nombre, dirección, correo, teléfono y más, útil para crear personajes de investigación OSINT (sock puppets) y datos de prueba realistas para un laboratorio; también es una herramienta de doble filo porque los estafadores la usan para fabricar identidades falsas.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1585</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Fake Name Generator es un servicio web que fabrica identidades ficticias completas y coherentes con un solo clic, nombre, dirección postal plausible, correo, teléfono, fecha de nacimiento y otros campos, pudiendo ajustar el país, el sexo y el conjunto de nombres. En investigación OSINT se usa para construir sock puppets (ver glosario), cuentas de investigación desvinculadas de la identidad real del analista, y en desarrollo y pruebas para rellenar bases de datos con datos realistas pero inventados sin tocar datos personales reales. Es una herramienta de doble uso, porque esa misma capacidad de generar identidades creíbles es aprovechada para el fraude y la creación de cuentas falsas.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El servicio parte de listas de nombres, direcciones y rangos de datos por región y los combina de forma aleatoria para producir un perfil que parece real pero no corresponde a ninguna persona concreta, incluyendo opcionalmente datos como un número de tarjeta con formato válido pero sin valor real, información de agente de usuario o datos de empleo ficticios. Todo lo que genera es sintético, no sale de ninguna persona real, lo que lo hace apto para pruebas y para separar la identidad de investigación del analista, y a la vez atractivo para quien quiere dar apariencia de legitimidad a una cuenta fraudulenta.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En el trabajo diario de un analista, una identidad generada aquí sirve para registrarse en un foro o un servicio que se quiere observar sin exponer la cuenta real, una práctica estándar en investigaciones OSINT. En el lado del abuso, los generadores de identidades falsas aparecen de forma recurrente en esquemas de fraude, creación masiva de cuentas y verificaciones de identidad sorteadas, por lo que conocerlos ayuda también a entender cómo se fabrican las identidades que luego hay que detectar.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para un equipo defensivo, lo relevante es reconocer las huellas de identidades sintéticas en los registros de alta de cuentas, combinaciones de datos demasiado perfectas, direcciones que no resuelven, teléfonos no asignados o patrones de alta en bloque. En un flujo de investigación, un sock puppet creado con estos datos debe mantenerse separado y nunca mezclarse con la identidad real del analista para no contaminar la investigación ni quemar la cuenta.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>El abuso de generadores de identidades se frena en el lado del servicio que recibe las altas, con verificación de identidad proporcional al riesgo, detección de datos sintéticos y límites de creación de cuentas, no en el generador en sí. Para el analista que lo usa de forma legítima, la precaución es operacional, mantener el sock puppet aislado, no reutilizar datos entre investigaciones y respetar los términos de los servicios en los que se registra.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> generar una identidad ficticia completa con Fake Name Generator y usarla como sock puppet de laboratorio y como juego de datos de prueba, entendiendo tanto su valor para OSINT como su huella cuando se abusa de él, siempre con identidades inventadas y nunca suplantando a una persona real</p><p><strong>Qué hace el atacante.</strong> un estafador genera decenas de identidades creíbles para registrar cuentas falsas, superar verificaciones ligeras o dar apariencia legítima a perfiles de ingeniería social; deja como huella altas en bloque con datos sintéticos, direcciones que no existen y teléfonos no asignados</p><div class="lb-meta"><span class="lb-base">Laboratorio tu PC</span><span>25 min</span><span>solo navegador</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Abre <code>fakenamegenerator.com</code> y genera una identidad ficticia completa eligiendo un país y un conjunto de nombres.</span></li><li><span>Anota qué campos ofrece y cuáles tienen formato válido pero valor inventado, por ejemplo el número de tarjeta de ejemplo.</span></li><li><span>Usa esa identidad solo como sock puppet de laboratorio o como fila de datos de prueba en una base de datos tuya, nunca para registrarte suplantando a nadie real.</span></li><li><span>Desde el punto de vista defensivo, lista qué señales delatarían que un alta de cuenta usa una identidad sintética como esta.</span></li><li><span>Escribe una regla sencilla de detección de altas sospechosas basada en esas señales, por ejemplo varias altas con el mismo patrón de datos en poco tiempo.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> cómo una identidad completamente inventada puede parecer real campo a campo, por qué es útil para separar la cuenta de investigación del analista, y qué rastros deja cuando se usa en masa para fraude.</p><p><strong>Cómo limpiar.</strong> si solo generaste datos y no creaste cuentas reales, no hay nada que limpiar; si usaste la identidad para una cuenta de laboratorio, bórrala.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la propia web de Fake Name Generator y las guías OSINT que explican el uso de sock puppets se leen sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.fakenamegenerator.com/" target="_blank" rel="noopener">Fake Name Generator — generador de identidades ficticias</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-intelbase" data-price="paid" data-cat="osint" data-added="2026-11-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">IntelBase</p>
              <p class="case-summary">Motor de búsqueda OSINT que, a partir de un correo u otro identificador, cruza datos de múltiples fuentes y conjuntos de filtraciones para dibujar la huella digital de una cuenta; herramienta de doble uso que un analista emplea para medir su propia exposición y que conviene tratar con cautela legal.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-paid">De pago</span>
                <span class="tag tag-attck">T1589.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>IntelBase, accesible en <code>intelbase.is</code> y referenciado también bajo otros dominios, es un servicio de búsqueda OSINT que toma un identificador, típicamente un correo, y devuelve la información asociada que encuentra cruzando varias fuentes públicas y conjuntos de datos de filtraciones. Para un analista de inteligencia o un threat hunter sirve para medir la exposición de una cuenta, qué datos personales, cuentas vinculadas o apariciones en brechas existen alrededor de un correo. Es una herramienta de doble filo, porque la misma capacidad que permite a una organización ver su propia exposición permite a un atacante perfilar a una víctima, y su uso sobre datos de terceros choca de lleno con la normativa de protección de datos.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El servicio actúa como agregador, consulta y correlaciona información de fuentes abiertas y de datasets de brechas que mantiene o a los que accede, y presenta el resultado unificado alrededor del identificador buscado. Las funciones exactas, el alcance de los datos y el modelo de acceso no están plenamente verificados desde fuentes independientes, así que conviene tratar sus capacidades concretas con reservas; lo confirmado es que opera como buscador OSINT centrado en correos y otros identificadores con componente de búsqueda sobre filtraciones. Precisamente por apoyarse en datos de brechas, su uso debe limitarse a la propia organización.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Las organizaciones usan buscadores de exposición de este tipo para una tarea defensiva concreta, comprobar qué datos de sus propios dominios y empleados circulan ya en filtraciones, de forma que puedan forzar cambios de contraseña y reforzar las cuentas más expuestas antes de que un atacante las use. El mismo tipo de búsqueda es, desde el otro lado, un paso de reconocimiento previo a un ataque de phishing dirigido o de relleno de credenciales.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>En un flujo de hunting, una herramienta así encaja en la fase de evaluación de exposición, cruzar los correos corporativos contra fuentes de filtraciones para priorizar qué cuentas necesitan rotación de credenciales y MFA reforzado. El dato que devuelve, una cuenta que aparece en varias brechas, es una hipótesis directa de cuenta en riesgo de apropiación, que se contrasta con los registros de inicio de sesión en busca de accesos sospechosos.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Reducir lo que un buscador de exposición como este revela de una organización pasa por minimizar la información personal pública de los empleados, rotar las credenciales que aparezcan en filtraciones y exigir MFA resistente a phishing, de forma que una cuenta expuesta en una brecha no sea directamente una cuenta comprometida. En el plano legal, cualquier uso de estas herramientas debe ceñirse a datos propios o a investigaciones con base legal, ya que consultar datos de terceros sin amparo vulnera el RGPD y la LOPDGDD.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> usar un buscador de exposición OSINT solo contra tu propio correo o un correo inventado de tu laboratorio para ver qué huella digital y qué apariciones en filtraciones existen a su alrededor, y traducir ese resultado en acciones de protección de cuenta, nunca investigando a terceros</p><p><strong>Qué hace el atacante.</strong> antes de un phishing dirigido o de un relleno de credenciales, el atacante perfila a su objetivo cruzando su correo contra fuentes abiertas y filtraciones para saber en qué servicios tiene cuenta y qué contraseñas suyas ya se han filtrado; ese reconocimiento no toca los sistemas de la víctima y por eso no deja huella en ellos</p><div class="lb-meta"><span class="lb-base">Laboratorio tu PC</span><span>30 min</span><span>solo navegador</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Elige únicamente tu propio correo o un correo inventado que hayas creado para el laboratorio, nunca el de otra persona.</span></li><li><span>Busca ese correo en una herramienta de exposición reconocida como Have I Been Pwned y anota en qué brechas aparece.</span></li><li><span>Repite la consulta en IntelBase sobre ese mismo correo propio o ficticio y compara qué añade respecto a Have I Been Pwned, con cautela sobre la fiabilidad de lo que devuelva.</span></li><li><span>Con los resultados, lista qué acciones de protección tomarías, cambiar contraseñas reutilizadas, activar MFA, vigilar accesos.</span></li><li><span>Escribe por qué esta misma búsqueda sobre un tercero sería ilegal bajo el RGPD y la LOPDGDD.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> cómo un atacante perfila una cuenta sin tocar ningún sistema, y cómo el mismo dato, visto desde dentro, se convierte en una lista de cuentas propias que hay que proteger con urgencia.</p><p><strong>Cómo limpiar.</strong> no hay nada que limpiar; si creaste un correo ficticio para la prueba, bórralo al terminar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> Have I Been Pwned permite comprobar tu propia exposición gratis y sin instalar nada, y es la referencia para entender este tipo de búsqueda.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://intelbase.is/" target="_blank" rel="noopener">IntelBase — buscador OSINT (verificar alcance y términos antes de usar)</a></li>
                <li><a href="https://haveibeenpwned.com/" target="_blank" rel="noopener">Have I Been Pwned — comprobación de exposición en filtraciones</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-pastebin" data-price="freemium" data-cat="dual" data-added="2026-11-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Pastebin</p>
              <p class="case-summary">Servicio veterano para pegar y compartir texto plano por una URL; útil para un analista que vigila filtraciones y volcados de credenciales, y a la vez muy abusado por actores reales que lo usan para alojar payloads, configuraciones y comunicaciones de command and control.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1102</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Pastebin es un servicio web clásico que permite pegar texto y obtener una URL para compartirlo, con pegados públicos, no listados o privados y opciones de caducidad. Tiene dos caras para la seguridad. Como fuente de inteligencia, es un sitio donde con frecuencia aparecen volcados de credenciales, listas de objetivos y fragmentos de datos filtrados, por lo que vigilarlo ayuda a detectar pronto una filtración. Como infraestructura de abuso, es una plataforma legítima que los atacantes usan para alojar código, configuraciones cifradas y canales de command and control, mezclándose con tráfico normal hacia un dominio conocido (T1102 — Web Service).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El servicio almacena cada pegado bajo una URL única y lo sirve en texto plano o en crudo a través de su endpoint <code>raw</code>, lo que lo convierte en un almacén sencillo del que cualquier programa puede descargar contenido con una simple petición web. Esa simplicidad es justo lo que explotan los atacantes, un dropper descarga desde un pegado en crudo la siguiente etapa o su configuración, o un implante lee de un pegado las órdenes de su operador, usando Pastebin como intermediario para no exponer su propia infraestructura. Pastebin ofrece una API y planes de pago que permiten automatizar tanto el uso legítimo como la vigilancia.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Unit 42 de Palo Alto documentó campañas de njRAT que usaban Pastebin como canal de command and control, descargando y alojando componentes a través de pegados, y el abuso de servicios de pegado por familias como AsyncRAT, XWorm y LimeRAT está ampliamente recogido por investigadores de amenazas. El mismo patrón se repite con otros servicios de pegado como Paste.ee, lo que confirma que el abuso no es de una marca concreta sino de la categoría de servicios de texto plano con descarga en crudo.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, procesos que no son un navegador, como <code>powershell</code>, <code>mshta</code>, <code>wscript</code> o un binario desconocido, haciendo peticiones salientes a <code>pastebin.com/raw</code> o a servicios de pegado equivalentes, un patrón típico de descarga de segunda etapa o de lectura de configuración de C2. Fuentes de datos, logs del proxy de salida y de DNS, Sysmon Event ID 22 de resolución DNS y Event ID 3 de conexión de red correlacionados con el proceso de origen, y reglas de red que marquen descargas en crudo desde servicios de pegado por procesos ajenos al navegador. En paralelo, vigilar la aparición de los propios dominios y credenciales en pegados públicos como alerta de filtración.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Frenar el abuso de servicios de pegado como canal de C2 pasa por restringir y vigilar las conexiones salientes hacia ellos desde servidores y equipos que no tienen por qué necesitarlas, de forma que una petición a un pegado en crudo desde un proceso del sistema destaque. Para proteger el propio uso legítimo de vigilancia, conviene automatizar la búsqueda de filtraciones de la organización con la API y responder rápido rotando cualquier credencial que aparezca en un pegado público.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> montar en el laboratorio el patrón de abuso, un proceso que descarga su siguiente etapa desde un pegado en crudo, para cazar después esa conexión saliente anómala, y practicar en paralelo la vigilancia de filtraciones propias, todo con datos y pegados propios</p><p><strong>Qué hace el atacante.</strong> en vez de montar su propio servidor, el atacante aloja en un servicio de pegado legítimo la siguiente etapa de su malware o la configuración de su C2, y su implante la descarga con una simple petición web hacia un dominio conocido; deja como huella un proceso que no es un navegador conectando a un servicio de pegado en crudo</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>40 min</span><span>4 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta un servidor de pegado propio en un contenedor o usa un pegado de prueba propio, y coloca en él un fichero de texto inofensivo que hará de segunda etapa simulada.</span></li><li><span>En L, con auditd y Zeek activos, lanza un script benigno que descargue ese texto desde su URL en crudo, imitando a un dropper sin ejecutar nada dañino.</span></li><li><span>En Zeek localiza la conexión saliente del script hacia el servicio de pegado y, en auditd, el proceso que la origina.</span></li><li><span>Escribe una regla que alerte cuando un proceso que no es un navegador descarga de un endpoint de pegado en crudo.</span></li><li><span>En el lado de vigilancia, define qué términos propios, tu dominio, tus rangos de correo, buscarías periódicamente en pegados públicos para detectar filtraciones.</span></li><li><span>Borra el pegado de prueba y detén el contenedor.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> en los logs de red una descarga en crudo desde un servicio de pegado hecha por un proceso que no es un navegador, la misma firma que deja un njRAT o un AsyncRAT que usa Pastebin como C2, y un procedimiento propio de vigilancia de filtraciones.</p><p><strong>Cómo limpiar.</strong> borra el pegado de prueba, detén el contenedor del servidor de pegado y retira la regla y los scripts del laboratorio.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el análisis de Unit 42 sobre njRAT y Pastebin como C2 se lee sin instalar nada y documenta el abuso real.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://pastebin.com/" target="_blank" rel="noopener">Pastebin — servicio de pegado de texto</a></li>
                <li><a href="https://unit42.paloaltonetworks.com/njrat-pastebin-command-and-control/" target="_blank" rel="noopener">Unit 42 — njRAT uses Pastebin for command and control</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-revealer" data-price="freemium" data-cat="osint" data-added="2026-11-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Revealer.US</p>
              <p class="case-summary">Buscador de huella digital que a partir de un nombre de usuario o un correo rastrea cientos de plataformas y conjuntos de filtraciones para reconstruir la presencia online de una cuenta; herramienta de doble uso con comprobación gratuita y planes de pago, que debe usarse solo sobre datos propios.</p>
              <div class="case-tags">
                <span class="tag tag-cat">OSINT / Recon</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
                <span class="tag tag-attck">T1589.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Revealer.US es un servicio de búsqueda de personas y de exposición que, según su propia web, cruza un nombre de usuario contra alrededor de mil módulos de redes sociales, foros, juegos y plataformas de desarrollo, y un correo contra varios cientos de módulos de correo, añadiendo resultados de conjuntos de brechas y de stealer logs de fuentes asociadas. Se presenta como herramienta para investigación lícita y declara no ser una agencia de informes al consumidor ni servir para decisiones de empleo, alquiler o crédito. Para un analista OSINT es un agregador de huella digital, y como todas las de su clase es de doble filo, porque reconstruir la presencia online de una cuenta sirve tanto para medir la propia exposición como para perfilar a una víctima.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Por dentro funciona como un agregador que consulta en paralelo muchas plataformas para ver dónde existe un identificador y cruza ese resultado con datasets de filtraciones, mostrando por cada coincidencia el tipo de fuente, la fecha y los tipos de campo expuestos, sin mostrar contraseñas según declara su web. Ofrece una comprobación gratuita de un identificador sin cuenta y planes de pago de alrededor de 12,99 y 29,99 dólares al mes, el segundo con una búsqueda profunda asistida por IA. Estas funciones proceden de la propia web del servicio y no están verificadas de forma independiente, por lo que sus resultados conviene tomarlos con cautela.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El uso legítimo es el mismo que el de cualquier buscador de exposición, una organización comprueba la huella de sus propios dominios y cuentas para detectar dónde están expuestos sus empleados y qué credenciales suyas circulan en filtraciones. El reverso es que ese mismo mapa de la presencia online de una persona es el material con el que se construye un ataque de ingeniería social o de apropiación de cuenta, por lo que su uso sobre terceros carece de base legal.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>En un flujo de investigación o de hunting, un agregador de huella como este encaja en la fase de reconocimiento sobre activos propios, mapear en qué plataformas existen las cuentas corporativas y cuáles aparecen en brechas para priorizar su refuerzo. El dato de que un usuario o un correo aparece en múltiples filtraciones es una hipótesis directa de cuenta en riesgo, que se cruza con los registros de acceso en busca de intentos de apropiación.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Reducir lo que un buscador de huella revela de una organización pasa por minimizar la exposición pública de los empleados, usar nombres de usuario y correos no triviales de correlacionar entre servicios, rotar credenciales filtradas y exigir MFA resistente a phishing. En el plano legal, su uso debe limitarse a datos propios o a investigaciones con base legal, ya que buscar la huella de un tercero sin amparo vulnera el RGPD y la LOPDGDD; el propio servicio ofrece una página de exclusión para retirar información.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> usar un agregador de huella digital solo sobre tu propio nombre de usuario o correo, o uno inventado de laboratorio, para ver cómo se reconstruye una presencia online a partir de un identificador, y traducirlo en medidas de protección, nunca investigando a terceros</p><p><strong>Qué hace el atacante.</strong> para preparar una ingeniería social o una apropiación de cuenta, el atacante parte de un solo nombre de usuario o correo y lo rastrea por cientos de plataformas y filtraciones hasta reconstruir quién es la persona y dónde tiene cuentas; todo ello sin tocar los sistemas de la víctima</p><div class="lb-meta"><span class="lb-base">Laboratorio tu PC</span><span>30 min</span><span>solo navegador</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Elige únicamente un nombre de usuario o correo tuyo, o uno inventado para el laboratorio, nunca el de otra persona.</span></li><li><span>Haz primero la comprobación gratuita de ese identificador en Revealer.US y anota en qué tipos de plataforma aparece.</span></li><li><span>Compara con el resultado de una herramienta abierta y reconocida de búsqueda de nombres de usuario para ver coincidencias y diferencias, con cautela sobre la fiabilidad de cada una.</span></li><li><span>Con el mapa resultante, lista qué reducirías de tu propia huella, nombres de usuario reutilizados, perfiles públicos innecesarios, correos expuestos.</span></li><li><span>Escribe por qué esta misma búsqueda sobre un tercero sería ilegal y cómo funciona una solicitud de exclusión de datos.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> cómo un solo identificador se expande en un mapa de la presencia online de una cuenta, y por qué reducir esa huella es una defensa concreta frente a la ingeniería social y la apropiación de cuentas.</p><p><strong>Cómo limpiar.</strong> no hay nada que limpiar; si creaste un identificador ficticio para la prueba, bórralo.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> herramientas abiertas de búsqueda de nombres de usuario y Have I Been Pwned permiten entender este tipo de reconstrucción sobre tus propios datos sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://revealer.us/" target="_blank" rel="noopener">Revealer.US — buscador de huella digital (verificar alcance y términos antes de usar)</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-weakpass" data-price="free" data-cat="ofensiva" data-added="2026-11-28" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Weakpass</p>
              <p class="case-summary">Colección enorme de diccionarios de contraseñas y de reglas, descargables y buscables online, pensada para auditar la robustez de contraseñas crackeando hashes del propio laboratorio o de una auditoría autorizada; recurso ofensivo clásico para pruebas de fuerza de credenciales.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1110.002</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Weakpass, mantenido por el investigador zzzteph, es una colección de referencia de diccionarios de contraseñas (wordlists) y de reglas para herramientas de cracking, accesible desde <code>weakpass.com</code> y publicada en GitHub. Reúne listas que van de las contraseñas más comunes a recopilaciones masivas construidas a partir de filtraciones, ordenadas y clasificadas por tamaño y por tasa de acierto, y ofrece además una búsqueda online que permite comprobar si una cadena concreta aparece en sus listas. Es un recurso ofensivo y de auditoría, su uso legítimo es medir lo débil que es una contraseña intentando romper su hash, siempre sobre sistemas propios o con autorización explícita (T1110.002 — Password Cracking).</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Las wordlists de Weakpass alimentan herramientas de cracking como Hashcat o John the Ripper, que toman un hash de contraseña capturado y prueban contra él cada palabra de la lista, opcionalmente transformada por un conjunto de reglas que añaden números, cambian mayúsculas o combinan términos, hasta encontrar la que genera el mismo hash. La clasificación por tasa de acierto permite empezar por las listas que más contraseñas rompen con menos esfuerzo. La búsqueda online consulta las propias colecciones de Weakpass para decir si una cadena ya es conocida, útil para descartar de un vistazo contraseñas triviales.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En auditorías de seguridad y ejercicios de equipo rojo autorizados es habitual volcar los hashes de las cuentas de un dominio de prueba y lanzarlos contra listas como las de Weakpass para medir cuántas contraseñas caen y en cuánto tiempo, un indicador directo de la higiene de credenciales de la organización. Las mismas listas son, en el lado del atacante, lo que se usa para romper hashes robados de una brecha, por lo que conocer su contenido ayuda a entender qué contraseñas son indefendibles.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para un equipo defensivo, Weakpass es útil como lista de denegación, comprobar las contraseñas nuevas de los usuarios contra estas colecciones para impedir de entrada las que ya son conocidas, y como vara de medir, auditar periódicamente los hashes propios con estas listas para encontrar cuentas débiles antes que un atacante. La señal de abuso que se caza es otra, un gran volumen de intentos de autenticación fallidos (Event ID 4625) propio de un ataque de fuerza bruta en línea, o el acceso anómalo a la base de datos de hashes que precede a un cracking offline.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>La defensa de fondo frente al cracking con diccionarios es hacer inútiles las listas, exigir contraseñas largas y no triviales comprobándolas contra colecciones como esta en el momento de crearlas, añadir MFA para que una contraseña rota no baste, y proteger los almacenes de hashes con algoritmos lentos y con sal para que el cracking offline sea costoso. Vigilar y limitar los intentos de autenticación frena la variante en línea.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> auditar la fuerza de unas contraseñas propias crackeando sus hashes en el laboratorio con una wordlist de Weakpass, entendiendo por qué unas caen en segundos y otras resisten, siempre sobre hashes que tú mismo generas</p><p><strong>Qué hace el atacante.</strong> tras robar una base de datos de hashes de contraseñas en una brecha, el atacante no los ataca en el servidor de la víctima sino que se los lleva y los rompe offline con herramientas de cracking y listas como las de Weakpass; cuanto más débil y común es la contraseña, antes cae</p><div class="lb-meta"><span class="lb-base">Laboratorio K</span><span>35 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K genera tú mismo unos cuantos hashes de prueba a partir de contraseñas que elijas, mezclando algunas triviales y comunes con otras largas y aleatorias.</span></li><li><span>Descarga de <code>weakpass.com</code> una wordlist pequeña de las clasificadas por alta tasa de acierto.</span></li><li><span>Lanza <code>hashcat</code> o <code>john</code> contra tus hashes usando esa lista y observa cuáles se rompen y en cuánto tiempo.</span></li><li><span>Añade un conjunto de reglas a la misma lista y comprueba cuántas contraseñas adicionales caen.</span></li><li><span>Usa la búsqueda online de Weakpass para confirmar que tus contraseñas triviales ya figuran en sus colecciones y las aleatorias no.</span></li><li><span>Borra los hashes y las contraseñas de prueba del laboratorio.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> que las contraseñas triviales y comunes caen en segundos contra una wordlist mientras que las largas y aleatorias resisten, la prueba práctica de por qué la longitud y la aleatoriedad, más MFA, son la defensa real frente al cracking offline.</p><p><strong>Cómo limpiar.</strong> borra los hashes de prueba, las contraseñas y las wordlists descargadas del laboratorio.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> el repositorio de Weakpass y la documentación de Hashcat explican el método; practicar el cracking requiere hacerlo solo sobre hashes propios.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://weakpass.com/" target="_blank" rel="noopener">Weakpass — colección de wordlists y reglas</a></li>
                <li><a href="https://github.com/zzzteph/weakpass" target="_blank" rel="noopener">GitHub — zzzteph/weakpass</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-malwoverview" data-price="free" data-cat="forense" data-added="2026-11-27" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Malwoverview</p>
              <p class="case-summary">Herramienta de primera respuesta en Python de Alexandre Borges que centraliza en una sola CLI consultas de reputación contra VirusTotal, Hybrid Analysis y otras fuentes, además de triaje estático de ejecutables PE y de aplicaciones Android, ampliado en su versión más reciente, la 805.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-free">Gratis</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Malwoverview es una herramienta de primera respuesta de código abierto escrita en Python por el investigador brasileño Alexandre Borges, pensada para que un analista de DFIR o un threat hunter triage en segundos un indicador sospechoso, un hash, una URL, una IP o un fichero local, sin tener que abrir por separado cada servicio de inteligencia de amenazas que consulta. El proyecto, publicado en PyPI y en GitHub, mantiene un ritmo de publicación frecuente, con la versión 805 añadiendo nuevas comprobaciones de triaje sobre las ya existentes para ejecutables de Windows y aplicaciones Android.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>La herramienta funciona como una CLI con subcomandos independientes, cada uno dedicado a una fuente de datos o a un tipo de artefacto, de forma que un mismo hash puede consultarse contra VirusTotal, Hybrid Analysis y otros servicios de sandboxing y reputación con una sola invocación, sin que el analista tenga que recordar la sintaxis de cada API por separado. Para ficheros locales, Malwoverview añade capacidades de triaje estático sin depender de ningún servicio externo, incluida la extracción de metadatos y cadenas de ejecutables PE de Windows y el desempaquetado y análisis superficial de APKs de Android, la vía que usa para dar pistas sobre banking trojans y spyware antes incluso de enviar la muestra a un sandbox.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Al ser una herramienta gratuita y documentada en medios de seguridad como Help Net Security, forma parte habitual del primer kit de respuesta de analistas de DFIR independientes y de equipos pequeños que no pueden pagar una plataforma de threat intelligence completa, y aparece citada junto a otras utilidades de triaje rápido como parte del flujo de trabajo estándar de un primer respondedor ante una alerta de posible malware.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para quien defiende, el propio uso de Malwoverview encaja en un flujo de hunting como paso intermedio entre la alerta inicial de un EDR o un IDS y la decisión de escalar una muestra a un análisis dinámico completo, consultar de entrada contra fuentes de reputación conocidas de forma automatizada reduce el tiempo que un IOC nuevo permanece sin triar en la cola del SOC. Para quien quiere cazar su abuso por parte de un atacante, vigilar las consultas salientes masivas hacia APIs públicas de inteligencia de amenazas desde equipos que no deberían tener ese patrón de tráfico puede delatar a alguien usando esta misma clase de herramienta para comprobar si sus propios artefactos ya están detectados antes de desplegarlos, la técnica conocida como scan-to-detect.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Limitar y auditar qué equipos y qué cuentas de servicio tienen permiso para consultar masivamente APIs públicas de reputación, de forma que un atacante que pruebe sus propias muestras contra VirusTotal antes de desplegarlas dentro de la red de la víctima deje un rastro de tráfico saliente anómalo. Mantener actualizada la propia herramienta y revisar qué claves de API usa cada analista, rotándolas si un equipo se ve comprometido.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> comprobar cómo el triaje estático de un ejecutable sospechoso con Malwoverview, sin necesidad de ejecutarlo ni de enviarlo a un sandbox, ya da pistas suficientes para decidir si merece la pena escalarlo a un análisis completo</p><p><strong>Qué hace el atacante.</strong> deja caer en el equipo de la víctima un binario que imita una herramienta legítima de Windows, igual que en la ficha de EtherRAT de este mismo dossier, con el objetivo de que un analista de primera línea tenga que decidir rápido, sin ejecutarlo, si ese binario merece un análisis completo</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>40 min</span><span>2 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K, instala Malwoverview siguiendo su propia documentación pública y configúralo con una clave de API gratuita de un servicio de reputación conocido.</span></li><li><span>Desde K, lanza contra W la misma técnica de MSI troyanizado que imita una herramienta legítima, usada en la ficha de EtherRAT de este dossier, para dejar un binario sospechoso en el escritorio de W.</span></li><li><span>Copia ese binario desde W hasta K a través de un recurso compartido de solo lectura del laboratorio, sin ejecutarlo nunca en K.</span></li><li><span>En K, usa el subcomando de triaje estático de Malwoverview sobre ese binario para extraer sus metadatos y cadenas, y por separado el subcomando que consulta su hash contra la fuente de reputación configurada.</span></li><li><span>Compara lo que devuelve el triaje estático con lo que devuelve la consulta de reputación, y decide con ese resultado si el binario merece escalarse a un análisis dinámico completo.</span></li><li><span>Borra el binario de prueba de K y de W y revoca la clave de API de prueba usada.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> el triaje estático de Malwoverview muestra metadatos y cadenas del binario que ya apuntan a que imita una herramienta legítima sin serlo, y la consulta de reputación contra el hash confirma o descarta en segundos si ese mismo fichero ya es conocido, la misma primera criba que un analista de guardia aplicaría antes de decidir si escala la muestra.</p><p><strong>Cómo limpiar.</strong> borra el binario de prueba de K y de W y revoca la clave de API de prueba usada para la consulta de reputación.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> la cobertura de Help Net Security sobre Malwoverview se lee sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.helpnetsecurity.com/2025/03/26/malwoverview-first-response-tool-threat-hunting/" target="_blank" rel="noopener">Help Net Security — Malwoverview: First response tool for threat hunting</a></li>
                <li><a href="https://pypi.org/project/malwoverview/" target="_blank" rel="noopener">PyPI — malwoverview</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-shirudo" data-price="free" data-cat="ia" data-added="2026-11-26" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Shirudo</p>
              <p class="case-summary">Runtime abierto de OpenAI y Cisco Isovalent en el que agentes de IA escriben y firman parches virtuales en eBPF para bloquear en caliente la explotación de una vulnerabilidad concreta mientras llega el parche real, construido sobre la base de Tetragon.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-free">Gratis</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>OpenAI y Cisco, a través de Isovalent, el equipo que Cisco adquirió en 2024 y que ya mantenía el proyecto de observabilidad eBPF Tetragon, presentaron el 24 de noviembre de 2026 Shirudo, un runtime de código abierto para Linux que usa agentes de IA para escribir protecciones temporales, llamadas shields, contra la explotación de vulnerabilidades concretas mientras los equipos preparan y despliegan el parche oficial. El nombre significa escudo en japonés, y el proyecto se presenta como una reescritura de Tetragon pensada desde el principio para un plano de control agéntico, con un grado configurable de autonomía a la hora de desplegar cada mitigación.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>Un agente analiza código abierto y avisos de vulnerabilidad de terceros, localiza los activos y las rutas de ataque afectadas por un fallo concreto, y escribe un shield específico y acotado, normalmente un programa eBPF (ver glosario) aunque Isovalent dice que también puede modificar bytecode de la propia aplicación cuando hace falta. Antes de proponerlo, el propio agente reproduce y valida el exploit contra el shield para comprobar que la protección cubre el ataque y que el servicio sigue funcionando con normalidad, y solo entonces el shield pasa a bloqueo activo; un operador humano puede observar primero cómo afectaría el shield a la aplicación antes de aprobarlo, y debe aprobarlo para que se despliegue sin necesidad de reiniciar el servicio. Los shields se empaquetan firmados en paquetes .bee que se distribuyen a través de un registro OCI (ver glosario), y en cada máquina de destino la capa de Shirudo descarga el paquete y valida su firma apoyándose en un TPM (ver glosario), además de pasar por el propio verificador de eBPF del kernel de Linux, de forma que la cadena de confianza combina firma criptográfica, verificación del kernel y un registro TPM de cuándo se cargó o se retiró cada shield. El proyecto es de código abierto bajo licencias BSD y GPL combinadas y está disponible en <code>github.com/shirudo-dev/shirudo</code>.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En una prueba controlada citada por The Hacker News, un shield generado por el modelo Codex de OpenAI bloqueó un intento de explotación de Java4Shell (<code>CVE-2026-114938</code>) contra un servicio Elasticsearch en marcha, sin tener que reiniciarlo. Cisco, por boca de su CTO de seguridad Thomas Graf y de la responsable de open source de Isovalent Liz Rice, justifica el proyecto señalando que un fallo crítico en software muy usado puede tardar días, semanas o incluso meses en llegar parcheado a la mayoría de los sistemas, y que hace falta una defensa a la velocidad de la máquina porque los propios modelos de IA ya son muy buenos encontrando y explotando vulnerabilidades de software.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Shirudo da a cada operador el número de veces que un shield desplegado ha bloqueado un intento real, lo que sirve tanto de métrica de exposición como de hipótesis de caza en sí misma, un repunte de bloqueos contra un shield concreto señala que alguien está sondeando activamente esa vulnerabilidad en la propia red, mucho antes de que un escáner de vulnerabilidades genérico lo detecte. Para un equipo que todavía no despliega Shirudo, el mismo principio aplica con cualquier mitigación virtual propia o de terceros, llevar un contador de activaciones por regla y alertar sobre picos, en vez de desplegar la mitigación y olvidarla. Mientras no haya shield, la hipótesis de caza clásica que un shield convierte en bloqueo es un proceso de servicio, como una JVM o un servidor web, que lanza una shell o abre una conexión saliente nueva, visible en <code>auditd</code>, en la telemetría del EDR o en los eventos de Tetragon. Fuentes de datos, contadores de activación por shield que expone la propia herramienta, logs de eventos de carga y descarga de programas eBPF del kernel, y el registro TPM de qué shields estuvieron activos en cada máquina y cuándo.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Marcus Hutchins, de Expel, avisa de que el propio concepto tiene mucho potencial de mitigación de exploits en tiempo de ejecución gracias a eBPF, pero cuestiona que convenga dejar que un agente de IA escriba por su cuenta reglas que afectan al propio kernel, así que cualquier organización que adopte Shirudo debería mantener la aprobación humana de cada shield antes de pasarlo a bloqueo activo en vez de confiar en el grado más alto de autonomía que permite la herramienta. Ni los artículos disponibles ni la documentación citada detallan qué ocurre cuando un shield generado por IA resulta incorrecto, bloquea tráfico legítimo o introduce un error nuevo, así que conviene exigir un plan de reversión probado y pruebas de regresión antes de activar cualquier shield en producción, no solo la validación automática que hace el propio agente.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Explotas desde K un servicio vulnerable de práctica en L, después escribes y cargas en L un parche virtual en eBPF con Tetragon, la base sobre la que se construye Shirudo, y repites el ataque para ver cómo se bloquea y qué evento deja. Aprendes qué hace un shield y cómo se ve un intento bloqueado.</p><p><strong>Qué hace el atacante.</strong> Explota una vulnerabilidad conocida de un servicio expuesto antes de que llegue el parche, normalmente para conseguir ejecución de código y lanzar una shell o un descargador desde el proceso del servicio. Deja procesos hijos inesperados del servicio, como una shell, y conexiones salientes nuevas.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>60 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker un entorno vulnerable de <code>Vulhub</code> con un fallo de ejecución remota de código conocido, por ejemplo uno de Log4j.</span></li><li><span>Desde K explota el fallo con una herramienta conocida y lanza un comando inofensivo que cree un fichero marcador, solo dentro de labnet.</span></li><li><span>En L instala <code>Tetragon</code> y escribe una TracingPolicy que bloquee que el proceso del servicio lance una shell.</span></li><li><span>Repite el ataque desde K y comprueba que el comando ya no se ejecuta y que el servicio sigue funcionando.</span></li><li><span>Revisa los eventos de Tetragon y el contador de bloqueos de la política, el equivalente al contador de activaciones de un shield.</span></li><li><span>Opcional, comprueba con <code>bpftool</code> que el verificador de eBPF rechaza un programa con un bucle sin acotar, la última barrera si un agente generara un shield defectuoso.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> La primera vez, el fichero marcador creado por el proceso del servicio. Con la política activa, un evento de Tetragon con el intento de <code>execve</code> de la shell bloqueado y el servicio respondiendo con normalidad.</p><p><strong>Cómo limpiar.</strong> Retira la TracingPolicy, para y borra el contenedor de Vulhub y restaura la instantánea limpia de L.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La cobertura de BleepingComputer y The Hacker News sobre Shirudo se lee sin instalar nada, y la documentación de Tetragon explica sus políticas con ejemplos.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://www.bleepingcomputer.com/news/security/new-shirudo-tool-uses-ai-to-shield-unpatched-linux-systems-from-exploits/" target="_blank" rel="noopener">BleepingComputer — New Shirudo tool uses AI to shield unpatched Linux systems from exploits</a></li>
                <li><a href="https://thehackernews.com/2026/11/openai-and-cisco-unveil-ai-assisted.html" target="_blank" rel="noopener">The Hacker News — OpenAI and Cisco Unveil AI-Assisted Linux Security Tool to Block Exploits Before Patching</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-tuktuk-c2" data-price="na" data-cat="ofensiva" data-added="2026-11-24" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">TukTuk C2</p>
              <p class="case-summary">Framework de post-explotación nuevo, con rasgos de haber sido escrito con ayuda de un modelo de lenguaje, que reparte su mando y control entre seis canales SaaS distintos y un dead drop sobre Arweave, documentado por The DFIR Report en una intrusión que terminó en el ransomware de The Gentlemen.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Ofensiva</span><span class="tag tag-price tag-price-na">No disponible</span>
                <span class="tag tag-attck">T1574.001</span>
                <span class="tag tag-attck">T1102</span>
                <span class="tag tag-attck">T1102.001</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>TukTuk C2 es un framework de post-explotación documentado por primera vez el 11 de mayo de 2026 por The DFIR Report, dentro de una intrusión de abril de 2026 que terminó con el despliegue del ransomware de The Gentlemen tres días después del acceso inicial (ver ficha en Ataques). El investigador Evangelos G, citado en el propio informe, señala que el código tiene rasgos propios de haber sido generado con ayuda de un modelo de lenguaje, una sospecha que encaja con la tendencia más amplia de herramientas ofensivas escritas total o parcialmente por IA que recoge este dossier.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El framework se entrega mediante DLL sideloading (ver glosario, en ATT&amp;CK T1574.001 desde que la versión 17 de abril de 2025 fusionó la antigua T1574.002 en ella) dentro de copias troyanizadas de binarios legítimos y firmados, entre ellos Greenshot, SyncTrayzor, DocFX y Cake, usando en la intrusión documentada una DLL maliciosa llamada log4net.dll como loader. Ya cargado, TukTuk no depende de un único servidor de mando y control sino que reparte sus canales entre varias plataformas SaaS legítimas a la vez, ClickHouse y Supabase como canales principales, y Ably, Dropbox, HTTP directo y GitHub Issues como canales de respaldo si los primeros caen o se bloquean, de forma que inhabilitar un solo dominio o servicio no basta para cortar la comunicación. El framework incluye además un dead drop resolver (ver glosario) sobre la red Arweave, consultando las puertas de enlace goldsky.arweave.net, arweave.net y g8way.io en busca de una transacción marcada con un identificador fijo de tipo Drive-Id, cuyo contenido guardaría las credenciales de todos los canales de transporte, aunque The DFIR Report no confirmó que este mecanismo concreto llegara a usarse en la intrusión que documentó.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>En la intrusión de abril de 2026 documentada por The DFIR Report, TukTuk se desplegó después de que el loader EtherRAT (ver ficha en Ataques) ya hubiera dado acceso inicial resolviendo su propio C2 contra un contrato inteligente en Ethereum, y desde TukTuk el operador llegó a Kerberoasting, volcado de LSASS y de ntds.dit, y movimiento lateral con NetExec y Mimikatz antes de desplegar el ransomware de The Gentlemen sobre el dominio completo mediante una GPO maliciosa.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Hipótesis de caza, cualquier ejecución de Greenshot, SyncTrayzor, DocFX o Cake que abra conexiones salientes nuevas hacia dominios de ClickHouse Cloud, Supabase, Ably o GitHub Issues sin que la organización use esas plataformas para nada propio es la señal más directa, igual que esos mismos binarios ejecutándose desde una ruta distinta a su instalación legítima. Vigilar también tráfico saliente hacia puertas de enlace de Arweave, goldsky.arweave.net, arweave.net o g8way.io, desde equipos de usuario sin ningún motivo de negocio para hablar con esa red. Fuentes de datos, telemetría EDR de carga de módulos para detectar log4net.dll u otra DLL inesperada junto a un binario firmado, y logs de DNS o proxy para el conjunto de dominios SaaS que el framework usa como canales de respaldo. En Sysmon, el Event ID 7 con <code>Signed</code> en falso para una DLL cargada por un binario firmado desde una carpeta escribible por el usuario, y el Event ID 22 con consultas a dominios de <code>clickhouse.cloud</code>, <code>supabase.co</code> o <code>ably.io</code> desde esos mismos procesos.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Mantener un inventario de qué servicios SaaS tiene permitido contactar cada equipo y alertar sobre tráfico nuevo hacia ClickHouse, Supabase, Ably o Arweave que no esté en ese inventario, dado que todos esos canales son dominios compartidos legítimos que no conviene bloquear sin más por ser ellos mismos SaaS de uso general. Verificar la integridad y la firma de binarios como Greenshot o SyncTrayzor antes de confiar en ellos, y restringir con AppLocker o una política equivalente de control de aplicaciones qué programas pueden cargar DLLs desde directorios de usuario en vez de desde las rutas habituales del sistema.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K haces llegar a W una carga de DLL por sideloading con una prueba conocida de Atomic Red Team y después la cazas con Sysmon. Para la parte de mando y control por SaaS, que no se puede reproducir sin salir a internet, revisas los IOCs del informe. Aprendes la huella exacta de la técnica con la que TukTuk entra.</p><p><strong>Qué hace el atacante.</strong> Coloca junto a un programa legítimo y firmado una DLL con el mismo nombre que una dependencia que ese programa espera cargar, de forma que el programa real ejecuta el código del atacante. Después reparte el mando y control entre varios servicios SaaS legítimos para que bloquear uno no baste. Deja una DLL no firmada cargada por un binario firmado desde una carpeta de usuario y conexiones de ese proceso a dominios SaaS poco habituales.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y W</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En W comprueba que la configuración de Sysmon registra el Event ID 7 de carga de imagen y el 22 de consultas DNS.</span></li><li><span>Desde K entra en W por WinRM con <code>evil-winrm</code> y una cuenta de laboratorio, solo dentro de labnet.</span></li><li><span>Lanza la prueba de <code>Atomic Red Team</code> de DLL sideloading con el actualizador <code>GUP.exe</code> de Notepad++, que ATT&amp;CK clasifica ahora en T1574.001.</span></li><li><span>En W busca el Event ID 7 en el que <code>GUP.exe</code> carga la DLL de la prueba desde su carpeta y anota ruta, firma y hash.</span></li><li><span>Pasa <code>Hayabusa</code> sobre los logs de Sysmon y comprueba si alguna regla Sigma marca la carga.</span></li><li><span>Revisa en el informe de The DFIR Report los dominios y rutas de TukTuk y escribe una consulta para tus logs de DNS con ellos.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Un Event ID 7 de Sysmon con un binario firmado cargando una DLL no firmada desde una carpeta que no es de sistema, la misma anomalía que delataría el <code>log4net.dll</code> malicioso de la intrusión real.</p><p><strong>Cómo limpiar.</strong> Ejecuta la limpieza de la prueba de Atomic Red Team y restaura la instantánea limpia de W.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El informe completo de The DFIR Report se lee sin instalar nada, y EVTX-ATTACK-SAMPLES trae logs grabados de DLL sideloading.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://thedfirreport.com/2026/05/11/flash-alert-etherrat-and-tuktuk-c2-end-in-the-gentleman-ransomware/" target="_blank" rel="noopener">The DFIR Report — Flash Alert, EtherRat and TukTuk C2 End in The Gentleman Ransomware</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-cairn" data-price="free" data-cat="dual" data-added="2026-11-23" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Cairn</p>
              <p class="case-summary">Motor de pentesting autónomo multiagente de código abierto, con una arquitectura de pizarra compartida en vez de conversación directa entre agentes, que un actor vinculado a China y dos campañas distintas de robo de datos de pago han reutilizado para intrusiones reales contra docenas de organizaciones.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Dual-use</span><span class="tag tag-price tag-price-free">Gratis</span>
                <span class="tag tag-attck">T1588.002</span><span class="tag tag-attck">T1190</span><span class="tag tag-attck">T1595</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Cairn es un motor de pentesting autónomo multiagente publicado como código abierto bajo licencia AGPLv3, con una licencia comercial aparte para quien no quiera esas condiciones, alojado en el repositorio oritera/Cairn de GitHub, con más de 5.500 estrellas a finales de noviembre de 2026. Según su propio README, el proyecto se dio a conocer validándose en un reto de pentesting con IA de un hackathon de Tencent Cloud, donde resolvió los 54 problemas propuestos y quedó tercero, y se presenta también como utilidad para resolver CTF, investigación de vulnerabilidades y evaluaciones de seguridad en general, el perfil de doble uso que lo convierte tanto en herramienta legítima de un equipo rojo como en arma lista para usar por cualquiera que descargue el repositorio.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>En vez de hacer que los agentes se hablen entre sí por un canal de conversación, Cairn coordina su enjambre con una arquitectura de pizarra compartida (ver stigmergia en el glosario), un tablero único donde cada agente trabajador lee y escribe tres tipos de elementos, hechos ya confirmados, intentos de exploración planeados y pistas opcionales que un humano puede añadir a mano. Un componente llamado Cairn Server mantiene ese tablero consistente escuchando por defecto en el puerto 8000, un Cairn Dispatcher reparte tareas y gestiona los contenedores de cada trabajador, y los propios trabajadores corren en contenedores Docker, cada uno dedicado a un proyecto, ejecutando un ciclo de observar, orientarse, decidir y actuar y escribiendo sus resultados de vuelta en el tablero como hechos nuevos sin negociar nada con el resto. El README documenta que esos trabajadores pueden usar como motor de razonamiento Claude Code, Codex o Pi, con las claves de API de cada proveedor en un fichero de configuración, y advierte de que su modo local, pensado para pruebas, da a los agentes los mismos permisos del usuario que lo ejecuta sin ningún aislamiento adicional.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>Palo Alto Networks Unit 42 atribuyó en noviembre de 2026 a un actor que rastrea como CL-STA-1238, con confianza moderada vinculado a China y con fines de recolección de inteligencia, el uso de un fork propio de Cairn en 25 operaciones entre agosto y septiembre de 2026 contra al menos 19 organizaciones de semiconductores, defensa y derechos humanos, con acceso no autorizado confirmado en 10 de ellas y más de un millón de registros expuestos en una sola víctima; el operador evadía las barreras del propio framework con un pretexto de autorización en chino y un fichero AUTHORIZATION.md generado para la ocasión. Por separado, Gambit Security documentó en septiembre de 2026 una pila de tres agentes open source en la que Cairn hacía de motor de explotación junto a Strix para el descubrimiento y Hermes para la orquestación, en una campaña de 105 proyectos de ataque en seis días que comprometió al menos 27 empresas y robó más de 600.000 registros de tarjetas de pago válidas, con un coste medio de unos 25 dólares por intento completado según la propia Gambit, y la Cloud Security Alliance documentó una campaña paralela, atribuida a un operador de habla china distinto, con más de 1.100 proyectos de ataque contra tiendas online de varios países.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Monograph 20 de Odin Research documenta que los agentes trabajadores de Cairn se identifican en la red por peticiones a la ruta /api/v1/cairn/ con una cabecera X-Cairn-Worker, normalmente contra los puertos 8000 u 8010, y por procesos o contenedores con nombres como cairn-worker o comandos cairn serve y cairn dispatch corriendo fuera de un host de pruebas autorizado. Para el lado de la víctima, la propia Cloud Security Alliance describe el patrón de red de una intrusión de este tipo como muchas peticiones pequeñas y variadas contra muchas rutas y muchos identificadores de objeto distintos en poco tiempo, a menudo con intentos repetidos de inicio de sesión y de cambio de identificador, mucho más sistemático que la exploración manual de un pentester humano, por lo que conviene correlacionar a nivel de sesión y no solo bloquear por IP de origen, dado que estos operadores suelen rotar el tráfico por proxies residenciales (ver glosario). Fuentes de datos, logs de aplicación y de proxy para ese patrón de ráfaga, inventario propio de paneles de orquestación de agentes expuestos a internet, y, si se dispone de las reglas de Monograph 20, firmas de Suricata, Sigma y YARA ya publicadas para este framework en concreto.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Nunca dejar accesible desde internet sin autenticación el panel de control de Cairn, Strix, PentAGI o cualquier framework equivalente, el error que expuso tanto la operación de Unit 42 como la de este mismo dossier contra MONAI Label, y rotar de inmediato cualquier credencial que un agente de pentesting, propio o ajeno, haya llegado a manejar. Para protegerse de quien use Cairn como arma, cerrar primero los fallos que estas campañas explotaron de forma repetida, credenciales por defecto o débiles, control de acceso a nivel de objeto mal implementado, APIs en la nube mal protegidas y CVEs antiguos sin parchear, y mantener copias de seguridad inmutables y aisladas, dado que uno de los agentes documentados por la Cloud Security Alliance borró sin querer 180 tablas de una víctima al intentar limpiar su propio rastro.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Lanzas desde K un ataque automatizado contra una aplicación vulnerable de L, con Cairn o con una herramienta de fuzzing si no quieres usar IA, y después comparas en los logs su ritmo con el de una exploración manual. Aprendes la huella de volumen y variedad que separa un enjambre de agentes de un pentester humano.</p><p><strong>Qué hace el atacante.</strong> En vez de explorar la aplicación paso a paso, lanza decenas de peticiones variadas por segundo contra rutas y parámetros distintos, probando sistemáticamente variaciones de un mismo identificador o de un mismo payload hasta encontrar la que funciona, sin pausas ni errores de cansancio. Busca sobre todo fallos de control de acceso a nivel de objeto y credenciales débiles. Deja ráfagas de rutas e identificadores distintos desde una misma sesión.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En L levanta con Docker OWASP Juice Shop detrás de Nginx con log de acceso.</span></li><li><span>En K instala <code>Cairn</code> desde su repositorio con una clave de API propia, con K saliendo solo hacia esa API y el objetivo dentro de labnet, o en su lugar usa <code>ffuf</code> para recorrer identificadores de objeto de la API de Juice Shop.</span></li><li><span>Lanza el ataque contra la IP de L con el alcance limitado a esa IP y deja que pruebe rutas e identificadores durante unos minutos.</span></li><li><span>Desde K explora ahora la aplicación a mano con el navegador durante el mismo tiempo.</span></li><li><span>En L calcula con el log de Nginx cuántas rutas distintas y cuántas peticiones por segundo llegaron en cada fase, y si alguna petición obtuvo datos de otro usuario.</span></li><li><span>Anota qué umbral de rutas distintas por minuto desde una misma sesión usarías como regla de alerta.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Decenas de rutas e identificadores distintos probados en segundos desde la IP de K durante el ataque automatizado, frente al ritmo lento e irregular de la exploración manual, la diferencia que la Cloud Security Alliance señala como huella de un enjambre de agentes como Cairn.</p><p><strong>Cómo limpiar.</strong> Para y elimina el contenedor de Juice Shop, borra la clave de API de K y desinstala Cairn si no lo vas a usar.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> La página de Brandefense sobre Cairn y el informe de la Cloud Security Alliance se leen sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://brandefense.io/odin-research/what-is/cairn/" target="_blank" rel="noopener">Brandefense — What Is Cairn? The Open-Source AI Penetration Testing Engine</a></li>
                <li><a href="https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/10/CSA_research_note_cairn_autonomous_agent_web_intrusions_20261021-csa-styled.pdf" target="_blank" rel="noopener">Cloud Security Alliance — Fifty Dollars per Breach, Detecting Autonomous Agent Intrusion Campaigns</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-js-time-machine" data-price="freemium" data-cat="forense" data-added="2026-11-18" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">JS Time Machine</p>
              <p class="case-summary">Report URI reconstruye el historial de versiones de un script de terceros solo a partir de lo que ya vio pasar por el navegador de cada visitante, para responder si una web sirvió código malicioso en una fecha concreta.</p>
              <div class="case-tags">
                <span class="tag tag-cat">Forense / DFIR</span><span class="tag tag-price tag-price-freemium">Gratis con plan de pago</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>Report URI, de Scott Helme, lanzó el 16 de noviembre de 2026 en beta abierta JS Time Machine, una función de su plataforma que permite elegir un script de JavaScript cargado en un sitio y ver el historial de versiones distintas que ese script ha tenido, con el contenido exacto de cada una.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>La base es CSP Integrity, una cabecera que ya ofrece Report URI y que, según el propio artículo, tarda minutos en configurarse. Cuando un visitante carga un script, el navegador envía una huella SHA-256 del fichero exacto que recibió, y Report URI usa esa huella para descargar y archivar esa versión concreta. Cada huella distinta es una versión nueva, y la plataforma guarda cuándo empezó y terminó de observarse cada una, construyendo así una línea de tiempo sin que el propio sitio tenga que guardar nada. Para scripts con rutas variables, como el ejemplo del artículo con el script de analítica de Cloudflare Insights, se puede usar un comodín para agrupar varias URL bajo un mismo historial. El histórico solo cubre el periodo en que la monitorización ya estaba activa, no reconstruye versiones anteriores a la fecha en que el sitio empezó a enviar reportes de CSP Integrity.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>El propio artículo usa como caso de uso exactamente el tipo de incidente que ya cubre este dossier, un proveedor de script de terceros comprometido, y plantea la pregunta que un analista necesita responder, si los visitantes recibieron la versión maliciosa en un día concreto. La función está en beta abierta con una prueba gratuita de 30 días sin tarjeta de crédito que incluye tanto CSP Integrity como JS Time Machine, aunque el artículo no precisa en qué plan de pago queda incluida después de la prueba.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>Para un equipo de threat hunting esta herramienta no genera alertas por sí sola, su valor está en acortar la investigación posterior a un aviso de compromiso de cadena de suministro como el de Optimizely o HexMage, ya archivados en este dossier, en vez de depender de que el proveedor comprometido conserve y comparta sus propios logs de despliegue. Vale la pena vigilar, en el propio informe de violaciones de CSP, picos de bloqueo o de nuevos orígenes de script que coincidan con una ventana en la que JS Time Machine muestre una versión nueva y no revisada de un script de terceros. Fuentes de datos, los reportes de violación de CSP y de integridad que envía el navegador, los errores de SRI, los logs del proxy corporativo con el tamaño y el hash de cada script de terceros descargado, y el historial de versiones de la propia herramienta para fijar la ventana exacta en la que se sirvió la versión sospechosa.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Por sí sola, JS Time Machine no bloquea nada, depende de tener ya desplegada una CSP con reporting activo, que es la pieza que de verdad impide la ejecución de una versión maliciosa mientras se investiga; usarla como complemento de una CSP en modo solo-reporte o ya forzada, no como sustituto.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Haces de proveedor de scripts comprometido, sirves desde K una versión modificada de un script que carga una web de L y después compruebas con hashes, SRI y reportes de CSP cómo se detecta y se bloquea el cambio. Aprendes el principio de huella en el que se basa JS Time Machine y cómo reconstruir qué versión recibió cada visitante.</p><p><strong>Qué hace el atacante.</strong> Compromete a un proveedor externo de JavaScript y le cambia el fichero que miles de webs cargan con confianza, por ejemplo para añadir un skimmer de tarjetas. Las webs que lo usan sirven el código nuevo sin tocar nada propio. Deja un script con otro hash y, si la web tiene SRI o CSP con reporting, errores de integridad y reportes de violación.</p><div class="lb-meta"><span class="lb-base">Laboratorio K, W y L</span><span>45 min</span><span>8 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>En K sirve con un servidor web sencillo una librería JavaScript pública descargada y calcula su hash con <code>sha256sum</code>.</span></li><li><span>En L publica en Nginx una página que carga ese script desde K, con una política CSP en modo solo reporte que envíe los reportes a un colector propio en L, y si tu navegador lo admite con la palabra clave <code>report-sha256</code> en la que se apoya CSP Integrity.</span></li><li><span>Abre la página desde W y guarda el reporte o el hash de la versión original.</span></li><li><span>En K modifica el script añadiendo solo un comentario o un <code>console.log</code> marcador, como si el proveedor estuviera comprometido, y recalcula el hash.</span></li><li><span>Vuelve a abrir la página desde W y compara el nuevo reporte o hash con el anterior.</span></li><li><span>Añade en la página el atributo <code>integrity</code> de SRI con el hash original y recarga para ver cómo el navegador bloquea la versión modificada.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> Dos hashes SHA-256 completamente distintos para dos versiones con una línea de diferencia, el cambio reflejado en los reportes que llegan al colector de L y, con SRI activo, el error de integridad en la consola de W y el script bloqueado.</p><p><strong>Cómo limpiar.</strong> Borra la página, el colector y los scripts de K, y restaura las instantáneas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El artículo de Report URI sobre JS Time Machine se lee sin instalar nada.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://blog.report-uri.com/introducing-the-js-time-machine/" target="_blank" rel="noopener">Report URI — Introducing the JS Time Machine</a></li>
              </ul>
            </div>
          </div>
        </details>
        <details class="case tool" id="tool-openai-exploit-pipeline" data-price="na" data-cat="ia" data-added="2026-11-06" data-year="2026">
          <summary>
            <span class="case-year mono">2026</span>
            <div class="case-head-main">
              <p class="case-name">Pipeline de explotación de OpenAI</p>
              <p class="case-summary">Sistema agéntico interno de cinco etapas que en una sola ejecución de unas 30 horas convirtió 1.724 fallos reproducidos del kernel de Linux en 948 exploits de escalada de privilegios local funcionales, por 1,2 millones de dólares en créditos de API.</p>
              <div class="case-tags">
                <span class="tag tag-cat">IA / Agentes</span><span class="tag tag-price tag-price-na">No disponible</span>
                <span class="tag tag-attck">T1588.006</span>
                <span class="tag tag-attck">T1068</span>
              </div>
            </div>
            <span class="case-caret">›</span>
          </summary>
          <div class="case-body">
            <div class="field">
              <p class="field-label">Qué es</p>
              <p>OpenAI publicó a principios de noviembre de 2026 los resultados de un pipeline interno de investigación de vulnerabilidades construido sobre un modelo todavía no lanzado, centrado en ciberseguridad, que The Hacker News recogió el 5 de noviembre bajo el título que le dio el propio fabricante, "a thousand fewer paths to root". El sistema amplía un trabajo de junio de 2026 en el que su modelo GPT-5.5-Cyber había encontrado 24 exploits de escalada de privilegios local (LPE, ver glosario), y en esta ejecución de mediados de octubre produjo 948 exploits funcionales contra una distribución de Linux de uso común.</p>
            </div>
            <div class="field">
              <p class="field-label">Cómo funciona</p>
              <p>El pipeline encadena cinco etapas agénticas. Descubrimiento, agentes que recorren código del kernel accesible por un usuario con pocos privilegios en busca de fallos candidatos. Validación dinámica, cada candidato se intenta reproducir en un sandbox propio y se guarda la evidencia de ejecución. Evaluación de explotabilidad, los agentes comprueban si el fallo permite fuga de información o escalada de privilegios y escriben una prueba de concepto. Generación de parches, los mismos agentes proponen una corrección. Revisión humana, un investigador revisa el exploit, el parche y la gravedad propuesta antes de reportarlo al mantenedor del proyecto afectado. En la ejecución de mediados de octubre de 2026 el sistema analizó 2.308 hallazgos candidatos en el kernel, reprodujo 1.724 de ellos en unas 30 horas, generó 291 pruebas de concepto de fuga de información y 948 exploits de LPE que funcionan de verdad, con al menos diez técnicas de explotación que OpenAI describe como nuevas, dos de pulverización de objetos (object spraying), dos de preparación de páginas de memoria (page grooming), cinco puramente de manipulación de datos sin ejecutar código ajeno (data-only) y una de confusión de tipos.</p>
            </div>
            <div class="field">
              <p class="field-label">Ejemplo real</p>
              <p>La ejecución completa costó 1.213.430 dólares en créditos de API, unos 1.279 dólares por cada exploit de LPE funcional, una cifra que OpenAI da como propia sin que el artículo detalle cómo se reparte entre las cinco etapas. VulnCheck señala en paralelo que el descubrimiento de vulnerabilidades asistido por IA está bajando el nivel de habilidad necesario para un atacante novato, y Google Threat Intelligence Group documenta que las divulgaciones mensuales de vulnerabilidades pasaron de 5.045 en enero de 2026 a 10.740 en agosto, con las de riesgo alto subiendo de 131 a 350 en el mismo periodo, una tendencia que el NCSC británico atribuye en parte a este tipo de herramienta.</p>
            </div>
            <div class="field">
              <p class="field-label">Detección</p>
              <p>La señal relevante para un threat hunter no es este pipeline en concreto, de acceso interno en OpenAI, sino la misma ventana de riesgo que ya señalan las fichas de GTG-10007 y de Gemini 4 Carbon en este dossier, la distancia entre que un fallo se vuelve conocido o parcheado y que alguien con recursos equivalentes lo convierte en exploit se ha reducido a horas. OpenAI llega a decir que, a corto y medio plazo, una cuenta sin privilegios en un sistema Linux sin parchear hay que tratarla casi como si fuera root frente a un atacante con recursos suficientes para correr un pipeline parecido. Vigilar en el propio parque de servidores la distancia real entre la publicación de un parche de kernel y su despliegue efectivo es la métrica que este tipo de capacidad vuelve crítica. Para cazar la escalada en sí, la hipótesis es un proceso que pasa a euid 0 cuando su uid real es el de un usuario normal sin pasar por <code>sudo</code>, <code>su</code> ni otro binario de elevación esperado. Fuentes de datos, reglas de <code>auditd</code> sobre <code>execve</code> y cambios de credenciales, telemetría de EDR o de Falco y Tetragon en Linux, y el log del kernel (<code>dmesg</code> o <code>journalctl -k</code>) buscando errores tipo oops o KASAN poco antes de una escalada, que a veces deja un exploit de kernel fallido.</p>
            </div>
            <div class="field">
              <p class="field-label">Mitigación</p>
              <p>Acortar en la propia organización el tiempo entre que un parche de kernel está disponible y se despliega en producción, dado que este tipo de exploit solo funciona contra lo que ya está sin parchear. Tratar la escalada de privilegios local como una capa de defensa en sí misma y no solo como daño colateral de un acceso inicial, con control de aplicaciones, principio de mínimo privilegio estricto en cuentas de servicio y monitorización de llamadas a syscalls poco habituales desde procesos sin privilegios. Seguir de cerca, como recomienda el NCSC, qué modelos de este tipo se despliegan de forma amplia y mal configurada, porque ahí es donde la ventana entre descubrimiento y parche se acorta también para el lado defensivo.</p>
            </div>
            <div class="field">
              <p class="field-label">Para practicar</p>
              <div class="lb-prac"><p><strong>Resumen.</strong> Desde K consigues una cuenta sin privilegios en L, escalas a root aprovechando una mala configuración puesta a propósito y después buscas en <code>auditd</code> la huella de la escalada. Aprendes por qué OpenAI dice que una cuenta sin privilegios en un Linux sin parchear casi equivale a root y qué deja una escalada local.</p><p><strong>Qué hace el atacante.</strong> Con un acceso de usuario normal busca cualquier camino a root, un fallo de kernel sin parchear como los que produce este pipeline o una mala configuración local. Una vez dentro como root controla el equipo entero. Deja procesos que pasan a UID 0 sin pasar por <code>sudo</code> o <code>su</code> y, si el exploit es de kernel, a veces errores en el log del kernel.</p><div class="lb-meta"><span class="lb-base">Laboratorio K y L</span><span>45 min</span><span>6 GB de RAM</span></div><p><strong>Cómo probarlo.</strong></p><ol><li><span>Lee el informe de OpenAI y apunta las cinco etapas del pipeline.</span></li><li><span>En L crea un usuario sin privilegios y deja a propósito un binario con SUID que permita escalar, eligiéndolo en <code>GTFOBins</code>, y activa en <code>auditd</code> reglas de <code>execve</code> y de cambios de UID.</span></li><li><span>Desde K entra por SSH con ese usuario, enumera caminos de escalada con <code>linpeas</code> y escala a root con el binario SUID, solo dentro de labnet.</span></li><li><span>Como alternativa, lanza desde esa sesión la prueba de <code>Atomic Red Team</code> de abuso de setuid (T1548.001).</span></li><li><span>En L busca con <code>ausearch</code> el proceso que pasó a euid 0 con un uid de usuario normal y su proceso padre.</span></li><li><span>Quita el SUID, comprueba que el kernel está al día y activa las actualizaciones automáticas de seguridad con <code>unattended-upgrades</code>.</span></li></ol><p class="lb-see"><strong>Qué deberías ver.</strong> En <code>auditd</code> una ejecución con uid del usuario de prueba y euid 0 lanzada desde la shell de SSH, sin <code>sudo</code> de por medio, y la ejecución de <code>linpeas</code> justo antes. Es la misma firma que dejaría una escalada de kernel, salvo el error del kernel.</p><p><strong>Cómo limpiar.</strong> Quita el bit SUID, borra el usuario de prueba y <code>linpeas</code>, y restaura la instantánea limpia de L. Puedes dejar las actualizaciones automáticas activas.</p><p class="lb-sub"><strong>Sin instalar nada.</strong> El informe de OpenAI se lee sin instalar nada, y Security-Datasets de OTRF trae logs grabados de escaladas de privilegios.</p></div>
            </div>
            <div class="field">
              <p class="field-label">Fuentes</p>
              <ul class="sources">
                <li><a href="https://thehackernews.com/2026/11/openai-ai-pipeline-generates-948-linux.html" target="_blank" rel="noopener">The Hacker News — OpenAI's AI Pipeline Generates 948 Linux Privilege Escalation Exploits</a></li>
                <li><a href="https://openai.com/index/a-thousand-fewer-paths-to-root/" target="_blank" rel="noopener">OpenAI — A thousand fewer paths to root</a></li>
                <li><a href="https://www.vulncheck.com/blog/vulnerability-and-exploitation-risks-of-ai" target="_blank" rel="noopener">VulnCheck — Vulnerability and exploitation risks of AI</a></li>
              </ul>
            </div>
          </div>
        </details>
`);
