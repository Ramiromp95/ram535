<h1 align="center">RAM535</h1>

<p align="center">
  My self-reinforcing cybersecurity ecosystem. Four study notebooks and a fully local AI that I use as a command centre to study, prepare labs and understand how everything fits together.
</p>

<p align="center">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.15-3776AB">
  <img alt="Ollama" src="https://img.shields.io/badge/Model-Gemma%20on%20Ollama-222">
  <img alt="Windows" src="https://img.shields.io/badge/Windows-11-0078D4">
  <img alt="Status" src="https://img.shields.io/badge/status-in%20development-orange">
</p>

<p align="center">
  <a href="README.md">Español</a> · <strong>English</strong>
</p>

<p align="center">
  <a href="https://ramiromp95.github.io/ram535/"><strong>Browse the notebooks online →</strong></a>
</p>

---

## What it is

I split RAM535 into two parts with different roles that feed into each other.

- **The notebooks.** Four interactive pages in Spanish where I study threats, MITRE, vulnerabilities and offensive and SOC practice. Each one has its own review and quiz, which I use to check what I have learned.
- **The AI.** A desktop application I built to turn a local language model (Gemma, served with Ollama) into the command centre of my ecosystem. I use it as a source of knowledge, not as an examiner. It reads the notebooks and official sources (MITRE ATT&CK, Sigma, Atomic Red Team, LOLBAS, GTFOBins, OWASP, CAPEC and CWE), correlates them, cross-checks with the internet and never goes online without my permission.

My goal is a closed loop. I study with the notebooks, practise in the lab with the AI's help, the AI points out what it does not know yet, and that sets what I study next.

I built it step by step to learn how to design a secure AI agent. I documented every security decision and logged every flaw I found in the audits as a numbered finding.

> I developed it with the help of AI (Claude) as tutor and reviewer, including the daily expansion of the notebooks. The design, the security decisions, the testing and the approval of every change are mine.

## How they feed each other

```mermaid
flowchart LR
    ME((Me))
    subgraph C[Notebooks · study and quizzes]
        D[Threat Dossier]
        M[MITRE Notebook]
        L[CVE Book]
        E[Study Map]
    end
    ME -- study, quizzes and labs --> C
    E -- concepts --> D
    C -- JSON, when I ask --> B[(Local library)]
    O[Official sources<br>ATT&CK · Sigma · Atomic<br>LOLBAS · GTFOBins · OWASP] --> B
    B -- read only --> IA{{RAM535<br>command centre}}
    W[Internet<br>allowlist only] -- approved cross-check --> IA
    IA -- what I approve --> MEM[(Local memory)]
    MEM --> IA
    IA -- answer and correlations --> ME
    IA -- every «I don't know» --> H[Knowledge gaps]
    H -. what I study next .-> ME
```

1. I study with the notebooks and check what I have learned with their quizzes. Concepts from the study map also go into the dossier.
2. When I ask for it, the notebooks are exported to JSON and imported into the AI's library. Before importing, the program shows me what has changed.
3. The AI only reads the library and never modifies my notebooks. It answers me, connects the pieces with a link index computed by the program and cross-checks with official sources online.
4. Every answer ends with a fixed correlation block that links threat, MITRE technique, CVE and study path.
5. When the AI does not know something it tells me and logs it as a gap. Those gaps set what I study next, and what I learn goes back into the notebooks.
6. Whatever the AI finds and I approve is stored in its memory.

## The notebooks

| Notebook | Content |
|---|---|
| [Threat Dossier](docs/dossier-de-amenazas/) | Living glossary of attacks, techniques, tools and concepts |
| [MITRE Notebook](docs/cuaderno-mitre/) | ATT&CK, D3FEND, CAR, ATLAS and AADAPT with search and cards |
| [CVE Book](docs/libro-de-cves/) | Vulnerabilities prioritised with CTEM logic, CVSS, EPSS and KEV |
| [Study Map](docs/mapa-de-estudio/) | Hands-on SOC and pentesting learning paths with notes and quizzes |

I built each notebook as a single HTML page that works without a server, sign-up or tracking. If anyone writes notes in them, they are stored only in their own browser.

### A daily exercise

The notebooks are not finished work. They are my study notebooks and they grow as I learn.

| Notebook | How I work on it |
|---|---|
| Threat Dossier | I expand it daily with current attacks, campaigns and tools, explained from a threat hunter's point of view |
| Study Map | Every lab I complete becomes a lesson with my notes |
| MITRE Notebook | I use it to learn the MITRE frameworks with my own cards and update it with every new ATT&CK release |
| CVE Book | I add relevant vulnerabilities and review their priority when EPSS or the KEV catalogue changes |

### Labs

In the practical sections of the notebooks I set myself free labs, on legal platforms or on my own virtual machines. In them I play the attacker to understand how each technique is carried out and what traces it leaves, so I can detect it and defend against it later.

### How they reinforce each other

- Concepts from each lab in the map go into the dossier's glossary.
- Attacks in the dossier and vulnerabilities in the book are linked to their MITRE techniques.
- The four notebooks make up the AI's library, which cross-references them with official sources.
- What I discover with the AI and the gaps it detects go back into the notebooks as new entries.
- Quizzes live only in the notebooks, with review sections kept apart from the content. The AI explains and correlates, but it does not test me.

I maintain the notebooks daily in my working environment. What is published here is a snapshot of their state.

## The AI

### What I use it for

| Mode | What it does |
|---|---|
| **Threat hunting** | Helps me start from a hypothesis based on an ATT&CK technique, suggests which logs to review and adapts Sigma rules |
| **Red team** | Organises my authorised exercises by ATT&CK tactic and explains how the defending team would detect each technique |
| **Bug bounty** | Keeps my programme cards locally, with scope checks computed by the program and CVSS 3.1 calculated without AI |
| **Lab** | Supports me in the notebooks' labs with as full an explanation as I ask for |
| **Vulnerabilities** | Looks up CVEs in NVD on the spot, with EPSS and the CISA KEV catalogue |
| **Correlation** | Links technique, groups, software, detection and mitigation with an index computed by the program |

### How it answers me

- **Direct.** It answers what I ask and only expands into the full explanation when I request it.
- **My recommendation.** Whenever the question allows, it gives me its reasoned assessment. If sources contradict each other, it picks the option with the most support and explains why.
- **Correlations.** Every answer closes with a fixed block linking it to threat, MITRE technique, CVE and study path.
- **«I don't know».** If it has no data it does not recommend anything, tells me what is missing and logs it as a knowledge gap. I can also log a gap myself with a button.

### Command centre

With RAM535 I have everything in one place. Its **Artefacts** section opens each notebook in the browser, and a visible alert tells me when the library has gone more than 14 days without an update.

### Security by design

My core principle is to expose my machine as little as possible and to be able to verify it.

**Network**
- A single module (`red.py`) can reach the internet. It acts as a gatekeeper with an allowlist, HTTPS only and port 443
- DNS checked and connection pinned to the IP to prevent DNS rebinding
- TLS 1.2 minimum with a verified certificate, a 3-second rate limit and respect for `robots.txt`
- The AI proposes every search and I approve it. Allowlist additions ask me for confirmation, and whole sites for double confirmation
- Every connection attempt is logged and shown in a side security panel

**Window**
- Content-Security-Policy with no network permissions and a SHA-256 hash of the script
- WebView2 engine with the proxy closed at `127.0.0.1:9`, interface loaded without a server or open ports

**AI**
- Downloaded text is cleaned and always treated as data, never as instructions (prompt injection defence)
- A second fact layer removes techniques not found in the official record and invented queries
- The AI cannot write to the allowlist, the source map or the notebooks
- In bug bounty nothing goes online if it mentions one of my programmes

**Data**
- Local SQLite memory holding only what I approve, with parameterised queries, versioning and secure deletion
- The library is only updated when I ask, and it shows me the changes first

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
        │       └── bugbounty.py    (scope and CVSS, no network)
        └── panel.py (security panel)
```

| File (in `app/`) | Purpose |
|---|---|
| `main.py` | Start-up, window and bridge between the interface and the program |
| `cerebro.py` | AI instructions, tool use and correlation |
| `herramientas.py` | Tools the AI can request (CVE, news, source reading, search) |
| `red.py` | Single exit point to the internet |
| `limpiar.py` | Turns a web page into clean, neutralised text |
| `biblioteca.py` | Local library with search and link index |
| `memoria.py` | Local memory with versions and backups |
| `bugbounty.py` | Programme cards, scope and CVSS 3.1 calculator |
| `panel.py` | Security panel data |
| `lista_blanca.txt` | Allowed sites. Only I edit it |
| `fuentes.txt` | Map of where to look for each type of information |

### Tests

Each module ships with its own tests. I run them from the `app` folder with

```
python memoria.py
python bugbounty.py
python biblioteca.py
```

## Status

| Part | Status |
|---|---|
| Notebooks and their website | Done |
| AI with library, memory, secure networking and bug bounty | Done |
| Command centre with Artefacts section and 14-day alert | In development |
| Fixed correlation block and gap log | In development |
| Better reasoning from the local model | Under study |

## Installation

Requirements. Windows 11, Python 3.15 and [Ollama](https://ollama.com) with a Gemma model downloaded.

```
python -m venv .venv
.venv\Scripts\activate
cd app
pip install -r requirements.txt
ollama pull gemma4:e4b
python main.py
```

I do not include the library, the memory or the AI's logs in the repository. They are built on each machine, and every library source keeps its own licence.

## Repository structure

```
ram535/
├── app/    The AI. Desktop application code
└── docs/   The notebooks. I publish them as a website with GitHub Pages
```

## Responsible use

I designed RAM535 for learning and for working only on my own systems or with written authorisation. The instructions I have given the AI prevent it from acting on out-of-scope assets, inventing findings or writing malware.

## Licence

I publish my code and my texts under the [MIT licence](LICENSE). You may use, copy and modify them with attribution. Third-party content in the notebooks, such as MITRE's, keeps its own terms.

## Credits

MITRE ATT&CK®, CAPEC™ and CWE™ are trademarks of The MITRE Corporation. Sigma, Atomic Red Team, LOLBAS, GTFOBins and OWASP belong to their respective projects.
