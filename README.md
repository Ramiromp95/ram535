<h1 align="center">RAM535</h1>

<p align="center">
  Herramienta de estudio e inteligencia en ciberseguridad. Cinco cuadernos web interconectados y una IA que funciona entera en local para aprender, practicar y estar al día de las amenazas actuales.
</p>

<p align="center">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.13-3776AB">
  <img alt="Ollama" src="https://img.shields.io/badge/Modelo-Gemma%20en%20Ollama-222">
  <img alt="Windows" src="https://img.shields.io/badge/Windows-11-0078D4">
  <img alt="Licencia" src="https://img.shields.io/badge/licencia-MIT-2EA44F">
</p>

<p align="center">
  <strong>Español</strong> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="https://ramiromp95.github.io/ram535/"><strong>Abrir el Centro de estudio →</strong></a>
</p>

---

## Qué es

He creado RAM535 como una herramienta con dos piezas que se alimentan entre sí.

- **Los cuadernos.** Cinco páginas web en español que reúnen casos reales de ataques, los marcos de MITRE, vulnerabilidades priorizadas y rutas de aprendizaje práctico. Se actualizan cada día con fuentes de inteligencia reconocidas y cada uno tiene su propio test.
- **La IA.** Una aplicación de escritorio que convierte un modelo de lenguaje local (Gemma, servido con Ollama) en un centro de mando. Consulta los cuadernos y las fuentes oficiales, los relaciona, contrasta con internet y nunca sale a la red sin permiso.

La uso a diario para formarme y mantenerme al día como analista, y la comparto para que cualquiera pueda usarla o adaptarla.

La construí paso a paso para aprender cómo se diseña un agente de IA seguro. Documenté cada decisión de seguridad y numeré como hallazgo cada fallo que encontré en las auditorías.

> La he desarrollado con ayuda de IA (Claude) como tutor y revisor, también en la actualización diaria de los cuadernos. El diseño, las decisiones de seguridad, las pruebas y la aprobación de cada cambio son míos.

## Cómo funciona

```mermaid
flowchart LR
    F[Fuentes de inteligencia<br>CrowdStrike · Check Point · SANS<br>SecurityWeek · Securelist] -- una entrada diaria verificada --> C
    subgraph C[Cuadernos web]
        CE[Centro de estudio]
        D[Dossier de Amenazas]
        M[Cuaderno MITRE]
        L[Libro de CVEs]
        E[Mapa de estudio]
    end
    YO((Yo)) -- estudio, test y laboratorios --> C
    C -- JSON, cuando lo pido --> B[(Biblioteca local)]
    O[Fuentes oficiales<br>ATT&CK · Sigma · Atomic<br>LOLBAS · GTFOBins · OWASP] --> B
    B -- solo lectura --> IA{{RAM535<br>IA local}}
    W[Internet<br>solo lista blanca] -- búsqueda aprobada --> IA
    IA -- lo que yo apruebo --> MEM[(Memoria local)]
    MEM --> IA
    IA -- respuesta y relaciones --> YO
```

1. Cada día los cuadernos incorporan como mucho una entrada nueva por cuaderno, solo si está bien documentada en sus fuentes. También se revisa y mejora lo que ya existe.
2. Los cuadernos se enlazan entre sí. Un caso del dossier lleva a sus técnicas de MITRE y a sus CVE, y al revés.
3. Cuando lo pido, los cuadernos se exportan a JSON y se importan a la biblioteca de la IA. Antes de importar, el programa me enseña qué ha cambiado.
4. La IA solo lee la biblioteca y nunca modifica los cuadernos. Responde, contrasta con fuentes oficiales y, si encuentra relación, añade una tarjeta con la amenaza, la técnica MITRE, el CVE y la ruta de estudio.
5. Lo que la IA encuentra y yo apruebo se guarda en su memoria local.

## Los cuadernos

| Cuaderno | Contenido |
|---|---|
| [Centro de estudio](docs/) | Página de inicio con el catálogo de todo el contenido, el plan de la semana con lo nuevo, el glosario común y la guía del laboratorio |
| [Dossier de Amenazas](docs/dossier-de-amenazas/) | Casos reales de ataques y campañas y fichas de herramientas, explicados desde el punto de vista de un threat hunter |
| [Cuaderno MITRE](docs/cuaderno-mitre/) | ATT&CK, D3FEND, CAR, ATLAS y AADAPT en español, con ataques reales reconstruidos paso a paso, grupos, herramientas y fichas de repaso espaciado |
| [Libro de CVEs](docs/libro-de-cves/) | Vulnerabilidades priorizadas con lógica CTEM, CVSS, EPSS y KEV, con perfiles de contexto propios para ajustar la prioridad |
| [Mapa de estudio](docs/mapa-de-estudio/) | Rutas de aprendizaje de SOC, pentesting web, red team, nube, DevSecOps y seguridad de IA, con apuntes y laboratorios |

Cada cuaderno funciona sin servidor, sin registro y sin seguimiento. El progreso, las notas y los perfiles se guardan solo en el navegador de quien los usa.

### Fuentes

Las entradas nuevas salen de fuentes reconocidas y se confirman con una segunda fuente seria cuando hace falta. Entre otras, CrowdStrike, Check Point Research, Kaspersky Securelist, SANS, SecurityWeek, Bloomberg Cybersecurity, ImmunitySec, HackTricks, Exploit-DB y la documentación oficial de MITRE.

### Laboratorios

Las secciones prácticas proponen laboratorios gratuitos, en plataformas legales o en máquinas virtuales propias. En ellos se hace de atacante para entender cómo se ejecuta cada técnica y qué huellas deja, y así saber detectarla y defenderla después.

### Test

Todos los cuadernos tienen un test general y un repaso separados del contenido. Las preguntas miden comprensión, nunca memorizar números o identificadores, y cada respuesta trae su explicación.

## La IA

### Para qué sirve

| Modo | Qué hace |
|---|---|
| **Threat hunting** | Parte de una hipótesis basada en una técnica ATT&CK, propone qué registros revisar y adapta reglas Sigma |
| **Red team** | Organiza ejercicios autorizados por tácticas ATT&CK y explica cómo detectaría cada técnica el equipo defensor |
| **Bug bounty** | Fichas de programa locales, comprobación del alcance calculada por el programa y CVSS 3.1 calculado sin IA |
| **Laboratorio** | Un interruptor junto a la caja de texto admite salidas largas, como escaneos, y explica qué significan, la técnica MITRE, qué haría después el atacante y cómo se ve desde el lado defensor |
| **Vulnerabilidades** | Consulta CVE en NVD al momento, con EPSS y el catálogo KEV de CISA |
| **Decodificar** | Detecta la codificación de un texto y sus capas y prepara el enlace a CyberChef con la receta, sin enviar el texto a ningún servidor |

### Cómo responde

- **Directa.** Responde a lo que se pregunta y solo despliega la explicación completa cuando se le pide.
- **Mi recomendación.** Siempre que la pregunta lo permite, da su valoración razonada. Si las fuentes se contradicen, elige la opción con más respaldo y lo explica.
- **Relaciones.** Debajo de la respuesta, una tarjeta calculada por el programa enlaza amenaza, técnica MITRE, CVE y ruta de estudio. Solo aparece cuando hay alguna relación.
- **Sin inventar.** Si no tiene datos no recomienda nada, dice qué le falta y propone buscarlo en internet.

### Centro de mando

La sección **Artefactos** abre cada cuaderno en el navegador, y un aviso visible indica cuándo la biblioteca lleva más de 14 días sin actualizar.

### Seguridad por diseño

El principio de fondo es exponer el equipo lo mínimo posible y poder verificarlo.

**Red**
- Un único módulo (`red.py`) puede salir a internet. Funciona como portero con lista blanca, solo HTTPS y puerto 443
- DNS comprobado y conexión fijada a la IP para evitar el DNS rebinding
- TLS 1.2 como mínimo con certificado verificado, ritmo de 3 segundos y respeto a `robots.txt`
- Cada búsqueda la propone la IA y la aprueba el usuario. Las altas en la lista blanca piden confirmación, y el sitio entero doble confirmación
- Todo intento de conexión queda registrado y se muestra en un panel de seguridad lateral

**Ventana**
- Content-Security-Policy sin permisos de red y con huella SHA-256 del script
- Motor WebView2 con proxy cerrado en `127.0.0.1:9`, diseño cargado sin servidor ni puertos abiertos

**IA**
- El texto descargado se limpia y se trata siempre como datos, nunca como órdenes (defensa contra prompt injection)
- Segunda capa de hechos que elimina técnicas que no están en la ficha oficial y consultas inventadas
- La IA no puede escribir en la lista blanca, en el mapa de fuentes ni en los cuadernos
- En bug bounty nada sale a internet si menciona un programa del usuario

**Datos**
- Memoria local en SQLite solo con lo que el usuario aprueba, consultas con parámetros, versiones y borrado seguro
- La biblioteca solo se actualiza cuando el usuario lo pide, y antes enseña los cambios

#### Hallazgos de auditoría

Ejemplo de cómo se documentan.

| ID | Hallazgo | Resolución |
|---|---|---|
| H-01 | El motor WebView2 abría conexiones a un servicio de Microsoft no necesario | Bloqueado a nivel de sistema y verificado sin tráfico posterior |
| H-02 | Una ruta de la lista blanca sin barra final permitía rutas que solo empezaban igual | Corregida la comparación de rutas en el portero |
| H-03 | Una web podía imitar frases internas del programa | Neutralización del texto externo antes de pasarlo a la IA |

### Arquitectura

```
Ventana (index.html + ventana.js)
        │  solo llamadas permitidas
        ▼
main.py ── cerebro.py ── Ollama local (127.0.0.1)
        │       │
        │       ├── herramientas.py ── red.py ── internet (lista blanca)
        │       ├── biblioteca.py   (SQLite FTS5, solo lectura para la IA)
        │       ├── memoria.py      (SQLite, solo lo aprobado)
        │       ├── cyberchef.py    (detección de codificaciones, sin red)
        │       └── bugbounty.py    (alcance y CVSS, sin red)
        └── panel.py (panel de seguridad)
```

| Archivo (en `app/`) | Función |
|---|---|
| `main.py` | Arranque, ventana, sección Artefactos y puente entre la interfaz y el programa |
| `cerebro.py` | Instrucciones de la IA, uso de herramientas y relaciones |
| `herramientas.py` | Herramientas que la IA puede pedir (CVE, noticias, lectura de fuentes, búsqueda) |
| `red.py` | Único punto de salida a internet |
| `limpiar.py` | Convierte una web en texto limpio y neutralizado |
| `biblioteca.py` | Biblioteca local con búsqueda e índice de conexiones |
| `memoria.py` | Memoria local con versiones y copias de seguridad |
| `cyberchef.py` | Detección de codificaciones por capas y enlace a CyberChef |
| `bugbounty.py` | Fichas de programa, alcance y calculadora CVSS 3.1 |
| `panel.py` | Datos del panel de seguridad |
| `lista_blanca.txt` | Sitios permitidos. Solo lo edita el usuario |
| `fuentes.txt` | Mapa de dónde buscar cada tipo de información |

### Pruebas

Cada módulo trae sus propias pruebas. Se ejecutan desde la carpeta `app` con

```
python memoria.py
python bugbounty.py
python biblioteca.py
python cyberchef.py
```

## Estado

| Parte | Estado |
|---|---|
| Cuadernos web con actualización diaria | Hecho |
| IA con biblioteca, memoria, red segura y bug bounty | Hecho |
| Centro de mando con sección Artefactos y aviso de 14 días | Hecho |
| Modo laboratorio, tarjeta de relaciones y decodificador | Hecho |
| Versión para el móvil | En estudio |
| Mejora del razonamiento del modelo local | En estudio |

## Instalación

Requisitos. Windows 11, Python 3.13 y [Ollama](https://ollama.com) con un modelo Gemma descargado.

```
python -m venv .venv
.venv\Scripts\activate
cd app
pip install -r requirements.txt
ollama pull gemma4:e4b
python main.py
```

La biblioteca, la memoria y los registros de la IA no se incluyen en el repositorio. Se construyen en cada equipo, y cada fuente de la biblioteca mantiene su propia licencia.

## Estructura del repositorio

```
ram535/
├── app/    La IA. Código de la aplicación de escritorio
└── docs/   Los cuadernos. Se publican como web con GitHub Pages
```

## Uso responsable

RAM535 está pensada para aprender y para trabajar solo sobre sistemas propios o con autorización por escrito. Las instrucciones de la IA le impiden dar pasos sobre activos fuera de alcance, inventar hallazgos o escribir malware.

## Licencia

Publico mi código y mis textos bajo [licencia MIT](LICENSE). Puedes usarlos, copiarlos y modificarlos citando la autoría. El contenido de terceros que aparece en los cuadernos, como el de MITRE, mantiene sus propias condiciones.

## Créditos

MITRE ATT&CK®, CAPEC™ y CWE™ son marcas de The MITRE Corporation. Sigma, Atomic Red Team, LOLBAS, GTFOBins, OWASP y CyberChef pertenecen a sus respectivos proyectos.
