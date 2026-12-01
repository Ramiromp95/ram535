<h1 align="center">RAM535</h1>

<p align="center">
  Mi ecosistema de ciberseguridad retroalimentado. Cuatro cuadernos de estudio y una IA que funciona entera en local y que uso como centro de mando para estudiar, preparar laboratorios y entender cómo encaja todo.
</p>

<p align="center">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.15-3776AB">
  <img alt="Ollama" src="https://img.shields.io/badge/Modelo-Gemma%20en%20Ollama-222">
  <img alt="Windows" src="https://img.shields.io/badge/Windows-11-0078D4">
  <img alt="Estado" src="https://img.shields.io/badge/estado-en%20desarrollo-orange">
</p>

<p align="center">
  <strong>Español</strong> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="https://ramiromp95.github.io/ram535/"><strong>Ver los cuadernos en línea →</strong></a>
</p>

---

## Qué es

He dividido RAM535 en dos partes con papeles distintos que se alimentan entre sí.

- **Los cuadernos.** Cuatro páginas interactivas en español donde estudio amenazas, MITRE, vulnerabilidades y práctica ofensiva y de SOC. Cada uno tiene su repaso y su test, con los que compruebo lo que he aprendido.
- **La IA.** Una aplicación de escritorio que he programado para convertir un modelo de lenguaje local (Gemma, servido con Ollama) en el centro de mando de mi ecosistema. La uso como fuente de conocimiento, no como examinador. Lee los cuadernos y las fuentes oficiales (MITRE ATT&CK, Sigma, Atomic Red Team, LOLBAS, GTFOBins, OWASP, CAPEC y CWE), los correlaciona, contrasta con internet y nunca sale a la red sin permiso.

Mi objetivo es un ciclo cerrado. Estudio con los cuadernos, practico en laboratorio con ayuda de la IA, la IA me señala lo que aún no sabe y eso marca lo siguiente que estudio.

Lo construí paso a paso para aprender cómo se diseña un agente de IA seguro. Documenté cada decisión de seguridad y numeré como hallazgo cada fallo que encontré en las auditorías.

> Lo he desarrollado con ayuda de IA (Claude) como tutor y revisor, también en la ampliación diaria de los cuadernos. El diseño, las decisiones de seguridad, las pruebas y la aprobación de cada cambio son míos.

## Cómo se alimentan entre sí

```mermaid
flowchart LR
    YO((Yo))
    subgraph C[Cuadernos · estudio y test]
        D[Dossier de Amenazas]
        M[Cuaderno MITRE]
        L[Libro de CVEs]
        E[Mapa de estudio]
    end
    YO -- estudio, test y laboratorios --> C
    E -- conceptos --> D
    C -- JSON, cuando yo lo pido --> B[(Biblioteca local)]
    O[Fuentes oficiales<br>ATT&CK · Sigma · Atomic<br>LOLBAS · GTFOBins · OWASP] --> B
    B -- solo lectura --> IA{{RAM535<br>centro de mando}}
    W[Internet<br>solo lista blanca] -- contraste aprobado --> IA
    IA -- lo que yo apruebo --> MEM[(Memoria local)]
    MEM --> IA
    IA -- respuesta y correlaciones --> YO
    IA -- cada «no lo sé» --> H[Huecos de conocimiento]
    H -. lo siguiente que estudio .-> YO
```

1. Estudio con los cuadernos y compruebo lo aprendido con sus test. Los conceptos del mapa de estudio también pasan al dossier.
2. Cuando yo lo pido, los cuadernos se exportan a JSON y se importan a la biblioteca de la IA. Antes de importar, el programa me enseña qué ha cambiado.
3. La IA solo lee la biblioteca, sin modificar nunca mis cuadernos. Me responde, une las piezas con un índice de conexiones calculado por el programa y contrasta con fuentes oficiales de internet.
4. Cada respuesta termina con un bloque fijo de correlaciones que enlaza amenaza, técnica MITRE, CVE y ruta de estudio.
5. Cuando la IA no sabe algo me lo dice y lo apunta como hueco. Esos huecos marcan lo siguiente que estudio, y lo que aprendo vuelve a los cuadernos.
6. Lo que la IA encuentra y yo apruebo se guarda en su memoria.

## Los cuadernos

| Cuaderno | Contenido |
|---|---|
| [Dossier de Amenazas](docs/dossier-de-amenazas/) | Glosario vivo de ataques, técnicas, herramientas y conceptos |
| [Cuaderno MITRE](docs/cuaderno-mitre/) | ATT&CK, D3FEND, CAR, ATLAS y AADAPT con buscador y fichas |
| [Libro de CVEs](docs/libro-de-cves/) | Vulnerabilidades priorizadas con lógica CTEM, CVSS, EPSS y KEV |
| [Mapa de estudio](docs/mapa-de-estudio/) | Rutas de aprendizaje práctico de SOC y pentesting con apuntes y test |

He hecho cada cuaderno como una única página HTML que funciona sin servidor, sin registro y sin seguimiento. Si alguien escribe notas en ellos, se guardan solo en su navegador.

### Un ejercicio diario

Los cuadernos no son un trabajo terminado. Son mi cuaderno de estudio y crecen a medida que aprendo.

| Cuaderno | Cómo lo trabajo |
|---|---|
| Dossier de Amenazas | Lo amplío a diario con los ataques, campañas y herramientas de actualidad, explicados desde el punto de vista de un threat hunter |
| Mapa de estudio | Cada laboratorio que completo se convierte en una lección con mis apuntes |
| Cuaderno MITRE | Lo uso para aprender los marcos de MITRE con fichas propias y lo actualizo con cada nueva versión de ATT&CK |
| Libro de CVEs | Incorporo las vulnerabilidades relevantes y reviso su prioridad cuando cambian el EPSS o el catálogo KEV |

### Laboratorios

En las secciones prácticas de los cuadernos me propongo laboratorios gratuitos, en plataformas legales o en mis propias máquinas virtuales. En ellos hago de atacante para entender cómo se ejecuta cada técnica y qué huellas deja, y así saber detectarla y defenderla después.

### Cómo se retroalimentan

- Los conceptos de cada laboratorio del mapa pasan al glosario del dossier.
- Los ataques del dossier y las vulnerabilidades del libro se enlazan con sus técnicas de MITRE.
- Los cuatro cuadernos forman la biblioteca de la IA, que cruza sus datos con fuentes oficiales.
- Lo que descubro con la IA y los huecos que ella detecta vuelven a los cuadernos como nuevas entradas.
- Los test viven solo en los cuadernos, con secciones de repaso separadas del contenido. La IA explica y correlaciona, pero no examina.

Los cuadernos los mantengo a diario en mi entorno de trabajo. Lo publicado aquí es una muestra de su estado.

## La IA

### Para qué la uso

| Modo | Qué hace |
|---|---|
| **Threat hunting** | Me ayuda a partir de una hipótesis basada en una técnica ATT&CK, me propone qué registros revisar y adapta reglas Sigma |
| **Red team** | Organiza mis ejercicios autorizados por tácticas ATT&CK y me explica cómo detectaría cada técnica el equipo defensor |
| **Bug bounty** | Guarda mis fichas de programa en local, con comprobación del alcance calculada por el programa y CVSS 3.1 calculado sin IA |
| **Laboratorio** | Me acompaña en los laboratorios de los cuadernos con la explicación completa que yo pida |
| **Vulnerabilidades** | Consulta CVE en NVD al momento, con EPSS y el catálogo KEV de CISA |
| **Correlación** | Une técnica, grupos, software, detección y mitigación con un índice calculado por el programa |

### Cómo me responde

- **Directa.** Responde a lo que le pregunto y solo despliega la explicación completa cuando se lo pido.
- **Mi recomendación.** Siempre que la pregunta lo permite, me da su valoración razonada. Si las fuentes se contradicen, elige la opción con más respaldo y lo explica.
- **Correlaciones.** Cada respuesta cierra con un bloque fijo que la enlaza con amenaza, técnica MITRE, CVE y ruta de estudio.
- **«No lo sé».** Si no tiene datos no recomienda, me dice qué le falta y lo apunta como hueco de conocimiento. También puedo apuntar un hueco con un botón.

### Centro de mando

Con RAM535 tengo todo en un solo sitio. Su sección **Artefactos** abre cada cuaderno en el navegador, y un aviso visible me indica cuándo la biblioteca lleva más de 14 días sin actualizar.

### Seguridad por diseño

Mi principio de fondo es exponer mi equipo lo mínimo posible y poder verificarlo.

**Red**
- Un único módulo (`red.py`) puede salir a internet. Funciona como portero con lista blanca, solo HTTPS y puerto 443
- DNS comprobado y conexión fijada a la IP para evitar el DNS rebinding
- TLS 1.2 como mínimo con certificado verificado, ritmo de 3 segundos y respeto a `robots.txt`
- Cada búsqueda la propone la IA y la apruebo yo. Las altas en la lista blanca me piden confirmación, y el sitio entero doble confirmación
- Todo intento de conexión queda registrado y se muestra en un panel de seguridad lateral

**Ventana**
- Content-Security-Policy sin permisos de red y con huella SHA-256 del script
- Motor WebView2 con proxy cerrado en `127.0.0.1:9`, diseño cargado sin servidor ni puertos abiertos

**IA**
- El texto descargado se limpia y se trata siempre como datos, nunca como órdenes (defensa contra prompt injection)
- Segunda capa de hechos que elimina técnicas que no están en la ficha oficial y consultas inventadas
- La IA no puede escribir en la lista blanca, en el mapa de fuentes ni en los cuadernos
- En bug bounty nada sale a internet si menciona uno de mis programas

**Datos**
- Memoria local en SQLite solo con lo que yo apruebo, consultas con parámetros, versiones y borrado seguro
- La biblioteca solo se actualiza cuando yo lo pido, y antes me enseña los cambios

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
        │       └── bugbounty.py    (alcance y CVSS, sin red)
        └── panel.py (panel de seguridad)
```

| Archivo (en `app/`) | Función |
|---|---|
| `main.py` | Arranque, ventana y puente entre la interfaz y el programa |
| `cerebro.py` | Instrucciones de la IA, uso de herramientas y correlación |
| `herramientas.py` | Herramientas que la IA puede pedir (CVE, noticias, lectura de fuentes, búsqueda) |
| `red.py` | Único punto de salida a internet |
| `limpiar.py` | Convierte una web en texto limpio y neutralizado |
| `biblioteca.py` | Biblioteca local con búsqueda e índice de conexiones |
| `memoria.py` | Memoria local con versiones y copias de seguridad |
| `bugbounty.py` | Fichas de programa, alcance y calculadora CVSS 3.1 |
| `panel.py` | Datos del panel de seguridad |
| `lista_blanca.txt` | Sitios permitidos. Solo lo edito yo |
| `fuentes.txt` | Mapa de dónde buscar cada tipo de información |

### Pruebas

Cada módulo trae sus propias pruebas. Las ejecuto desde la carpeta `app` con

```
python memoria.py
python bugbounty.py
python biblioteca.py
```

## Estado

| Parte | Estado |
|---|---|
| Cuadernos y su publicación web | Hecho |
| IA con biblioteca, memoria, red segura y bug bounty | Hecho |
| Centro de mando con sección Artefactos y aviso de 14 días | En desarrollo |
| Bloque fijo de correlaciones y registro de huecos | En desarrollo |
| Mejora del razonamiento del modelo local | En estudio |

## Instalación

Requisitos. Windows 11, Python 3.15 y [Ollama](https://ollama.com) con un modelo Gemma descargado.

```
python -m venv .venv
.venv\Scripts\activate
cd app
pip install -r requirements.txt
ollama pull gemma4:e4b
python main.py
```

No incluyo en el repositorio la biblioteca, la memoria ni los registros de la IA. Se construyen en cada equipo, y cada fuente de la biblioteca mantiene su propia licencia.

## Estructura del repositorio

```
ram535/
├── app/    La IA. Código de la aplicación de escritorio
└── docs/   Los cuadernos. Los publico como web con GitHub Pages
```

## Uso responsable

He pensado RAM535 para aprender y para trabajar solo sobre sistemas propios o con autorización por escrito. Las instrucciones que le he dado a la IA le impiden dar pasos sobre activos fuera de alcance, inventar hallazgos o escribir malware.

## Licencia

Publico mi código y mis textos bajo [licencia MIT](LICENSE). Puedes usarlos, copiarlos y modificarlos citando la autoría. El contenido de terceros que aparece en los cuadernos, como el de MITRE, mantiene sus propias condiciones.

## Créditos

MITRE ATT&CK®, CAPEC™ y CWE™ son marcas de The MITRE Corporation. Sigma, Atomic Red Team, LOLBAS, GTFOBins y OWASP pertenecen a sus respectivos proyectos.
