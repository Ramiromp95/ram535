<h1 align="center">RAM535</h1>

<p align="center">
  A cybersecurity study and intelligence tool. Five interconnected web notebooks and a fully local AI to learn, practise and keep up with current threats.
</p>

<p align="center">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.13-3776AB">
  <img alt="Ollama" src="https://img.shields.io/badge/Model-Gemma%20on%20Ollama-222">
  <img alt="Windows" src="https://img.shields.io/badge/Windows-11-0078D4">
  <img alt="Licence" src="https://img.shields.io/badge/licence-MIT-2EA44F">
</p>

<p align="center">
  <a href="README.md">Español</a> · <strong>English</strong>
</p>

<p align="center">
  <a href="https://ramiromp95.github.io/ram535/"><strong>Open the Study Centre →</strong></a>
</p>

---

## What it is

I built RAM535 as a tool with two parts that feed into each other.

- **The notebooks.** Five web pages in Spanish covering real attack cases, the MITRE frameworks, prioritised vulnerabilities and hands-on learning paths. They are updated daily from recognised intelligence sources and each one has its own quiz.
- **The AI.** A desktop application that turns a local language model (Gemma, served with Ollama) into a command centre. It looks up the notebooks and official sources, connects them, cross-checks with the internet and never goes online without permission.

I use it every day to train and stay current as an analyst, and I share it so anyone can use or adapt it.

I built it step by step to learn how to design a secure AI agent. I documented every security decision and logged every flaw I found in the audits as a numbered finding.

> I developed it with the help of AI (Claude) as tutor and reviewer, including the daily updates of the notebooks. The design, the security decisions, the testing and the approval of every change are mine.

## How it works

```mermaid
flowchart LR
    F[Intelligence sources<br>CrowdStrike · Check Point · SANS<br>SecurityWeek · Securelist] -- one verified entry a day --> C
    subgraph C[Web notebooks]
        CE[Study Centre]
        D[Threat Dossier]
        M[MITRE Notebook]
        L[CVE Book]
        E[Study Map]
    end
    ME((Me)) -- study, quizzes and labs --> C
    C -- JSON, when I ask --> B[(Local library)]
    O[Official sources<br>ATT&CK · Sigma · Atomic<br>LOLBAS · GTFOBins · OWASP] --> B
    B -- read only --> IA{{RAM535<br>local AI}}
    W[Internet<br>allowlist only] -- approved search --> IA
    IA -- what I approve --> MEM[(Local memory)]
    MEM --> IA
    IA -- answer and relations --> ME
```

1. Each day the notebooks take in at most one new entry per notebook, and only if it is well documented in its sources. Existing content is also reviewed and improved.
2. The notebooks link to each other. A dossier case leads to its MITRE techniques and its CVEs, and the other way round.
3. When I ask for it, the notebooks are exported to JSON and imported into the AI's library. Before importing, the program shows me what has changed.
4. The AI only reads the library and never modifies the notebooks. It answers, cross-checks with official sources and, when it finds a relation, adds a card with the threat, MITRE technique, CVE and study path.
5. Whatever the AI finds and I approve is stored in its local memory.

## The notebooks

| Notebook | Content |
|---|---|
| [Study Centre](docs/) | Home page with the catalogue of all content, the weekly plan with what is new, the shared glossary and the lab guide |
| [Threat Dossier](docs/dossier-de-amenazas/) | Real attack and campaign cases and tool cards, explained from a threat hunter's point of view |
| [MITRE Notebook](docs/cuaderno-mitre/) | ATT&CK, D3FEND, CAR, ATLAS and AADAPT in Spanish, with real attacks rebuilt step by step, groups, tools and spaced-repetition cards |
| [CVE Book](docs/libro-de-cves/) | Vulnerabilities prioritised with CTEM logic, CVSS, EPSS and KEV, with custom context profiles to adjust priority |
| [Study Map](docs/mapa-de-estudio/) | Learning paths for SOC, web pentesting, red team, cloud, DevSecOps and AI security, with notes and labs |

Each notebook works without a server, sign-up or tracking. Progress, notes and profiles are stored only in the user's own browser.

### Sources

New entries come from recognised sources and are confirmed with a second serious source when needed. Among others, CrowdStrike, Check Point Research, Kaspersky Securelist, SANS, SecurityWeek, Bloomberg Cybersecurity, ImmunitySec, HackTricks, Exploit-DB and the official MITRE documentation.

### Labs

The practical sections suggest free labs, on legal platforms or on your own virtual machines. In them you play the attacker to understand how each technique is carried out and what traces it leaves, so you can detect it and defend against it later.

### Quizzes

Every notebook has a general quiz and a review section kept apart from the content. Questions test understanding, never memorising numbers or identifiers, and every answer comes with its explanation.

## The AI

### What it is for

| Mode | What it does |
|---|---|
| **Threat hunting** | Starts from a hypothesis based on an ATT&CK technique, suggests which logs to review and adapts Sigma rules |
| **Red team** | Organises authorised exercises by ATT&CK tactic and explains how the defending team would detect each technique |
| **Bug bounty** | Local programme cards, scope checks computed by the program and CVSS 3.1 calculated without AI |
| **Lab** | A switch next to the text box accepts long outputs, such as scans, and explains what they mean, the MITRE technique, what the attacker would do next and how it looks from the defender's side |
| **Vulnerabilities** | Looks up CVEs in NVD on the spot, with EPSS and the CISA KEV catalogue |
| **Decode** | Detects a text's encoding and its layers and builds the CyberChef link with the recipe, without sending the text to any server |

### How it answers

- **Direct.** It answers what is asked and only expands into the full explanation on request.
- **My recommendation.** Whenever the question allows, it gives its reasoned assessment. If sources contradict each other, it picks the option with the most support and explains why.
- **Relations.** Below the answer, a card computed by the program links threat, MITRE technique, CVE and study path. It only appears when there is a relation.
- **No guessing.** If it has no data it does not recommend anything, says what is missing and offers to look it up online.

### Command centre

The **Artefacts** section opens each notebook in the browser, and a visible alert shows when the library has gone more than 14 days without an update.

### Security by design

The core principle is to expose the machine as little as possible and to be able to verify it.

**Network**
- A single module (`red.py`) can reach the internet. It acts as a gatekeeper with an allowlist, HTTPS only and port 443
- DNS checked and connection pinned to the IP to prevent DNS rebinding
- TLS 1.2 minimum with a verified certificate, a 3-second rate limit and respect for `robots.txt`
- The AI proposes every search and the user approves it. Allowlist additions ask for confirmation, and whole sites for double confirmation
- Every connection attempt is logged and shown in a side security panel

**Window**
- Content-Security-Policy with no network permissions and a SHA-256 hash of the script
- WebView2 engine with the proxy closed at `127.0.0.1:9`, interface loaded without a server or open ports

**AI**
- Downloaded text is cleaned and always treated as data, never as instructions (prompt injection defence)
- A second fact layer removes techniques not found in the official record and invented queries
- The AI cannot write to the allowlist, the source map or the notebooks
- In bug bounty nothing goes online if it mentions one of the user's programmes

**Data**
- Local SQLite memory holding only what the user approves, with parameterised queries, versioning and secure deletion
- The library is only updated when the user asks, and it shows the changes first

#### Audit findings

Example of how they are documented.

| ID | Finding | Resolution |
|---|---|---|
| H-01 | The WebView2 engine opened connections to an unneeded Microsoft service | Blocked at system level and verified with no further traffic |
| H-02 | An allowlist path without a trailing slash allowed paths that merely started the same way | Path comparison fixed in the gatekeeper |
| H-03 | A website could imitate internal phrases of the program | External text neutralised before it reaches the AI |

### Architecture

```
Window (index.html + ventana.js)
        │  allowed calls only
        ▼
main.py ── cerebro.py ── local Ollama (127.0.0.1)
        │       │
        │       ├── herramientas.py ── red.py ── internet (allowlist)
        │       ├── biblioteca.py   (SQLite FTS5, read only for the AI)
        │       ├── memoria.py      (SQLite, approved data only)
        │       ├── cyberchef.py    (encoding detection, no network)
        │       └── bugbounty.py    (scope and CVSS, no network)
        └── panel.py (security panel)
```

| File (in `app/`) | Purpose |
|---|---|
| `main.py` | Start-up, window, Artefacts section and bridge between the interface and the program |
| `cerebro.py` | AI instructions, tool use and relations |
| `herramientas.py` | Tools the AI can request (CVE, news, source reading, search) |
| `red.py` | Single exit point to the internet |
| `limpiar.py` | Turns a web page into clean, neutralised text |
| `biblioteca.py` | Local library with search and link index |
| `memoria.py` | Local memory with versions and backups |
| `cyberchef.py` | Layered encoding detection and CyberChef link |
| `bugbounty.py` | Programme cards, scope and CVSS 3.1 calculator |
| `panel.py` | Security panel data |
| `lista_blanca.txt` | Allowed sites. Only the user edits it |
| `fuentes.txt` | Map of where to look for each type of information |

### Tests

Each module ships with its own tests. Run them from the `app` folder with

```
python memoria.py
python bugbounty.py
python biblioteca.py
python cyberchef.py
```

## Status

| Part | Status |
|---|---|
| Web notebooks with daily updates | Done |
| AI with library, memory, secure networking and bug bounty | Done |
| Command centre with Artefacts section and 14-day alert | Done |
| Lab mode, relations card and decoder | Done |
| Mobile version | Under study |
| Better reasoning from the local model | Under study |

## Installation

Requirements. Windows 11, Python 3.13 and [Ollama](https://ollama.com) with a Gemma model downloaded.

```
python -m venv .venv
.venv\Scripts\activate
cd app
pip install -r requirements.txt
ollama pull gemma4:e4b
python main.py
```

The library, the memory and the AI's logs are not included in the repository. They are built on each machine, and every library source keeps its own licence.

## Repository structure

```
ram535/
├── app/    The AI. Desktop application code
└── docs/   The notebooks. Published as a website with GitHub Pages
```

## Responsible use

RAM535 is designed for learning and for working only on your own systems or with written authorisation. The AI's instructions prevent it from acting on out-of-scope assets, inventing findings or writing malware.

## Licence

I publish my code and my texts under the [MIT licence](LICENSE). You may use, copy and modify them with attribution. Third-party content in the notebooks, such as MITRE's, keeps its own terms.

## Credits

MITRE ATT&CK®, CAPEC™ and CWE™ are trademarks of The MITRE Corporation. Sigma, Atomic Red Team, LOLBAS, GTFOBins, OWASP and CyberChef belong to their respective projects.
