const careers = [
  {id:"analyst", name:"Security Analyst", intro:"Paths orientados a SOC, detección, investigación y respuesta.",
   paths:[
    {id:"soc1", name:"SOC Level 1", diff:"easy", progress:49},
    {id:"soc2", name:"SOC Level 2", diff:"intermediate"},
    {id:"aei", name:"Advanced Endpoint Investigations", diff:"hard"},
    {id:"azure", name:"Defending Azure", diff:"intermediate"},
    {id:"wirf", name:"Windows Incident Response & Forensics", diff:"hard", soon:true}
   ]},
  {id:"pentest", name:"Penetration Tester", intro:"Paths orientados a ofensiva, pentesting web y red teaming.",
   paths:[
    {id:"jrpt", name:"Jr Penetration Tester", diff:"intermediate", progress:3},
    {id:"webpt", name:"Web Application Pentesting", diff:"intermediate"},
    {id:"webrt", name:"Web Application Red Teaming", diff:"hard"},
    {id:"rt", name:"Red Teaming", diff:"hard"}
   ]},
  {id:"engineer", name:"Security Engineer", intro:"Paths orientados a ingeniería de seguridad, DevSecOps y cloud.",
   paths:[
    {id:"se", name:"Security Engineer", diff:"easy"},
    {id:"devsecops", name:"DevSecOps", diff:"intermediate"},
    {id:"aws", name:"Defending AWS", diff:"easy"}
   ]},
  {id:"ai", name:"AI", intro:"Paths orientados a la seguridad de sistemas de inteligencia artificial.",
   paths:[
    {id:"aisec", name:"AI Security", diff:"intermediate"}
   ]}
];

const R = (name, slug, c=[], t=[], type="room") => ({name, url: (type==="sim" ? "sim/" : "room/")+slug, c, t, type});
const C = (n,s,c,t) => R(n,s,c,t,"challenge");
const S = (n,s) => R(n,s,["Simulador de SOC","Alert Triage","Incident Reporting"],[],"sim");

const soc1 = [
  {name:"Blue Team Introduction", rooms:[
    R("Junior Security Analyst Intro","jrsecanalystintrouxo",["SOC","Security Analyst","Alert Triage","Escalation","Incident Response"],["SIEM","EDR"]),
    R("SOC Role in Blue Team","socroleinblueteam",["Blue Team","Red Team","SOC L1","SOC L2","CSIRT","Threat Hunting","Detection Engineering"]),
    R("Humans as Attack Vectors","humansattackvectors",["Social Engineering","Phishing","Spear Phishing","Vishing","Smishing","Pretexting","Security Awareness","MFA"]),
    R("Systems as Attack Vectors","systemsattackvectors",["Vulnerability","CVE","Misconfiguration","Default Credentials","Exploit","Supply Chain Attack","Patch Management"])
  ]},
  {name:"SOC Team Internals", rooms:[
    R("SOC L1 Alert Triage","socl1alerttriage",["Alert","Severity","Prioritization","True Positive","False Positive","Escalation"],["SIEM"]),
    R("SOC L1 Alert Reporting","socl1alertreporting",["Alert Report","Escalation","Evidence","Ticketing","Communication"]),
    R("SOC Workbooks and Lookups","socworkbookslookups",["Workbook","Playbook","Asset Inventory","Identity Inventory","Network Diagram","Lookup"]),
    R("SOC Metrics and Objectives","socmetricsobjectives",["SLA","MTTD","MTTA","MTTR","False Positive Rate","Escalation Rate"]),
    S("Introduction to Phishing","introduction-to-phishing")
  ]},
  {name:"Core SOC Solutions", rooms:[
    R("Introduction to EDR","introductiontoedrs",["EDR","Endpoint","Telemetry","Detection","Response","Host Isolation"]),
    R("Introduction to SIEM","introtosiem",["SIEM","Log Sources","Log Ingestion","Normalization","Correlation Rules","Alert","Dashboard"]),
    R("Splunk: The Basics","splunk101",["Index","Sourcetype","Forwarder","Indexer","Search Head","SPL"],["Splunk"]),
    R("Elastic Stack: The Basics","investigatingwithelk101",["Elasticsearch","Logstash","Kibana","Beats","KQL"],["Elastic Stack"]),
    R("Introduction to SOAR","soar",["SOAR","Orchestration","Automation","Playbook","Case Management"])
  ]},
  {name:"Cyber Defence Frameworks", rooms:[
    R("Pyramid Of Pain","pyramidofpainax",["Hash Values","IP Addresses","Domain Names","Host Artifacts","Network Artifacts","Tools","TTPs","IOC"]),
    R("Cyber Kill Chain","cyberkillchainzmt",["Reconnaissance","Weaponization","Delivery","Exploitation","Installation","Command & Control","Actions on Objectives"]),
    R("Unified Kill Chain","unifiedkillchain",["Initial Foothold","Network Propagation","Action on Objectives","Pivoting","Lateral Movement","Persistence"]),
    R("MITRE","mitre",["ATT&CK","Tactics","Techniques","Procedures","CAR","D3FEND","Engage","Adversary Emulation"],["ATT&CK Navigator"]),
    C("Summit","summit",["Pyramid of Pain","Detection Rules","IOC"]),
    C("Eviction","eviction",["ATT&CK","APT","TTPs"],["ATT&CK Navigator"])
  ]},
  {name:"Phishing Analysis", rooms:[
    R("Phishing Analysis Fundamentals","phishingemails1tryoe",["Email Header","SMTP","MIME","Return-Path","Reply-To","X-Originating-IP"]),
    R("Phishing Emails in Action","phishingemails2rytmuv",["Spoofing","Typosquatting","URL Shortener","Malicious Attachment","BEC"]),
    R("Phishing Analysis Tools","phishingemails3tryoe",["Header Analysis","URL Analysis","Attachment Analysis","Sandbox"],["Messageheader","PhishTool","Cisco Talos","VirusTotal","URLScan","Any.run","CyberChef"]),
    R("Phishing Prevention","phishingemails4gkxh",["SPF","DKIM","DMARC","S/MIME","SMTP Status Codes"],["Wireshark"]),
    C("The Greenholt Phish","phishingemails5fgjlzxc",["Email Header","Attachment Analysis","SPF","DMARC"]),
    C("Snapped Phish-ing Line","snappedphishingline",["Credential Harvesting","Phishing Kit","IOC"],["CyberChef"]),
    S("Phishing Unfolding","phishing-unfolding-v2")
  ]},
  {name:"Network Traffic Analysis", rooms:[
    R("Network Traffic Basics","networktrafficbasics",["Packet","Flow","PCAP","NetFlow","OSI Model","TCP/IP","Full Packet Capture"]),
    R("Wireshark: The Basics","wiresharkthebasics",["Packet Dissection","Capture File Properties","Display Filters","Packet Details"],["Wireshark"]),
    R("Wireshark: Packet Operations","wiresharkpacketoperations",["Statistics","Conversations","Endpoints","Protocol Hierarchy","Capture Filters","Display Filters"],["Wireshark"]),
    R("Wireshark: Traffic Analysis","wiresharktrafficanalysis",["Nmap Scans","ARP Poisoning","DHCP","NetBIOS","Kerberos","DNS Tunneling","ICMP Tunneling","HTTP","HTTPS"],["Wireshark"]),
    R("NetworkMiner","networkminer",["Network Forensics","Hosts","Sessions","Credentials","Files"],["NetworkMiner"])
  ]},
  {name:"Network Security Monitoring", rooms:[
    R("Network Security Essentials","networksecurityessentials",["Firewall","IDS","IPS","Network Perimeter","Network Segmentation"]),
    R("Network Discovery Detection","networkdiscoverydetection",["Host Discovery","Port Scanning","Horizontal Scan","Vertical Scan"],["Nmap"]),
    R("Data Exfiltration Detection","dataexfildetection",["Data Exfiltration","DNS Tunneling","HTTP Exfiltration","ICMP","Cloud Storage"]),
    R("Man-in-the-Middle Detection","mitmdetection",["MITM","ARP Spoofing","DNS Spoofing","SSL Stripping","Rogue DHCP"]),
    R("IDS Fundamentals","idsfundamentals",["IDS","HIDS","NIDS","Signature-based Detection","Anomaly-based Detection","Hybrid Detection","Zero-day","Baseline","False Positive"],["Snort"]),
    R("Snort","snort",["IDS","IPS","NIDS","HIDS","NIPS","HIPS","WIPS","NBA","Policy-based Detection","Sniffer Mode","Packet Logger Mode","IDS/IPS Mode","Snort Rules","PCAP"],["Snort"])
  ]},
  {name:"Web Security Monitoring", rooms:[
    R("Web Security Essentials","websecurityessentials",["HTTP","Web Server","Access Logs","Status Codes","WAF"]),
    R("Detecting Web Attacks","detectingwebattacks",["SQL Injection","XSS","CSRF","Clickjacking","Path Traversal","Command Injection","Brute Force","Fuzzing","Access Logs","Status Codes","User-Agent","WAF","Rate Limiting","CAPTCHA"],["Wireshark","sqlmap","Hydra"]),
    R("Detecting Web Shells","detectingwebshells",["Web Shell","File Upload","Double Extension","Command Execution","Initial Access","Persistence","HTTP Methods","User-Agent","Referrer","Base64","auditd","SIEM"],["CyberChef","curl","find","grep","ausearch","Wireshark"]),
    R("Detecting Web DDoS","detectingwebddos",["DoS","DDoS","Botnet","Layer 7","HTTP Flood","Slowloris","Cache Bypass","Status Codes","CDN","WAF","Rate Limiting","CAPTCHA","Load Balancing"],["Splunk","Cloudflare"]),
    S("Upload and Conquer","upload-and-conquer")
  ]},
  {name:"Windows Security Monitoring", rooms:[
    R("Windows Logging for SOC","windowsloggingforsoc",["Event Log","Security Log","Event ID","Sysmon","PowerShell Logging"],["Event Viewer","Sysmon"]),
    R("Windows Threat Detection 1","windowsthreatdetection1",["Initial Access","RDP","Brute Force","Phishing","Removable Media","Event ID 4624","Event ID 4625"],["Sysmon"]),
    R("Windows Threat Detection 2","windowsthreatdetection2",["Discovery","Collection","Ingress Tool Transfer","LOLBins"],["Sysmon"]),
    R("Windows Threat Detection 3","windowsthreatdetection3",["Command & Control","Persistence","Backdoor Account","Windows Service","Scheduled Task","Run Keys","Startup Folder","Impact"],["Sysmon"])
  ]},
  {name:"Linux Security Monitoring", rooms:[
    R("Linux Logging for SOC","linuxloggingforsoc",["auth.log","syslog","auditd","Bash History","journalctl"]),
    R("Linux Threat Detection 1","linuxthreatdetection1",["SSH","Initial Access","Brute Force","auth.log","Web Shell"],["auditd"]),
    R("Linux Threat Detection 2","linuxthreatdetection2",["Discovery","Cryptominer","Persistence","Cron"],["auditd"]),
    R("Linux Threat Detection 3","linuxthreatdetection3",["Reverse Shell","Privilege Escalation","Persistence","Cron","SSH Keys"],["auditd"]),
    S("BlackCat","blackcat")
  ]},
  {name:"Malware Concepts for SOC", rooms:[
    R("Malware Classification","malwareclassification",["Virus","Worm","Trojan","Ransomware","Spyware","RAT","Rootkit"]),
    R("Intro to Malware Analysis","intromalwareanalysis",["Static Analysis","Dynamic Analysis","Sandbox","File Hash","Strings"],["VirusTotal","Any.run"]),
    R("Living Off the Land Attacks","livingoffthelandattacks",["LOLBAS","LOLBins","PowerShell","certutil","mshta","rundll32","WMI"]),
    C("Shadow Trace","shadowtrace",["Malware Analysis","IOC"])
  ]},
  {name:"Threat Analysis Tools", rooms:[
    R("Intro to Cyber Threat Intel","cyberthreatintel",["CTI","Threat Intelligence Lifecycle","Strategic Intel","Tactical Intel","Operational Intel","IOC","TTPs","STIX","TAXII"]),
    R("File and Hash Threat Intel","fileandhashthreatintel",["File Hash","MD5","SHA256","File Reputation"],["VirusTotal","MalwareBazaar"]),
    R("IP and Domain Threat Intel","ipanddomainthreatintel",["IP Reputation","WHOIS","Passive DNS","Domain Reputation"],["AbuseIPDB","Shodan"]),
    C("Invite Only","invite-only",["Threat Intelligence","IOC"])
  ]},
  {name:"SIEM Triage for SOC", rooms:[
    R("Log Analysis with SIEM","loganalysiswithsiem",["Log Analysis","Search Queries","Correlation","Timeline"],["SIEM"]),
    R("Alert Triage With Splunk","alerttriagewithsplunk",["Alert Triage","SPL","True Positive","False Positive"],["Splunk"]),
    R("Alert Triage With Elastic","alerttriagewithelastic",["Alert Triage","KQL","True Positive","False Positive"],["Elastic Stack","Kibana"]),
    C("ItsyBitsy","itsybitsy",["Log Investigation","C2"],["Elastic Stack","Kibana"]),
    C("Benign","benign",["Log Investigation","LOLBins"],["Splunk"])
  ]},
  {name:"SOC Level 1 Capstone Challenges", rooms:[
    C("Tempest","tempestincident",["Incident Response","Sysmon","PCAP"],["Event Viewer","Wireshark"]),
    C("Boogeyman 1","boogeyman1",["Phishing","PowerShell","PCAP"],["Wireshark"]),
    C("Boogeyman 2","boogeyman2",["Phishing","Memory Forensics"],["Volatility"]),
    C("Boogeyman 3","boogeyman3",["Phishing","Lateral Movement","Log Investigation"],["Elastic Stack","Kibana"]),
    S("Hidden Hooks","hidden-hooks"),
    S("Open Door","open-door")
  ]}
];
const P = secs => secs.map(([name, rooms]) => ({name, rooms: rooms.map(x => {
  const type = x[0]==="~" ? "sim" : x[0]==="?" ? "soon" : "plain";
  const n = type==="plain" ? x : x.slice(1);
  return {name:n, url:"room:"+n.toLowerCase(), c:[], t:[], type};
})}));

const soc2 = P([
  ["Intro to SOC Level 2",["Senior Security Analyst Intro","SOC L2 Alert Triage","Report Writing for SOC L2","Defensive Security Trends"]],
  ["Advanced Splunk",["Splunk: Exploring SPL","Splunk: Setting up a SOC Lab","Splunk: Dashboards and Reports","Splunk: Data Manipulation","Fixit"]],
  ["Advanced Elastic",["Elastic: Query Languages","Elastic: Setting up a SOC Lab","Elastic: Using Elastic Defend","Elastic: Using Logstash","Slingshot"]],
  ["Active Directory for SOC",["Monitoring Active Directory","Detecting AD Initial Access","Detecting AD Credential Attacks","Detecting AD Lateral Movement","Detecting AD Post-Exploitation"]],
  ["Microsoft 365 for SOC",["M365 Monitoring Basics","Entra ID Monitoring","Exchange Online Monitoring","SharePoint Online Monitoring","Microsoft Intune Monitoring"]],
  ["Cloud Security for SOC",["Cloud Security Pitfalls","AWS Security Logging","Monitoring AWS Logins","Monitoring AWS Services","Monitoring AWS Workloads"]],
  ["Detection Engineering for SOC",["Intro to Detection Engineering","Detection Rules Development","Sigma Language","SigHunt","AI & Automation in Detection Engineering","DetectMare"]],
  ["Threat Hunting",["Threat Hunting: Introduction","Threat Hunting: Foothold","Threat Hunting: Pivoting","Threat Hunting: Endgame","Hunt Me I: Payment Collectors","Hunt Me II: Typo Squatters","~Health Hazard","~Typo Snare"]],
  ["Threat Emulation",["Intro to Threat Emulation","Threat Modelling","Atomic Red Team","Atomic Bird Goes Purple #1","Atomic Bird Goes Purple #2"]],
  ["Incident Response Lifecycle",["Preparation","Detection and Analysis","Response and Recovery","Post-Incident Activity"]],
  ["Cyber Threat Intelligence",["Intro to Cyber Threat Intel","CTI for Alert Triage","MISP","OpenCTI","Trooper"]],
  ["Advanced Traffic Analysis",["Traffic Analysis Pitfalls","Detection Engineering With Snort","Network Monitoring with Zeek","Threat Hunting with Zui","Advanced Packet Analysis","The Silent Transfer"]],
  ["Static Malware Analysis",["Basic Static Analysis","Threat Hunting With YARA","Advanced Static Analysis","Script Static Analysis","MalDoc Static Analysis","MalBuster"]],
  ["Wazuh for SOC and GRC",["Exploring Wazuh","Building Wazuh Rules","Osquery: The Basics","Monday Monitor"]],
  ["SOC Level 2 Capstone Challenges",["Volt Typhoon","Servidae","APIWizards Breach","Friday Overtime","Conti"]]
]);

const aei = P([
  ["File System Analysis",["MBR and GPT Analysis","FAT32 Analysis","NTFS Analysis","EXT Analysis","File Carving","Diskrupt"]],
  ["Linux Endpoint Investigation",["Linux Incident Surface","Linux Process Analysis","Linux Logs Investigations","Linux Live Analysis","IronShade"]],
  ["Windows Endpoint Investigation",["Windows Incident Surface","Compromised Windows Analysis","Windows User Account Forensics","Windows User Activity Analysis","Expediting Registry Analysis","Windows Applications Forensics","Windows Network Analysis","Logless Hunt","Blizzard"]],
  ["macOS Forensics",["macOS Forensics: The Basics","macOS Forensics: Artefacts","macOS Forensics: Applications","Mac Hunt"]],
  ["Mobile Analysis",["Mobile Acquisition","Android Analysis","iOS Analysis"]],
  ["Memory Analysis",["Memory Analysis Introduction","Memory Acquisition","Volatility Essentials","Windows Memory & Processes","Windows Memory & User Activity","Windows Memory & Network","Linux Memory Analysis","Supplemental Memory"]],
  ["Disk Image Analysis",["Intro to Cold System Forensics","Forensic Imaging","Autopsy","DiskFiltration","ExfilNode"]],
  ["Honeynet Collapse",["Initial Access Pot","Elevating Movement","Lost in RAMslation","CRM Snatch","Shock and Silence","The Last Trial"]]
]);

const azure = P([
  ["Microsoft Sentinel",["MS Sentinel: Introduction","MS Sentinel: Deploy","MS Sentinel: Ingest Data","MS Sentinel: Detect","MS Sentinel: Investigate"]],
  ["KQL",["KQL (Kusto): Introduction","KQL (Kusto): Basic Queries","KQL (Kusto): Advanced Queries"]],
  ["Microsoft Defender XDR",["XDR: Introduction","XDR: Defense Evasion","XDR: Privilege Escalation","XDR: Lateral Movement","XDR: Execution","XDR: Credential Access"]],
  ["Azure Security Challenges",["MS Sentinel: Just Looking","Azure DevSecOps","Azure: Eyes Wide Shut","Azure: Hoppity Hop","Azure: Tapper"]]
]);

const wirf = P([
  ["Accessing and Collecting Data",["Introduction to Windows IR","Accessing a Compromised Network","Key Artifacts for DFIR","KAPE Data Triage","Kansa Live Triage"]],
  ["Initial Access and Execution",["Investigating Valid Credentials Abuse","Investigating Public-Facing Exploitation","Investigating Executables Evidence","Investigating PowerShell Execution","Investigating LOLBin and Fileless","Investigating Script Based Executions","Live Detection With LOKI and THOR"]],
  ["Persistence Mechanisms",["Detecting Persistent Scheduled Tasks","?Detecting Persistent AutoStart Run Keys","?Detecting Persistent Malicious Services","?Detecting Persistent WMI Consumers","?Detecting Persistent Account Manipulation","Detecting Persistent DLL Attacks","?Detecting External Remote Services"]],
  ["Credential Access",["?Windows Credentials","Detecting LSASS Memory Dumping","?Detecting SAM Hive Dumping","?Detecting NTDS Database Dumping","?Detecting LSA Secrets Dumping"]],
  ["Privilege Escalation",["?Identifying Windows Service Escalation","?Identifying UAC Escalation Bypass","?Identifying Access Token Escalation","?Identifying DLL Attacks Escalation"]],
  ["Domain Malicious Behaviours",["?Kerberos Tickets","?Pass-the-Ticket Attack Detection","?Kerberoasting and AS-REP Roasting Detection","Silver, Golden, and Diamond Tickets Detection","?DCSync and DCShadow Attacks Detection","?Kerberos Delegation Abuse Detection","?Microsoft ADCS Abuse Detection"]],
  ["Lateral Movement & Pivoting",["?SMB Lateral Movement Analysis","?Detecting WinRM Lateral Movement","?PsExec Lateral Movement Analysis","?Scheduled Task Lateral Movement Analysis","?Investigating Lateral Movement via WMI","RDP Lateral Movement Analysis","?RMM Tools Lateral Movement Analysis"]],
  ["Exfiltration and Impact",["?Investigating Data Discovery","?Analysing Data Collection","?Uncovering Attacker Infrastructure","?Identifying Ransomware Operations","?Detecting Exfiltration Methods","?Tracing Impact Actions"]],
  ["Scaling and Timeline Analysis",["?IR Process at Scale","?Velociraptor","?Advanced Velociraptor","?Plaso Timeline Analysis"]],
  ["Memory Analysis",["?Memory Analysis Introduction","?Memory Acquisition","?Windows Memory & Processes","?Windows Memory & User Activity","?Windows Memory & Network","?Supplemental Memory"]],
  ["Advanced Memory Analysis",["?MemProcFS Overview","?Process Objects Analysis","?DLL Injections and Hollowing Analysis","?Malicious Drivers and Rootkits Analysis"]],
  ["Advanced File System Analysis",["?FAT32 Analysis","?NTFS Analysis","?Advanced NTFS Analysis","?File Carving"]]
]);

const jrpt = P([
  ["Start Your Cyber Security Journey",["Offensive Security Intro","Defensive Security Intro","Search Skills"]],
  ["Penetration Testing Foundations",["Guided Pentest: Web","Guided Pentest: Infrastructure","Dive Into Pentesting","Cyber Kill Chain","Penetration Testing Frameworks"]],
  ["Network Reconnaissance",["Passive Reconnaissance","Active Reconnaissance","Protocols and Servers","Protocols and Servers 2"]],
  ["Nmap",["Nmap Live Host Discovery","Nmap Basic Port Scans","Nmap Advanced Port Scans","Nmap Post Port Scans"]],
  ["Web Application Security Fundamentals",["Walking An Application","Content Discovery","Modern Web Stacks","Web Server Attacks - I","Web Server Attacks - II"]],
  ["Burp Suite",["Burp Suite: The Basics","Burp Suite: Repeater","Burp Suite: Intruder","Burp Suite: Other Modules","Burp Suite: Extensions"]],
  ["Web Application Vulnerabilities I",["SQL Injection Introduction","CSRF Introduction","XSS Introduction","Intro to SSRF","IDOR","Recruit"]],
  ["Web Application Vulnerabilities II",["Session Management","Broken Authentication","File Inclusion","Command Injection","API Pentesting","Support"]],
  ["Vulnerability Knowledge",["Understanding Vulnerability Databases","Vulnerability Scanning Tools","Basic Vulnerability Identification Techniques","NoScope: Finding RCE","n8n: CVE-2025-68613","AD: BadSuccessor","CVE-2026-46300: Fragnesia","CVE-2026-42945: Nginx Rift"]],
  ["OWASP Top 10 (2025)",["OWASP Top 10 2025: IAAA Failures","OWASP Top 10 2025: Application Design Flaws","OWASP Top 10 2025: Insecure Data Handling"]],
  ["Password Attacks",["Phishing Basics","Hydra","Introduction to Wordlists","Password Cracking","Checkmate"]],
  ["Metasploit and Exploitation",["Metasploit: The Basics","Metasploit: Scanning and Exploitation","Metasploit: Post-Exploitation","Metasploit: Payload Generation","Exploitation and Weaponisation","Shells & Listeners Fundamentals","Shell Payload Generation & Delivery"]],
  ["Privilege Escalation",["Host-Server Configuration Reviews","Linux Privilege Escalation: Enumeration","Linux Privilege Escalation: Basics","Linux Privilege Escalation: Automation","Windows Privilege Escalation","Jump","Windows Jump"]],
  ["Active Directory Security Testing Basics",["Active Directory Basics","Intro to AD Authentication","Intro to AD Breaching","AD: Basic Enumeration","AD: Authenticated Enumeration","Intro to Credential Harvesting","Intro to AD Lateral Movement","Proxy","Forward"]],
  ["Specialized Domains",["Wireless Security","Mobile Application Security","Cloud Security Fundamentals","LLM Pentesting","The Blue Team Perspective","DevSecOps Basics"]],
  ["Python Scripting Basics",["Python: Simple Demo","Python: Core Concepts","Python: Building Scripts","Python: Pentesting Scripts"]],
  ["Pentesting Methodologies and Reporting",["Threat Modeling for Pentesters","Planning and Scoping","Writing Pentest Reports","Re-Testing"]],
  ["Jr Pentester Challenges",["Domino","Silent Monitor","Dead Drop","Operation Promotion","Operation Coldstart","Net Sec Challenge","Interceptor"]]
]);

const webpt = P([
  ["Authentication",["Enumeration & Brute Force","Session Management","JWT Security","OAuth Vulnerabilities","Multi-Factor Authentication","Hammer"]],
  ["Injection Attacks",["Advanced SQL Injection","NoSQL Injection","XXE Injection","Server-side Template Injection","LDAP Injection","ORM Injection","Injectics"]],
  ["Advanced Server-Side Attacks",["Insecure Deserialisation","SSRF","File Inclusion, Path Traversal","Race Conditions","Prototype Pollution","Include"]],
  ["Advanced Client-Side Attacks",["XSS","CSRF","DOM-Based Attacks","CORS & SOP","Whats Your Name?"]],
  ["HTTP Request Smuggling",["HTTP Request Smuggling","HTTP/2 Request Smuggling","Request Smuggling: WebSockets","HTTP Browser Desync","El Bandito"]],
  ["Web Frameworks",["Web Frameworks: Code Review","Web Frameworks: Java","Web Frameworks: Python","Web Frameworks: .NET","Source Code Review: PHP"]]
]);

const webrt = P([
  ["Cryptographic Failures",["Breaking Crypto the Simple Way","Length Extension Attacks","Attacking ECB Oracles","Padding Oracles","Insecure Randomness"]],
  ["Custom Tooling",["Custom Tooling Using Python","Custom Tooling using Burp","Tooling via Browser Automation","NoScope: Finding RCE","CAPTCHApocalypse"]],
  ["Chaining Vulnerabilities",["Chaining Vulnerabilities","Extract","Voyage","Sequence"]],
  ["Bypassing WAF",["WAF: Introduction","WAF: Exploitation Techniques","Padelify","Farewell"]],
  ["Attacking LLMs",["Input Manipulation & Prompt Injection","LLM Output Handling and Privacy Risks","Data Integrity & Model Poisoning","Juicy","BankGPT","HealthGPT"]]
]);

const rt = P([
  ["Red Team Fundamentals",["Red Team Fundamentals","Red Team Engagements","Red Team Threat Intel","Red Team OPSEC","Intro to C2"]],
  ["Initial Access",["Red Team Recon","Weaponization","Password Attacks","Phishing"]],
  ["Post Compromise",["The Lay of the Land","Enumeration","Windows Privilege Escalation","Windows Local Persistence","Lateral Movement and Pivoting","Data Exfiltration"]],
  ["Host Evasions",["Windows Internals","Introduction to Windows API","Abusing Windows Internals","Introduction to Antivirus","AV Evasion: Shellcode","Obfuscation Principles","Signature Evasion","Bypassing UAC","Runtime Detection Evasion","Evading Logging and Monitoring","Living Off the Land"]],
  ["Network Security Evasion",["Network Security Solutions","Firewalls","Sandbox Evasion"]],
  ["Compromising Active Directory",["Active Directory Basics","Breaching Active Directory","Enumerating Active Directory","Lateral Movement and Pivoting","Exploiting Active Directory","Persisting Active Directory","Credentials Harvesting"]]
]);

const se = P([
  ["Introduction to Security Engineering",["Security Engineer Intro","Security Principles","Introduction to Cryptography","Identity and Access Management"]],
  ["Threats and Risks",["Governance & Regulation","Threat Modelling","Risk Management","Vulnerability Management"]],
  ["Network and System Security",["Secure Network Architecture","Linux System Hardening","Microsoft Windows Hardening","Active Directory Hardening","Network Device Hardening","Network Security Protocols","Virtualization and Containers","Intro to Cloud Security","Auditing and Monitoring"]],
  ["Software Security",["OWASP API Security Top 10 - 1","OWASP API Security Top 10 - 2","SSDLC","SAST","DAST","Weaponizing Vulnerabilities","Introduction to DevSecOps","Mother's Secret","Traverse","NoScope: Finding RCE"]],
  ["Managing Incidents",["Intro to IR and IM","Logging for Accountability","Becoming a First Responder","Cyber Crisis Management"]],
  ["OWASP Top 10 (2025)",["OWASP Top 10 2025: IAAA Failures","OWASP Top 10 2025: Application Design Flaws","OWASP Top 10 2025: Insecure Data Handling"]]
]);

const devsecops = P([
  ["Secure Software Development",["Introduction to DevSecOps","SDLC","SSDLC"]],
  ["Security of the Pipeline",["Intro to Pipeline Automation","Source Code Security","CI/CD and Build Security"]],
  ["Security in the Pipeline",["Dependency Management","SAST","DAST","Mother's Secret"]],
  ["Container Security",["Intro to Containerisation","Intro to Docker","Intro to Kubernetes","Container Vulnerabilities","Container Hardening"]],
  ["Infrastructure as Code",["Intro to IaC","On-Premises IaC","Cloud-based IaC"]]
]);

const aws = P([
  ["Welcome to AWS",["First Steps Into AWS","Shared Responsibility Model","Introduction to IAM","Introduction to Cloud Networking","Introduction to Cloud Computing","Introduction to Cloud Storage","Introduction to AWS Security Tools"]],
  ["Identity and Access Management",["The Over-Privileged User","The Forgotten Access Key","The Overpowered Role","The Silence of the IAMs"]],
  ["Network and Perimeter Defense",["The Wide-Open Security Group","The Not So Private Subnet","The Forgotten NACL","The Invisible Network"]],
  ["Securing Compute",["The Exposed Port","The Unpatched Instance","The Leaky Metadata","The Oversharing Container"]],
  ["Storage and Data Security",["The Leaky Bucket","The Plain Bucket","The Blind Bucket","The Shared Snapshot"]]
]);

const aisec = P([
  ["AI Fundamentals",["The Building Blocks of AI","AI Security Threats","AI Models & Data","Prompt Engineering","AI Forensics"]],
  ["Secure AI Systems",["Securing AI Systems","LLM Security","AI Threat Modelling","AI System Reconnaissance","AI Threat Modelling Assessment"]],
  ["Prompt Security",["Prompt Injection","Jailbreaking","Prompt Defence","LLMborghini","White Rabbit"]],
  ["AI Supply Chain Security",["Understanding AI Supply Chains","Supply Chain Attack Vectors","Securing the AI Supply Chain","Payload","Checkpoint"]],
  ["Data Poisoning",["RAG Security Fundamentals","Data Poisoning in RAG Systems","Sensitive Information Disclosure","UnIndexed","Lockdown"]]
]);

const CT = __D.CT;

const ABOUT = __D.ABOUT;

const REVISADAS = __D.REVISADAS;
const LESSONS = Object.assign({}, ...__D.L);

const G = __D.G;

const pathData = {soc1, soc2, aei, azure, wirf, jrpt, webpt, webrt, rt, se, devsecops, aws, aisec};

const store = {
  get(k){try{return localStorage.getItem(k)}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
};
const esc = s => String(s).replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
const diffLabel = {easy:"fácil", intermediate:"intermedio", hard:"difícil"};

let current = store.get("mapa-career") || "analyst";
if(!careers.find(c=>c.id===current)) current = "analyst";

function renderTabs(){
  const t = document.getElementById("tabs");
  t.innerHTML = careers.map(c=>`<button role="tab" id="tab-${c.id}" aria-selected="${c.id===current}" data-id="${c.id}">${esc(c.name)}</button>`).join("");
  t.querySelectorAll("button").forEach(b=>b.onclick=()=>{current=b.dataset.id;store.set("mapa-career",current);renderTabs();renderPaths();});
}

function renderPaths(){
  const c = careers.find(x=>x.id===current);
  document.getElementById("careerIntro").textContent = c.intro;
  document.getElementById("paths").innerHTML = c.paths.map(p=>{
    const has = !!pathData[p.id];
    const diff = p.diff ? `<span class="diff ${p.diff}">${diffLabel[p.diff]}</span>` : "";
    const prog = "";
    const cert = p.cert ? `<span class="cert">Certificación · ${esc(p.cert[0])}</span>` : "";
    const soon = p.soon ? `<span class="soon">Próximamente</span>` : "";
    const action = has ? `<button class="open" data-path="${p.id}">Ver rooms</button>`
      : `<span class="soon">Próxima fase</span>`;
    return `<article class="path"><div><h3>${esc(p.name)}</h3><div class="meta">${diff}<span>Ruta</span>${p.fuente?`<span class="srcchip">${esc(p.fuente)}</span>`:""}${soon}${cert}</div></div><div class="side">${prog}${action}</div></article>`;
  }).join("");
  document.querySelectorAll("button.open[data-path]").forEach(b=>b.onclick=()=>{renderDetail(b.dataset.path);document.getElementById("detail").scrollIntoView({behavior:"smooth"});});
}

function renderDetail(pid){
  const p = careers.flatMap(c=>c.paths).find(x=>x.id===pid);
  const secs = pathData[pid];
  const total = secs.reduce((a,s)=>a+s.rooms.length,0);
  const d = document.getElementById("detail");
  d.innerHTML = `<div class="detail-head"><div><div class="eyebrow">Ruta</div><h2>${esc(p.name)}</h2></div><div class="stats">${secs.length} secciones · ${total} labs</div></div>
  <input class="search" id="q" type="search" placeholder="Buscar room, concepto o herramienta">
  <div class="legend"><span><span class="type">Room</span></span><span><span class="type challenge">Reto</span></span><span><span class="type sim">Simulación</span></span><span><span class="tag">Concepto</span></span><span><span class="tag tool">Herramienta</span></span></div>
  <div id="secs">${secs.map((s,i)=>`<details class="section" ${i===0?"open":""}><summary><span class="snum">${String(i+1).padStart(2,"0")}</span><span class="stitle">${esc(s.name)}</span><span class="scount">${s.rooms.length}</span></summary><div class="rooms">${s.rooms.map(roomHTML).join("")}</div></details>`).join("")}</div>`;
  d.querySelectorAll("details.room").forEach(el=>{
    const u = el.dataset.url;
    const cb = el.querySelector(".room-close");
    if(cb) cb.onclick=()=>{
      el.open=false;
      if(el.getBoundingClientRect().top<0){
        const calm = window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({block:"start",behavior:calm?"auto":"smooth"});
      }
      el.querySelector("summary").focus({preventScroll:true});
    };
  });
  document.getElementById("q").oninput = e=>{
    const q = norm(e.target.value.trim());
    d.querySelectorAll("details.section").forEach(sec=>{
      let any=false;
      sec.querySelectorAll("details.room").forEach(r=>{const m=!q||r.dataset.search.includes(q);r.hidden=!m;if(m)any=true;});
      sec.hidden=!any; if(q&&any) sec.open=true;
    });
  };
}
function labHTML(L){
  const P=(k,t,c)=>L[k]?`<p${c?` class="${c}"`:""}><b>${t}.</b> ${esc(L[k])}</p>`:"";
  return `<div class="lab"><div class="lab-head"><span class="cl">Laboratorio</span><span class="lab-meta">${[L.b?"Base "+L.b:"",L.t||"",L.m||""].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join("")}</span></div>${P("r","Resumen")}${P("a","Qué hace el atacante")}${L.prep?`<div class="lsub">Preparación</div><p>${esc(L.prep)}</p>`:""}${(L.s||[]).length?`<div class="lsub">Cómo probarlo</div><ol>${L.s.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}${P("v","Qué deberías ver","see")}${P("c","Cómo limpiar")}${P("o","Sin instalar nada","sub")}</div>`;
}
function lessonHTML(name){
  const L = LESSONS[name]; if(!L) return "";
  return `<div class="lesson">${L.map(b=>`<h4>${esc(b.h)}${b.src?` <span class="srcchip">${esc(b.src.n)}</span>`:""}</h4>${(b.p||[]).map(t=>`<p>${esc(t)}</p>`).join("")}${b.list?`<ul>${b.list.map(([k,v])=>`<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ul>`:""}${(b.groups||[]).map(([t,it])=>`<div class="lsub">${esc(t)}</div><ul>${it.map(([k,v])=>`<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ul>`).join("")}${b.pre?`<pre>${esc(b.pre)}</pre>`:""}${b.ej?`<div class="callout ej"><span class="cl">Ejemplo</span><p>${esc(b.ej)}</p></div>`:""}${b.tip?`<div class="callout tip"><span class="cl">Para recordar</span><p>${esc(b.tip)}</p></div>`:""}${b.src?`<div class="htsrc"><span class="htl">Leer en ${esc(b.src.n)}</span>${b.src.links.map(([t,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join("")}</div>`:""}${b.code?`<ul class="cmds">${b.code.split("\n").map(l=>{const i=l.indexOf("#");const c=(i<0?l:l.slice(0,i)).trim();const t=i<0?"":l.slice(i+1).trim();return `<li><code>${esc(c)}</code>${t?`<span>${esc(t.charAt(0).toUpperCase()+t.slice(1))}</span>`:""}</li>`;}).join("")}</ul>`:""}${b.lab?labHTML(b.lab):""}`).join("")}</div>`;
}
function roomHTML(r){
  const cx = CT[r.name]; if(cx && !r.c.length && !r.t.length) r = {...r, c:cx.c||[], t:cx.t||[]};
  const typeLbl = {room:"Room",challenge:"Reto",sim:"Simulación",soon:"Próximamente"}[r.type];
  const id = "r"+Math.abs([...r.url].reduce((h,ch)=>(h*31+ch.charCodeAt(0))|0,7));
  const ab = ABOUT[r.name] || "";
  const search = norm(r.name+" "+r.c.join(" ")+" "+r.t.join(" ")+" "+ab+" "+lessonText(r.name));
  const dl = (arr, cls) => arr.map(x=>`<dt class="${cls}">${esc(x)}</dt><dd>${esc(G[x]||"")}</dd>`).join("");
  const defs = (r.c.length||r.t.length) ? `<dl class="defs">${r.c.length?`<span class="dhead">Conceptos</span>${dl(r.c,"")}`:""}${r.t.length?`<span class="dhead">Herramientas</span>${dl(r.t,"tool")}`:""}</dl>` : "";
  return `<details class="room" data-url="${esc(r.url)}" data-search="${esc(search)}">
    <summary class="room-top">${typeLbl?`<span class="type ${r.type}">${typeLbl}</span>`:""}<span class="rname">${esc(r.name)}</span>${REVISADAS[r.name]?`<span class="revchip" title="Revisada el ${esc(REVISADAS[r.name])}">Revisada</span>`:""}<span class="chev" aria-hidden="true"></span></summary>
    <div class="room-body">
    ${ab?`<p class="about">${esc(ab)}</p>`:""}
    ${lessonHTML(r.name)}
    ${defs}
    <button class="room-close" type="button" aria-label="Cerrar esta room"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1l-8 8"/></svg>Cerrar</button>
    </div>
  </details>`;
}

/* ---------- Buscador global ---------- */
const norm = t => String(t).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const pathName = id => (careers.flatMap(c=>c.paths).find(p=>p.id===id)||{}).name||id;
const careerOf = id => (careers.find(c=>c.paths.some(p=>p.id===id))||{}).id;
let GIDX=null;
function lessonText(name){ return (LESSONS[name]||[]).map(b=>[b.h,...(b.p||[]),...(b.list||[]).flat(),...(b.groups||[]).flat(2),b.code||"",b.pre||"",b.ej||"",b.tip||"",...(b.lab?Object.values(b.lab).flat():[])].join(" ")).join(" "); }
function buildIndex(){
  const map=new Map();
  Object.entries(pathData).forEach(([pid,secs])=>secs.forEach((s,si)=>s.rooms.forEach(r=>{
    const cx=CT[r.name]; const c=(r.c&&r.c.length?r.c:(cx&&cx.c)||[]), t=(r.t&&r.t.length?r.t:(cx&&cx.t)||[]);
    if(!map.has(r.name)){
      const parts=[r.name, c.join(" · "), t.join(" · "), ABOUT[r.name]||"", c.map(x=>G[x]||"").join(" "), lessonText(r.name)];
      map.set(r.name,{name:r.name,type:r.type,raw:parts.join(" ‖ "),nameN:norm(r.name),conc:norm(c.concat(t).join(" ")),occ:[]});
    }
    map.get(r.name).occ.push({pid,si,sec:s.name,url:r.url});
  })));
  GIDX=[...map.values()].map(x=>({...x,n:norm(x.raw)}));
}
function snippet(raw,n,q){
  const i=n.indexOf(q); if(i<0) return esc(raw.slice(0,140))+"…";
  const a=Math.max(0,i-60), b=Math.min(raw.length,i+q.length+80);
  return (a>0?"…":"")+esc(raw.slice(a,i))+"<mark>"+esc(raw.slice(i,i+q.length))+"</mark>"+esc(raw.slice(i+q.length,b))+(b<raw.length?"…":"");
}
function gsearch(qr){
  const box=document.getElementById("gres"), browse=document.getElementById("browse");
  const q=norm(qr.trim());
  if(q.length<2){box.hidden=true;browse.hidden=false;box.innerHTML="";return;}
  if(!GIDX) buildIndex();
  const terms=q.split(/\s+/).filter(Boolean);
  const res=GIDX.filter(x=>terms.every(t=>x.n.includes(t))).map(x=>{
    let sc=0; terms.forEach(t=>{ if(x.nameN.includes(t)) sc+=10; if(x.conc.includes(t)) sc+=4; sc+=Math.min(5,x.n.split(t).length-1); });
    return {...x,sc};
  }).sort((a,b)=>b.sc-a.sc);
  browse.hidden=true; box.hidden=false;
  if(!res.length){ box.innerHTML=`<p class="gempty">No hay resultados para «${esc(qr.trim())}».</p>`; return; }
  const shown=res.slice(0,40);
  box.innerHTML=`<div class="gmeta">${res.length} room${res.length>1?"s":""}${res.length>40?" · mostrando 40":""}</div>`+shown.map((x,k)=>{
    const o=x.occ[0], paths=[...new Set(x.occ.map(v=>pathName(v.pid)))].join(" · ");
    const typeLbl={room:"Room",challenge:"Reto",sim:"Simulación",soon:"Próximamente"}[x.type]||"";
    return `<button class="gitem" data-k="${k}"><span class="gt">${typeLbl?`<span class="type ${x.type}">${typeLbl}</span>`:""}${esc(x.name)}</span><span class="gp">${esc(paths)} › ${esc(o.sec)}</span><span class="gs">${snippet(x.raw,x.n,terms[0])}</span></button>`;
  }).join("");
  box.querySelectorAll(".gitem").forEach(b=>b.onclick=()=>openRoom(shown[+b.dataset.k].occ[0]));
}
function openRoom(o){
  const gq=document.getElementById("gq"); gq.value=""; gsearch("");
  const cid=careerOf(o.pid); if(cid){current=cid;store.set("mapa-career",current);renderTabs();renderPaths();}
  renderDetail(o.pid);
  const el=[...document.querySelectorAll("#detail details.room")].find(d=>d.dataset.url===o.url);
  if(el){ el.closest("details.section").open=true; el.open=true; el.classList.add("flash"); setTimeout(()=>el.classList.remove("flash"),1600); el.scrollIntoView({behavior:"smooth",block:"start"}); }
}
let gT; document.getElementById("gq").addEventListener("input",e=>{clearTimeout(gT);const v=e.target.value;gT=setTimeout(()=>gsearch(v),120);});
document.getElementById("gq").addEventListener("keydown",e=>{ if(e.key==="Escape"){e.target.value="";gsearch("");} if(e.key==="Enter"){const f=document.querySelector("#gres .gitem"); if(f) f.click();} });

/* ---------- Test ---------- */
const Q = {scope:"all", n:10, qs:[], i:0, ok:0, fails:[], answered:false};
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const pick = (arr,n,not) => shuffle([...new Set(arr)].filter(x=>!not.includes(x))).slice(0,n);
function roomsOf(pids){
  const out=[], seen=new Set();
  pids.forEach(pid=>(pathData[pid]||[]).forEach(s=>s.rooms.forEach(r=>{
    if(r.type==="soon"||seen.has(r.name)) return; seen.add(r.name);
    const cx=CT[r.name]; out.push({name:r.name, path:pid, c:(r.c&&r.c.length?r.c:(cx&&cx.c)||[])});
  })));
  return out;
}
function scopePids(){
  if(Q.scope==="all") return Object.keys(pathData);
  const c=careers.find(x=>x.id===Q.scope); if(c) return c.paths.map(p=>p.id).filter(id=>pathData[id]);
  return [Q.scope];
}
function buildPool(){
  const rooms=roomsOf(scopePids()), pool=[];
  const allKeys=[], allDescs=[], allCmdExp=[], allTerms=[];
  rooms.forEach(r=>{ (LESSONS[r.name]||[]).forEach(b=>{
      (b.list||[]).forEach(([k,v])=>{allKeys.push(k);allDescs.push(v);});
      (b.code||"").split("\n").forEach(l=>{const i=l.indexOf("#"); if(i>0) allCmdExp.push(l.slice(i+1).trim());});
    }); r.c.forEach(t=>{if(G[t]) allTerms.push(t);}); });
  const cap = t => t.charAt(0).toUpperCase()+t.slice(1);
  rooms.forEach(r=>{
    (LESSONS[r.name]||[]).forEach(b=>{
      const L=b.list||[];
      if(L.length>=3 && new Set(L.map(x=>x[0])).size===L.length){
        const keys=L.map(x=>x[0]), descs=L.map(x=>x[1]);
        L.forEach(([k,v])=>{
          if(k.length>55 || v.toLowerCase().includes(k.toLowerCase())) return;
          const d1=pick(keys,3,[k]); const d=d1.length<3?d1.concat(pick(allKeys,3-d1.length,[k,...d1])):d1;
          if(d.length===3) pool.push({room:r.name, sec:b.h, text:"¿Qué concepto encaja con esta descripción?", stem:v, ans:k, opts:shuffle([k,...d])});
          const e1=pick(descs,3,[v]); const e=e1.length<3?e1.concat(pick(allDescs,3-e1.length,[v,...e1])):e1;
          if(e.length===3) pool.push({room:r.name, sec:b.h, text:"¿Qué describe mejor este concepto?", stem:k, ans:v, opts:shuffle([v,...e])});
        });
      }
      (b.code||"").split("\n").forEach(l=>{
        const i=l.indexOf("#"); if(i<1) return;
        const cmd=l.slice(0,i).trim(), ex=l.slice(i+1).trim();
        const d=pick(allCmdExp,3,[ex]); if(d.length<3) return;
        pool.push({room:r.name, sec:b.h, text:"¿Qué hace este comando?", stem:cmd, code:true, ans:cap(ex), opts:shuffle([ex,...d]).map(cap)});
      });
    });
    r.c.forEach(t=>{ if(!G[t]) return;
      const near=r.c.filter(x=>G[x]); let d=pick(near,3,[t]); if(d.length<3) d=d.concat(pick(allTerms,3-d.length,[t,...d]));
      if(d.length===3) pool.push({room:r.name, sec:"Conceptos", text:"¿Qué término corresponde a esta definición?", stem:G[t], ans:t, opts:shuffle([t,...d])});
    });
  });
  return pool;
}
function renderQuizSetup(){
  const q=document.getElementById("quiz");
  const opts=`<option value="all">Todo el contenido</option>`+careers.map(c=>`<optgroup label="${esc(c.name)}"><option value="${c.id}">Toda la carrera ${esc(c.name)}</option>${c.paths.filter(p=>pathData[p.id]).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join("")}</optgroup>`).join("");
  q.innerHTML=`<div class="qsetup"><div><div class="eyebrow">Modo test</div><h2>Preguntas aleatorias</h2></div>
  <p>Cada test se genera al azar con los conceptos, definiciones y comandos de las rooms. Elige de dónde salen las preguntas y cuántas quieres.</p>
  <div class="qrow"><label for="qscope">Contenido</label><select id="qscope">${opts}</select></div>
  <div class="qrow"><label>Número de preguntas</label><div class="seg" id="qn">${[10,20,30,50].map(n=>`<button data-n="${n}" aria-pressed="${n===Q.n}">${n}</button>`).join("")}</div></div>
  <button class="qbtn" id="qstart">Empezar test</button></div>`;
  const sel=document.getElementById("qscope"); sel.value=Q.scope; sel.onchange=()=>Q.scope=sel.value;
  q.querySelectorAll("#qn button").forEach(b=>b.onclick=()=>{Q.n=+b.dataset.n;q.querySelectorAll("#qn button").forEach(x=>x.setAttribute("aria-pressed",x===b));});
  document.getElementById("qstart").onclick=()=>startQuiz();
}
function startQuiz(list){
  const pool = list || shuffle(buildPool());
  const used=new Set(), qs=[];
  for(const p of pool){ const key=p.stem+"|"+p.ans; if(used.has(key)) continue; used.add(key); qs.push(p); if(qs.length>=Q.n && !list) break; }
  if(!list && window.__SOC_Q && qs.length){ const k=Math.max(1,Math.round(qs.length*0.2)); shuffle(window.__SOC_Q).slice(0,k).forEach((s,i)=>{ qs[i]={room:"Escenario SOC",sec:"Criterio de analista",text:s.q,stem:"",ans:s.ok,exp:s.exp,opts:shuffle([s.ok,...s.wrong])}; }); qs.splice(0,qs.length,...shuffle(qs)); }
  Object.assign(Q,{qs, i:0, ok:0, fails:[], answered:false});
  renderQuestion();
}
function renderQuestion(){
  const q=document.getElementById("quiz"), it=Q.qs[Q.i];
  if(!it){ return renderResult(); }
  Q.answered=false;
  q.innerHTML=`<div class="qcard"><div class="qtop"><span>Pregunta ${Q.i+1} de ${Q.qs.length}</span><span>${Q.ok} aciertos</span></div>
  <div class="qbar"><i style="width:${(Q.i/Q.qs.length)*100}%"></i></div>
  <div class="qroom">${esc(it.room)}</div>
  <h3 class="qtext">${esc(it.text)}</h3>
  <p class="qstem">${it.code?`<code>${esc(it.stem)}</code>`:esc(it.stem)}</p>
  <div class="qopts">${it.opts.map((o,i)=>`<button class="qopt" data-i="${i}"><span class="k">${"ABCD"[i]}</span><span>${esc(o)}</span></button>`).join("")}</div>
  <div class="qfeed" id="qfeed" hidden></div></div>`;
  q.querySelectorAll(".qopt").forEach(b=>b.onclick=()=>answer(+b.dataset.i));
}
function answer(i){
  if(Q.answered) return; Q.answered=true;
  const it=Q.qs[Q.i], btns=[...document.querySelectorAll(".qopt")], right=it.opts.indexOf(it.ans), good=i===right;
  btns.forEach((b,j)=>{b.disabled=true; if(j===right) b.classList.add("ok"); if(j===i&&!good) b.classList.add("ko");});
  if(good) Q.ok++; else Q.fails.push(it);
  const f=document.getElementById("qfeed"); f.hidden=false;
  f.innerHTML=`<p>${good?`<b class="ok">Correcto.</b>`:`<b class="ko">No es esa.</b> La respuesta correcta es «${esc(it.ans)}».`} ${it.exp?esc(it.exp):`Repasa en ${esc(it.room)}, apartado ${esc(it.sec)}.`}</p>
  <button class="qbtn" id="qnext">${Q.i+1<Q.qs.length?"Siguiente":"Ver resultado"}</button>`;
  const nx=document.getElementById("qnext"); nx.onclick=()=>{Q.i++;renderQuestion();}; nx.focus();
}
function renderResult(){
  const q=document.getElementById("quiz"), pct=Q.qs.length?Math.round(Q.ok/Q.qs.length*100):0;
  const msg = pct>=90?"Dominas este contenido.":pct>=70?"Buen nivel, repasa los fallos.":pct>=50?"Vas bien, pero conviene repasar.":"Toca volver a las rooms antes de repetir.";
  q.innerHTML=`<div class="qcard"><div class="eyebrow">Resultado</div><div class="qscore">${Q.ok} / ${Q.qs.length}</div><p class="qstem">${pct}% de aciertos. ${msg}</p>
  ${Q.fails.length?`<div class="eyebrow">Para repasar</div><ul class="qfails">${Q.fails.map(f=>`<li><b>${esc(f.ans)}</b>${esc(f.room)} · ${esc(f.sec)}</li>`).join("")}</ul>`:""}
  <div class="qactions" style="margin-top:22px"><button class="qbtn" id="qagain">Otro test</button>${Q.fails.length?`<button class="qbtn ghost" id="qfail">Repetir las falladas</button>`:""}<button class="qbtn ghost" id="qconf">Cambiar opciones</button></div></div>`;
  document.getElementById("qagain").onclick=()=>startQuiz();
  document.getElementById("qconf").onclick=renderQuizSetup;
  const rf=document.getElementById("qfail"); if(rf){const fl=Q.fails.map(f=>({...f,opts:shuffle(f.opts)})); rf.onclick=()=>startQuiz(shuffle(fl));}
}
document.addEventListener("keydown",e=>{
  if(document.getElementById("quiz").hidden||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  const k=e.key.toUpperCase(), m={A:0,B:1,C:2,D:3,"1":0,"2":1,"3":2,"4":3};
  if(k in m && !Q.answered && document.querySelector(".qopt")) answer(m[k]);
});
document.querySelectorAll("#mode button").forEach(b=>b.onclick=()=>{
  const quiz=b.dataset.m==="quiz";
  document.querySelectorAll("#mode button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  document.getElementById("study").hidden=quiz; document.getElementById("quiz").hidden=!quiz;
  if(quiz && !document.getElementById("quiz").innerHTML) renderQuizSetup();
});

renderTabs(); renderPaths(); renderDetail("soc1");
