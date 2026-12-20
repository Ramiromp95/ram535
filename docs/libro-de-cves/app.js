const CVES = window.__CVES || [];

const CUADERNO = "/ram535/cuaderno-mitre/";
const SU="D3-SU Software Update", EAL="D3-EAL Executable Allowlisting", PSA="D3-PSA Process Spawn Analysis",
  LFP="D3-LFP Local File Permissions", ITF="D3-ITF Inbound Traffic Filtering", MFA="D3-MFA Multi-factor Authentication",
  ACH="D3-ACH Application Configuration Hardening", PH="D3-PH Platform Hardening", NI="D3-NI Network Isolation", SCF="D3-SCF System Call Filtering";
const C123="CAPEC-123 Buffer Manipulation";
const MDMV="En el MDM (Intune, Jamf, Workspace ONE) filtra los dispositivos por versión y marca como no conformes los que estén por debajo de la versión corregida.";


const CTEM = {
 "CVE-2024-40766":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"Sí",poc:"no",ssvc:"Act",capec:"CAPEC-560 Use of Known Domain Credentials",d3f:["D3-SU Software Update", "D3-MFA Multi-factor Authentication", "D3-ITF Inbound Traffic Filtering"],valida:"Mira la versión de SonicOS en la consola del cortafuegos y comprueba si la gestión o la SSL VPN responden desde Internet.",emula:"Revisa en los logs de la VPN inicios de sesión desde países o IPs inusuales y prueba que una cuenta sin MFA no puede conectar.",compensa:"MFA obligatorio en la SSL VPN, restablecer contraseñas migradas y gestión solo desde redes de confianza.",resp:"Infraestructura y redes"},
 "CVE-2023-34362":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"Sí",poc:"publico",ssvc:"Act",capec:"CAPEC-66 SQL Injection",d3f:["D3-SU Software Update", "D3-ITF Inbound Traffic Filtering", "D3-ACH Application Configuration Hardening"],valida:"Comprueba la versión de MOVEit Transfer en su consola y busca human2.aspx en la carpeta wwwroot y cuentas de servicio creadas recientemente.",emula:"Comprueba en el SIEM que se alertan peticiones a moveitisapi.dll y guestaccess.aspx desde IPs externas y la creación de archivos .aspx nuevos (T1505.003).",compensa:"Quitar MOVEit de Internet o dejarlo solo tras VPN y limitar el tráfico HTTP y HTTPS hacia él.",resp:"Infraestructura y aplicaciones"},
 "CVE-2021-44228":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"Sí",poc:"publico",ssvc:"Act",capec:"CAPEC-586 Object Injection",d3f:["D3-SU Software Update", "D3-ITF Inbound Traffic Filtering", "D3-ACH Application Configuration Hardening"],valida:"Escanea servidores y contenedores en busca de log4j-core con Trivy, Grype o tu SBOM. Revisa también productos de terceros con el aviso de cada fabricante.",emula:"Emula T1190 en laboratorio y comprueba que el SIEM alerta peticiones con ${jndi: y conexiones LDAP salientes desde servidores.",compensa:"Bloquear salidas LDAP, RMI y DNS no necesarias desde servidores y reglas de WAF para ${jndi:.",resp:"Desarrollo, aplicaciones y proveedores"},
 "CVE-2017-5638":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"Sí",poc:"publico",ssvc:"Act",capec:"CAPEC-242 Code Injection",d3f:["D3-SU Software Update", "D3-ITF Inbound Traffic Filtering", "D3-ACH Application Configuration Hardening"],valida:"Busca struts2-core en tus aplicaciones Java con un análisis de dependencias (OWASP Dependency-Check, Trivy o tu SBOM) y compara la versión.",emula:"Emula T1190 en laboratorio contra una aplicación vulnerable y comprueba que el WAF bloquea cabeceras Content-Type con expresiones OGNL.",compensa:"Reglas de WAF para OGNL en cabeceras y ejecutar la aplicación con un usuario sin privilegios.",resp:"Desarrollo y aplicaciones web"},
 "CVE-2017-0144":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"publico",ssvc:"Act",capec:"CAPEC-123 Buffer Manipulation",d3f:["D3-SU Software Update", "D3-ITF Inbound Traffic Filtering", "D3-NI Network Isolation"],valida:"Confirma MS17-010 en toda la flota y comprueba que SMBv1 está desactivado con Get-SmbServerConfiguration. Un escaneo con nmap --script smb-vuln-ms17-010 en tu rango lo confirma.",emula:"Emula T1210 en laboratorio y comprueba que el IDS detecta el patrón de EternalBlue (hay firmas de Suricata y Snort públicas).",compensa:"Desactivar SMBv1 y bloquear el 445 entre segmentos de usuarios.",resp:"Sistemas Windows e infraestructura"},
 "CVE-2011-0609":{av:"Local",pr:"Ninguna",ui:"Activa",inet:"No",poc:"publico",ssvc:"Track",capec:"CAPEC-163 Spear Phishing",d3f:["D3-SU Software Update", "D3-EAL Executable Allowlisting", "D3-PSA Process Spawn Analysis"],valida:"Busca cualquier rastro de Flash en tu inventario de software. Si aparece, desinstálalo.",emula:"Emula T1203 con un documento de prueba y comprueba que el EDR alerta cuando Excel lanza procesos hijos.",compensa:"Reglas de reducción de superficie de ataque (ASR) de Defender que impiden a Office crear procesos hijos.",resp:"Puesto de trabajo"},
 "CVE-2010-2772":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"publico",ssvc:"Attend",capec:"CAPEC-70 Try Common or Default Usernames and Passwords",d3f:["D3-SU Software Update", "D3-CH Credential Hardening", "D3-NI Network Isolation"],valida:"Inventaria las estaciones con WinCC o PCS 7 y su versión. Revisa con el integrador si la base de datos sigue usando credenciales por defecto.",emula:"Comprueba en el SIEM de OT que se alerta un acceso a la base de datos de WinCC desde un proceso o equipo no habitual.",compensa:"Segmentar la red de control, sin acceso directo desde la red corporativa, y monitorizar con un IDS industrial.",resp:"Ingeniería y OT"},
 "CVE-2010-2729":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"No",poc:"publico",ssvc:"Attend",capec:"CAPEC-17 Using Malicious Files",d3f:["D3-SU Software Update", "D3-ACH Application Configuration Hardening", "D3-NI Network Isolation"],valida:"Confirma MS10-061 y lista dónde está activo el servicio Spooler con Get-Service Spooler. Desactívalo en controladores de dominio y servidores que no impriman.",emula:"Emula T1210 en laboratorio y comprueba que el EDR alerta cuando spoolsv.exe escribe ejecutables en system32.",compensa:"Desactivar el Spooler donde no haga falta y no compartir impresoras desde servidores.",resp:"Sistemas Windows"},
 "CVE-2010-2568":{av:"Local",pr:"Ninguna",ui:"Pasiva",inet:"No",poc:"publico",ssvc:"Attend",capec:"CAPEC-549 Local Execution of Code",d3f:["D3-SU Software Update", "D3-EAL Executable Allowlisting", "D3-PH Platform Hardening"],valida:"Confirma MS10-046 con Get-HotFix o tu consola de parches y revisa la política de ejecución automática de medios extraíbles.",emula:"Emula T1091 en laboratorio con un USB de prueba y comprueba que el EDR registra la carga de DLL desde medios extraíbles.",compensa:"Bloquear USB por política de dispositivo y AppLocker o WDAC para impedir DLL fuera de rutas del sistema.",resp:"Puesto de trabajo"},
 "CVE-2008-4250":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"publico",ssvc:"Act",capec:"CAPEC-100 Overflow Buffers",d3f:["D3-SU Software Update", "D3-ITF Inbound Traffic Filtering", "D3-NI Network Isolation"],valida:"Busca equipos con Windows XP, 2003 o anteriores en tu inventario o con un escaneo de red (nmap --script smb-vuln-ms08-067 en laboratorio). En redes de OT pide la lista al fabricante de cada equipo.",emula:"Emula T1210 con Atomic Red Team o Caldera en un laboratorio y comprueba que el IDS alerta sobre peticiones RPC anómalas al servicio Server.",compensa:"Aislar los sistemas heredados en su propio segmento y bloquear SMB hacia ellos salvo desde equipos concretos.",resp:"Sistemas Windows y OT"},
 "CVE-2026-85880":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"privado",ssvc:"Attend",capec:"CAPEC-100 Overflow Buffers",d3f:[SU,EAL,PSA],
  valida:"Comprueba que está instalada la actualización de septiembre 2026 con Get-HotFix en PowerShell o en tu consola de parches (WSUS, Intune). Un escaneo autenticado con Nessus u OpenVAS lo confirma en toda la flota.",
  emula:"Emula la técnica T1068 con Atomic Red Team o Caldera en un equipo de laboratorio y comprueba que el EDR alerta cuando un proceso pasa a SYSTEM.",
  compensa:"AppLocker o WDAC para bloquear binarios no firmados y reglas de EDR sobre procesos que escalan a SYSTEM.",resp:"Sistemas Windows y puesto de trabajo"},
 "CVE-2026-81963":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"privado",ssvc:"Attend",capec:"CAPEC-132 Symlink Attack",d3f:[SU,LFP,PSA],
  valida:"Igual que la ALPC, confirma el parche de septiembre 2026 con Get-HotFix o tu consola de parches y cruza con un escaneo autenticado.",
  emula:"Emula T1068 en laboratorio y revisa que el EDR detecta enlaces simbólicos sospechosos hacia rutas del sistema.",
  compensa:"Quitar privilegios locales innecesarios y vigilar enlaces simbólicos creados en rutas de Windows Update.",resp:"Sistemas Windows y puesto de trabajo"},
 "CVE-2026-69525":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"no",ssvc:"Attend",capec:C123,d3f:[SU,ITF,MFA],req:["rds"],up:["rdsExp"],
  valida:"Busca el puerto 3389 abierto hacia Internet con un escaneo externo de tu rango (nmap -p 3389) o en Shodan. Después confirma el parche en cada servidor RDS.",
  emula:"Sin exploit público no hay emulación directa. Valida que el tráfico RDP desde Internet se bloquea y que solo entra por RD Gateway con MFA.",
  compensa:"Cerrar el 3389 a Internet, RD Gateway con MFA y NLA activado.",resp:"Infraestructura y redes"},
 "CVE-2026-55007":{av:"Red",pr:"Baja",ui:"Ninguna",inet:"Sí, OWA",poc:"no",ssvc:"Track*",capec:"CAPEC-586 Object Injection",d3f:[SU,ITF,ACH],req:["exch"],
  valida:"Ejecuta el Exchange Health Checker (script oficial de Microsoft) para ver el nivel de actualización y comprueba si OWA o EWS están publicados en Internet.",
  emula:"Comprueba en el SIEM que se alertan peticiones anómalas a /owa y /ecp y la creación de webshells (técnica T1505.003).",
  compensa:"Mitigaciones de URL Rewrite de Microsoft y restringir OWA y ECP por IP o tras un proxy inverso con preautenticación.",resp:"Mensajería y correo"},
 "CVE-2026-69603":{av:"Local, desde una VM",pr:"Baja",ui:"Ninguna",inet:"No",poc:"no",ssvc:"Track*",capec:C123,d3f:[SU,PH,NI],req:["hyperv"],up:["multi"],
  valida:"Lista los hosts con el rol Hyper-V (Get-WindowsFeature Hyper-V) y comprueba su nivel de parche, empezando por los que alojan VMs de terceros.",
  emula:"Emula T1611 en laboratorio y comprueba que el host registra actividad anómala de los procesos de trabajo de las VMs (vmwp.exe).",
  compensa:"Separar las VMs no confiables en hosts dedicados y aislar la red de gestión.",resp:"Virtualización e infraestructura"},
 "CVE-2025-39682":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"privado",ssvc:"Act",capec:C123,d3f:[SU,ACH,ITF],down:["ktls"],
  valida:"Mira la versión con uname -r y si kTLS está cargado con lsmod | grep tls. Si el módulo no aparece, no estás expuesto por esta vía.",
  emula:"No hay emulación práctica. Confirma con un escaneo autenticado (OpenVAS, Nessus) y vigila kernel panics o tráfico TLS anómalo en servidores expuestos.",
  compensa:"Descargar el módulo tls (modprobe -r tls) y bloquear su carga si no se usa.",resp:"Sistemas Linux"},
 "CVE-2026-53266":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"publico",ssvc:"Attend",capec:C123,d3f:[SU,SCF],
  valida:"Compara uname -r con la versión corregida de tu distribución y comprueba si el módulo está cargado con lsmod | grep ebtable.",
  emula:"Hay exploit público. Pruébalo solo en un laboratorio aislado para confirmar que tu detección en Linux (Falco, auditd) ve la escalada.",
  compensa:"Restringir CAP_NET_ADMIN y los user namespaces sin privilegios.",resp:"Sistemas Linux"},
 "CVE-2025-39964":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"privado",ssvc:"Attend",capec:"CAPEC-26 Leveraging Race Conditions",d3f:[SU,SCF],
  valida:"Compara uname -r con la versión corregida y comprueba si hay módulos algif cargados (lsmod | grep algif).",
  emula:"Emula T1068 con Atomic Red Team en laboratorio y comprueba que auditd o Falco alertan de procesos que pasan a root.",
  compensa:"Bloquear la carga de los módulos algif_* si no se usan y limitar AF_ALG con seccomp.",resp:"Sistemas Linux"},
 "CVE-2026-53362":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"privado",ssvc:"Attend",capec:"No determinado",d3f:[SU,ACH],down:["ipv6"],
  valida:"Compara uname -r con la versión corregida y mira si IPv6 está activo con ip -6 addr. Como CISA pide triaje forense, busca también indicios de compromiso previo.",
  emula:"Antes que emular, haz una búsqueda de amenazas (threat hunting) de escaladas a root anteriores al parche.",
  compensa:"Deshabilitar IPv6 donde no se use (sysctl net.ipv6.conf.all.disable_ipv6=1).",resp:"Sistemas Linux"},
 "CVE-2026-86950":{av:"Red, archivo malicioso",pr:"Ninguna",ui:"Mínima",inet:"Sí",poc:"privado",ssvc:"Attend",capec:C123,d3f:[SU,ACH],up:["vip"],
  valida:MDMV+" Aquí la referencia es iOS 26.7.1 o iOS 27.",
  emula:"El spyware dirigido no se emula en la práctica. Valida que el MDM bloquea el acceso corporativo a los dispositivos sin actualizar.",
  compensa:"Modo de aislamiento (Lockdown Mode) en perfiles de alto riesgo.",resp:"Movilidad y MDM"},
 "CVE-2026-86869":{av:"Red, iMessage",pr:"Ninguna",ui:"Ninguna",inet:"Sí",poc:"no",ssvc:"Attend",capec:C123,d3f:[SU,ACH],up:["vip"],
  valida:MDMV+" Aquí la referencia es iOS 27.",
  emula:"No aplica. Valida la conformidad del MDM.",
  compensa:"Lockdown Mode o desactivar iMessage temporalmente en perfiles críticos.",resp:"Movilidad y MDM"},
 "CVE-2026-20700":{av:"Local, encadenado tras WebKit",pr:"Ninguna",ui:"Requerida",inet:"Sí, vía web",poc:"privado",ssvc:"Attend",capec:C123,d3f:[SU],
  valida:MDMV+" Aquí la referencia es la versión 26.3.",
  emula:"Sirve como caso de estudio de cadena de exploits, no necesita emulación.",
  compensa:"Política MDM que obligue a actualizar en un plazo máximo.",resp:"Movilidad y MDM"},
 "CVE-2026-58704":{av:"Red celular",pr:"Ninguna",ui:"Ninguna",inet:"Sí, red móvil",poc:"privado",ssvc:"Attend",capec:"CAPEC-1 Accessing Functionality Not Properly Constrained by ACLs",d3f:[SU],req:["pixel"],up:["vip"],
  valida:"En el MDM filtra los Pixel con nivel de parche anterior a 05-09-2026.",
  emula:"No aplica. Valida la conformidad del MDM.",
  compensa:"Acceso condicional que exija un nivel de parche mínimo para entrar al correo corporativo.",resp:"Movilidad y MDM"},
 "CVE-2026-28662":{av:"Adyacente, Wi-Fi",pr:"Ninguna",ui:"Ninguna",inet:"No, proximidad",poc:"no",ssvc:"Track*",capec:C123,d3f:[SU,NI],up:["oem"],
  valida:"En el MDM filtra por nivel de parche anterior a 05-09-2026, separando Pixel del resto de fabricantes.",
  emula:"Sin exploit público. Comprueba que la política impide conectarse a redes Wi-Fi abiertas no gestionadas.",
  compensa:"Perfil Wi-Fi corporativo y bloqueo de redes abiertas.",resp:"Movilidad y MDM"},
 "CVE-2026-28618":{av:"Red",pr:"Ninguna",ui:"No determinado",inet:"Depende del vector",poc:"no",ssvc:"Track*",capec:C123,d3f:[SU],up:["oem"],
  valida:"En el MDM filtra por nivel de parche anterior a 05-09-2026 y mide cuánto tarda cada fabricante en publicarlo.",
  emula:"Sin exploit público, no hay emulación.",
  compensa:"Acceso condicional por nivel de parche.",resp:"Movilidad y MDM"},
 "CVE-2026-0073":{av:"Adyacente, misma red",pr:"Ninguna",ui:"Ninguna",inet:"No",poc:"no",ssvc:"Track*",capec:"CAPEC-151 Identity Spoofing",d3f:[SU,ACH],down:["adb"],
  valida:"Comprueba en el MDM si las opciones de desarrollador o la depuración inalámbrica están permitidas.",
  emula:"En laboratorio, verifica que la política MDM impide activar la depuración inalámbrica.",
  compensa:"Bloquear las opciones de desarrollador por MDM.",resp:"Movilidad y MDM"},
 "CVE-2026-68820":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"privado",ssvc:"Act",capec:"CAPEC-26 Leveraging Race Conditions",d3f:[SU,PSA,EAL],valida:"Comprueba con Get-HotFix o tu consola de parches (WSUS, Intune) que la actualización de agosto 2026 está instalada en toda la flota.",emula:"Emula T1068 en laboratorio con Atomic Red Team y verifica que el EDR alerta cuando un proceso de usuario escala a SYSTEM.",compensa:"Reglas de EDR sobre escaladas a SYSTEM y bloqueo de carga de drivers vulnerables (lista de bloqueo de drivers de Microsoft).",resp:"Sistemas Windows y puesto de trabajo"},
 "CVE-2026-62878":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"no",ssvc:"Attend",capec:"CAPEC-100 Overflow Buffers",d3f:[SU,ITF,NI],valida:"Lista los servidores con el rol DNS (Get-WindowsFeature DNS) y confirma el parche de agosto en cada uno.",emula:"Sin exploit público, no hay emulación. Valida la segmentación comprobando desde qué redes responde el DNS interno.",compensa:"Filtrado del tráfico DNS entrante y segmentación de los controladores de dominio.",resp:"Sistemas Windows e infraestructura de red"},
 "CVE-2026-62832":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"publico",ssvc:"Attend",capec:"CAPEC-132 Symlink Attack",d3f:[SU,LFP],valida:"Confirma el parche de agosto con tu consola de parches o con un escaneo autenticado.",emula:"Prueba en laboratorio la creación de enlaces simbólicos por usuarios estándar y verifica que el EDR lo registra.",compensa:"Monitorizar la creación de enlaces y uniones en rutas de perfiles y limitar cuentas locales.",resp:"Sistemas Windows y puesto de trabajo"},
 "CVE-2026-62815":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"Sí",poc:"no",ssvc:"Attend",capec:"CAPEC-100 Overflow Buffers",d3f:[SU,ITF,ACH],valida:"Inventaría los servidores IIS con HTTP/3 activo y confirma el parche de agosto en cada uno.",emula:"Sin exploit público, no hay emulación. Comprueba con un escáner externo qué servicios anuncian HTTP/3.",compensa:"Desactivar HTTP/3 donde no sea necesario y filtrar UDP 443 en el perímetro.",resp:"Sistemas Windows y servicios web"},
 "CVE-2026-63520":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"no",ssvc:"Attend",capec:"CAPEC-115 Authentication Bypass",d3f:[SU,ITF,ACH],valida:"Comprueba la versión de compilación de SharePoint y que incluye las actualizaciones de julio y agosto 2026.",emula:"Sin exploit público, no hay emulación. Revisa los registros de IIS en busca de peticiones anómalas a páginas de SharePoint.",compensa:"Publicar SharePoint solo tras VPN o proxy con autenticación y activar AMSI en SharePoint.",resp:"Aplicaciones de colaboración"},
 "CVE-2026-80844":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"publico",ssvc:"Attend",capec:"CAPEC-123 Buffer Manipulation",d3f:[SU,SCF,PH],valida:"Comprueba la versión del kernel con uname -r y contrástala con el aviso de tu distribución.",emula:"Ejecuta el PoC público solo en una VM de laboratorio aislada y verifica que tus reglas de auditd o Falco detectan la escalada.",compensa:"Desactivar los espacios de nombres de usuario sin privilegios (kernel.unprivileged_userns_clone=0 o user.max_user_namespaces=0) corta el camino a usuarios normales.",resp:"Sistemas Linux y plataformas de contenedores"},
 "CVE-2026-81000":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"publico",ssvc:"Attend",capec:"CAPEC-123 Buffer Manipulation",d3f:[SU,SCF,PH],valida:"Comprueba la versión del kernel con uname -r y contrástala con el aviso de tu distribución.",emula:"Ejecuta el PoC público solo en una VM de laboratorio aislada y verifica que tus reglas de auditd o Falco detectan la escalada.",compensa:"Desactivar los espacios de nombres de usuario sin privilegios (kernel.unprivileged_userns_clone=0 o user.max_user_namespaces=0) corta el camino a usuarios normales.",resp:"Sistemas Linux y plataformas de contenedores"},
 "CVE-2026-68121":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"publico",ssvc:"Attend",capec:"CAPEC-123 Buffer Manipulation",d3f:[SU,SCF,PH],valida:"Comprueba la versión del kernel con uname -r y contrástala con el aviso de tu distribución.",emula:"Ejecuta el PoC público solo en una VM de laboratorio aislada y verifica que tus reglas de auditd o Falco detectan la escalada.",compensa:"Bloquear el módulo pppoe si no se usa. Desactivar los espacios de nombres de usuario sin privilegios (kernel.unprivileged_userns_clone=0 o user.max_user_namespaces=0) corta el camino a usuarios normales.",resp:"Sistemas Linux y plataformas de contenedores"},
 "CVE-2026-74469":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"publico",ssvc:"Attend",capec:"CAPEC-123 Buffer Manipulation",d3f:[SU,SCF,PH],valida:"Comprueba la versión del kernel con uname -r y contrástala con el aviso de tu distribución.",emula:"Ejecuta el PoC público solo en una VM de laboratorio aislada y verifica que tus reglas de auditd o Falco detectan la escalada.",compensa:"Bloquear el módulo sctp si no se usa, lo que elimina el fallo por completo.",resp:"Sistemas Linux y plataformas de contenedores"},
 "CVE-2026-43284":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"publico",ssvc:"Attend",capec:"CAPEC-123 Buffer Manipulation",d3f:[SU,SCF,PH],valida:"Comprueba la versión del kernel con uname -r y contrástala con el aviso de tu distribución.",emula:"Ejecuta el PoC público solo en una VM de laboratorio aislada y verifica que tus reglas de auditd o Falco detectan la escalada.",compensa:"Desactivar los espacios de nombres de usuario sin privilegios (kernel.unprivileged_userns_clone=0 o user.max_user_namespaces=0) corta el camino a usuarios normales.",resp:"Sistemas Linux y plataformas de contenedores"},
 "CVE-2025-43529":{av:"Red",pr:"Ninguna",ui:"Requerida",inet:"Sí",poc:"privado",ssvc:"Act",capec:"CAPEC-63 Cross-Site Scripting",d3f:[SU,ACH],valida:MDMV,emula:"Sin exploit público, no hay emulación. Revisa en el MDM qué dispositivos siguen por debajo de la versión corregida.",compensa:"Modo de aislamiento para perfiles de alto riesgo y filtrado web de dominios recién registrados.",resp:"Movilidad y puesto de trabajo"},
 "CVE-2025-14174":{av:"Red",pr:"Ninguna",ui:"Requerida",inet:"Sí",poc:"privado",ssvc:"Act",capec:"CAPEC-100 Overflow Buffers",d3f:[SU,ACH],valida:MDMV,emula:"Sin exploit público, no hay emulación. Comprueba versiones de iOS en el MDM y de Chrome en el inventario.",compensa:"Modo de aislamiento y navegadores gestionados con actualización forzada.",resp:"Movilidad y puesto de trabajo"},
 "CVE-2026-20643":{av:"Red",pr:"Ninguna",ui:"Requerida",inet:"Sí",poc:"publico",ssvc:"Track*",capec:"CAPEC-111 JSON Hijacking",d3f:[SU,ACH],valida:MDMV,emula:"Prueba el PoC público solo en un dispositivo de laboratorio sin datos reales.",compensa:"Forzar en el MDM la instalación automática de mejoras de seguridad en segundo plano.",resp:"Movilidad"},
 "CVE-2024-23222":{av:"Red",pr:"Ninguna",ui:"Requerida",inet:"Sí",poc:"publico",ssvc:"Act",capec:"CAPEC-153 Input Data Manipulation",d3f:[SU,ACH],valida:MDMV,emula:"No ejecutes el kit. Busca en el MDM dispositivos con iOS anterior a 17.3 o sin soporte.",compensa:"Retirar del acceso corporativo los dispositivos sin soporte de Apple.",resp:"Movilidad"},
 "CVE-2026-64732":{av:"Físico",pr:"Ninguna",ui:"Ninguna",inet:"No",poc:"no",ssvc:"Track",capec:"CAPEC-390 Bypassing Physical Security",d3f:[SU,PH],valida:MDMV,emula:"Sin exploit público, no hay emulación.",compensa:"Política de MDM con código robusto y borrado remoto ante pérdida.",resp:"Movilidad"},
 "CVE-2026-21385":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"privado",ssvc:"Act",capec:"CAPEC-92 Forced Integer Overflow",d3f:[SU,PH],valida:MDMV,emula:"Sin exploit público, no hay emulación. Revisa el nivel de parche de seguridad en el MDM.",compensa:"Bloquear acceso corporativo a dispositivos sin el parche de marzo y restringir la instalación de apps fuera de Google Play.",resp:"Movilidad"},
 "CVE-2026-0006":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"Sí",poc:"no",ssvc:"Attend",capec:"CAPEC-100 Overflow Buffers",d3f:[SU,PH],valida:MDMV,emula:"Sin exploit público, no hay emulación.",compensa:"Cumplimiento de nivel de parche en el MDM con bloqueo de acceso a dispositivos atrasados.",resp:"Movilidad"},
 "CVE-2026-0038":{av:"Local",pr:"Alta",ui:"Ninguna",inet:"No",poc:"no",ssvc:"Track*",capec:"CAPEC-480 Escaping Virtualization",d3f:[SU,PH],valida:MDMV,emula:"Sin exploit público, no hay emulación.",compensa:"Mantener los dispositivos al día, no hay mitigación alternativa realista.",resp:"Movilidad"},
 "CVE-2026-0047":{av:"Local",pr:"Baja",ui:"Ninguna",inet:"No",poc:"no",ssvc:"Track*",capec:"CAPEC-122 Privilege Abuse",d3f:[SU,EAL],valida:MDMV,emula:"Sin exploit público, no hay emulación.",compensa:"Bloquear la instalación de apps de orígenes desconocidos en el MDM.",resp:"Movilidad"},
 "CVE-2026-52993":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"No",poc:"no",ssvc:"Track",capec:"CAPEC-100 Overflow Buffers",d3f:[SU,NI],valida:MDMV,emula:"Sin exploit público, no hay emulación.",compensa:"El módulo TIPC no suele cargarse en Android, lo que limita mucho la exposición.",resp:"Movilidad"},
 "CVE-2026-33017":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"Sí",poc:"publico",ssvc:"Act",capec:"CAPEC-242 Code Injection",d3f:[SU,ITF,EAL],valida:"Comprueba la versión en la interfaz de Langflow o con pip show langflow, y busca con un escáner externo instancias publicadas en Internet.",emula:"En laboratorio, envía un flujo con un comando inocuo al endpoint y verifica que el EDR alerta cuando el proceso de Langflow lanza una shell.",compensa:"Poner Langflow detrás de VPN o de un proxy con autenticación y filtrar el acceso al endpoint de construcción.",resp:"Equipo de plataforma de IA"},
 "CVE-2026-55255":{av:"Red",pr:"Baja",ui:"Ninguna",inet:"A veces",poc:"publico",ssvc:"Act",capec:"CAPEC-122 Privilege Abuse",d3f:[SU,MFA],valida:"Comprueba la versión de Langflow y revisa los registros del endpoint /api/v1/responses en busca de usuarios ejecutando flujos que no son suyos.",emula:"Con dos cuentas de prueba, intenta ejecutar el flujo de una desde la otra. Tras el parche debe fallar.",compensa:"Limitar las cuentas a personal de confianza y no guardar claves de API dentro de los flujos, sino en un gestor de secretos.",resp:"Equipo de plataforma de IA"},
 "CVE-2026-42271":{av:"Red",pr:"Baja",ui:"Ninguna",inet:"A veces",poc:"publico",ssvc:"Act",capec:"CAPEC-88 OS Command Injection",d3f:[SU,EAL,PSA],valida:"Comprueba las versiones de LiteLLM y Starlette con pip show y revisa si los endpoints /mcp-rest/test están accesibles.",emula:"Verifica en el EDR que se alerta cuando el proceso de LiteLLM lanza subprocesos inesperados.",compensa:"Bloquear en el proxy inverso las rutas /mcp-rest/test y limitar quién tiene claves de API.",resp:"Equipo de plataforma de IA"},
 "CVE-2026-39987":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"publico",ssvc:"Act",capec:"CAPEC-115 Authentication Bypass",d3f:[SU,NI,ITF],valida:"Comprueba la versión con pip show marimo y busca instancias publicadas en Internet en tu inventario externo.",emula:"Verifica en el EDR o en el registro de la nube que se alerta cuando un servidor de cuadernos lee secretos o abre sesiones SSH.",compensa:"Ejecutar los cuadernos solo en local o detrás de VPN y no dejar credenciales de nube permanentes en esos equipos.",resp:"Equipo de datos e IA"},
 "CVE-2026-33626":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"privado",ssvc:"Act",capec:"CAPEC-664 Server Side Request Forgery",d3f:[SU,ITF,NI],valida:"Comprueba la versión de LMDeploy y revisa los registros en busca de image_url que apunten a 169.254.169.254, localhost o rangos privados.",emula:"Desde un entorno de pruebas, envía una image_url hacia un servidor tuyo y comprueba que, tras el parche, el servidor no la descarga si es interna.",compensa:"Exigir IMDSv2 en AWS, bloquear la salida del servidor a rangos internos y poner autenticación delante de la API.",resp:"Equipo de plataforma de IA"},
 "CVE-2026-7482":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"Sí",poc:"publico",ssvc:"Attend",capec:"CAPEC-540 Overread Buffers",d3f:[SU,ITF,NI],valida:"Comprueba la versión con ollama --version y verifica que el puerto 11434 no responde desde fuera de tu red.",emula:"Sin exploit público reproducible, valida la exposición con un escaneo externo del puerto 11434.",compensa:"Escuchar solo en 127.0.0.1 o poner un proxy con autenticación delante de la API.",resp:"Equipo de plataforma de IA"},
 "CVE-2026-22778":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"publico",ssvc:"Attend",capec:"CAPEC-100 Overflow Buffers",d3f:[SU,ITF],valida:"Comprueba la versión con pip show vllm y si el despliegue sirve modelos que aceptan vídeo.",emula:"Monitoriza peticiones con video_url externos y verifica que generan alerta.",compensa:"Desactivar la entrada de vídeo y no exponer la API sin autenticación.",resp:"Equipo de plataforma de IA"},
 "CVE-2026-26030":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"publico",ssvc:"Attend",capec:"CAPEC-242 Code Injection",d3f:[SU,EAL,PSA],valida:"Comprueba la versión con pip show semantic-kernel en los proyectos de agentes.",emula:"En laboratorio, prueba una inyección de prompt contra el agente y verifica que el EDR detecta procesos hijos inesperados.",compensa:"Ejecutar los agentes con mínimos privilegios y en contenedores sin acceso a secretos.",resp:"Equipo de desarrollo de IA"},
 "CVE-2026-25592":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"A veces",poc:"publico",ssvc:"Attend",capec:"CAPEC-126 Path Traversal",d3f:[SU,LFP,PSA],valida:"Revisa la versión del paquete Microsoft.SemanticKernel en los proyectos .NET.",emula:"Comprueba que el EDR alerta cuando un proceso de agente escribe en carpetas de inicio automático.",compensa:"Ejecutar el agente con un usuario sin permisos de escritura fuera de su directorio.",resp:"Equipo de desarrollo de IA"},
 "CVE-2026-34070":{av:"Red",pr:"Ninguna",ui:"Ninguna",inet:"No",poc:"no",ssvc:"Track",capec:"CAPEC-126 Path Traversal",d3f:[SU,LFP],valida:"Comprueba la versión con pip show langchain-core y revisa si tu código pasa rutas dinámicas a la carga de prompts.",emula:"Sin exploit público, no hay emulación.",compensa:"No cargar prompts desde rutas que dependan de entradas externas.",resp:"Equipo de desarrollo de IA"}
};



/* ---------- Mi entorno ---------- */
const ENV = [
 {g:"Plataformas",items:[["win","Tengo equipos Windows",true],["lnx","Tengo servidores Linux",true],["ios","Tengo iPhone, iPad o Mac",true],["and","Tengo móviles Android",true],["ia","Uso herramientas de IA (agentes, LLM, cuadernos)",true]]}
];
const PLATKEY={windows:"win",linux:"lnx",ios:"ios",android:"and",ia:"ia"};
const LABEL={}, DEF={}; ENV.forEach(g=>g.items.forEach(([k,l,d])=>{LABEL[k]=l;DEF[k]=d;}));
/* frases para la práctica: [si está activo, si no lo está] */
const SCEN={win:["Tenéis equipos Windows","No usáis Windows"],lnx:["Tenéis servidores Linux","No hay ningún Linux"],ios:["Usáis iPhone, iPad o Mac","No hay dispositivos Apple"],and:["Hay móviles Android","No hay móviles Android"],ia:["Usáis herramientas de IA como agentes, pasarelas de modelos o cuadernos","No usáis herramientas de IA propias"],
 rds:["Usáis Escritorio Remoto","No usáis Escritorio Remoto"],rdsExp:["El RDS está publicado en Internet sin VPN","El RDS solo es accesible por VPN"],exch:["Tenéis Exchange en vuestros servidores","El correo está en la nube, sin Exchange propio"],
 hyperv:["Tenéis hosts Hyper-V","No usáis Hyper-V"],multi:["Los hosts Hyper-V alojan VMs de clientes","Las VMs son todas internas"],ktls:["Los servidores usan kTLS","kTLS no está activado"],ipv6:["IPv6 está activo en los servidores","IPv6 está desactivado"],
 pixel:["La flota móvil es Google Pixel","No hay ningún Pixel"],oem:["Los Android son de fabricantes que tardan en parchear","Los Android reciben parches el mismo mes"],adb:["Algún móvil tiene la depuración inalámbrica activada","La depuración inalámbrica está bloqueada"],vip:["Hay directivos o periodistas en el punto de mira","No hay perfiles de alto riesgo"]};

function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
let env=Object.assign({},DEF);
try{const s=JSON.parse(lsGet("cve:env")||"null"); if(s) Object.assign(env,s);}catch(e){}
let epssCache={}; try{epssCache=JSON.parse(lsGet("cve:epss")||"{}")||{};}catch(e){}

const PLATC={windows:'var(--win)',linux:'var(--lnx)',ios:'var(--ios)',android:'var(--and)',ia:'var(--ia)',otro:'var(--soft)'};
const PLATN={windows:'WINDOWS',linux:'LINUX',ios:'iOS',android:'ANDROID',ia:'IA',otro:'OTRO'};
const SEVC={'Crítica':'var(--crit)','Alta':'var(--alta)','Media':'var(--media)','Baja':'var(--soft)'};
const PRIOC={1:'var(--crit)',2:'var(--alta)',3:'var(--soft)'};
const FACC={'Al alcance de muchos':'var(--crit)','Requiere destreza':'var(--alta)','Solo actores avanzados':'var(--ios)'};
const PATCHL={si:'Disponible',no:'No disponible todavía',parcial:'Parcial'};
const PATCHC={si:'var(--and)',no:'var(--crit)',parcial:'var(--alta)'};
const SLA={1:"72 horas, alineado con los plazos de KEV",2:"7 días",3:"30 días, ciclo normal de parcheo"};
const POCN={publico:"Pública",privado:"En uso, no pública",no:"No conocida"};
const SSVCN={"Act":"Actuar ya","Attend":"Atender pronto","Track*":"Vigilar de cerca","Track":"Seguimiento"};
const CVE_RE=/CVE-\d{4}-\d{4,7}/i;

let fPlat='all', fFlags=new Set(), fQ='';
let userCves=[], props=[], draft=null;


/* ---------- CVSS v3.1 según la especificación de FIRST ---------- */
function cvss31(vec){
  try{
    const m={}; String(vec).replace(/^CVSS:3\.[01]\//,'').split('/').forEach(p=>{const [k,v]=p.split(':');m[k]=v;});
    const W={AV:{N:.85,A:.62,L:.55,P:.2},AC:{L:.77,H:.44},UI:{N:.85,R:.62},CIA:{H:.56,L:.22,N:0}};
    const S=m.S; if(!W.AV[m.AV]||!W.AC[m.AC]||!W.UI[m.UI]||!(S==='U'||S==='C')||!['N','L','H'].includes(m.PR)||!(m.C in W.CIA)||!(m.I in W.CIA)||!(m.A in W.CIA)) return null;
    const pr={N:.85,L:S==='C'?.68:.62,H:S==='C'?.5:.27}[m.PR];
    const iss=1-(1-W.CIA[m.C])*(1-W.CIA[m.I])*(1-W.CIA[m.A]);
    const imp=S==='U'?6.42*iss:7.52*(iss-.029)-3.25*Math.pow(iss-.02,15);
    const ex=8.22*W.AV[m.AV]*W.AC[m.AC]*pr*W.UI[m.UI];
    const ru=x=>{const i=Math.round(x*100000);return i%10000===0?i/100000:(Math.floor(i/10000)+1)/10;};
    if(imp<=0) return 0;
    return S==='U'?ru(Math.min(imp+ex,10)):ru(Math.min(1.08*(imp+ex),10));
  }catch(e){return null;}
}
/* Calculadora oficial CVSS v4.0 de FIRST.ORG, Red Hat y colaboradores (BSD-2-Clause), github.com/FIRSTdotorg/cvss-v4-calculator. Encapsulada sin globales. */
const cvss40=(function(){
var cvssLookup_global,maxComposed,maxSeverity,expectedMetricOrder,selected,modified_selected,eq1,eq2,eq3,eq4,eq5,eq6,AV_levels,PR_levels,UI_levels,AC_levels,AT_levels,VC_levels,VI_levels,VA_levels,SC_levels,SI_levels,SA_levels,CR_levels,IR_levels,AR_levels,E_levels,value,eq1_next_lower_macro,eq2_next_lower_macro,eq3eq6_next_lower_macro_left,eq3eq6_next_lower_macro_right,eq4_next_lower_macro,eq5_next_lower_macro,score_eq1_next_lower_macro,score_eq2_next_lower_macro,score_eq3eq6_next_lower_macro_left,score_eq3eq6_next_lower_macro_right,score_eq3eq6_next_lower_macro,score_eq4_next_lower_macro,score_eq5_next_lower_macro,eq1_maxes,eq2_maxes,eq3_eq6_maxes,eq4_maxes,eq5_maxes,max_vectors,eq1_max,eq2_max,eq3_eq6_max,eq4_max,eq5max,max_vector,extracted,metric_val,severity_distance_AV,severity_distance_PR,severity_distance_UI,severity_distance_AC,severity_distance_AT,severity_distance_VC,severity_distance_VI,severity_distance_VA,severity_distance_SC,severity_distance_SI,severity_distance_SA,severity_distance_CR,severity_distance_IR,severity_distance_AR,current_severity_distance_eq1,current_severity_distance_eq2,current_severity_distance_eq3eq6,current_severity_distance_eq4,current_severity_distance_eq5,step,available_distance_eq1,available_distance_eq2,available_distance_eq3eq6,available_distance_eq4,available_distance_eq5,percent_to_next_eq1_severity,percent_to_next_eq2_severity,percent_to_next_eq3eq6_severity,percent_to_next_eq4_severity,percent_to_next_eq5_severity,n_existing_lower,normalized_severity_eq1,normalized_severity_eq2,normalized_severity_eq3eq6,normalized_severity_eq4,normalized_severity_eq5,maxSeverity_eq1,maxSeverity_eq2,maxSeverity_eq3eq6,maxSeverity_eq4,mean_distance,eq3eq6_next_lower_macro;
// Copyright FIRST, Red Hat, and contributors
// SPDX-License-Identifier: BSD-2-Clause

cvssLookup_global = {
  "000000": 10,
  "000001": 9.9,
  "000010": 9.8,
  "000011": 9.5,
  "000020": 9.5,
  "000021": 9.2,
  "000100": 10,
  "000101": 9.6,
  "000110": 9.3,
  "000111": 8.7,
  "000120": 9.1,
  "000121": 8.1,
  "000200": 9.3,
  "000201": 9,
  "000210": 8.9,
  "000211": 8,
  "000220": 8.1,
  "000221": 6.8,
  "001000": 9.8,
  "001001": 9.5,
  "001010": 9.5,
  "001011": 9.2,
  "001020": 9,
  "001021": 8.4,
  "001100": 9.3,
  "001101": 9.2,
  "001110": 8.9,
  "001111": 8.1,
  "001120": 8.1,
  "001121": 6.5,
  "001200": 8.8,
  "001201": 8,
  "001210": 7.8,
  "001211": 7,
  "001220": 6.9,
  "001221": 4.8,
  "002001": 9.2,
  "002011": 8.2,
  "002021": 7.2,
  "002101": 7.9,
  "002111": 6.9,
  "002121": 5,
  "002201": 6.9,
  "002211": 5.5,
  "002221": 2.7,
  "010000": 9.9,
  "010001": 9.7,
  "010010": 9.5,
  "010011": 9.2,
  "010020": 9.2,
  "010021": 8.5,
  "010100": 9.5,
  "010101": 9.1,
  "010110": 9,
  "010111": 8.3,
  "010120": 8.4,
  "010121": 7.1,
  "010200": 9.2,
  "010201": 8.1,
  "010210": 8.2,
  "010211": 7.1,
  "010220": 7.2,
  "010221": 5.3,
  "011000": 9.5,
  "011001": 9.3,
  "011010": 9.2,
  "011011": 8.5,
  "011020": 8.5,
  "011021": 7.3,
  "011100": 9.2,
  "011101": 8.2,
  "011110": 8,
  "011111": 7.2,
  "011120": 7,
  "011121": 5.9,
  "011200": 8.4,
  "011201": 7,
  "011210": 7.1,
  "011211": 5.2,
  "011220": 5,
  "011221": 3,
  "012001": 8.6,
  "012011": 7.5,
  "012021": 5.2,
  "012101": 7.1,
  "012111": 5.2,
  "012121": 2.9,
  "012201": 6.3,
  "012211": 2.9,
  "012221": 1.7,
  "100000": 9.8,
  "100001": 9.5,
  "100010": 9.4,
  "100011": 8.7,
  "100020": 9.1,
  "100021": 8.1,
  "100100": 9.4,
  "100101": 8.9,
  "100110": 8.6,
  "100111": 7.4,
  "100120": 7.7,
  "100121": 6.4,
  "100200": 8.7,
  "100201": 7.5,
  "100210": 7.4,
  "100211": 6.3,
  "100220": 6.3,
  "100221": 4.9,
  "101000": 9.4,
  "101001": 8.9,
  "101010": 8.8,
  "101011": 7.7,
  "101020": 7.6,
  "101021": 6.7,
  "101100": 8.6,
  "101101": 7.6,
  "101110": 7.4,
  "101111": 5.8,
  "101120": 5.9,
  "101121": 5,
  "101200": 7.2,
  "101201": 5.7,
  "101210": 5.7,
  "101211": 5.2,
  "101220": 5.2,
  "101221": 2.5,
  "102001": 8.3,
  "102011": 7,
  "102021": 5.4,
  "102101": 6.5,
  "102111": 5.8,
  "102121": 2.6,
  "102201": 5.3,
  "102211": 2.1,
  "102221": 1.3,
  "110000": 9.5,
  "110001": 9,
  "110010": 8.8,
  "110011": 7.6,
  "110020": 7.6,
  "110021": 7,
  "110100": 9,
  "110101": 7.7,
  "110110": 7.5,
  "110111": 6.2,
  "110120": 6.1,
  "110121": 5.3,
  "110200": 7.7,
  "110201": 6.6,
  "110210": 6.8,
  "110211": 5.9,
  "110220": 5.2,
  "110221": 3,
  "111000": 8.9,
  "111001": 7.8,
  "111010": 7.6,
  "111011": 6.7,
  "111020": 6.2,
  "111021": 5.8,
  "111100": 7.4,
  "111101": 5.9,
  "111110": 5.7,
  "111111": 5.7,
  "111120": 4.7,
  "111121": 2.3,
  "111200": 6.1,
  "111201": 5.2,
  "111210": 5.7,
  "111211": 2.9,
  "111220": 2.4,
  "111221": 1.6,
  "112001": 7.1,
  "112011": 5.9,
  "112021": 3,
  "112101": 5.8,
  "112111": 2.6,
  "112121": 1.5,
  "112201": 2.3,
  "112211": 1.3,
  "112221": 0.6,
  "200000": 9.3,
  "200001": 8.7,
  "200010": 8.6,
  "200011": 7.2,
  "200020": 7.5,
  "200021": 5.8,
  "200100": 8.6,
  "200101": 7.4,
  "200110": 7.4,
  "200111": 6.1,
  "200120": 5.6,
  "200121": 3.4,
  "200200": 7,
  "200201": 5.4,
  "200210": 5.2,
  "200211": 4,
  "200220": 4,
  "200221": 2.2,
  "201000": 8.5,
  "201001": 7.5,
  "201010": 7.4,
  "201011": 5.5,
  "201020": 6.2,
  "201021": 5.1,
  "201100": 7.2,
  "201101": 5.7,
  "201110": 5.5,
  "201111": 4.1,
  "201120": 4.6,
  "201121": 1.9,
  "201200": 5.3,
  "201201": 3.6,
  "201210": 3.4,
  "201211": 1.9,
  "201220": 1.9,
  "201221": 0.8,
  "202001": 6.4,
  "202011": 5.1,
  "202021": 2,
  "202101": 4.7,
  "202111": 2.1,
  "202121": 1.1,
  "202201": 2.4,
  "202211": 0.9,
  "202221": 0.4,
  "210000": 8.8,
  "210001": 7.5,
  "210010": 7.3,
  "210011": 5.3,
  "210020": 6,
  "210021": 5,
  "210100": 7.3,
  "210101": 5.5,
  "210110": 5.9,
  "210111": 4,
  "210120": 4.1,
  "210121": 2,
  "210200": 5.4,
  "210201": 4.3,
  "210210": 4.5,
  "210211": 2.2,
  "210220": 2,
  "210221": 1.1,
  "211000": 7.5,
  "211001": 5.5,
  "211010": 5.8,
  "211011": 4.5,
  "211020": 4,
  "211021": 2.1,
  "211100": 6.1,
  "211101": 5.1,
  "211110": 4.8,
  "211111": 1.8,
  "211120": 2,
  "211121": 0.9,
  "211200": 4.6,
  "211201": 1.8,
  "211210": 1.7,
  "211211": 0.7,
  "211220": 0.8,
  "211221": 0.2,
  "212001": 5.3,
  "212011": 2.4,
  "212021": 1.4,
  "212101": 2.4,
  "212111": 1.2,
  "212121": 0.5,
  "212201": 1,
  "212211": 0.3,
  "212221": 0.1,
}

// Copyright FIRST, Red Hat, and contributors
// SPDX-License-Identifier: BSD-2-Clause

maxComposed = {
	// EQ1
	"eq1": {
		0: ["AV:N/PR:N/UI:N/"],
		1: ["AV:A/PR:N/UI:N/", "AV:N/PR:L/UI:N/", "AV:N/PR:N/UI:P/"],
		2: ["AV:P/PR:N/UI:N/", "AV:A/PR:L/UI:P/"]
	},
	// EQ2
	"eq2": {
		0: ["AC:L/AT:N/"],
		1: ["AC:H/AT:N/", "AC:L/AT:P/"]
	},
	// EQ3+EQ6
	"eq3": {
		0: { "0": ["VC:H/VI:H/VA:H/CR:H/IR:H/AR:H/"], "1": ["VC:H/VI:H/VA:L/CR:M/IR:M/AR:H/", "VC:H/VI:H/VA:H/CR:M/IR:M/AR:M/"] },
		1: { "0": ["VC:L/VI:H/VA:H/CR:H/IR:H/AR:H/", "VC:H/VI:L/VA:H/CR:H/IR:H/AR:H/"], "1": ["VC:L/VI:H/VA:L/CR:H/IR:M/AR:H/", "VC:L/VI:H/VA:H/CR:H/IR:M/AR:M/", "VC:H/VI:L/VA:H/CR:M/IR:H/AR:M/", "VC:H/VI:L/VA:L/CR:M/IR:H/AR:H/", "VC:L/VI:L/VA:H/CR:H/IR:H/AR:M/"] },
		2: { "1": ["VC:L/VI:L/VA:L/CR:H/IR:H/AR:H/"] },
	},
	// EQ4
	"eq4": {
		0: ["SC:H/SI:S/SA:S/"],
		1: ["SC:H/SI:H/SA:H/"],
		2: ["SC:L/SI:L/SA:L/"]

	},
	// EQ5
	"eq5": {
		0: ["E:A/"],
		1: ["E:P/"],
		2: ["E:U/"],
	},
}

// Copyright FIRST, Red Hat, and contributors
// SPDX-License-Identifier: BSD-2-Clause

// max severity distances in EQs MacroVectors (+1)
maxSeverity = {
	"eq1": {
		0: 1,
		1: 4,
		2: 5
	},
	"eq2": {
		0: 1,
		1: 2
	},
	"eq3eq6": {
		0: { 0: 7, 1: 6 },
		1: { 0: 8, 1: 8 },
		2: { 1: 10 }
	},
	"eq4": {
		0: 6,
		1: 5,
		2: 4
	},
	"eq5": {
		0: 1,
		1: 1,
		2: 1
	},
}

// Copyright FIRST, Red Hat, and contributors
// SPDX-License-Identifier: BSD-2-Clause

// CVSS v4.0 metrics ordering and valid values
expectedMetricOrder = {
    // Base (11 metrics)
    "AV": ["N", "A", "L", "P"],
    "AC": ["L", "H"],
    "AT": ["N", "P"],
    "PR": ["N", "L", "H"],
    "UI": ["N", "P", "A"],
    "VC": ["H", "L", "N"],
    "VI": ["H", "L", "N"],
    "VA": ["H", "L", "N"],
    "SC": ["H", "L", "N"],
    "SI": ["H", "L", "N"],
    "SA": ["H", "L", "N"],
    // Threat (1 metric)
    "E": ["X", "A", "P", "U"],
    // Environmental (14 metrics)
    "CR":  ["X", "H", "M", "L"],
    "IR":  ["X", "H", "M", "L"],
    "AR":  ["X", "H", "M", "L"],
    "MAV": ["X", "N", "A", "L", "P"],
    "MAC": ["X", "L", "H"],
    "MAT": ["X", "N", "P"],
    "MPR": ["X", "N", "L", "H"],
    "MUI": ["X", "N", "P", "A"],
    "MVC": ["X", "H", "L", "N"],
    "MVI": ["X", "H", "L", "N"],
    "MVA": ["X", "H", "L", "N"],
    "MSC": ["X", "H", "L", "N"],
    "MSI": ["X", "S", "H", "L", "N"],
    "MSA": ["X", "S", "H", "L", "N"],
    // Supplemental (6 metrics)
    "S":  ["X", "N", "P"],
    "AU": ["X", "N", "Y"],
    "R":  ["X", "A", "U", "I"],
    "V":  ["X", "D", "C"],
    "RE": ["X", "L", "M", "H"],
    "U":  ["X", "Clear", "Green", "Amber", "Red"],
}

function cvss_score(cvssSelected, lookup, maxSeverityData, macroVectorResult) {
    // The following defines the index of each metric's values.
    // It is used when looking for the highest vector part of the
    // combinations produced by the MacroVector respective highest vectors.
    AV_levels = {"N": 0.0, "A": 0.1, "L": 0.2, "P": 0.3}
    PR_levels = {"N": 0.0, "L": 0.1, "H": 0.2}
    UI_levels = {"N": 0.0, "P": 0.1, "A": 0.2}

    AC_levels = {'L': 0.0, 'H': 0.1}
    AT_levels = {'N': 0.0, 'P': 0.1}

    VC_levels = {'H': 0.0, 'L': 0.1, 'N': 0.2}
    VI_levels = {'H': 0.0, 'L': 0.1, 'N': 0.2}
    VA_levels = {'H': 0.0, 'L': 0.1, 'N': 0.2}

    SC_levels = {'H': 0.1, 'L': 0.2, 'N': 0.3}
    SI_levels = {'S': 0.0, 'H': 0.1, 'L': 0.2, 'N': 0.3}
    SA_levels = {'S': 0.0, 'H': 0.1, 'L': 0.2, 'N': 0.3}

    CR_levels = {'H': 0.0, 'M': 0.1, 'L': 0.2}
    IR_levels = {'H': 0.0, 'M': 0.1, 'L': 0.2}
    AR_levels = {'H': 0.0, 'M': 0.1, 'L': 0.2}

    E_levels = {'U': 0.2, 'P': 0.1, 'A': 0}


    // Exception for no impact on system (shortcut)
    if (["VC", "VI", "VA", "SC", "SI", "SA"].every((metric) => m(cvssSelected, metric) == "N")) {
        return 0.0
    }

    value = lookup[macroVectorResult]

    // 1. For each of the EQs:
    //   a. The maximal scoring difference is determined as the difference
    //      between the current MacroVector and the lower MacroVector.
    //     i. If there is no lower MacroVector the available distance is
    //        set to NaN and then ignored in the further calculations.
    eq1 = parseInt(macroVectorResult[0])
    eq2 = parseInt(macroVectorResult[1])
    eq3 = parseInt(macroVectorResult[2])
    eq4 = parseInt(macroVectorResult[3])
    eq5 = parseInt(macroVectorResult[4])
    eq6 = parseInt(macroVectorResult[5])

    // compute next lower macro, it can also not exist
    eq1_next_lower_macro = "".concat(eq1 + 1, eq2, eq3, eq4, eq5, eq6)
    eq2_next_lower_macro = "".concat(eq1, eq2 + 1, eq3, eq4, eq5, eq6)

    // eq3 and eq6 are related
    if (eq3 == 1 && eq6 == 1) {
        // 11 --> 21
        eq3eq6_next_lower_macro = "".concat(eq1, eq2, eq3 + 1, eq4, eq5, eq6)
    } else if (eq3 == 0 && eq6 == 1) {
        // 01 --> 11
        eq3eq6_next_lower_macro = "".concat(eq1, eq2, eq3 + 1, eq4, eq5, eq6)
    } else if (eq3 == 1 && eq6 == 0) {
        // 10 --> 11
        eq3eq6_next_lower_macro = "".concat(eq1, eq2, eq3, eq4, eq5, eq6 + 1)
    } else if (eq3 == 0 && eq6 == 0) {
        // 00 --> 01
        // 00 --> 10
        eq3eq6_next_lower_macro_left = "".concat(eq1, eq2, eq3, eq4, eq5, eq6 + 1)
        eq3eq6_next_lower_macro_right = "".concat(eq1, eq2, eq3 + 1, eq4, eq5, eq6)
    } else {
        // 21 --> 32 (do not exist)
        eq3eq6_next_lower_macro = "".concat(eq1, eq2, eq3 + 1, eq4, eq5, eq6 + 1)
    }

    eq4_next_lower_macro = "".concat(eq1, eq2, eq3, eq4 + 1, eq5, eq6)
    eq5_next_lower_macro = "".concat(eq1, eq2, eq3, eq4, eq5 + 1, eq6)

    // get their score, if the next lower macro score do not exist the result is NaN
    score_eq1_next_lower_macro = lookup[eq1_next_lower_macro]
    score_eq2_next_lower_macro = lookup[eq2_next_lower_macro]

    if (eq3 == 0 && eq6 == 0) {
        // multiple path take the one with higher score
        score_eq3eq6_next_lower_macro_left = lookup[eq3eq6_next_lower_macro_left]
        score_eq3eq6_next_lower_macro_right = lookup[eq3eq6_next_lower_macro_right]

        if (score_eq3eq6_next_lower_macro_left > score_eq3eq6_next_lower_macro_right) {
            score_eq3eq6_next_lower_macro = score_eq3eq6_next_lower_macro_left
        } else {
            score_eq3eq6_next_lower_macro = score_eq3eq6_next_lower_macro_right
        }
    } else {
        score_eq3eq6_next_lower_macro = lookup[eq3eq6_next_lower_macro]
    }


    score_eq4_next_lower_macro = lookup[eq4_next_lower_macro]
    score_eq5_next_lower_macro = lookup[eq5_next_lower_macro]

    //   b. The severity distance of the to-be scored vector from a
    //      highest severity vector in the same MacroVector is determined.
    eq1_maxes = getEQMaxes(macroVectorResult, 1)
    eq2_maxes = getEQMaxes(macroVectorResult, 2)
    eq3_eq6_maxes = getEQMaxes(macroVectorResult, 3)[macroVectorResult[5]]
    eq4_maxes = getEQMaxes(macroVectorResult, 4)
    eq5_maxes = getEQMaxes(macroVectorResult, 5)

    // compose them
    max_vectors = []
    for (eq1_max of eq1_maxes) {
        for (eq2_max of eq2_maxes) {
            for (eq3_eq6_max of eq3_eq6_maxes) {
                for (eq4_max of eq4_maxes) {
                    for (eq5max of eq5_maxes) {
                        max_vectors.push(eq1_max + eq2_max + eq3_eq6_max + eq4_max + eq5max)
                    }
                }
            }
        }
    }

    // Find the max vector to use i.e. one in the combination of all the highests
    // that is greater or equal (severity distance) than the to-be scored vector.
    for (let i = 0; i < max_vectors.length; i++) {
        max_vector = max_vectors[i]
        severity_distance_AV = AV_levels[m(cvssSelected, "AV")] - AV_levels[extractValueMetric("AV", max_vector)]
        severity_distance_PR = PR_levels[m(cvssSelected, "PR")] - PR_levels[extractValueMetric("PR", max_vector)]
        severity_distance_UI = UI_levels[m(cvssSelected, "UI")] - UI_levels[extractValueMetric("UI", max_vector)]

        severity_distance_AC = AC_levels[m(cvssSelected, "AC")] - AC_levels[extractValueMetric("AC", max_vector)]
        severity_distance_AT = AT_levels[m(cvssSelected, "AT")] - AT_levels[extractValueMetric("AT", max_vector)]

        severity_distance_VC = VC_levels[m(cvssSelected, "VC")] - VC_levels[extractValueMetric("VC", max_vector)]
        severity_distance_VI = VI_levels[m(cvssSelected, "VI")] - VI_levels[extractValueMetric("VI", max_vector)]
        severity_distance_VA = VA_levels[m(cvssSelected, "VA")] - VA_levels[extractValueMetric("VA", max_vector)]

        severity_distance_SC = SC_levels[m(cvssSelected, "SC")] - SC_levels[extractValueMetric("SC", max_vector)]
        severity_distance_SI = SI_levels[m(cvssSelected, "SI")] - SI_levels[extractValueMetric("SI", max_vector)]
        severity_distance_SA = SA_levels[m(cvssSelected, "SA")] - SA_levels[extractValueMetric("SA", max_vector)]

        severity_distance_CR = CR_levels[m(cvssSelected, "CR")] - CR_levels[extractValueMetric("CR", max_vector)]
        severity_distance_IR = IR_levels[m(cvssSelected, "IR")] - IR_levels[extractValueMetric("IR", max_vector)]
        severity_distance_AR = AR_levels[m(cvssSelected, "AR")] - AR_levels[extractValueMetric("AR", max_vector)]


        // if any is less than zero this is not the right max
        if ([severity_distance_AV, severity_distance_PR, severity_distance_UI, severity_distance_AC, severity_distance_AT, severity_distance_VC, severity_distance_VI, severity_distance_VA, severity_distance_SC, severity_distance_SI, severity_distance_SA, severity_distance_CR, severity_distance_IR, severity_distance_AR].some((met) => met < 0)) {
            continue
        }
        // if multiple maxes exist to reach it it is enough the first one
        break
    }

    current_severity_distance_eq1 = severity_distance_AV + severity_distance_PR + severity_distance_UI
    current_severity_distance_eq2 = severity_distance_AC + severity_distance_AT
    current_severity_distance_eq3eq6 = severity_distance_VC + severity_distance_VI + severity_distance_VA + severity_distance_CR + severity_distance_IR + severity_distance_AR
    current_severity_distance_eq4 = severity_distance_SC + severity_distance_SI + severity_distance_SA
    current_severity_distance_eq5 = 0

    step = 0.1

    // if the next lower macro score do not exist the result is Nan
    // Rename to maximal scoring difference (aka MSD)
    available_distance_eq1 = value - score_eq1_next_lower_macro
    available_distance_eq2 = value - score_eq2_next_lower_macro
    available_distance_eq3eq6 = value - score_eq3eq6_next_lower_macro
    available_distance_eq4 = value - score_eq4_next_lower_macro
    available_distance_eq5 = value - score_eq5_next_lower_macro

    percent_to_next_eq1_severity = 0
    percent_to_next_eq2_severity = 0
    percent_to_next_eq3eq6_severity = 0
    percent_to_next_eq4_severity = 0
    percent_to_next_eq5_severity = 0

    // some of them do not exist, we will find them by retrieving the score. If score null then do not exist
    n_existing_lower = 0

    normalized_severity_eq1 = 0
    normalized_severity_eq2 = 0
    normalized_severity_eq3eq6 = 0
    normalized_severity_eq4 = 0
    normalized_severity_eq5 = 0

    // multiply by step because distance is pure
    maxSeverity_eq1 = maxSeverityData["eq1"][eq1] * step
    maxSeverity_eq2 = maxSeverityData["eq2"][eq2] * step
    maxSeverity_eq3eq6 = maxSeverityData["eq3eq6"][eq3][eq6] * step
    maxSeverity_eq4 = maxSeverityData["eq4"][eq4] * step

    //   c. The proportion of the distance is determined by dividing
    //      the severity distance of the to-be-scored vector by the depth
    //      of the MacroVector.
    //   d. The maximal scoring difference is multiplied by the proportion of
    //      distance.
    if (!isNaN(available_distance_eq1)) {
        n_existing_lower = n_existing_lower + 1
        percent_to_next_eq1_severity = (current_severity_distance_eq1) / maxSeverity_eq1
        normalized_severity_eq1 = available_distance_eq1 * percent_to_next_eq1_severity
    }

    if (!isNaN(available_distance_eq2)) {
        n_existing_lower = n_existing_lower + 1
        percent_to_next_eq2_severity = (current_severity_distance_eq2) / maxSeverity_eq2
        normalized_severity_eq2 = available_distance_eq2 * percent_to_next_eq2_severity
    }

    if (!isNaN(available_distance_eq3eq6)) {
        n_existing_lower = n_existing_lower + 1
        percent_to_next_eq3eq6_severity = (current_severity_distance_eq3eq6) / maxSeverity_eq3eq6
        normalized_severity_eq3eq6 = available_distance_eq3eq6 * percent_to_next_eq3eq6_severity
    }

    if (!isNaN(available_distance_eq4)) {
        n_existing_lower = n_existing_lower + 1
        percent_to_next_eq4_severity = (current_severity_distance_eq4) / maxSeverity_eq4
        normalized_severity_eq4 = available_distance_eq4 * percent_to_next_eq4_severity
    }

    if (!isNaN(available_distance_eq5)) {
        // for eq5 is always 0 the percentage
        n_existing_lower = n_existing_lower + 1
        percent_to_next_eq5_severity = 0
        normalized_severity_eq5 = available_distance_eq5 * percent_to_next_eq5_severity
    }

    // 2. The mean of the above computed proportional distances is computed.
    if (n_existing_lower == 0) {
        mean_distance = 0
    } else { // sometimes we need to go up but there is nothing there, or down but there is nothing there so it's a change of 0.
        mean_distance = (normalized_severity_eq1 + normalized_severity_eq2 + normalized_severity_eq3eq6 + normalized_severity_eq4 + normalized_severity_eq5) / n_existing_lower
    }

    // 3. The score of the vector is the score of the MacroVector
    //    (i.e. the score of the highest severity vector) minus the mean
    //    distance so computed. This score is rounded to one decimal place.
    value -= mean_distance;
    if (value < 0) {
        value = 0.0
    }
    if (value > 10) {
        value = 10.0
    }
    return Math.round(value * 10) / 10
}

function getEQMaxes(lookup, eq) {
    return maxComposed["eq" + eq][lookup[eq - 1]]
}

function extractValueMetric(metric, str) {
    // indexOf gives first index of the metric, we then need to go over its size
    extracted = str.slice(str.indexOf(metric) + metric.length + 1)
    // remove what follow
    if (extracted.indexOf('/') > 0) {
        metric_val = extracted.substring(0, extracted.indexOf('/'));
    }
    else {
        // case where it is the last metric so no ending /
        metric_val = extracted
    }
    return metric_val
}

function m(cvssSelected, metric) {
    selected = cvssSelected[metric]

    // If E=X it will default to the worst case i.e. E=A
    if (metric == "E" && selected == "X") {
        return "A"
    }
    // If CR=X, IR=X or AR=X they will default to the worst case i.e. CR=H, IR=H and AR=H
    if (metric == "CR" && selected == "X") {
        return "H";
    }
    // IR:X is the same as IR:H
    if (metric == "IR" && selected == "X") {
        return "H"
    }
    // AR:X is the same as AR:H
    if (metric == "AR" && selected == "X") {
        return "H"
    }

    // All other environmental metrics just overwrite base score values,
    // so if they’re not defined just use the base score value.
    if (Object.keys(cvssSelected).includes("M" + metric)) {
        modified_selected = cvssSelected["M" + metric]
        if (modified_selected != "X") {
            return modified_selected
        }
    }

    return selected
}

function macroVector(cvssSelected) {
    // EQ1: 0-AV:N and PR:N and UI:N
    //      1-(AV:N or PR:N or UI:N) and not (AV:N and PR:N and UI:N) and not AV:P
    //      2-AV:P or not(AV:N or PR:N or UI:N)

    if (m(cvssSelected, "AV") == "N" && m(cvssSelected, "PR") == "N" && m(cvssSelected, "UI") == "N") {
        eq1 = "0"
    }
    else if ((m(cvssSelected, "AV") == "N" || m(cvssSelected, "PR") == "N" || m(cvssSelected, "UI") == "N")
        && !(m(cvssSelected, "AV") == "N" && m(cvssSelected, "PR") == "N" && m(cvssSelected, "UI") == "N")
        && !(m(cvssSelected, "AV") == "P")) {
        eq1 = "1"
    }
    else if (m(cvssSelected, "AV") == "P"
        || !(m(cvssSelected, "AV") == "N" || m(cvssSelected, "PR") == "N" || m(cvssSelected, "UI") == "N")) {
        eq1 = "2"
    }

    // EQ2: 0-(AC:L and AT:N)
    //      1-(not(AC:L and AT:N))

    if (m(cvssSelected, "AC") == "L" && m(cvssSelected, "AT") == "N") {
        eq2 = "0"
    }
    else if (!(m(cvssSelected, "AC") == "L" && m(cvssSelected, "AT") == "N")) {
        eq2 = "1"
    }

    // EQ3: 0-(VC:H and VI:H)
    //      1-(not(VC:H and VI:H) and (VC:H or VI:H or VA:H))
    //      2-not (VC:H or VI:H or VA:H)
    if (m(cvssSelected, "VC") == "H" && m(cvssSelected, "VI") == "H") {
        eq3 = 0
    }
    else if (!(m(cvssSelected, "VC") == "H" && m(cvssSelected, "VI") == "H")
        && (m(cvssSelected, "VC") == "H" || m(cvssSelected, "VI") == "H" || m(cvssSelected, "VA") == "H")) {
        eq3 = 1
    }
    else if (!(m(cvssSelected, "VC") == "H" || m(cvssSelected, "VI") == "H" || m(cvssSelected, "VA") == "H")) {
        eq3 = 2
    }

    // EQ4: 0-(MSI:S or MSA:S)
    //      1-not (MSI:S or MSA:S) and (SC:H or SI:H or SA:H)
    //      2-not (MSI:S or MSA:S) and not (SC:H or SI:H or SA:H)

    if (m(cvssSelected, "MSI") == "S" || m(cvssSelected, "MSA") == "S") {
        eq4 = 0
    }
    else if (!(m(cvssSelected, "MSI") == "S" || m(cvssSelected, "MSA") == "S") &&
        (m(cvssSelected, "SC") == "H" || m(cvssSelected, "SI") == "H" || m(cvssSelected, "SA") == "H")) {
        eq4 = 1
    }
    else if (!(m(cvssSelected, "MSI") == "S" || m(cvssSelected, "MSA") == "S") &&
        !((m(cvssSelected, "SC") == "H" || m(cvssSelected, "SI") == "H" || m(cvssSelected, "SA") == "H"))) {
        eq4 = 2
    }

    // EQ5: 0-E:A
    //      1-E:P
    //      2-E:U

    if (m(cvssSelected, "E") == "A") {
        eq5 = 0
    }
    else if (m(cvssSelected, "E") == "P") {
        eq5 = 1
    }
    else if (m(cvssSelected, "E") == "U") {
        eq5 = 2
    }

    // EQ6: 0-(CR:H and VC:H) or (IR:H and VI:H) or (AR:H and VA:H)
    //      1-not[(CR:H and VC:H) or (IR:H and VI:H) or (AR:H and VA:H)]

    if ((m(cvssSelected, "CR") == "H" && m(cvssSelected, "VC") == "H")
        || (m(cvssSelected, "IR") == "H" && m(cvssSelected, "VI") == "H")
        || (m(cvssSelected, "AR") == "H" && m(cvssSelected, "VA") == "H")) {
        eq6 = 0
    }
    else if (!((m(cvssSelected, "CR") == "H" && m(cvssSelected, "VC") == "H")
        || (m(cvssSelected, "IR") == "H" && m(cvssSelected, "VI") == "H")
        || (m(cvssSelected, "AR") == "H" && m(cvssSelected, "VA") == "H"))) {
        eq6 = 1
    }

    return eq1 + eq2 + eq3 + eq4 + eq5 + eq6
}


function cvss40(vec){
  try{
    const sel={}; for(const k in expectedMetricOrder) sel[k]=expectedMetricOrder[k].includes('X')?'X':null;
    String(vec).replace(/^CVSS:4\.0\//,'').split('/').forEach(p=>{const [k,v]=p.split(':'); if(k in expectedMetricOrder && expectedMetricOrder[k].includes(v)) sel[k]=v;});
    for(const k of ['AV','AC','AT','PR','UI','VC','VI','VA','SC','SI','SA']) if(!sel[k]) return null;
    return cvss_score(sel,cvssLookup_global,maxSeverity,macroVector(sel));
  }catch(e){return null;}
}

return cvss40;
})();

const E4L={A:"explotación activa",P:"PoC pública",U:"sin exploit conocido"};
function v4Of(c){if(!c.cvss4Vec)return null;const E=c.cvss4E||(c.explotado?"A":c.poc==="publico"?"P":"U");const b=c.cvss4B!=null?c.cvss4B:cvss40(c.cvss4Vec),t=c.cvss4BT!=null?c.cvss4BT:cvss40(c.cvss4Vec+"/E:"+E);return {b,t,E};}
function cvssSev(x){return x>=9?'Crítica':x>=7?'Alta':x>=4?'Media':x>0?'Baja':'Ninguna';}
function fmtF(x){x=String(x||"");let m=x.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return `${m[3]}-${m[2]}-${m[1]}`;m=x.match(/^(\d{4})-(\d{2})$/);if(m)return `${m[2]}-${m[1]}`;return x;}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function full(c){return Object.assign({},CTEM[c.id]||{},c)}
function getEpss(c){return epssCache[c.id]||c.epssData||null}
function allCves(){const ids=new Set(CVES.map(c=>c.id));return CVES.map(full).concat(userCves.filter(c=>!ids.has(c.id)).map(full));}
function has(id){id=id.toUpperCase();return allCves().some(c=>c.id.toUpperCase()===id);}

/* ---------- motor de prioridad con traza ---------- */
function reglaBase(c){
  if(c.kev) return {p:1,t:"Está en el catálogo KEV de CISA",d:"Hay explotación real confirmada por CISA. Da igual la nota CVSS."};
  if(c.explotado) return {p:1,t:"Hay explotación activa confirmada",d:"El fabricante o un equipo de seguridad ha visto ataques reales, aunque aún no figure en KEV."};
  if(Number(c.prio)===1) return {p:1,t:"Perfil imparable",d:"Zero-click o salto de sandbox, justo lo que buscan los fabricantes de spyware."};
  const rce=/RCE|remota|zero-click/i.test(c.tipo||'');
  if(Number(c.cvss)>=9 || (rce && c.pr==="Ninguna")) return {p:2,t:"Crítica o ejecución remota sin credenciales",d:`CVSS ${Number(c.cvss).toFixed(1)}${rce?' y permite ejecutar código a distancia':''}, pero sin explotación conocida todavía.`};
  return {p:3,t:"Impacto limitado o condiciones poco comunes",d:"Ni se explota ni es crítica sin requisitos. Entra en el ciclo normal."};
}

/* ---------- bastionado ---------- */
const BASTK=[{"g": "General", "p": null, "items": [["b_pub", "Servicios web y paneles de gestión solo tras VPN o proxy con preautenticación", "servicios publicados tras VPN o proxy"], ["b_egr", "Salida a Internet de los servidores restringida", "salida de los servidores restringida"], ["b_leg", "Sistemas heredados e industriales aislados en su propio segmento", "sistemas heredados aislados"]]}, {"g": "Windows", "p": "win", "items": [["b_wdac", "Control de aplicaciones activo (WDAC o AppLocker)", "control de aplicaciones"], ["b_noadm", "Usuarios sin administrador local y cuentas locales limitadas", "usuarios sin administrador local"], ["b_rdp", "Escritorio Remoto solo por VPN o RD Gateway, con NLA", "Escritorio Remoto cerrado a Internet"], ["b_smb", "SMBv1 desactivado y puerto 445 cerrado entre segmentos", "SMBv1 desactivado"], ["b_spool", "Cola de impresión desactivada donde no se imprime", "cola de impresión desactivada"], ["b_usb", "USB extraíble bloqueado y autoejecución desactivada", "USB bloqueado"], ["b_asr", "Reglas ASR de Defender activas para Office", "reglas ASR"], ["b_h3", "HTTP/3 desactivado en IIS si no se usa", "HTTP/3 desactivado"], ["b_hv", "VMs no confiables en hosts Hyper-V separados", "VMs no confiables separadas"]]}, {"g": "Linux", "p": "lnx", "items": [["b_uns", "User namespaces sin privilegios desactivados", "user namespaces desactivados"], ["b_kmod", "Módulos del kernel que no se usan bloqueados (tls, algif, pppoe, sctp)", "módulos del kernel bloqueados"], ["b_ip6", "IPv6 desactivado donde no se usa", "IPv6 desactivado"]]}, {"g": "iPhone, iPad y Mac", "p": "ios", "items": [["b_lock", "Modo de aislamiento en los perfiles de alto riesgo", "Modo de aislamiento"], ["b_pin", "Código alfanumérico y Protección de dispositivo robado", "código robusto y Protección de dispositivo robado"]]}, {"g": "Android", "p": "and", "items": [["b_dev", "Opciones de desarrollador bloqueadas por MDM", "opciones de desarrollador bloqueadas"], ["b_wifi", "Redes Wi-Fi abiertas bloqueadas por MDM", "Wi-Fi abiertas bloqueadas"], ["b_apk", "Instalación de apps fuera de Google Play bloqueada", "apps fuera de Google Play bloqueadas"]]}, {"g": "Herramientas de IA", "p": "ia", "items": [["b_iaexp", "APIs y cuadernos de IA solo en local o tras VPN o proxy con autenticación", "IA solo en local o tras proxy"], ["b_iasbx", "Agentes en contenedor sin privilegios ni secretos", "agentes en contenedor"], ["b_iasec", "Claves de API en un gestor de secretos, nunca en flujos ni cuadernos", "claves en gestor de secretos"]]}];
const BASTCVE={"CVE-2026-85880": {"ef": "a", "k": ["b_wdac"], "m": "Control de aplicaciones que solo deje arrancar software firmado y aprobado. El exploit es un programa que el atacante tiene que lanzar en el equipo, y así no se ejecuta.", "v": "En Intune o en la GPO, la política de WDAC o AppLocker debe estar en modo de aplicación y no solo en auditoría."}, "CVE-2026-81963": {"ef": "p", "k": ["b_noadm"], "m": "Quitar el administrador local y limitar las cuentas locales reutilizadas. No elimina el fallo, pero reduce quién puede llegar a usarlo.", "v": "Con LAPS o tu consola, revisa qué cuentas son miembros del grupo Administradores de cada equipo."}, "CVE-2026-69525": {"ef": "a", "k": ["b_rdp"], "m": "Cerrar el puerto 3389 a Internet y entrar solo por VPN o RD Gateway con NLA y MFA. El atacante deja de ver el servicio.", "v": "Un escaneo del puerto 3389 a tus IP públicas no debe responder. En los equipos, la directiva Requerir autenticación a nivel de red debe estar habilitada."}, "CVE-2026-55007": {"ef": "a", "k": ["b_pub"], "m": "Publicar OWA y ECP solo tras un proxy inverso con preautenticación o por VPN, además de las reglas de mitigación de Microsoft.", "v": "Desde fuera de tu red, la dirección pública del servicio no debe responder o debe pedir antes el login del proxy o de la VPN."}, "CVE-2026-69603": {"ef": "a", "k": ["b_hv"], "m": "Alojar las VMs no confiables, de clientes o de laboratorio, en hosts dedicados y separados de los que guardan sistemas críticos.", "v": "Revisa en el inventario de virtualización qué VMs comparten host con controladores de dominio u otros servidores críticos."}, "CVE-2025-39682": {"ef": "t", "k": ["b_kmod"], "m": "Descargar el módulo tls y bloquear su carga si no se usa. Sin el módulo, el código vulnerable no está en memoria.", "v": "lsmod | grep tls no debe devolver nada, y en /etc/modprobe.d debe haber una línea install tls /bin/false."}, "CVE-2026-53266": {"ef": "a", "k": ["b_uns"], "m": "Desactivar los user namespaces sin privilegios. El usuario normal deja de poder crearse el entorno con permisos de red que necesita el exploit.", "v": "sysctl user.max_user_namespaces debe devolver 0. En Debian y Ubuntu también sirve kernel.unprivileged_userns_clone en 0."}, "CVE-2025-39964": {"ef": "t", "k": ["b_kmod"], "m": "Bloquear la carga de los módulos algif si no se usan. Sin ellos no hay interfaz AF_ALG que atacar.", "v": "lsmod | grep algif no debe devolver nada, y los módulos deben estar bloqueados en /etc/modprobe.d."}, "CVE-2026-53362": {"ef": "t", "k": ["b_ip6"], "m": "Desactivar IPv6 en los servidores que no lo usan. El fallo está en la pila IPv6, así que deja de ser alcanzable.", "v": "sysctl net.ipv6.conf.all.disable_ipv6 debe devolver 1."}, "CVE-2026-86950": {"ef": "p", "k": ["b_lock"], "m": "Modo de aislamiento en perfiles de alto riesgo. Bloquea la mayoría de adjuntos que llegan por mensajes, pero las imágenes siguen pasando, así que solo reduce el riesgo.", "v": "En el iPhone, Ajustes, Privacidad y seguridad, Modo de aislamiento debe aparecer activado. En flotas, compruébalo en el MDM."}, "CVE-2026-86869": {"ef": "a", "k": ["b_lock"], "m": "Modo de aislamiento, o desactivar iMessage, en los perfiles críticos. Recorta lo que iMessage procesa sin que la víctima haga nada.", "v": "En el iPhone, Ajustes, Privacidad y seguridad, Modo de aislamiento debe aparecer activado. En flotas, compruébalo en el MDM."}, "CVE-2026-20700": {"ef": "n", "k": [], "m": "No hay medida de bastionado que lo corte. Aquí solo protege actualizar.", "v": "En el MDM, ningún dispositivo debe estar por debajo de iOS 26.3."}, "CVE-2026-58704": {"ef": "n", "k": [], "m": "No hay medida de bastionado al alcance del usuario. El fallo está en el módem y solo lo corrige el parche.", "v": "En el MDM, todos los Pixel deben tener el nivel de parche 05-09-2026 o posterior."}, "CVE-2026-28662": {"ef": "a", "k": ["b_wifi"], "m": "Bloquear las redes Wi-Fi abiertas y usar solo el perfil corporativo. El atacante necesita estar en la misma red Wi-Fi que la víctima.", "v": "En la consola MDM, la restricción de redes Wi-Fi abiertas debe estar aplicada a toda la flota."}, "CVE-2026-28618": {"ef": "n", "k": [], "m": "No hay medida de bastionado que lo corte. Solo protege el parche del fabricante.", "v": "En el MDM, todos los móviles deben tener el nivel de parche 05-09-2026 o posterior."}, "CVE-2026-0073": {"ef": "t", "k": ["b_dev"], "m": "Bloquear las opciones de desarrollador por MDM. Sin depuración inalámbrica no hay servicio que atacar.", "v": "En la consola MDM, la restricción de opciones de desarrollador debe estar aplicada a toda la flota."}, "CVE-2026-68820": {"ef": "a", "k": ["b_wdac"], "m": "Control de aplicaciones que solo deje arrancar software firmado y aprobado. El exploit es un programa que el atacante tiene que lanzar en el equipo, y así no se ejecuta.", "v": "En Intune o en la GPO, la política de WDAC o AppLocker debe estar en modo de aplicación y no solo en auditoría."}, "CVE-2026-62878": {"ef": "p", "k": [], "m": "No publicar los DNS internos en Internet y limitar quién puede consultarlos. La segmentación que marcas en Controles desplegados ya lo tiene en cuenta.", "v": "Lanza una consulta DNS a tu IP pública desde fuera. Un DNS interno no debe responder."}, "CVE-2026-62832": {"ef": "p", "k": ["b_noadm"], "m": "Restringir el inicio de sesión local a quien lo necesita y limitar las cuentas locales.", "v": "Revisa la directiva Permitir el inicio de sesión local en tus GPO."}, "CVE-2026-62815": {"ef": "t", "k": ["b_h3"], "m": "Desactivar HTTP/3 y QUIC en IIS si no se usan. Sin ese protocolo, el código vulnerable no se alcanza.", "v": "En el registro, EnableHttp3 en HKLM\\SYSTEM\\CurrentControlSet\\Services\\HTTP\\Parameters debe valer 0, o el UDP 443 debe estar cerrado en el cortafuegos."}, "CVE-2026-63520": {"ef": "a", "k": ["b_pub"], "m": "Publicar SharePoint solo tras VPN o un proxy con autenticación y activar la integración con AMSI.", "v": "Desde fuera de tu red, la dirección pública del servicio no debe responder o debe pedir antes el login del proxy o de la VPN."}, "CVE-2026-80844": {"ef": "a", "k": ["b_uns"], "m": "Desactivar los user namespaces sin privilegios. El usuario normal deja de poder crearse el entorno con permisos de red que necesita el exploit.", "v": "sysctl user.max_user_namespaces debe devolver 0. En Debian y Ubuntu también sirve kernel.unprivileged_userns_clone en 0."}, "CVE-2026-81000": {"ef": "a", "k": ["b_uns"], "m": "Desactivar los user namespaces sin privilegios. El usuario normal deja de poder crearse el entorno con permisos de red que necesita el exploit.", "v": "sysctl user.max_user_namespaces debe devolver 0. En Debian y Ubuntu también sirve kernel.unprivileged_userns_clone en 0."}, "CVE-2026-68121": {"ef": "t", "k": ["b_kmod", "b_uns"], "m": "Bloquear el módulo pppoe si no usas PPPoE. Desactivar los user namespaces sin privilegios corta además el camino a usuarios normales.", "v": "lsmod | grep pppoe no debe devolver nada y sysctl user.max_user_namespaces debe dar 0."}, "CVE-2026-74469": {"ef": "t", "k": ["b_kmod"], "m": "Bloquear el módulo sctp si no se usa, lo normal fuera de telecomunicaciones. Elimina el fallo por completo.", "v": "lsmod | grep sctp no debe devolver nada, y en /etc/modprobe.d debe haber una línea install sctp /bin/false."}, "CVE-2026-43284": {"ef": "a", "k": ["b_uns"], "m": "Desactivar los user namespaces sin privilegios. El usuario normal deja de poder crearse el entorno con permisos de red que necesita el exploit.", "v": "sysctl user.max_user_namespaces debe devolver 0. En Debian y Ubuntu también sirve kernel.unprivileged_userns_clone en 0."}, "CVE-2025-43529": {"ef": "a", "k": ["b_lock"], "m": "Modo de aislamiento en perfiles de alto riesgo. Desactiva el JIT de JavaScript y otras partes de WebKit que usan estos exploits.", "v": "En el iPhone, Ajustes, Privacidad y seguridad, Modo de aislamiento debe aparecer activado. En flotas, compruébalo en el MDM."}, "CVE-2025-14174": {"ef": "a", "k": ["b_lock"], "m": "Modo de aislamiento en perfiles de alto riesgo. Desactiva tecnologías web complejas que usan estos exploits.", "v": "En el iPhone, Ajustes, Privacidad y seguridad, Modo de aislamiento debe aparecer activado. En flotas, compruébalo en el MDM."}, "CVE-2026-20643": {"ef": "n", "k": [], "m": "No hay medida de bastionado que lo corte. Protege mantener activadas las mejoras de seguridad en segundo plano.", "v": "En el iPhone, Ajustes, Privacidad y seguridad, Mejoras de seguridad en segundo plano debe estar activado."}, "CVE-2024-23222": {"ef": "p", "k": ["b_lock"], "m": "El Modo de aislamiento reduce la superficie de WebKit, pero los dispositivos sin soporte de Apple deben retirarse.", "v": "En el iPhone, Ajustes, Privacidad y seguridad, Modo de aislamiento debe aparecer activado. En flotas, compruébalo en el MDM."}, "CVE-2026-64732": {"ef": "a", "k": ["b_pin"], "m": "Código de desbloqueo alfanumérico y Protección de dispositivo robado activada. El atacante con el móvil en la mano lo tiene mucho más difícil.", "v": "En el iPhone, Ajustes, Face ID y código, Protección de dispositivo robado debe estar activada."}, "CVE-2026-21385": {"ef": "p", "k": ["b_apk"], "m": "Bloquear la instalación de apps fuera de Google Play. El exploit suele llegar dentro de una app maliciosa, aunque Play tampoco es infalible.", "v": "En la consola MDM, la instalación desde orígenes desconocidos debe estar prohibida."}, "CVE-2026-0006": {"ef": "n", "k": [], "m": "No hay medida de bastionado que lo corte. Solo protege el parche de marzo de 2026.", "v": "En el MDM, ningún móvil debe estar por debajo del nivel de parche de marzo de 2026."}, "CVE-2026-0038": {"ef": "n", "k": [], "m": "No hay medida de bastionado realista. Solo protege el parche.", "v": "En el MDM, todos los móviles deben tener el nivel de parche 05-03-2026 o posterior."}, "CVE-2026-0047": {"ef": "p", "k": ["b_apk"], "m": "Bloquear la instalación de apps fuera de Google Play. El ataque necesita una app maliciosa ya instalada.", "v": "En la consola MDM, la instalación desde orígenes desconocidos debe estar prohibida."}, "CVE-2026-52993": {"ef": "n", "k": [], "m": "No hay medida que puedas aplicar, pero el módulo TIPC no se carga en casi ningún Android, lo que ya limita mucho el riesgo.", "v": "En el MDM, todos los móviles deben tener el parche de septiembre de 2026."}, "CVE-2008-4250": {"ef": "a", "k": ["b_smb", "b_leg"], "m": "Bloquear SMB, puertos 445 y 139, entre segmentos y aislar los sistemas sin soporte. El fallo solo se alcanza por SMB.", "v": "Desde un equipo de otro segmento, un escaneo de los puertos 445 y 139 del sistema heredado no debe responder."}, "CVE-2010-2568": {"ef": "a", "k": ["b_usb"], "m": "Bloquear el USB extraíble por política de dispositivo y desactivar la autoejecución. El ataque llegaba en memorias USB.", "v": "Conecta un USB de prueba en un equipo gestionado. Debe quedar bloqueado o en solo lectura según tu política."}, "CVE-2010-2729": {"ef": "t", "k": ["b_spool"], "m": "Desactivar el servicio de cola de impresión en los equipos que no imprimen y no compartir impresoras desde servidores.", "v": "En PowerShell, Get-Service Spooler debe mostrar Stopped y el tipo de inicio Disabled en esos equipos."}, "CVE-2010-2772": {"ef": "a", "k": ["b_leg"], "m": "Aislar la red de control industrial, sin acceso directo desde la red corporativa.", "v": "Desde un equipo de la red corporativa, la base de datos de WinCC no debe ser alcanzable."}, "CVE-2011-0609": {"ef": "a", "k": ["b_asr"], "m": "Activar la regla ASR que impide a Office crear procesos hijos y desinstalar Flash. El Excel malicioso ya no puede lanzar nada.", "v": "En PowerShell, Get-MpPreference muestra las reglas ASR activas. La de Office debe tener el valor 1, modo bloqueo."}, "CVE-2017-0144": {"ef": "t", "k": ["b_smb"], "m": "Desactivar SMBv1, que es donde está el fallo, y cerrar el 445 entre segmentos de usuarios.", "v": "En PowerShell, Get-SmbServerConfiguration | Select EnableSMB1Protocol debe devolver False."}, "CVE-2017-5638": {"ef": "p", "k": ["b_pub"], "m": "Un WAF con reglas para OGNL delante y la aplicación ejecutándose con un usuario sin privilegios. Reduce el riesgo, pero el fallo sigue ahí.", "v": "En el WAF, la regla para cabeceras Content-Type con expresiones OGNL debe estar en modo bloqueo."}, "CVE-2021-44228": {"ef": "a", "k": ["b_egr"], "m": "Bloquear la salida LDAP, RMI y DNS no necesaria desde los servidores. El ataque necesita que el servidor se conecte hacia fuera para descargar el código.", "v": "Desde un servidor, intenta conectar a un LDAP externo de prueba por los puertos 389 o 1389. La conexión debe fallar."}, "CVE-2023-34362": {"ef": "a", "k": ["b_pub"], "m": "Quitar MOVEit de Internet o dejarlo solo tras VPN.", "v": "Desde fuera de tu red, la dirección pública del servicio no debe responder o debe pedir antes el login del proxy o de la VPN."}, "CVE-2024-40766": {"ef": "a", "k": ["b_pub"], "m": "Limitar la gestión del cortafuegos a redes de confianza y exigir MFA en la SSL VPN.", "v": "Desde fuera, la interfaz de gestión no debe responder. En la consola, MFA debe ser obligatorio para todos los usuarios de SSL VPN."}, "CVE-2026-33017": {"ef": "a", "k": ["b_iaexp"], "m": "Langflow solo en local o detrás de VPN o de un proxy con autenticación. El ataque no necesita credenciales, así que lo que lo frena es que no lleguen al servidor.", "v": "Desde fuera de tu red, la dirección pública del servicio no debe responder o debe pedir antes el login del proxy o de la VPN."}, "CVE-2026-55255": {"ef": "p", "k": ["b_iasec"], "m": "Claves de API en un gestor de secretos y cuentas solo para personal de confianza. Aunque alguien ejecute un flujo ajeno, no se lleva las claves.", "v": "Revisa los flujos guardados. Ninguno debe contener claves escritas directamente."}, "CVE-2026-42271": {"ef": "a", "k": ["b_iaexp", "b_iasbx"], "m": "Bloquear en el proxy las rutas de prueba MCP y ejecutar la pasarela en un contenedor sin privilegios.", "v": "Desde fuera, una petición a /mcp-rest/test debe devolver error del proxy. El contenedor no debe correr como root."}, "CVE-2026-39987": {"ef": "a", "k": ["b_iaexp", "b_iasec"], "m": "Cuadernos solo en local o tras VPN y sin credenciales de nube permanentes en esos equipos.", "v": "Desde fuera de tu red, la dirección pública del servicio no debe responder o debe pedir antes el login del proxy o de la VPN."}, "CVE-2026-33626": {"ef": "a", "k": ["b_iaexp", "b_egr"], "m": "No exponer la API y bloquear la salida del servidor hacia rangos internos y el servicio de metadatos de la nube. En AWS, exigir IMDSv2.", "v": "Desde el servidor, una petición a 169.254.169.254 sin token debe fallar."}, "CVE-2026-7482": {"ef": "a", "k": ["b_iaexp"], "m": "Ollama escuchando solo en 127.0.0.1, o con un proxy con autenticación delante, porque no trae autenticación propia.", "v": "La variable OLLAMA_HOST no debe ser 0.0.0.0, y desde otro equipo el puerto 11434 no debe responder."}, "CVE-2026-22778": {"ef": "a", "k": ["b_iaexp"], "m": "Desactivar la entrada de vídeo si no se usa y no exponer la API sin autenticación.", "v": "Desde fuera de tu red, la dirección pública del servicio no debe responder o debe pedir antes el login del proxy o de la VPN."}, "CVE-2026-26030": {"ef": "p", "k": ["b_iasbx"], "m": "Ejecutar los agentes en un contenedor sin privilegios y sin acceso a secretos. Si la inyección de prompt llega a ejecutar código, el daño queda encerrado.", "v": "El contenedor del agente no debe correr como root ni tener montadas claves o credenciales."}, "CVE-2026-25592": {"ef": "p", "k": ["b_iasbx"], "m": "Ejecutar el agente con un usuario sin permisos de escritura fuera de su carpeta.", "v": "El usuario del agente no debe poder escribir fuera de su directorio de trabajo."}, "CVE-2026-34070": {"ef": "p", "k": ["b_iasbx"], "m": "Ejecutar la aplicación con un usuario que solo lea su propia carpeta y no construir rutas con datos externos.", "v": "El usuario de la aplicación no debe poder leer ficheros de sistema ni de otras aplicaciones."}, "CVE-2026-123158": {"ef": "t", "k": ["b_pub"], "m": "Desactivar la autenticación por contraseña en sshd y dejar SSH solo tras VPN. Sin contraseñas, el camino vulnerable no se ejecuta.", "v": "Un intento de acceso por contraseña debe rechazarse antes de comparar nada, y el puerto SSH no debe responder desde internet."}, "CVE-2026-119977": {"ef": "a", "k": ["b_pub"], "m": "Denegar el acceso web a la carpeta de actualizaciones de WordPress. El instalador temporal deja de ser alcanzable.", "v": "Una petición a esa carpeta debe devolver acceso prohibido antes de lanzar cualquier actualización."}, "CVE-2026-104935": {"ef": "p", "k": ["b_egr"], "m": "Enviar los registros del equipo a un sistema externo y limitar lo que el VPN puede alcanzar en la red interna. No evita la entrada, pero conserva la evidencia y frena el siguiente paso.", "v": "Los registros deben llegar al sistema externo en tiempo real y el VPN no debe poder consultar secretos de dominio que no necesita."}};
const BLABEL={},BSHORT={},BPLAT={}; BASTK.forEach(g=>g.items.forEach(([k,l,sh])=>{BLABEL[k]=l;BSHORT[k]=sh;BPLAT[k]=g.p;}));
const BEF={t:["Elimina el fallo","var(--ok)"],a:["Corta el camino principal","var(--ph1)"],p:["Solo reduce el riesgo","var(--alta)"],n:["Sin bastionado eficaz","var(--soft)"]};
function bastOf(c){
  const b=BASTCVE[c.id]||c.bastion; if(!b||!b.m) return null;
  return {ef:BEF[b.ef]?b.ef:'p',k:(Array.isArray(b.k)?b.k:[]).filter(k=>BLABEL[k]),m:String(b.m),v:String(b.v||'')};
}
function bastBlock(c){
  const b=bastOf(c);
  if(!b) return `<div class="sect ph" style="--pc:var(--ok)"><h4><i>B</i> Bastionado<small>¿Qué lo corta de raíz?</small></h4><p class="basthint" style="margin:0">Esta ficha no tiene todavía una medida de bastionado. Mira el bloque Si no puedes parchear.</p></div>`;
  const x=ctxOf(perfilAct); const [el,ec]=BEF[b.ef];
  const ks=b.k.map(k=>{const on=!!x[k];return `<button type="button" class="bastk" data-bmark="${k}" aria-pressed="${on}"><i>${on?'&#10003;':'+'}</i>${esc(BLABEL[k])}</button>`;}).join('');
  const hint=b.k.length?(ctxOn?(b.ef==='t'||b.ef==='a'?'Pulsa una medida si la tienes aplicada y la prioridad de tu entorno lo tendrá en cuenta.':'Puedes marcarla, pero como solo reduce el riesgo no cambia la prioridad.'):'Puedes marcar la medida ya. Contará en la prioridad cuando actives Aplicar mi contexto.'):'';
  return `<div class="sect ph bast" style="--pc:var(--ok)"><h4><i>B</i> Bastionado<small>¿Qué lo corta de raíz?</small></h4>
    <span class="bastef" style="--bc:${ec}">${el}</span>
    <dl class="kv"><dt>Medida</dt><dd>${esc(b.m)}</dd>${b.v?`<dt>Cómo comprobarlo</dt><dd>${esc(b.v)}</dd>`:''}</dl>
    ${ks?`<div class="bastks">${ks}</div><p class="basthint">${hint}</p>`:''}</div>`;
}

/* ---------- contexto de priorización ---------- */
const CTX_DEF={exp:"interna",crit:"media",datos:false,edr:false,mfa:false,seg:false};
let perfiles=[{id:"p0",nombre:"General",...CTX_DEF}], perfilAct="p0";
try{const v=JSON.parse(lsGet("cve:perfiles")||"null"); if(Array.isArray(v)&&v.length) perfiles=v;}catch(e){}
try{const v=lsGet("cve:perfilAct"); if(v&&perfiles.some(p=>p.id===v)) perfilAct=v;}catch(e){}
function ctxOf(id){return perfiles.find(p=>p.id===id)||perfiles[0];}
let ctxOn=false; try{ctxOn=lsGet("cve:ctxOn")==="1";}catch(e){}
function savePerfiles(){lsSet("cve:perfiles",JSON.stringify(perfiles));lsSet("cve:perfilAct",perfilAct);}
function yJoin(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" y "+a[a.length-1];}
function ajusteCtx(c,p,x){
  x=x||CTX_DEF;
  const t=(c.tipo||"")+" "+(c.deque||"");
  const remoto=c.av==="Red"||/RCE|remota|zero-click/i.test(c.tipo||"");
  const local=c.av==="Local"||/EoP|privilegios/i.test(c.tipo||"");
  const ups=[],downs=[];
  if(x.exp==="internet"&&remoto) ups.push("está expuesto a Internet y se explota a distancia");
  if(x.exp==="aislado") downs.push("el activo está aislado y el atacante no llega con facilidad");
  if(x.crit==="alta"&&x.datos) ups.push("el activo es crítico y maneja datos regulados");
  else if(x.crit==="alta") ups.push("el activo es crítico para el negocio");
  else if(x.datos) ups.push("maneja datos regulados (RGPD, ENS, NIS2 o DORA)");
  if(x.crit==="baja"&&!x.datos) downs.push("el activo es poco crítico");
  const ctl=[]; if(x.edr&&local) ctl.push("EDR"); if(x.seg&&remoto) ctl.push("segmentación"); if(x.mfa&&/autenticaci|credencial|bypass|suplant|contraseñ/i.test(t)) ctl.push("MFA");
  if(ctl.length) downs.push("tienes "+ctl.join(" y ")+", que frena este tipo de ataque");
  const bi=(typeof bastOf==='function')?bastOf(c):null;
  if(bi&&(bi.ef==='t'||bi.ef==='a')){const hit=bi.k.filter(k=>x[k]); if(hit.length) downs.push("tienes bastionado ("+yJoin(hit.map(k=>BSHORT[k]))+"), que "+(bi.ef==='t'?"elimina el fallo":"corta el camino principal del ataque"));}
  const net=Math.max(-2,Math.min(2,Math.min(ups.length,2)-downs.length));
  let pn=Math.max(1,Math.min(3,p-net)); let suelo=false;
  if((c.kev||c.explotado)&&pn>2){pn=2;suelo=true;}
  let m;
  if(pn<p) m=`Sube a P${pn} porque ${yJoin(ups)}.`;
  else if(pn>p) m=`Baja a P${pn} porque ${yJoin(downs)}.`;
  else if(ups.length||downs.length) m=`Se mantiene en P${p}. ${ups.length?"Lo agrava que "+yJoin(ups)+". ":""}${downs.length?"Lo compensa que "+yJoin(downs)+".":""}`;
  else m="Tu contexto no cambia la prioridad.";
  if(suelo) m+=" Se queda como mínimo en P2 porque se está explotando.";
  return {p:pn,m};
}
function ctxFrases(x){
  const r=[];
  r.push({internet:"El activo está expuesto a Internet",interna:"El activo está en la red interna",aislado:"El activo está aislado"}[x.exp]);
  r.push({alta:"Es crítico para el negocio",media:"Tiene una importancia media para el negocio",baja:"Es poco crítico para el negocio"}[x.crit]);
  r.push(x.datos?"Maneja datos regulados":"No maneja datos regulados");
  const ct=[x.edr&&"EDR",x.mfa&&"MFA",x.seg&&"segmentación de red"].filter(Boolean);
  r.push(ct.length?"Hay "+yJoin(ct)+(ct.length>1?" desplegados":" desplegado"):"No hay controles adicionales desplegados");
  const bk=Object.keys(BLABEL).filter(k=>x[k]); if(bk.length) r.push("Tiene bastionado "+yJoin(bk.map(k=>BSHORT[k])));
  return r;
}
function efectiva(c,E){
  E=E||env; const pasos=[]; const notas=[];
  const base=reglaBase(c); let p=base.p;
  pasos.push({t:"Regla base. "+base.t,d:base.d,r:p});
  if(Number(c.prio)!==base.p && c.prio){
    p=Number(c.prio);
    pasos.push({t:"Ajuste del analista",d:c.razon||"",r:p});
  }
  const pk=PLATKEY[c.plat];
  const useCtx=!!(E.ctx||ctxOn);
  if(pk&&useCtx){
    if(!E[pk]){pasos.push({t:"¿Tienes la plataforma?",d:`No. "${LABEL[pk]}" está desmarcado, así que este CVE no te afecta.`,r:null});return {p:null,pasos,notas:["No tienes esta plataforma."],ctxLine:"No tienes esta plataforma, así que no te aplica."};}
    pasos.push({t:"¿Tienes la plataforma?",d:`Sí, "${LABEL[pk]}".`,r:p});
  }
  const e=getEpss(c);
  if(e){
    const pc=(e.epss*100).toFixed(e.epss<0.01?2:1);
    if(p===3 && e.epss>=0.1){p=2;notas.push("Sube a P2 por EPSS alto.");pasos.push({t:"EPSS",d:`${pc} % de probabilidad de explotación en 30 días, por encima del 10 %. Sube a P2.`,r:p});}
    else pasos.push({t:"EPSS",d:`${pc} % de probabilidad de explotación en 30 días. No cambia la prioridad, pero sirve para desempatar.`,r:p});
  } else pasos.push({t:"EPSS",d:"Sin consultar. Pulsa Actualizar EPSS para tenerlo en cuenta.",r:p});
  if(!useCtx) return {p,pasos,notas,ctxLine:""};
  const x=E.ctx||ctxOf(perfilAct);
  const a=ajusteCtx(c,p,x); p=a.p;
  pasos.push({t:"Tu contexto",d:a.m,r:p});
  return {p,pasos,notas,ctxLine:a.m};
}

/* ---------- filtros ---------- */
function matches(c){
  const ef=efectiva(c);
  if(fPlat!=='all' && c.plat!==fPlat) return false;
  if(fFlags.has('mine') && ef.p===null) return false;
  if(fFlags.has('expl') && !c.explotado) return false;
  if(fFlags.has('kev') && !c.kev) return false;
  if(fFlags.has('prio1') && ef.p!==1) return false;
  if(fFlags.has('poc') && c.poc!=='publico') return false;
  if(fFlags.has('crit') && Number(c.cvss)<9.0) return false;
  if(fQ){const h=(c.id+' '+c.nombre+' '+c.comp+' '+c.tipo+' '+c.cwe+' '+c.attack+' '+(c.capec||'')).toLowerCase(); if(!h.includes(fQ)) return false;}
  return true;
}

/* ---------- piezas de la ficha ---------- */
function epssBlock(c){
  const e=getEpss(c); const pct=e?(e.epss*100):0;
  const val=e?(pct<1?pct.toFixed(2):pct.toFixed(1))+' %':'—';
  const sub=e?`percentil ${Math.round(e.pct*100)} · dato de FIRST del ${esc(fmtF(e.date))}`:'Sin consultar todavía';
  return `<div class="epssrow"><span class="epssval">${val}</span>
    <div class="meter"><div class="bar"><i style="width:${Math.min(100,pct).toFixed(1)}%"></i></div><small>${sub}</small></div>
    <button class="btn" data-epssbtn="${esc(c.id)}">&#8635; Actualizar EPSS</button><p class="epssmsg" hidden></p></div>`;
}
function chain(c){
  const cweN=(String(c.cwe||'').match(/CWE-(\d+)/)||[])[1];
  const capN=(String(c.capec||'').match(/CAPEC-(\d+)/)||[])[1];
  const tN=String(c.attack||'').match(/T\d{4}(\.\d{3})?/); const tId=tN?tN[0]:'';
  const node=(lab,code,desc,href)=>{const inner=`<span>${lab}</span><b>${esc(code)}</b>${desc?`<em>${esc(desc)}</em>`:''}`;return href?`<a class="link" href="${href}" target="_blank" rel="noopener">${inner}</a>`:`<div class="link">${inner}</div>`;};
  const cweDesc=String(c.cwe||'').replace(/^CWE-\d+\s*[—-]?\s*/,'');
  const capDesc=String(c.capec||'').replace(/^CAPEC-\d+\s*/,'');
  const d3=(c.d3f||[]).map(s=>{const m=String(s).match(/^(D3-[A-Z]+)\s*(.*)$/);return m?node('D3FEND',m[1],m[2],'https://d3fend.mitre.org/'):node('D3FEND',s,'','https://d3fend.mitre.org/');});
  const parts=[node('CVE',c.id,'',`https://nvd.nist.gov/vuln/detail/${encodeURIComponent(c.id)}`),
    node('CWE',cweN?'CWE-'+cweN:'Sin CWE',cweN?cweDesc:String(c.cwe||''),cweN?`https://cwe.mitre.org/data/definitions/${cweN}.html`:''),
    node('CAPEC',capN?'CAPEC-'+capN:'Sin CAPEC',capN?capDesc:'No determinado',capN?`https://capec.mitre.org/data/definitions/${capN}.html`:''),
    node('ATT&CK',tId||'—','',tId?`https://attack.mitre.org/techniques/${tId.replace('.','/')}/`:'')];
  return `<div class="chain">${parts.join('<span class="arrow">&rarr;</span>')}${d3.length?'<span class="arrow">&rarr;</span>'+d3.join(''):''}</div>
  ${window.__puentes?window.__puentes.forCve(c.id,(tId?[tId]:[]).concat((c.d3f||[]).map(s=>(String(s).match(/^D3-[A-Z]+/)||[''])[0]).filter(Boolean))):''}`;
}
function traceHtml(ef,c,open){
  const res=r=>r===null?'<span class="res na">No aplica</span>':`<span class="res r${r}">P${r}</span>`;
  const x=(c.explotado||c.kev)?'sí':'no', e=getEpss(c);
  const tie=`<li><div><b>Desempate dentro de P${ef.p??'—'}</b><span>Explotación activa ${x}. EPSS ${e?(e.epss*100).toFixed(e.epss<0.01?2:1)+' %':'sin consultar'}. CVSS ${Number(c.cvss).toFixed(1)}.</span></div><span></span></li>`;
  return `<details class="trace"${open?' open':''}><summary>Por qué esta prioridad, paso a paso</summary><ol>
    ${ef.pasos.map(s=>`<li><div><b>${esc(s.t)}</b><span>${esc(s.d)}</span></div>${res(s.r)}</li>`).join('')}
    ${ef.p!==null?tie:''}</ol></details>`;
}
function phase(n,v,t,q,inner){return `<div class="sect ph" style="--pc:var(--${v})"><h4><i>${n}</i> ${t}<small>${q}</small></h4>${inner}</div>`;}

function card(raw,kind){
  kind=kind||'cat';
  const c=full(raw); const col=PLATC[c.plat]||'var(--ink)'; const ef=efectiva(c); const pe=ef.p===null?3:ef.p;
  const tags=[];
  if(c.cveorg) tags.push(`<span class="tag ver">CVE.ORG</span>`);
  if(c.verificado) tags.push(`<span class="tag ver">DATOS NVD</span>`);
  else if(c.origen) tags.push(`<span class="tag unver">SIN VERIFICAR</span>`);
  tags.push(`<span class="tag plat" style="--c:${col}">${PLATN[c.plat]||'?'}</span>`);
  tags.push(`<span class="tag prio">P${esc(c.prio)}</span>`);
  if(ef.p===null) tags.push(`<span class="tag envna">No te aplica</span>`);
  else if(ef.p!==Number(c.prio)) tags.push(`<span class="tag env">Tu entorno P${ef.p}</span>`);
  if(c.explotado) tags.push(`<span class="tag expl">Explotándose</span>`);
  if(c.kev) tags.push(`<span class="tag kev">KEV</span>`);
  const pch=(c.parche||'si'); if(pch!=='si') tags.push(`<span class="tag nopatch">${pch==='no'?'SIN PARCHE':'PARCHE PARCIAL'}</span>`);
  tags.push(`<span class="tag cvss">CVSS 3 · ${Number(c.cvss).toFixed(1)}</span>`);
  {const q=v4Of(c); if(q&&q.t!=null) tags.push(`<span class="tag cvss4" title="CVSS 4.0 con amenaza (BT)">CVSS 4 · ${q.t.toFixed(1)}</span>`);}
  const e=getEpss(c); if(e) tags.push(`<span class="tag epss">EPSS ${(e.epss*100).toFixed(e.epss<0.01?2:1)} %</span>`);
  const dl=(rows)=>`<dl class="kv">${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;
  let acts='';
  if(kind==='cat') acts=`<div class="rowacts"><button class="btn askbtn" data-ask="${esc(c.id)}">&#10022; Explícamelo más a fondo</button><button class="btn ghost" data-cvo="${esc(c.id)}">${cveOrgCache[c.id]?'Actualizar desde CVE.org':'Comprobar en CVE.org'}</button>${c.origen?`<span data-delwrap="${esc(c.id)}"><button class="btn ghost" data-del="${esc(c.id)}">Quitar del libro</button></span>`:''}</div><div class="answer" hidden></div><div class="cvobox" data-cvobox="${esc(c.id)}">${cveOrgHtml(cveOrgCache[c.id],c)}</div>`;
  if(kind==='draft') acts=`<div class="draftacts"><button class="btn solid" id="saveDraft">Guardar en el libro</button><button class="btn ghost" id="dropDraft">Descartar</button><span class="epssmsg" id="draftMsg" hidden></span></div>`;
  return `
  <details class="cve${ef.p===null?' na':''}" style="--c:${col}" data-id="${esc(c.id)}"${kind==='draft'?' open':''}>
    <summary><span class="chev">&rsaquo;</span>
      <div class="row1"><span class="cid">${esc(c.id)}</span>${tags.join('')}</div>
      <p class="cname">${esc(c.nombre)}</p>
      <p class="cmeta">${esc(c.comp)} &middot; ${esc(c.tipo)}${c.fecha?' &middot; '+esc(fmtF(c.fecha)):''}</p>
    </summary>
    <div class="body">
      ${c.origen&&!c.verificado?`<div class="verbox"><b>Datos sin verificar.</b> Esta ficha no pudo contrastarse con NVD. Comprueba explotación y KEV antes de decidir.</div>`:''}
      ${c.motivo?`<div class="verbox" style="border-color:var(--ph1);background:color-mix(in srgb,var(--ph1) 8%,transparent)"><b style="color:var(--ph1)">Por qué se propuso.</b> ${esc(c.motivo)}</div>`:''}
      <div class="sect"><h4>Ficha</h4>${dl([["Producto afectado",esc(c.producto)],["Versiones afectadas",esc(c.afectado)],["¿Existe parche?",`<b style="color:${PATCHC[pch]}">${PATCHL[pch]}</b>`],["Corregido en",esc(c.corregido)],["De qué va",esc(c.deque)],["Cómo se explota",esc(c.explota)],["Cómo lo evito",esc(c.evito)],["Estado actual",esc(c.estado)]])}</div>
      ${phase(1,'ph1','Exposición','¿Me pueden atacar?',`<div class="facts"><div><span>Vector</span><b>${esc(c.av||'—')}</b></div><div><span>Privilegios previos</span><b>${esc(c.pr||'—')}</b></div><div><span>Interacción</span><b>${esc(c.ui||'—')}</b></div><div><span>Expuesto a Internet</span><b>${esc(c.inet||'—')}</b></div></div>`)}
      ${phase(3,'ph3','Priorización','¿Cuánta prisa hay?',dl([["Severidad",`<b style="color:${SEVC[c.sev]||'var(--ink)'}">${esc(c.sev)}</b> &middot; CVSS ${Number(c.cvss).toFixed(1)}${c.cvssVec?` <span class="vec">${esc(c.cvssVec)}</span>`:''}${c.cvssFuente==='first'?'<br><small class="calc">Calculado con la especificación CVSS v3.1 de FIRST, sin dato oficial de NVD todavía.</small>':''}${(()=>{const q=v4Of(c);return q?`<br><b>CVSS 4.0</b> ${q.b.toFixed(1)} base &middot; <b>${q.t.toFixed(1)}</b> con amenaza (E:${q.E}, ${E4L[q.E]}) <span class="vec">${esc(c.cvss4Vec)}/E:${q.E}</span>`:'';})()}`],["KEV",`${c.kev?'Sí, en el catálogo de CISA':'No'}${c.explotado?' &middot; explotación activa confirmada':''}`],["SSVC",c.ssvc?`<span class="ssvc ${esc(c.ssvc)}">${esc(c.ssvc)}</span> ${esc(SSVCN[c.ssvc]||'')}`:'—']])+epssBlock(c))}
      ${phase(4,'ph4','Validación','¿Funcionaría de verdad?',dl([["Exploit o PoC",esc(POCN[c.poc]||c.poc||'—')],["Cómo comprobarlo",labInline(c.valida||'—')],["Emulación",labInline(c.emula||'—')]])+labBlock(c))}
      ${phase(5,'ph5','Movilización','¿Quién y cuándo?',dl([["Plazo (SLA)",ef.p===null?'No aplica en tu entorno':esc(SLA[pe])],["Responsable",esc(c.resp||'—')],["Si no puedes parchear",esc(c.compensa||'—')]]))}
      ${bastBlock(c)}
      <div class="sect"><h4>Cadena MITRE</h4>${chain(c)}</div>
      <div class="priobox" style="--c:${PRIOC[pe]}"><b>Prioridad ${esc(c.prio)}${ef.p!==null&&ef.p!==Number(c.prio)?' &rarr; P'+ef.p+' en tu entorno':''}${ef.p===null?' &middot; no te aplica':''}.</b> ${esc(c.razon)}</div>
      ${c.explotado && c.facilidad ? `<div class="factbox" style="--fc:${FACC[c.facilidad]||'var(--soft)'}"><span class="lab">${esc(c.facilidad)}</span><b>Facilidad de explotaci&oacute;n.</b> ${esc(c.facilidad_txt)}</div>` : ''}
      ${ctxOn&&ef.ctxLine?`<p class="ctxline"><b>Tu contexto${perfiles.length>1?' ('+esc(ctxOf(perfilAct).nombre)+')':''}.</b> ${esc(ef.ctxLine||'')}</p>`:''}
      ${acts}
    </div>
  </details>`;
}

/* ---------- render del libro ---------- */
function renderEnv(){
  document.getElementById('envGroups').innerHTML=ENV.map(g=>`<div class="envgrp"><h3>${esc(g.g)}</h3><div class="envopts">
    ${g.items.map(([k,l])=>`<label for="env-${k}"><input type="checkbox" id="env-${k}" data-env="${k}"${env[k]?' checked':''}>${esc(l)}</label>`).join('')}</div></div>`).join('');
}
/* Facilidad de explotación, de más fácil a más difícil. Sin dato cuenta como el nivel intermedio */
const FACR={'Al alcance de muchos':0,'Requiere destreza':1,'Solo actores avanzados':2};
function facRank(f){return f in FACR?FACR[f]:1;}
function sortKey(a,b){
  const ea=efectiva(a).p??9, eb=efectiva(b).p??9;
  const xa=(a.explotado||a.kev)?1:0, xb=(b.explotado||b.kev)?1:0;
  const pa=getEpss(a)?getEpss(a).epss:-1, pb=getEpss(b)?getEpss(b).epss:-1;
  /* Explotados sin EPSS todavía (recién publicados), arriba y del más nuevo al más antiguo */
  if(xa&&xb){const na=pa<0?1:0, nb=pb<0?1:0;
    if(ea===eb && na!==nb) return nb-na;
    if(ea===eb && na&&nb){const fa=String(a.fecha||''), fb=String(b.fecha||''); if(fa!==fb) return fb<fa?-1:1;}
    /* después, lo que está al alcance de muchos antes que lo que requiere destreza o grandes medios */
    if(ea===eb){const fr=facRank(a.facilidad)-facRank(b.facilidad); if(fr) return fr;}}
  return ea-eb || xb-xa || pb-pa || Number(b.cvss)-Number(a.cvss);
}
function keepOpen(box,fn){const ids=new Set([...box.querySelectorAll('details.cve[open]')].map(d=>d.dataset.id));const tr=new Set([...box.querySelectorAll('details.cve')].filter(d=>d.querySelector('.trace[open]')).map(d=>d.dataset.id));fn();ids.forEach(id=>{const d=box.querySelector(`details.cve[data-id="${CSS.escape(id)}"]`);if(d)d.open=true;});tr.forEach(id=>{const t=box.querySelector(`details.cve[data-id="${CSS.escape(id)}"] .trace`);if(t)t.open=true;});}
function render(){
  const all=allCves(); const out=all.filter(matches).sort(sortKey);
  const list=document.getElementById('list');
  keepOpen(list,()=>{list.innerHTML=out.map(c=>card(c,'cat')).join('');});
  const n=out.length,t=all.length, mine=all.filter(c=>c.origen).length;
  document.getElementById('count').textContent=(n===t?`${t} CVEs en el libro`:`${n} de ${t} CVEs`)+(mine?`, ${mine} añadidos por ti o por la revisión semanal`:'')+'. Ordenados por prioridad en tu entorno.';
  const cnt={1:0,2:0,3:0,na:0}; all.forEach(c=>{const p=efectiva(c).p; if(p===null) cnt.na++; else cnt[p]++;});
  nP1.textContent=cnt[1]; nP2.textContent=cnt[2]; nP3.textContent=cnt[3]; nNA.textContent=cnt.na;
  document.getElementById('envHint').textContent=ctxOn?`Activado · perfil ${ctxOf(perfilAct).nombre}`:'Desactivado · se usa la priorización base';
  const m=fQ.toUpperCase().match(CVE_RE), an=document.getElementById('analyze');
  if(m && !has(m[0]) && !(draft&&draft.id===m[0].toUpperCase())){
    const id=m[0].toUpperCase(); document.getElementById('anTitle').textContent=`${id} no está en el libro`;
    const b=document.getElementById('anBtn'); b.dataset.id=id; b.disabled=false; b.innerHTML=mcp?'&#10022; Analizar con datos reales':'&#10022; Analizar solo con IA';
    an.hidden=false;
  } else if(!anBusy) an.hidden=true;
  document.getElementById('empty').hidden=out.length>0||!an.hidden;
}
function renderDraft(){
  const box=document.getElementById('draftList');
  box.innerHTML=draft?card(draft,'draft'):''; document.getElementById('draftBar').hidden=!draft;
}
function renderInbox(){
  const pend=props.filter(p=>p.estado==='pendiente' && !has(p.id));
  const box=document.getElementById('inbox'), tn=document.getElementById('tabN');
  box.hidden=pend.length===0; tn.hidden=pend.length===0; tn.textContent=pend.length;
  document.getElementById('inboxT').textContent=`${pend.length} propuesta${pend.length>1?'s':''} de la revisión semanal`;
  document.getElementById('inboxList').innerHTML=pend.map(p=>{const c=full(p);return `<div class="prop">
    <div><span class="cid">${esc(c.id)}</span> <span class="tag prio">P${esc(c.prio)}</span>${c.kev?' <span class="tag kev">KEV</span>':''} <span class="tag cvss">CVSS 3 · ${Number(c.cvss).toFixed(1)}</span>
      <p><b style="color:var(--ink)">${esc(c.nombre)}</b>. ${esc(c.motivo||'')}</p></div>
    <div class="acts"><button class="btn" data-preview="${esc(c.id)}">Ver ficha</button><button class="btn solid" data-accept="${esc(c.id)}">Añadir</button><button class="btn ghost" data-reject="${esc(c.id)}">Descartar</button></div></div>`;}).join('');
}
function renderAll(){render();renderDraft();renderInbox();if(typeof przDone!=='undefined'&&przDone)przRun(false);}

/* ---------- capacidades ---------- */
let sampleFn=null, mcp=null, db=null, browserTab=null, anBusy=false;
if(window.claude && typeof window.claude.use==="function"){
  window.claude.use("sample").then(s=>{sampleFn=s||null;}).catch(()=>{});
  window.claude.use("mcp").then(m=>{mcp=m||null;render();}).catch(()=>{});
  window.claude.use("db").then(d=>{
    db=d||null; if(!db) return;
    db.collection("cves").onSnapshot(s=>{userCves=s.docs.map(d=>d.data()).filter(x=>x&&x.id);renderAll();if(curTab==='practica'&&!curCase)newCase();},()=>{});
    db.collection("propuestas").onSnapshot(s=>{props=s.docs.map(d=>d.data()).filter(x=>x&&x.id);renderInbox();},()=>{});
    /* EPSS guardado por la revisión semanal, para que se vea también en móvil y web */
    db.collection("epss").onSnapshot(s=>{let ch=false;s.docs.forEach(d=>{const v=d.data();if(!v||typeof v.epss!=="number")return;const k=d.id,cur=epssCache[k];if(!cur||String(v.date||"")>String(cur.date||"")){epssCache[k]={epss:v.epss,pct:v.pct||0,date:v.date||""};ch=true;}});if(ch){lsSet("cve:epss",JSON.stringify(epssCache));renderAll();}},()=>{});
  }).catch(()=>{});
}
const BR="host:claude_browser";
function txt(res){if(!res) return '';if(typeof res.payload==='string') return res.payload;const t=(res.content||[]).filter(b=>b&&b.type==='text').map(b=>b.text).join('\n');return t||JSON.stringify(res.payload||'');}
/* reutiliza siempre la misma pestaña, guardada entre visitas, para no volver a abrir el navegador a la vista en cada búsqueda */
const BR_KEY="cve:brTab";
function brTabId(t){const m=String(t||'').match(/tabId["'\s:=]*["']?([A-Za-z0-9_\-.]+)/);return m?m[1]:null;}
async function browserGet(url,max){
  if(!browserTab){try{browserTab=localStorage.getItem(BR_KEY)||null;}catch(_){}}
  let opened=false;
  if(browserTab){try{const t=txt(await mcp.callTool(BR,"navigate",{url,tabId:browserTab},{cache:false}));if(/allowed|request_access/i.test(t)) throw {code:"site_blocked",host:new URL(url).host};if(/no tab|not found|invalid tab|isn't open/i.test(t)) throw {code:"tab"};opened=true;}catch(e){if(e&&e.code==="site_blocked") throw e;browserTab=null;}}
  if(!opened){const t=txt(await mcp.callTool(BR,"preview_start",{url},{cache:false}));if(/allowed|request_access/i.test(t)) throw {code:"site_blocked",host:new URL(url).host};browserTab=brTabId(t);}
  try{if(browserTab) localStorage.setItem(BR_KEY,browserTab);}catch(_){}
  const page=txt(await mcp.callTool(BR,"get_page_text",browserTab?{tabId:browserTab,max_chars:max||4000}:{max_chars:max||4000},{cache:false}));
  if(/hasn't allowed|request_access/i.test(page) && !/[{]"/.test(page)) throw {code:"site_blocked",host:new URL(url).host};
  return page;
}
async function fetchEpss(id){
  const page=await browserGet(`https://api.first.org/data/v1/epss?cve=${encodeURIComponent(id)}`,3000);
  const ep=page.match(/"epss"\s*:\s*"([\d.]+)"/), pc=page.match(/"percentile"\s*:\s*"([\d.]+)"/), dt=page.match(/"date"\s*:\s*"([\d-]+)"/);
  if(!ep){ if(/"total"\s*:\s*0/.test(page)) throw {code:"no_data"}; throw {code:"parse"}; }
  return {epss:parseFloat(ep[1]),pct:pc?parseFloat(pc[1]):0,date:dt?dt[1]:''};
}
function unesc(s){try{return JSON.parse('"'+s+'"')}catch(e){return s}}

/* ---------- CVE.org (registro oficial del programa CVE, formato CVE JSON 5) ---------- */
let cveOrgCache={}; try{cveOrgCache=JSON.parse(lsGet("cve:cveorg")||"{}")||{};}catch(e){}
async function fetchCveOrg(id){
  const page=await browserGet(`https://cveawg.mitre.org/api/cve/${encodeURIComponent(id)}`,80000);
  let j=null; try{j=JSON.parse(page.slice(page.indexOf('{'),page.lastIndexOf('}')+1));}catch(e){}
  if(!j){ if(/not found|CVE_RECORD_DNE/i.test(page)) throw {code:"no_cveorg"}; throw {code:"parse"}; }
  if(j.error) throw {code:"no_cveorg"};
  const meta=j.cveMetadata||{}, cna=(j.containers||{}).cna||{}, adps=(j.containers||{}).adp||[];
  const desc=((cna.descriptions||[]).find(d=>/^es/.test(d.lang))||(cna.descriptions||[]).find(d=>/^en/.test(d.lang))||{}).value||'';
  const aff=[]; (cna.affected||[]).forEach(a=>{
    const vs=(a.versions||[]).filter(v=>v.status!=='unaffected').map(v=>v.lessThan?`${v.version&&v.version!=='0'?'desde '+v.version+' ':''}hasta antes de ${v.lessThan}`:v.lessThanOrEqual?`hasta ${v.lessThanOrEqual} incluida`:v.version).filter(Boolean);
    aff.push(`${[a.vendor,a.product].filter(x=>x&&x!=='n/a').join(' ')}${vs.length?' ('+vs.slice(0,4).join(', ')+(vs.length>4?'…':'')+')':''}`);
  });
  const metr=(arr,k)=>{for(const m of (arr||[])) if(m[k]) return {score:m[k].baseScore,vec:m[k].vectorString}; return null;};
  const cwe=(()=>{for(const p of cna.problemTypes||[]) for(const d of p.descriptions||[]) if(d.cweId) return d.cweId+(d.description&&!/^CWE-\d+$/.test(d.description)?' — '+d.description.replace(/^CWE-\d+:?\s*/,''):''); return null;})();
  let ssvc=null,kevAdd=null,adp31=null;
  adps.forEach(a=>{(a.metrics||[]).forEach(m=>{const o=m.other||{};
    if(o.type==='ssvc'){const opt={};(o.content&&o.content.options||[]).forEach(x=>Object.assign(opt,x));ssvc={expl:opt.Exploitation,auto:opt.Automatable,imp:opt['Technical Impact']};}
    if(o.type==='kev'&&o.content) kevAdd=o.content.dateAdded||kevAdd;
    if(m.cvssV3_1&&!adp31) adp31={score:m.cvssV3_1.baseScore,vec:m.cvssV3_1.vectorString};});});
  return {id:meta.cveId||id,state:meta.state||'',assigner:meta.assignerShortName||'',published:(meta.datePublished||'').slice(0,10),updated:(meta.dateUpdated||'').slice(0,10),
    desc,affected:aff.slice(0,8),cwe,cna31:metr(cna.metrics,'cvssV3_1')||metr(cna.metrics,'cvssV3_0'),cna40:metr(cna.metrics,'cvssV4_0'),adp31,ssvc,kevAdd,refs:(cna.references||[]).length,consultado:new Date().toISOString().slice(0,10)};
}
const SSVCX={none:"sin explotación conocida",poc:"prueba de concepto pública",active:"explotación activa"};
function cveOrgHtml(r,c){
  if(!r) return '';
  const fila=(k,v)=>v?`<dt>${k}</dt><dd>${v}</dd>`:'';
  const cmp=(of,lib)=>of&&lib!=null&&Math.abs(Number(of)-Number(lib))>0.05?` <span class="cmpw">el libro tiene ${Number(lib).toFixed(1)}</span>`:'';
  return `<div class="cveorg"><h4>Registro oficial en CVE.org</h4><dl>
    ${fila('Estado',esc({PUBLISHED:'Publicado',REJECTED:'Rechazado',RESERVED:'Reservado'}[r.state]||r.state)+(r.assigner?' &middot; publicado por '+esc(r.assigner):'')+(r.published?' el '+fmtF(r.published):''))}
    ${fila('CVSS 3 oficial',r.cna31?`<b>${r.cna31.score}</b> del fabricante <span class="vec">${esc(r.cna31.vec)}</span>${cmp(r.cna31.score,c&&c.cvss)}`:(r.adp31?`<b>${r.adp31.score}</b> de CISA <span class="vec">${esc(r.adp31.vec)}</span>${cmp(r.adp31.score,c&&c.cvss)}`:'El fabricante no lo publica'))}
    ${fila('CVSS 4 oficial',r.cna40?`<b>${r.cna40.score}</b> <span class="vec">${esc(r.cna40.vec)}</span>`:'El fabricante no lo publica')}
    ${fila('Afectados',r.affected.length?esc(r.affected.join(' · ')):'')}
    ${fila('CWE',esc(r.cwe||''))}
    ${fila('SSVC de CISA',r.ssvc?`${esc(SSVCX[r.ssvc.expl]||r.ssvc.expl||'?')} &middot; automatizable ${r.ssvc.auto==='yes'?'sí':'no'} &middot; impacto ${r.ssvc.imp==='total'?'total':'parcial'}`:'')}
    ${fila('KEV',r.kevAdd?'En KEV desde '+fmtF(r.kevAdd):'')}
  </dl><p class="cvesrc">Consultado el ${fmtF(r.consultado)} &middot; <a href="https://www.cve.org/CVERecord?id=${encodeURIComponent(r.id)}" target="_blank" rel="noopener">ver en CVE.org</a></p></div>`;
}
async function fetchNvd(id){
  const page=await browserGet(`https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=${encodeURIComponent(id)}`,60000);
  if(/"totalResults"\s*:\s*0/.test(page)) throw {code:"no_nvd"};
  if(!/"vulnerabilities"/.test(page)) throw {code:"parse"};
  const g=(re)=>{const m=page.match(re);return m?m[1]:null;};
  const descEs=g(/"lang":"es","value":"((?:[^"\\]|\\.)*)"/), descEn=g(/"lang":"en","value":"((?:[^"\\]|\\.)*)"/);
  let seg=page; for(const k of ["cvssMetricV31","cvssMetricV40","cvssMetricV30","cvssMetricV2"]){const i=page.indexOf('"'+k+'"');if(i>=0){seg=page.slice(i,i+1500);break;}}
  const score=(seg.match(/"baseScore":([\d.]+)/)||[])[1], sev=(seg.match(/"baseSeverity":"([A-Z]+)"/)||page.match(/"baseSeverity":"([A-Z]+)"/)||[])[1];
  const vec=(seg.match(/"vectorString":"([^"]+)"/)||[])[1]||'';
  const cpe=page.match(/cpe:2\.3:[aoh]:([^:]+):([^:]+):/);
  const v=k=>(vec.match(new RegExp('(?:^|/)'+k+':([A-Z])'))||[])[1];
  const AV={N:"Red",A:"Adyacente",L:"Local",P:"Físico"}, PR={N:"Ninguna",L:"Baja",H:"Alta"}, UI={N:"Ninguna",R:"Requerida",P:"Pasiva",A:"Activa"};
  const SEV={CRITICAL:"Crítica",HIGH:"Alta",MEDIUM:"Media",LOW:"Baja"};
  return {desc:unesc(descEs||descEn||''),cvss:score?parseFloat(score):null,sev:SEV[sev]||null,vector:vec,
    av:AV[v('AV')]||null,pr:PR[v('PR')]||null,ui:UI[v('UI')]||null,
    cwe:g(/"value":"(CWE-\d+)"/),kevAdd:g(/"cisaExploitAdd":"([\d-]+)"/),kevDue:g(/"cisaActionDue":"([\d-]+)"/),kevName:g(/"cisaVulnerabilityName":"((?:[^"\\]|\\.)*)"/),
    published:(g(/"published":"([\d-]+)T/)||''),vendor:cpe?cpe[1]:null,product:cpe?cpe[2]:null};
}
function brError(e,id){
  const first=`<a href="https://api.first.org/data/v1/epss?cve=${encodeURIComponent(id)}" target="_blank" rel="noopener">consultar el dato en FIRST</a>`;
  switch(e&&e.code){
    case "site_blocked": return `El navegador de Claude aún no tiene permiso para ${esc(e.host||'ese sitio')}. Permítelo cuando te lo pida (mejor "siempre") y vuelve a pulsar.`;
    case "no_data": return `FIRST aún no tiene EPSS para este CVE. Suele aparecer a los pocos días de publicarse.`;
    case "server_not_connected": { const c=allCves().find(x=>x.id===id), e=c&&getEpss(c); return (e&&e.date?`Dato de FIRST del ${esc(fmtF(e.date))}. `:"")+`Desde el móvil o la web no se puede consultar en directo. Cuando lo actualices desde la app de escritorio de Claude, el dato se guarda en el libro y lo verás también aquí. Si lo necesitas ahora puedes ${first}.`; }
    case "not_in_manifest": case "not_granted": case "capability_disabled": return `No has dado permiso al libro para usar el navegador de Claude en esta visita. Recarga para que vuelva a preguntar.`;
    case "cancelled": return `Has cancelado la consulta. Vuelve a pulsar cuando quieras.`;
    case "server_unavailable": return `El navegador de Claude no responde ahora mismo. Inténtalo de nuevo en unos segundos.`;
    default: return `No se pudo leer el dato. Puedes ${first}.`;
  }
}

/* ---------- analizador ---------- */
function prog(items){document.getElementById('anProg').innerHTML=items.map(([s,t])=>`<li class="${s}">${s==='ok'?'✓':s==='err'?'✗':s==='run'?'…':'·'} ${t}</li>`).join('');}
const FIELDS=`{"cvss4Vec" vector CVSS v4.0 base completo tipo CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N sin métrica E,"cvssVec" vector CVSS v3.1 completo tipo CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H deducido del comportamiento,"plat" uno de "windows","linux","ios","android","otro","nombre" corto en español,"comp" componente,"producto" con fabricante,"afectado" versiones o "No determinado, verificar en NVD","corregido" o "No determinado, verificar en el aviso del fabricante","parche" uno de "si","no","parcial" según si ya existe actualización que lo corrija (no inventes, si no estás seguro usa "si" cuando describas una versión corregida y "no" solo si consta que no hay parche),"tipo" (RCE, EoP, DoS...),"deque","explota","evito" (2-3 frases cada uno),"estado" frase sobre explotación y KEV,"razon" 2-3 frases justificando la prioridad frente a la criticidad,"attack" técnica ATT&CK tipo "T1068","capec" tipo "CAPEC-123 Buffer Manipulation" o "No determinado","d3f" array de 1 a 3 textos tipo "D3-SU Software Update","prio" 1|2|3,"explotado" booleano,"inet" (Sí, A veces, No),"poc" uno de "publico","privado","no","ssvc" uno de "Act","Attend","Track*","Track","valida" 1-2 frases de cómo comprobar si un equipo está expuesto,"emula" 1-2 frases de cómo validar la detección,"compensa" control si no se puede parchear,"resp" equipo responsable típico,"bastion" objeto {"m" medida de bastionado concreta que neutraliza o reduce el fallo en 1-2 frases,"v" cómo comprobar que está aplicada,"ef" uno de "t" si elimina el fallo,"a" si corta el camino principal,"p" si solo reduce el riesgo,"n" si no hay bastionado eficaz,"k" array con las claves que apliquen de esta lista ${Object.keys(BLABEL).map(k=>k+' ('+BLABEL[k]+')').join(', ')}}}`;
async function analizar(id){
  anBusy=true; const btn=document.getElementById('anBtn'); btn.disabled=true; btn.textContent="Analizando…";
  const steps=[]; let nvd=null, ep=null, cvo=null;
  const live=!!mcp;
  if(live){
    steps.push(['run','Consultando NVD']); prog(steps);
    try{nvd=await fetchNvd(id);steps[0]=['ok',`NVD${nvd.cvss?' · CVSS '+nvd.cvss:''}${nvd.kevAdd?' · en KEV desde '+fmtF(nvd.kevAdd):' · no está en KEV'}`];}
    catch(e){steps[0]=['err',e.code==='no_nvd'?'NVD no tiene este CVE todavía':'NVD no disponible. '+brError(e,id).replace(/<[^>]+>/g,'')];}
    steps.push(['run','Consultando CVE.org']); prog(steps);
    try{cvo=await fetchCveOrg(id);cveOrgCache[id]=cvo;lsSet("cve:cveorg",JSON.stringify(cveOrgCache));steps[steps.length-1]=['ok',`CVE.org · ${cvo.assigner||'CNA'}${cvo.cna31?' · CVSS 3 '+cvo.cna31.score:''}${cvo.cna40?' · CVSS 4 '+cvo.cna40.score:''}${cvo.ssvc?' · SSVC '+(SSVCX[cvo.ssvc.expl]||cvo.ssvc.expl):''}`];}
    catch(e){steps[steps.length-1]=['err',e.code==='no_cveorg'?'CVE.org no tiene este CVE':'CVE.org no disponible. '+brError(e,id).replace(/<[^>]+>/g,'')];}
    steps.push(['run','Consultando EPSS en FIRST']); prog(steps);
    try{ep=await fetchEpss(id);steps[steps.length-1]=['ok',`EPSS ${(ep.epss*100).toFixed(ep.epss<0.01?2:1)} % · percentil ${Math.round(ep.pct*100)}`];}
    catch(e){steps[steps.length-1]=['err','EPSS no disponible. '+brError(e,id).replace(/<[^>]+>/g,'')];}
  } else steps.push(['err','Sin navegador de Claude en esta vista. La ficha saldrá sin verificar.']);
  if(!sampleFn){steps.push(['err','La IA no está disponible en esta vista.']);prog(steps);anBusy=false;btn.disabled=false;btn.innerHTML='&#10022; Reintentar';return;}
  steps.push(['run','La IA redacta la ficha y razona la prioridad']); prog(steps);
  const hechos=nvd?`Datos verificados de NVD. Descripción "${nvd.desc}". CVSS ${nvd.cvss??'sin puntuar'} (${nvd.vector}). CWE ${nvd.cwe||'no indicado'}. Publicado ${fmtF(nvd.published)}. Fabricante y producto según CPE ${nvd.vendor||'?'} ${nvd.product||'?'}. ${nvd.kevAdd?`ESTÁ en KEV de CISA desde ${fmtF(nvd.kevAdd)} con fecha límite ${fmtF(nvd.kevDue)}, así que hay explotación activa confirmada.`:'NO está en KEV.'} ${ep?`EPSS ${(ep.epss*100).toFixed(2)} %, percentil ${Math.round(ep.pct*100)}.`:''}`:'No hay datos verificados, usa tu conocimiento y dilo claramente en "estado".';
  const hechosCvo=cvo?` Datos oficiales de CVE.org publicados por ${cvo.assigner}. ${cvo.desc?'Descripción del fabricante "'+cvo.desc+'".':''} ${cvo.affected.length?'Productos y versiones afectadas '+cvo.affected.join('; ')+'.':''} ${cvo.cna31?'CVSS 3 oficial '+cvo.cna31.score+'.':''} ${cvo.cna40?'CVSS 4 oficial '+cvo.cna40.score+'.':''} ${cvo.ssvc?'SSVC de CISA, explotación '+cvo.ssvc.expl+', automatizable '+cvo.ssvc.auto+'.':''} ${cvo.kevAdd?'En KEV desde '+fmtF(cvo.kevAdd)+'.':''}`:'';
  const prompt=`Eres un analista de ciberseguridad con enfoque CTEM. Redacta la ficha del ${id} para alguien que aprende, en español, sin dar por supuestos conocimientos de programación y sin usar el signo de dos puntos dentro de las frases y escribiendo las fechas como día-mes-año (dd-mm-aaaa). ${hechos}${hechosCvo}
Respeta los datos verificados, no los contradigas ni inventes versiones. Las únicas fuentes válidas son CISA KEV, NVD, CVE.org y FIRST, y si se contradicen manda este orden. No cites otras fuentes como dato. Lógica de prioridad. P1 si hay explotación activa (KEV) o perfil imparable como zero-click. P2 si es crítica o ejecución remota sin autenticación sin explotación conocida. P3 si el impacto es limitado. Responde EXCLUSIVAMENTE con un objeto JSON válido con estas claves. ${FIELDS}`;
  try{
    const o=await sampleFn.json(prompt,{modelTier:"default"})||{};
    const d={id,plat:o.plat||'otro',nombre:o.nombre||id,comp:o.comp||'',producto:o.producto||'',afectado:o.afectado||'',corregido:o.corregido||'',tipo:o.tipo||'',
      deque:o.deque||'',explota:o.explota||'',evito:o.evito||'',estado:o.estado||'',razon:o.razon||'',attack:o.attack||'',capec:o.capec||'No determinado',
      d3f:Array.isArray(o.d3f)?o.d3f.slice(0,3).map(String):[],prio:[1,2,3].includes(Number(o.prio))?Number(o.prio):3,explotado:!!o.explotado,
      inet:o.inet||'',poc:o.poc||'no',ssvc:o.ssvc||'',valida:o.valida||'',emula:o.emula||'',lab:(o.lab&&typeof o.lab==='object')?o.lab:null,compensa:o.compensa||'',resp:o.resp||'',bastion:(o.bastion&&o.bastion.m)?{m:String(o.bastion.m),v:String(o.bastion.v||''),ef:['t','a','p','n'].includes(o.bastion.ef)?o.bastion.ef:'p',k:Array.isArray(o.bastion.k)?o.bastion.k.filter(k=>typeof k==='string').slice(0,4):[]}:null,
      cvss:o.cvss!=null?Number(o.cvss):0,sev:o.sev||'',cwe:o.cwe||'No determinado',kev:false,av:o.av||'',pr:o.pr||'',ui:o.ui||'',
      origen:'usuario',verificado:false,alta:new Date().toISOString().slice(0,10)};
    if(nvd){
      d.verificado=true; if(nvd.cvss!=null) d.cvss=nvd.cvss; if(nvd.sev) d.sev=nvd.sev;
      if(nvd.av) d.av=nvd.av; if(nvd.pr) d.pr=nvd.pr; if(nvd.ui) d.ui=nvd.ui;
      if(nvd.cwe) d.cwe=nvd.cwe+(o.cwe&&/—/.test(o.cwe)?' — '+o.cwe.split('—').slice(1).join('—').trim():'');
      d.kev=!!nvd.kevAdd; if(d.kev){d.explotado=true; d.prio=1;}
      d.fecha=nvd.published;
    }
    if(nvd&&nvd.product&&!(cvo&&cvo.affected.length)) d.producto=[nvd.vendor,nvd.product].filter(Boolean).join(' ').replace(/_/g,' ');
    if(cvo){
      if(!(nvd&&nvd.cvss!=null)){const o31=cvo.cna31||cvo.adp31; if(o31&&o31.score!=null){d.cvss=Number(o31.score);d.cvssVec=o31.vec||'';d.cvssFuente='cveorg';d.sev=cvssSev(d.cvss);d.verificado=true;}}
      if(cvo.affected.length) d.afectado=cvo.affected.join(' · ');
      if(cvo.cwe&&(!nvd||!nvd.cwe)) d.cwe=cvo.cwe;
      if(cvo.ssvc){ if(cvo.ssvc.expl==='active'){d.explotado=true;} else if(cvo.ssvc.expl==='poc'&&d.poc!=='publico'){d.poc='publico';} }
      if(cvo.kevAdd){d.kev=true;d.explotado=true;d.prio=1;}
      if(!d.fecha&&cvo.published) d.fecha=cvo.published;
      d.cveorg=true;
    }
    if(!(nvd&&nvd.cvss!=null)&&d.cvssFuente!=='cveorg'){const sc=cvss31(o.cvssVec); if(sc!=null){d.cvss=sc;d.cvssVec=String(o.cvssVec);d.cvssFuente='first';d.sev=cvssSev(sc);}}
    if(cvo&&cvo.cna40&&cvss40(cvo.cna40.vec)!=null){d.cvss4Vec=String(cvo.cna40.vec).replace(/\/E:[APUX]/,'').replace(/\/(CR|IR|AR|M\w+|S|AU|R|V|RE|U):[^/]+/g,'');d.cvss4Oficial=true;d.cvss4E=d.explotado?'A':d.poc==='publico'?'P':'U';d.cvss4B=cvss40(d.cvss4Vec);d.cvss4BT=cvss40(d.cvss4Vec+'/E:'+d.cvss4E);}
    else if(o.cvss4Vec&&cvss40(o.cvss4Vec)!=null){d.cvss4Vec=String(o.cvss4Vec).replace(/\/E:[APUX]$/,'');d.cvss4E=d.explotado?'A':d.poc==='publico'?'P':'U';d.cvss4B=cvss40(d.cvss4Vec);d.cvss4BT=cvss40(d.cvss4Vec+'/E:'+d.cvss4E);}
    if(ep) d.epssData=ep;
    if(!d.sev) d.sev=d.cvss>=9?'Crítica':d.cvss>=7?'Alta':d.cvss>=4?'Media':'Baja';
    draft=d; steps[steps.length-1]=['ok','Ficha lista. Revísala y decide si la guardas.']; prog(steps);
    document.getElementById('q').value=''; fQ=''; anBusy=false; document.getElementById('analyze').hidden=true;
    renderAll(); document.getElementById('draftBar').scrollIntoView({behavior:"smooth",block:"start"});
  }catch(err){
    steps[steps.length-1]=['err',err&&err.code==='not_granted'?'Necesito tu permiso para usar la IA. Vuelve a pulsar.':'La IA no pudo redactar la ficha. Inténtalo de nuevo.']; prog(steps);
    anBusy=false; btn.disabled=false; btn.innerHTML='&#10022; Reintentar';
  }
}

/* ---------- eventos del libro ---------- */
document.getElementById('envGroups').addEventListener('change',e=>{const k=e.target.dataset.env;if(!k)return;env[k]=e.target.checked;lsSet("cve:env",JSON.stringify(env));renderCtx();renderAll();});
document.querySelectorAll('.plats button').forEach(b=>b.addEventListener('click',()=>{fPlat=b.dataset.plat;document.querySelectorAll('.plats button').forEach(x=>x.setAttribute('aria-pressed',x===b));render();}));
document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.flt,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);on?fFlags.add(f):fFlags.delete(f);render();}));
document.getElementById('q').addEventListener('input',e=>{fQ=e.target.value.trim().toLowerCase();render();});
document.getElementById('anBtn').addEventListener('click',e=>{const id=e.currentTarget.dataset.id;if(id&&!anBusy) analizar(id);});

async function saveCve(doc){
  if(!db) throw {code:"no_db"};
  const clean=JSON.parse(JSON.stringify(doc));
  await db.collection("cves").doc(clean.id).set(clean);
}

document.addEventListener('click',async e=>{
  const t=e.target;
  const eb=t.closest('[data-epssbtn]');
  if(eb){
    e.preventDefault(); const id=eb.dataset.epssbtn, msg=eb.parentElement.querySelector('.epssmsg');
    if(!mcp){msg.hidden=false;msg.innerHTML=brError({code:"server_not_connected"},id);return;}
    eb.disabled=true; eb.textContent="Consultando…"; msg.hidden=true;
    try{
      const v=await fetchEpss(id); epssCache[id]=v; lsSet("cve:epss",JSON.stringify(epssCache));
      if(db){try{await db.collection("epss").doc(id).set(v);}catch(_){}}
      if(draft&&draft.id===id) draft.epssData=v;
      const u=userCves.find(c=>c.id===id); if(u&&db){try{await db.collection("cves").doc(id).update({epssData:v});}catch(_){}}
      renderAll(); const d=document.querySelector(`details.cve[data-id="${CSS.escape(id)}"]`); if(d) d.open=true;
    }catch(err){eb.disabled=false;eb.innerHTML="&#8635; Actualizar EPSS";msg.hidden=false;msg.innerHTML=brError(err,id);}
    return;
  }
  if(t.id==='saveDraft'){
    const msg=document.getElementById('draftMsg'); t.disabled=true; t.textContent="Guardando…";
    try{await saveCve(draft); draft=null; renderAll();}
    catch(err){t.disabled=false;t.textContent="Guardar en el libro";msg.hidden=false;msg.textContent=err&&err.code==="no_db"?"El guardado solo funciona dentro de la vista del artefacto en Claude.":"No se pudo guardar. Comprueba que tienes permiso de edición e inténtalo otra vez.";}
    return;
  }
  if(t.id==='dropDraft'){draft=null;renderAll();return;}
  const cb=t.closest('[data-cvo]');
  if(cb){e.preventDefault();const id=cb.dataset.cvo;const box=document.querySelector(`[data-cvobox="${id}"]`);
    if(!mcp){box.innerHTML='<p class="cvesrc">La consulta a CVE.org solo funciona dentro de la vista del artefacto en Claude. <a href="https://www.cve.org/CVERecord?id='+encodeURIComponent(id)+'" target="_blank" rel="noopener">Ábrelo en CVE.org</a>.</p>';return;}
    cb.disabled=true;cb.textContent='Consultando CVE.org…';
    try{const r=await fetchCveOrg(id);cveOrgCache[id]=r;lsSet("cve:cveorg",JSON.stringify(cveOrgCache));box.innerHTML=cveOrgHtml(r,allCves().find(x=>x.id===id));cb.textContent='Actualizar desde CVE.org';}
    catch(err){box.innerHTML='<p class="cvesrc">'+(err&&err.code==='no_cveorg'?'CVE.org no tiene este CVE todavía.':'No se pudo consultar CVE.org. '+brError(err,id))+'</p>';cb.textContent='Reintentar CVE.org';}
    cb.disabled=false;return;}
  const del=t.closest('[data-del]');
  if(del){const id=del.dataset.del;del.parentElement.innerHTML=`<span class="confirm">¿Quitar ${esc(id)} del libro? <button class="btn solid" data-delok="${esc(id)}">Sí, quitar</button><button class="btn ghost" data-delno="${esc(id)}">Cancelar</button></span>`;return;}
  const dno=t.closest('[data-delno]'); if(dno){render();return;}
  const dok=t.closest('[data-delok]');
  if(dok){const id=dok.dataset.delok;dok.disabled=true;try{await db.collection("cves").doc(id).delete();}catch(_){dok.parentElement.textContent="No se pudo quitar. Inténtalo de nuevo.";}return;}
  const acc=t.closest('[data-accept]');
  if(acc){
    const id=acc.dataset.accept, p=props.find(x=>x.id===id); if(!p) return; acc.disabled=true; acc.textContent="Añadiendo…";
    try{const d=Object.assign({},p,{origen:'revision',alta:new Date().toISOString().slice(0,10)});delete d.estado;await saveCve(d);await db.collection("propuestas").doc(id).update({estado:'aceptada'});if(draft&&draft.id===id){draft=null;renderAll();}}
    catch(_){acc.disabled=false;acc.textContent="Añadir";}
    return;
  }
  const rej=t.closest('[data-reject]');
  if(rej){const id=rej.dataset.reject;rej.disabled=true;try{await db.collection("propuestas").doc(id).update({estado:'descartada'});}catch(_){rej.disabled=false;}return;}
  const pv=t.closest('[data-preview]');
  if(pv){const p=props.find(x=>x.id===pv.dataset.preview); if(p){draft=Object.assign({},p,{origen:'revision'}); renderDraft(); const s=document.getElementById('saveDraft'); if(s){s.textContent="Añadir al libro"; s.id="acceptDraft"; s.dataset.accept=p.id;} const dr=document.getElementById('dropDraft'); if(dr) dr.textContent="Cerrar"; document.getElementById('draftBar').scrollIntoView({behavior:"smooth",block:"start"});} return;}
  const ab=t.closest('.askbtn');
  if(ab){
    e.preventDefault(); const c=allCves().find(x=>x.id===ab.dataset.ask); if(!c) return;
    const ans=ab.closest('.body').querySelector('.answer');
    if(!sampleFn){ans.hidden=false;ans.textContent="La explicación ampliada con IA solo está disponible dentro de la vista del artefacto en Claude, con tu permiso.";ab.disabled=true;return;}
    ans.hidden=false; ans.textContent="Pensando…"; ab.disabled=true;
    const ef=efectiva(c);
    const prompt=`Eres un analista de ciberseguridad explicando a alguien que está aprendiendo CTEM, sin dar por supuesto conocimientos previos de programación. Explica el ${c.id} (${c.nombre}, ${c.comp}) paso a paso y en español. 1) qué es en términos sencillos, 2) cómo encaja en una cadena de ataque real (técnica ATT&CK ${c.attack}), 3) por qué su prioridad en este entorno es ${ef.p?'P'+ef.p:'no aplica'} aunque su CVSS sea ${c.cvss}, siguiendo este razonamiento ${ef.pasos.map(s=>s.t+' '+s.d).join(' | ')}, 4) cómo validaría un equipo si está expuesto, 5) qué haría primero para movilizar la corrección. No uses el signo de dos puntos dentro de las frases. Máximo 260 palabras. Contexto. ${c.deque} ${c.explota} ${c.estado}`;
    try{const r=await sampleFn(prompt,{modelTier:"default",onText:({text})=>{ans.textContent=text;}});ans.textContent=r.text;ab.disabled=false;ab.textContent="✦ Volver a preguntar";}
    catch(err){ans.textContent=err&&err.code==="not_granted"?"Necesito tu permiso para preguntar a la IA. Vuelve a pulsar.":(err&&err.text?err.text:"No se pudo obtener la explicación ahora. Inténtalo de nuevo en un momento.");ab.disabled=false;}
  }
});

/* ---------- práctica guiada ---------- */
const HIST=[
 {id:"CVE-2021-44228",nombre:"Log4Shell — Apache Log4j 2",plat:"otro",tipo:"Ejecución remota de código (RCE)",cvss:10.0,sev:"Crítica",kev:true,explotado:true,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Una librería de registros de Java interpretaba ciertos textos como órdenes y descargaba código de servidores externos. Bastaba con que la aplicación registrase un texto enviado por el atacante.",
  prodTxt:["Tenéis aplicaciones Java que usan Log4j 2 entre la 2.0 y la 2.14","Ninguna de vuestras aplicaciones usa Log4j 2"],
  leccion:"Una librería escondida dentro de miles de aplicaciones. Lo difícil no fue parchear, fue saber dónde estaba. Sin un inventario del software que usas (SBOM) no hay priorización posible."},
 {id:"CVE-2017-0144",nombre:"EternalBlue — SMBv1 de Windows",plat:"windows",tipo:"Ejecución remota de código (RCE)",cvss:8.1,sev:"Alta",kev:true,explotado:true,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Un fallo en el protocolo de compartición de archivos SMBv1 permitía ejecutar código en un Windows enviándole paquetes manipulados. Es el que usó el ransomware WannaCry para propagarse solo.",
  prodTxt:["Tenéis equipos Windows con SMBv1 activo","Tenéis SMBv1 desactivado en todos los equipos"],
  leccion:"Microsoft lo parcheó en marzo de 2017 y WannaCry llegó en mayo. Dos meses bastaron. Un parche publicado que no se aplica es una puerta abierta."},
 {id:"CVE-2014-0160",nombre:"Heartbleed — OpenSSL",plat:"linux",tipo:"Fuga de información",cvss:7.5,sev:"Alta",kev:true,explotado:true,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Un error en la función de latido de OpenSSL dejaba leer trozos de la memoria del servidor, donde podía haber claves privadas, contraseñas y sesiones.",
  prodTxt:["Vuestros servidores web usan OpenSSL entre la 1.0.1 y la 1.0.1f","Vuestros servidores usan otra librería TLS"],
  leccion:"No da control del servidor, pero roba sus secretos. Tras parchear había que revocar certificados y cambiar contraseñas. Corregir no siempre es solo actualizar."},
 {id:"CVE-2021-34527",nombre:"PrintNightmare — Cola de impresión de Windows",plat:"windows",tipo:"Ejecución remota de código (RCE) y elevación de privilegios",cvss:8.8,sev:"Alta",kev:true,explotado:true,poc:"publico",av:"Red",pr:"Baja",ui:"Ninguna",
  resumen:"El servicio de impresión de Windows permitía instalar controladores maliciosos y ejecutar código como SYSTEM, incluso en controladores de dominio.",
  prodTxt:["El servicio de impresión está activo en todos los servidores","El servicio de impresión está desactivado en los servidores"],
  leccion:"El servicio venía activo hasta en servidores que nunca imprimen. Desactivar lo que no se usa elimina el riesgo antes incluso de parchear."},
 {id:"CVE-2020-1472",nombre:"Zerologon — Netlogon de Windows",plat:"windows",tipo:"Elevación de privilegios desde la red",cvss:10.0,sev:"Crítica",kev:true,explotado:true,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Un fallo criptográfico en Netlogon permitía a cualquiera en la red interna convertirse en administrador del dominio en segundos.",
  prodTxt:["Tenéis un dominio de Active Directory","No usáis Active Directory"],
  leccion:"Los controladores de dominio son siempre activos de máxima criticidad. Si caen, cae toda la organización."},
 {id:"CVE-2021-26855",nombre:"ProxyLogon — Microsoft Exchange",plat:"windows",tipo:"Ejecución remota de código (RCE) encadenada",cvss:9.8,sev:"Crítica",kev:true,explotado:true,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Un fallo en Exchange permitía saltarse la autenticación y, encadenado con otros, ejecutar código en el servidor de correo.",
  prodTxt:["Tenéis Exchange en vuestros propios servidores","El correo está en la nube, sin Exchange propio"],
  leccion:"Miles de servidores Exchange expuestos se comprometieron en pocos días. Exposición a Internet más explotación activa es la combinación más urgente que existe."},
 {id:"CVE-2023-34362",nombre:"MOVEit Transfer — Inyección SQL",plat:"otro",tipo:"Ejecución remota de código (RCE) vía inyección SQL",cvss:9.8,sev:"Crítica",kev:true,explotado:true,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Una inyección SQL en la herramienta de transferencia de archivos MOVEit permitía entrar sin credenciales. El grupo Cl0p la usó para robar datos de cientos de organizaciones.",
  prodTxt:["Usáis MOVEit Transfer para intercambiar archivos con clientes","No usáis MOVEit"],
  leccion:"Cl0p no cifró nada, solo robó datos. Las herramientas de transferencia de archivos concentran justo la información más sensible, y por eso son objetivo prioritario."},
 {id:"CVE-2014-6271",nombre:"Shellshock — GNU Bash",plat:"linux",tipo:"Ejecución remota de código (RCE)",cvss:9.8,sev:"Crítica",kev:true,explotado:true,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Bash ejecutaba órdenes escondidas en variables de entorno. Los servidores web que lanzaban scripts CGI pasaban a Bash datos del visitante.",
  prodTxt:["Tenéis servidores web Linux con scripts CGI","No tenéis servidores Linux"],
  leccion:"Bash parecía una herramienta local, pero los servidores web la invocaban con datos de fuera. Un componente local puede volverse remoto según cómo se use."},
 {id:"CVE-2016-5195",nombre:"Dirty COW — Kernel Linux",plat:"linux",tipo:"Elevación de privilegios (EoP)",cvss:7.8,sev:"Alta",kev:true,explotado:true,poc:"publico",av:"Local",pr:"Baja",ui:"Ninguna",
  resumen:"Una condición de carrera en la gestión de memoria del kernel permitía a cualquier usuario local escribir en archivos de solo lectura y hacerse root.",
  prodTxt:["Tenéis servidores Linux con usuarios locales","No tenéis servidores Linux"],
  leccion:"Solo da root si ya estás dentro, pero lleva años en KEV. Las escaladas locales son el segundo paso de casi cualquier intrusión."},
 {id:"CVE-2024-6387",nombre:"regreSSHion — OpenSSH",plat:"linux",tipo:"Ejecución remota de código (RCE) como root",cvss:8.1,sev:"Alta",kev:false,explotado:false,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Una condición de carrera en el servidor SSH permite ejecutar código como root sin credenciales, pero hay que repetir el ataque durante horas y solo se demostró en sistemas de 32 bits.",
  prodTxt:["Tenéis servidores Linux con OpenSSH entre la 8.5 y la 9.7","Vuestros servidores usan versiones de OpenSSH no afectadas"],
  leccion:"Ejecución remota como root sin credenciales suena a P1, pero sin explotación real y con un ataque tan difícil se queda en P2. Grave no siempre significa fácil."},
 {id:"CVE-2024-3094",nombre:"Puerta trasera en XZ Utils",plat:"linux",tipo:"Puerta trasera con ejecución remota de código (RCE)",cvss:10.0,sev:"Crítica",kev:false,explotado:false,poc:"no",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Un colaborador del proyecto XZ, tras dos años ganándose la confianza, introdujo a propósito una puerta trasera en las versiones 5.6.0 y 5.6.1 de liblzma, que afectaba a SSH. Se descubrió antes de llegar a las distribuciones estables.",
  prodTxt:["Tenéis equipos con Fedora Rawhide o Debian testing actualizados en marzo de 2024","Vuestros servidores usan distribuciones estables, que nunca recibieron la 5.6"],
  leccion:"La cadena de suministro también es superficie de ataque. Se descubrió por casualidad, por medio segundo de retraso en SSH, y por eso casi nadie llegó a tenerla."},
 {id:"CVE-2023-38545",nombre:"Desbordamiento SOCKS5 en curl",plat:"otro",tipo:"Corrupción de memoria con posible RCE",cvss:9.8,sev:"Crítica",kev:false,explotado:false,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Se anunció como el peor fallo de curl en años. Solo se activa si curl usa un proxy SOCKS5 con resolución remota de nombres y conecta a un servidor malicioso lento.",
  prodTxt:["Vuestros scripts usan curl con proxy SOCKS5","Usáis curl, pero nunca a través de un proxy SOCKS5"],
  leccion:"Leer las condiciones de explotación evita el pánico. Un 9.8 que requiere una configuración rara puede esperar a su ciclo si tu contexto lo permite."},
 {id:"CVE-2022-30190",nombre:"Follina — MSDT de Windows",plat:"windows",tipo:"Ejecución de código al abrir un documento",cvss:7.8,sev:"Alta",kev:true,explotado:true,poc:"publico",av:"Local",pr:"Ninguna",ui:"Requerida",
  resumen:"Abrir o previsualizar un Word manipulado hacía que Windows ejecutase órdenes a través de la herramienta de diagnóstico MSDT, sin macros.",
  prodTxt:["Los empleados usan Windows y Office","No usáis Windows en los puestos de trabajo"],
  leccion:"Cuando el ataque llega en un documento, la formación del usuario y el filtrado del correo son controles tan importantes como el parche."},
 {id:"CVE-2019-0708",nombre:"BlueKeep — Escritorio Remoto",plat:"windows",tipo:"Ejecución remota de código (RCE) gusanable",cvss:9.8,sev:"Crítica",kev:true,explotado:true,poc:"publico",av:"Red",pr:"Ninguna",ui:"Ninguna",
  resumen:"Un fallo en Escritorio Remoto de Windows 7 y Server 2008 permitía ejecutar código sin credenciales y propagarse de equipo en equipo.",
  prodTxt:["Quedan equipos con Windows 7 o Server 2008 con Escritorio Remoto","Todos los equipos tienen Windows 10 o posterior"],
  leccion:"Muchos equipos afectados ya no tenían soporte, y Microsoft tuvo que publicar parches incluso para Windows XP. Los sistemas obsoletos son deuda de seguridad."}
];
const PSTEPHINT={
 af:"Mira si la empresa usa el producto o la plataforma afectada. Si no lo tiene, no hay nada que atacar.",
 rg:"Nuestro método revisa en este orden. Primero si se explota de verdad, después si es zero-click, después la gravedad técnica.",
 pb:"Explotación real lleva a P1. Crítica o remota sin credenciales lleva a P2. El resto es P3. Un EPSS alto puede subir un P3 a P2.",
 pf:"Sube si está expuesto a Internet y se ataca a distancia, o si el activo es crítico o tiene datos regulados. Baja si está aislado, es poco crítico o un control frena el ataque. Lo que se explota nunca baja de P2."
};
const PRULE={expl:"Explotación real (KEV o confirmada)",imp:"Perfil imparable (zero-click o spyware)",crit:"Crítica o remota sin credenciales",none:"Ninguna, impacto limitado"};
let curCase=null, pMode='mix', pBusy=false;
function drawScore(){}
function pPick(a){return a[Math.floor(Math.random()*a.length)];}
function pRuleKey(t){return /KEV|explotaci/i.test(t)?'expl':/imparable/i.test(t)?'imp':/Crítica|remota/i.test(t)?'crit':'none';}
function pBuild(c,origen,prodTxt,leccion,resumen){
  const E=Object.assign({},DEF); const pk=PLATKEY[c.plat];
  const has=Math.random()>0.15;
  if(pk) E[pk]=has; E.prod=has;
  E.ctx={exp:pPick(['internet','interna','aislado']),crit:pPick(['alta','media','baja']),datos:Math.random()>0.6,edr:Math.random()>0.5,mfa:Math.random()>0.6,seg:Math.random()>0.6};
  let ef=efectiva(c,E);
  if(!has) ef={p:null,pasos:ef.pasos,ctxLine:''};
  const base=reglaBase(c);
  const ic=ef.pasos.findIndex(s=>s.t==='Tu contexto');
  const pPre=ic>0?ef.pasos[ic-1].r:base.p;
  const what=prodTxt?prodTxt[0].replace(/^Tenéis |^Usáis |^Vuestros |^Los empleados usan |^Quedan /,''):(LABEL[pk]||'el producto').replace(/^Tengo /,'');
  const scen=prodTxt?prodTxt[has?0:1]:(SCEN[pk]?SCEN[pk][has?0:1]:(has?'Usáis el producto afectado':'No usáis el producto afectado'));
  const steps=[{k:'af',q:'¿Este CVE afecta a la empresa?',opts:[['si','Sí, afecta'],['no','No, no afecta']],right:has?'si':'no',
    exp:has?`Sí. ${scen}, así que hay algo que atacar y seguimos analizando.`:`No. ${scen}. Sin el producto afectado no hay nada que atacar, y este CVE no aplica. En CTEM esto es la fase de alcance, descartar pronto deja tiempo para lo que sí importa.`}];
  if(has){
    const extra=[];
    if(Number(c.prio)!==base.p&&c.prio) extra.push(`El analista lo ajustó a P${c.prio}. ${c.razon||''}`);
    const ep=ef.pasos.find(s=>s.t==='EPSS'&&/Sube a P2/.test(s.d)); if(ep) extra.push(ep.d);
    steps.push({k:'rg',q:'¿Qué regla de nuestro método se aplica primero?',opts:Object.entries(PRULE),right:pRuleKey(base.t),exp:`${base.t}. ${base.d}`});
    steps.push({k:'pb',q:'Antes de mirar el contexto, ¿qué prioridad le corresponde?',opts:[['1','P1'],['2','P2'],['3','P3']],right:String(pPre),
      exp:`P${pPre}. La regla base da P${base.p}.${extra.length?' '+extra.join(' '):''}`});
    steps.push({k:'pf',q:'Con el contexto de la empresa, ¿cuál es la prioridad final?',opts:[['1','P1'],['2','P2'],['3','P3']],right:String(ef.p),
      exp:`P${ef.p}. ${ef.ctxLine} Plazo ${SLA[ef.p]}.`});
  }
  curCase={c,E,ef,origen,scen,resumen,leccion:leccion||c.razon||'',steps,at:0,ans:[]};
  drawCase();
}
function newCase(){
  if(pBusy) return;
  let mode=pMode; if(mode==='ia'&&!sampleFn) mode='mix';
  if(mode==='ia'){pAiCase();return;}
  const lib=allCves(); const useHist=mode==='hist'||(mode==='mix'&&Math.random()<0.5);
  if(useHist||!lib.length){const h=pPick(HIST); pBuild(h,'Caso histórico',h.prodTxt,h.leccion,h.resumen);}
  else{const c=pPick(lib); pBuild(c,'Del libro',null,c.razon,c.deque);}
}
async function pAiCase(){
  pBusy=true; document.getElementById('caseBox').innerHTML='<div class="case"><p class="cmeta">Pensando un caso nuevo…</p></div>';
  const prompt=`Inventa un caso práctico de priorización de vulnerabilidades para alguien que aprende ciberseguridad, en español y sin usar el signo de dos puntos dentro de las frases. El producto y el fallo son ficticios pero realistas, sin usar marcas reales. Varía el tipo de fallo, la gravedad y si se explota o no, para que no siempre salga P1. Responde solo con JSON con estas claves exactas. "nombre" texto corto con el producto y el fallo, "tipo" tipo de fallo e incluye RCE si permite ejecutar código a distancia, "cvss" número de 0 a 10, "av" uno de "Red","Adyacente","Local","Físico", "pr" uno de "Ninguna","Baja","Alta", "ui" uno de "Ninguna","Requerida", "kev" booleano, "explotado" booleano coherente con kev, "poc" uno de "publico","privado","no", "resumen" dos frases explicando el fallo, "si" frase que describe una empresa que usa el producto empezando por Tenéis o Usáis, "no" frase que describe una empresa que no lo usa, "leccion" dos frases con la enseñanza principal del caso.`;
  try{
    const o=await sampleFn.json(prompt,{modelTier:'default',cache:false});
    const cv=Math.max(0,Math.min(10,Number(o.cvss)||0));
    const c={id:'Caso ficticio',nombre:String(o.nombre||'Fallo ficticio'),plat:'otro',tipo:String(o.tipo||''),cvss:cv,sev:cvssSev(cv),kev:!!o.kev,explotado:!!(o.explotado||o.kev),poc:['publico','privado','no'].includes(o.poc)?o.poc:'no',
      av:String(o.av||'Red'),pr:String(o.pr||'Ninguna'),ui:String(o.ui||'Ninguna')};
    pBusy=false; pBuild(c,'Caso ficticio con IA',[String(o.si||'Usáis el producto afectado'),String(o.no||'No usáis el producto afectado')],String(o.leccion||''),String(o.resumen||''));
  }catch(e){
    pBusy=false;
    document.getElementById('caseBox').innerHTML=`<div class="case"><p class="cmeta">${e&&e.code==='not_granted'?'Para inventar casos necesito tu permiso para usar la IA.':'No se pudo crear el caso ahora.'} Elige otro tipo de caso o vuelve a intentarlo.</p><div class="rowacts"><button class="btn solid" id="nextCase">Intentarlo de nuevo</button></div></div>`;
  }
}
function drawCase(){
  const {c,E,ef,origen,scen,resumen,steps,at,ans,leccion}=curCase; const e=getEpss(c);
  const has=steps[0].right==='si';
  const res=(resumen||'').length>320?resumen.slice(0,317)+'…':resumen;
  let h=`<div class="case">
    <span class="porig">${esc(origen)}</span>
    <span class="cid">${esc(c.id)}</span><h3>${esc(c.nombre)}</h3>
    ${res?`<p class="pres">${esc(res)}</p>`:''}
    <div class="facts">
      <div><span>CVSS</span><b>${Number(c.cvss).toFixed(1)} · ${esc(c.sev||cvssSev(c.cvss))}</b></div>
      <div><span>En KEV</span><b>${c.kev?'Sí':'No'}</b></div>
      <div><span>Explotación activa</span><b>${c.explotado?'Sí':(c.poc==='publico'?'No, hay PoC pública':'No conocida')}</b></div>
      <div><span>Vector</span><b>${esc(c.av||'—')}${c.pr?' · privilegios '+esc(c.pr).toLowerCase():''}${c.ui&&c.ui!=='Ninguna'?' · requiere usuario':''}</b></div>
    </div>
    <p class="cmeta" style="margin-top:10px">${esc(c.tipo)}${e?` · EPSS ${(e.epss*100).toFixed(e.epss<0.01?2:1)} %`:''}</p>
    <div class="scen"><b>La empresa</b><ul><li>${esc(scen)}.</li>${has?ctxFrases(E.ctx).map(f=>`<li>${esc(f)}.</li>`).join(''):''}</ul></div>`;
  steps.forEach((s,i)=>{
    if(i>at) return;
    const a=ans[i];
    h+=`<div class="pstep${a!=null?' done':''}"><div class="pq"><span class="pn">${i+1}</span><b>${esc(s.q)}</b></div>
      ${a==null?`<details class="phint"><summary>Ver pista</summary><p>${esc(PSTEPHINT[s.k])}</p></details>`:''}
      <div class="popts">${s.opts.map(([v,l])=>`<button class="opt${a!=null?(v===s.right?' right':(v===a?' wrong':'')):''}" data-step="${i}" data-v="${esc(v)}"${a!=null?' disabled':''}>${esc(l)}</button>`).join('')}</div>
      ${a!=null?`<p class="pexp"><b class="${a===s.right?'pok':'pko'}">${a===s.right?'Bien visto.':'No exactamente.'}</b> ${esc(s.exp)}</p>`:''}
    </div>`;
  });
  const finished=ans.length===steps.length;
  if(finished){
    const fin=has?`P${ef.p}`:'No aplica';
    h+=`<div class="plesson"><div class="pfin">Resultado <b>${fin}</b>${has?` · ${esc(SLA[ef.p])}`:''}</div>${leccion?`<p><b>Lo que te llevas.</b> ${esc(leccion)}</p>`:''}</div>
      ${has?traceHtml(ef,c,false):''}`;
  }
  h+=`<div class="rowacts"><button class="btn ${finished?'solid':'ghost'}" id="nextCase">${finished?'Siguiente caso':'Saltar a otro caso'}</button></div></div>`;
  document.getElementById('caseBox').innerHTML=h;
}
document.getElementById('caseBox').addEventListener('click',e=>{
  const o=e.target.closest('[data-step]');
  if(o&&curCase){
    const i=Number(o.dataset.step); if(i!==curCase.at||curCase.ans[i]!=null) return;
    curCase.ans[i]=o.dataset.v;
    if(curCase.at<curCase.steps.length-1) curCase.at++;
    drawCase();
    const st=document.querySelectorAll('#caseBox .pstep'); const last=st[st.length-1]; if(last) last.scrollIntoView({behavior:'smooth',block:'nearest'});
    return;
  }
  if(e.target.id==='nextCase') newCase();
});
document.getElementById('pModes').addEventListener('click',e=>{
  const b=e.target.closest('[data-pmode]'); if(!b) return;
  pMode=b.dataset.pmode; document.querySelectorAll('#pModes [data-pmode]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  newCase();
});

/* ---------- glosario ---------- */
const GLOS=[
 ["El marco",[
  ["CTEM","Continuous Threat Exposure Management","Programa continuo para reducir la exposición real a ataques. Gira en un ciclo de cinco fases (alcance, descubrimiento, priorización, validación y movilización) y se repite sin parar.","Lo definió Gartner en 2022. Su idea central es pasar de parchearlo todo a arreglar lo que de verdad se puede atacar."],
  ["Exposición","","Cualquier cosa que un atacante podría aprovechar. Una vulnerabilidad, una mala configuración, una credencial filtrada o un servicio publicado sin necesidad.","CTEM habla de exposiciones, no solo de CVEs, porque muchos ataques no usan ninguna vulnerabilidad."],
  ["Superficie de ataque","","El conjunto de puntos por los que alguien podría entrar o hacer daño. Servidores expuestos, aplicaciones, móviles, cuentas, proveedores.",""],
  ["Alcance (scoping)","Fase 1","Decidir qué parte del negocio se analiza en cada ciclo y qué activos son críticos.","En el libro es el panel Mi entorno."],
  ["Descubrimiento","Fase 2","Encontrar activos y exposiciones dentro del alcance. Inventario, escáneres, avisos de fabricantes.","En el libro son el catálogo, la revisión semanal y el analizador."],
  ["Priorización","Fase 3","Ordenar las exposiciones por riesgo real, combinando gravedad, probabilidad de ataque y contexto del negocio.",""],
  ["Validación","Fase 4","Comprobar si un ataque funcionaría de verdad y si tus defensas lo detectarían o lo pararían.",""],
  ["TVM","Threat and Vulnerability Management","Gestión continua de amenazas y vulnerabilidades. Inventariar activos, detectar fallos, priorizarlos y corregirlos.","CTEM es su evolución, añade la validación y mira exposiciones además de CVEs."],
  ["Movilización","Fase 5","Conseguir que alguien lo arregle. Asignar responsable, acordar plazo y aplicar controles mientras tanto.","Suele ser la fase más difícil porque depende de otros equipos."]]],
 ["Identificar el fallo",[
  ["CVE","Common Vulnerabilities and Exposures","Identificador único de una vulnerabilidad concreta en un producto concreto, como CVE-2021-44228 (Log4Shell).","Lo gestiona MITRE con financiación de CISA."],
  ["CWE","Common Weakness Enumeration","Catálogo de tipos de debilidad en el software. Explica la causa del fallo, por ejemplo desbordamiento de búfer o inyección.",""],
  ["CAPEC","Common Attack Pattern Enumeration","Catálogo de patrones de ataque. Explica cómo se suele aprovechar un tipo de debilidad.",""],
  ["ATT&CK","MITRE","Base de conocimiento de lo que hacen los atacantes, organizada en tácticas (el objetivo) y técnicas (el cómo).","La tienes desarrollada en tu Cuaderno MITRE."],
  ["D3FEND","MITRE","Catálogo de técnicas defensivas que contrarrestan las técnicas de ATT&CK.",""],
  ["Zero-day","","Vulnerabilidad que se explota antes de que exista un parche.",""],
  ["Zero-click","","Ataque que funciona sin que la víctima haga nada, ni abrir ni pulsar. Muy valorado por el spyware.",""]]],
 ["Priorizar",[
  ["CVSS","Common Vulnerability Scoring System","Nota de gravedad técnica de 0 a 10. Mide cuánto daño haría el fallo en el peor caso, no la probabilidad de que ocurra.",""],
  ["Vector CVSS","","Cadena que resume cómo se explota. AV dice desde dónde (red, adyacente, local, físico), PR qué privilegios hacen falta y UI si la víctima tiene que hacer algo.","El bloque Exposición de cada ficha sale de aquí."],
  ["EPSS","Exploit Prediction Scoring System","Probabilidad, calculada a diario por FIRST, de que un CVE se explote en los próximos 30 días. El percentil indica qué parte de los CVEs tiene menos probabilidad.","Un EPSS del 10 % ya es muy alto, la mayoría de CVEs están por debajo del 1 %."],
  ["KEV","Known Exploited Vulnerabilities","Catálogo de CISA con las vulnerabilidades que se están explotando de verdad. Si un CVE está en KEV, deja de ser teoría.",""],
  ["SSVC","Stakeholder-Specific Vulnerability Categorization","Árbol de decisión de CISA con cuatro salidas. Track (seguimiento), Track* (vigilar de cerca), Attend (atender pronto) y Act (actuar ya).","Tiene en cuenta explotación, si el ataque se puede automatizar, el impacto técnico y la importancia del activo."],
  ["Activo crítico","","Sistema cuya caída o compromiso dañaría mucho al negocio. Un mismo CVE pesa más en un activo crítico.",""]]],
 ["Validar",[
  ["PoC","Proof of Concept","Código público que demuestra que un fallo se puede explotar. Cuando aparece, el riesgo sube porque cualquiera puede usarlo.",""],
  ["BAS","Breach and Attack Simulation","Herramientas que simulan ataques de forma automática y continua para comprobar si tus defensas los detectan.",""],
  ["Emulación de adversarios","","Reproducir de forma controlada las técnicas de un atacante real (por ejemplo con Atomic Red Team o Caldera) para probar la detección.",""],
  ["Pentest","","Prueba de intrusión acotada en tiempo y alcance, hecha por personas, para encontrar fallos explotables.",""],
  ["Escaneo autenticado","","Escaneo de vulnerabilidades que entra con credenciales en el equipo y por eso ve versiones y parches con precisión.",""]]],
 ["Movilizar",[
  ["SLA","Service Level Agreement","Plazo acordado para corregir según la prioridad. En el libro, P1 en 72 horas, P2 en 7 días y P3 en 30 días.",""],
  ["Bastionado (hardening)","","Reducir la superficie de ataque de un equipo. Quitar lo que no se usa, dar permisos mínimos y activar las protecciones del sistema.","Es el control compensatorio más habitual cuando un CVE no tiene parche. Lo tienes explicado en la guía del Libro."],
  ["Línea base de seguridad","Security baseline","Configuración segura de referencia con la que se compara cada equipo. Las más usadas son CIS Benchmarks, las guías CCN-STIC y las de Microsoft.","Lo que se aparta de la línea base es una exposición aunque no tenga CVE."],
  ["Control compensatorio","","Medida que reduce el riesgo mientras no se puede parchear. Cerrar un puerto, desactivar un módulo o exigir MFA.",""],
  ["Responsable (owner)","","Equipo o persona que debe aplicar la corrección. Sin responsable claro, la exposición se queda abierta.",""],
  ["Aceptación de riesgo","","Decisión formal y documentada de no corregir algo, porque el coste supera al riesgo.","Debe tener fecha de revisión, no es para siempre."]]]
];
function renderGlos(){
  const q=(document.getElementById('gq').value||'').trim().toLowerCase();
  document.getElementById('glosList').innerHTML=GLOS.map(([cat,terms])=>{
    const tt=terms.filter(t=>!q||t.join(' ').toLowerCase().includes(q)); if(!tt.length) return '';
    return `<p class="gcat">${esc(cat)}</p><dl>${tt.map(([n,s,d,x])=>`<div class="gterm"><dt>${esc(n)}${s?`<small>${esc(s)}</small>`:''}</dt><dd>${esc(d)}${x?`<em>${esc(x)}</em>`:''}</dd></div>`).join('')}</dl>`;
  }).join('')||'<p class="empty">Ningún término coincide.</p>';
}
document.getElementById('gq').addEventListener('input',renderGlos);

/* ---------- pestañas ---------- */
let curTab='libro';
const envBoxEl=document.getElementById('envBox'), envHome={p:envBoxEl.parentNode,n:envBoxEl.nextSibling};
function placeEnv(t){
  if(t==='priorizar'){const pb=document.querySelector('#v-priorizar .przbox'); pb.parentNode.insertBefore(envBoxEl,pb); envBoxEl.classList.add('inprz');}
  else if(t==='libro'){envHome.p.insertBefore(envBoxEl,envHome.n); envBoxEl.classList.remove('inprz');}
}
function showTab(t){
  if(!['libro','practica','glosario','priorizar','tecno','repaso','test'].includes(t)) t='libro'; curTab=t;
  document.querySelectorAll('.tabs a').forEach(a=>a.setAttribute('aria-current',a.dataset.tab===t?'page':'false'));
  document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!=='v-'+t);
  placeEnv(t);
  if(t==='practica'&&!curCase) newCase();
}
document.querySelectorAll('.tabs a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showTab(a.dataset.tab);try{history.replaceState(null,'','#'+a.dataset.tab)}catch(_){}}));

/* ---------- priorizador por lote ---------- */
const PRZ_RE=/CVE-\d{4}-\d{4,7}/gi;
let przItems=[], przDone=false;

function przNum(x){ if(x==null) return null; const n=parseFloat(String(x).replace(',','.').replace('%','')); return isNaN(n)?null:n; }
function przBool(x){ if(x==null) return null; const t=String(x).trim().toLowerCase(); if(['si','sí','yes','true','1','y','x','disponible','public','público'].includes(t)) return true; if(['no','false','0','n','none','-'].includes(t)) return false; return null; }

/* separa una linea de csv/tsv respetando comillas simples */
function przSplit(line){
  const d = line.indexOf('\t')>=0?'\t' : (line.indexOf(';')>=0 && line.indexOf(',')<0)?';' : ',';
  const out=[]; let cur='', q=false;
  for(let i=0;i<line.length;i++){ const ch=line[i];
    if(ch==='"'){ q=!q; continue; }
    if(ch===d && !q){ out.push(cur); cur=''; continue; }
    cur+=ch;
  }
  out.push(cur); return out.map(s=>s.trim());
}

/* interpreta el texto pegado. devuelve lista de {id,cvss,sev,epss,exploit,prod} */
function przParse(text){
  const lines=text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
  if(!lines.length) return [];
  // detectar cabecera
  const head=przSplit(lines[0]).map(h=>h.toLowerCase());
  const hasHeader = head.some(h=>/cve/.test(h)) && head.length>1;
  if(hasHeader){
    const col=(names)=>head.findIndex(h=>names.some(n=>h.includes(n)));
    const ci={ id:col(['cve','id']), cvss:col(['cvss','score','base']), sev:col(['sever','critic','riesgo','risk']),
               epss:col(['epss']), expl:col(['exploit','explot','kev','in the wild','itw']), prod:col(['product','producto','plugin','name','nombre']), grp:col(['perfil','grupo','group','activo','asset','host']), vec:col(['vector']) };
    const out=[]; const seen=new Set();
    for(let i=1;i<lines.length;i++){
      const f=przSplit(lines[i]);
      const idm=(f[ci.id]||lines[i]).match(/CVE-\d{4}-\d{4,7}/i);
      if(!idm) continue;
      const id=idm[0].toUpperCase(); if(seen.has(id)) continue; seen.add(id);
      out.push({ id,
        cvss: ci.cvss>=0?przNum(f[ci.cvss]):null,
        sev: ci.sev>=0?(f[ci.sev]||'').trim():null,
        epss: ci.epss>=0?przNum(f[ci.epss]):null,
        exploit: ci.expl>=0?przBool(f[ci.expl]):null,
        prod: ci.prod>=0?(f[ci.prod]||'').trim():null, grp: ci.grp>=0?(f[ci.grp]||'').trim():null, vec: ci.vec>=0?(f[ci.vec]||'').trim():null });
    }
    if(out.length) return out;
  }
  // sin cabecera util: extraer identificadores
  const ids=[...text.matchAll(PRZ_RE)].map(m=>m[0].toUpperCase());
  const seen=new Set(); const out=[];
  for(const id of ids){ if(!seen.has(id)){ seen.add(id); out.push({id,cvss:null,sev:null,epss:null,exploit:null,prod:null}); } }
  return out;
}

/* nivel + porqué breve para un item ya enriquecido */
function przRank(it,defCtx){
  if(it.vec&&/^CVSS:4\.0/i.test(it.vec)){it.v4=cvss40(it.vec); if(it.cvss==null&&it.v4!=null) it.cvss=it.v4;}
  else if(it.cvss==null && it.vec){const sc=cvss31(it.vec); if(sc!=null) it.cvss=sc;}
  const inBook = has(it.id);
  let kev=false, explotado=false, prioLibro=null, cvss=it.cvss, tipo='', parche=null, nombre=it.prod||'', plat=null, epss=it.epss, facilidad='';
  if(inBook){
    const c=full({id:it.id});
    kev=!!c.kev; explotado=!!c.explotado; prioLibro=Number(c.prio)||null; tipo=c.tipo||''; facilidad=c.facilidad||'';
    if(cvss==null) cvss=Number(c.cvss); parche=c.parche||'si'; nombre=c.nombre||nombre; plat=c.plat;
    const e=getEpss(c); if(epss==null && e) epss=e.epss;
  } else {
    if(it.exploit===true){ kev=true; explotado=true; }
    const e=getEpss({id:it.id}); if(epss==null && e) epss=e.epss;
  }
  // regla base reutilizando el motor del libro
  const base=reglaBase({kev,explotado,prio:prioLibro,cvss:cvss==null?0:cvss,tipo,pr:'Ninguna'});
  let p=base.p, why=base.d, tag=base.t;
  // empujón por EPSS alto (probabilidad de explotación)
  if(epss!=null && epss>=0.5 && p>2){ p=2; tag='EPSS alto'; why=`EPSS ${(epss*100).toFixed(0)} %, probabilidad de explotación alta aunque aún no conste en KEV.`; }
  // sin datos suficientes
  const sinDatos = !inBook && it.exploit==null && cvss==null && epss==null;
  let ctxP=(it.grp && perfiles.find(q=>q.nombre.toLowerCase()===it.grp.toLowerCase()))||defCtx||ctxOf(perfilAct);
  let ctxM=''; const pBase=p;
  if(!sinDatos && ctxOn){ const cc=inBook?full({id:it.id}):{tipo,kev,explotado}; const a=ajusteCtx(cc,p,ctxP); p=a.p; ctxM=a.m; }
  return { id:it.id, p: sinDatos?null:p, why, tag, inBook, kev, explotado, cvss, parche, epss, nombre, plat, sinDatos, facilidad, ctxM, ctxN:ctxP.nombre, pBase, v4:(inBook?(v4Of(full({id:it.id}))||{}).t:it.v4) };
}

/* enriquecimiento EPSS por red, en lotes. devuelve cuántos resolvió */
async function przEnrich(ids, statusEl){
  if(typeof browserGet!=='function' || !mcp){ throw {code:'no_net'}; }
  const pend=ids.filter(id=>!epssCache[id]).slice(0,400); // tope prudente
  if(!pend.length) return 0;
  let got=0;
  for(let i=0;i<pend.length;i+=40){
    const lote=pend.slice(i,i+40);
    if(statusEl) statusEl.textContent=`Trayendo EPSS en directo… ${i}/${pend.length}`;
    let page='';
    try{ page=await browserGet('https://api.first.org/data/v1/epss?cve='+lote.join(','),8000); }
    catch(e){ throw e; }
    const rx=/"cve"\s*:\s*"(CVE-[\d-]+)"[^}]*?"epss"\s*:\s*"([\d.]+)"[^}]*?"percentile"\s*:\s*"([\d.]+)"/gi;
    let m; while((m=rx.exec(page))){ epssCache[m[1].toUpperCase()]={epss:parseFloat(m[2]),pct:parseFloat(m[3])}; got++; }
  }
  try{ lsSet('cve:epss',JSON.stringify(epssCache)); }catch(e){}
  return got;
}

const PRZL={1:'P1 · parchea ya',2:'P2 · esta semana',3:'P3 · ciclo normal'};
const PRZC={1:'var(--crit)',2:'var(--alta)',3:'var(--soft)'};

function przRenderList(ranked){
  const groups={1:[],2:[],3:[],na:[]};
  ranked.forEach(r=>{ (r.p==null?groups.na:groups[r.p]).push(r); });
  const order=(a,b)=>((b.kev||b.explotado)-(a.kev||a.explotado)) || (((a.kev||a.explotado)&&(b.kev||b.explotado))?facRank(a.facilidad)-facRank(b.facilidad):0) || ((b.epss||0)-(a.epss||0)) || ((b.cvss||0)-(a.cvss||0));
  [1,2,3].forEach(k=>groups[k].sort(order));
  const chip=(r)=>{
    const t=[];
    if(r.kev) t.push('<span class="tag kev">KEV</span>');
    else if(r.explotado) t.push('<span class="tag expl">Explotándose</span>');
    if(r.parche && r.parche!=='si') t.push(`<span class="tag nopatch">${r.parche==='no'?'SIN PARCHE':'PARCHE PARCIAL'}</span>`);
    if(r.cvss!=null) t.push(`<span class="tag cvss">CVSS 3 · ${Number(r.cvss).toFixed(1)}</span>`);
    if(r.v4!=null) t.push(`<span class="tag cvss4">CVSS 4 · ${Number(r.v4).toFixed(1)}</span>`);
    if(r.epss!=null) t.push(`<span class="tag epss">EPSS ${(r.epss*100).toFixed(r.epss<0.01?2:0)} %</span>`);
    if(ctxOn && r.p!=null && r.pBase!==r.p) t.push(`<span class="tag cvss">Base P${r.pBase}</span>`);
    return t.join('');
  };
  const row=(r)=>`<div class="przrow" style="--c:${r.p==null?'var(--line)':PRZC[r.p]}">
    <div class="przhead"><span class="cid">${esc(r.id)}</span>${chip(r)}</div>
    ${r.nombre?`<div class="przname">${esc(r.nombre)}</div>`:''}
    <div class="przwhy">${esc(r.why||'Sin datos suficientes para clasificarlo, enriquece por red o aporta su CVSS.')}</div>${r.ctxM?`<div class="przwhy"><b>Contexto ${esc(r.ctxN)}.</b> ${esc(r.ctxM)}</div>`:''}
  </div>`;
  let html='';
  [1,2,3].forEach(k=>{ if(groups[k].length){
    html+=`<div class="przsec"><h3 style="--c:${PRZC[k]}"><span class="dot" style="background:${PRZC[k]}"></span>${PRZL[k]} · ${groups[k].length}</h3>${groups[k].map(row).join('')}</div>`;
  }});
  if(groups.na.length){
    html+=`<div class="przsec"><h3 style="--c:var(--soft)"><span class="dot" style="background:var(--line)"></span>Sin datos suficientes · ${groups.na.length}</h3>${groups.na.map(row).join('')}</div>`;
  }
  return html;
}

async function przRun(enrich){
  const ta=document.getElementById('przIn');
  const res=document.getElementById('przRes');
  const status=document.getElementById('przStatus');
  const items=przParse(ta.value);
  if(!items.length){ res.innerHTML='<p class="przempty">Pega una lista de CVEs o la exportación de tu escáner y pulsa priorizar.</p>'; status.textContent=''; return; }
  przItems=items;
  status.textContent=`${items.length} CVEs leídos${items.length>2000?' (mostrando prioridad de todos)':''}.`;
  if(enrich){
    try{ const n=await przEnrich(items.map(i=>i.id),status); status.textContent=`EPSS en directo resuelto para ${n} CVEs. Priorizando…`; }
    catch(e){
      status.textContent = e && e.code==='site_blocked'
        ? 'No pude acceder a la red de EPSS desde aquí. Prioritizo con los datos que ya hay.'
        : (e && e.code==='no_net' ? 'El enriquecimiento por red necesita el navegador conectado. Prioritizo con los datos que ya hay.' : 'No se pudo enriquecer por red. Prioritizo con los datos que ya hay.');
    }
  }
  const dc=ctxOf(perfilAct); const ranked=items.map(it=>przRank(it,dc));
  const c1=ranked.filter(r=>r.p===1).length, c2=ranked.filter(r=>r.p===2).length, c3=ranked.filter(r=>r.p===3).length, cna=ranked.filter(r=>r.p==null).length;
  document.getElementById('przSummary').innerHTML=
    `<b>${items.length}</b> CVEs priorizados &mdash; <b style="color:var(--crit)">${c1}</b> en P1, <b style="color:var(--alta)">${c2}</b> en P2, <b style="color:var(--soft)">${c3}</b> en P3${cna?`, ${cna} sin datos`:''}.`;
  res.innerHTML=przRenderList(ranked);
  przDone=true;
}

function przBind(){
  const go=document.getElementById('przGo'); if(go) go.addEventListener('click',()=>przRun(false));
  const net=document.getElementById('przNet'); if(net) net.addEventListener('click',()=>przRun(true));
  const clr=document.getElementById('przClear'); if(clr) clr.addEventListener('click',()=>{document.getElementById('przIn').value='';document.getElementById('przRes').innerHTML='';document.getElementById('przSummary').innerHTML='';document.getElementById('przStatus').textContent='';});
}


let bastOpen=false;
function renderCtx(){
  const sel=document.getElementById('ctxSel'); if(!sel) return;
  sel.innerHTML=perfiles.map(p=>`<option value="${esc(p.id)}"${p.id===perfilAct?' selected':''}>${esc(p.nombre)}</option>`).join('');
  document.getElementById('ctxDel').disabled=perfiles.length<2;
  const x=ctxOf(perfilAct);
  const seg=(k,opts)=>`<div class="ctxseg" role="group">${opts.map(([v,l])=>`<button type="button" data-ck="${k}" data-cv="${v}" aria-pressed="${x[k]===v}">${l}</button>`).join('')}</div>`;
  const chk=(k,l)=>`<label><input type="checkbox" data-cb="${k}"${x[k]?' checked':''}>${l}</label>`;
  document.getElementById('ctxForm').innerHTML=`
    <div class="ctxrow"><span>Exposición</span>${seg('exp',[['internet','Internet'],['interna','Red interna'],['aislado','Aislado']])}</div>
    <div class="ctxrow"><span>Criticidad para el negocio</span><div>${seg('crit',[['alta','Alta'],['media','Media'],['baja','Baja']])}<p class="ctxhelp">Cuánto daño haría a la organización que este activo cayera. Alta si su caída paraliza la actividad o causa grandes pérdidas, como la web de ventas o el servidor de nóminas. Baja si es prescindible, como un equipo de pruebas.</p></div></div>
    <div class="ctxrow"><span>Datos</span><div class="envopts">${chk('datos','Maneja datos regulados (RGPD, ENS, NIS2, DORA)')}</div></div>
    <div class="ctxrow"><span>Controles desplegados</span><div class="envopts">${chk('edr','EDR')}${chk('mfa','MFA')}${chk('seg','Segmentación de red')}</div></div>
    ${(()=>{const gs=BASTK.filter(g=>!g.p||env[g.p]);const all=gs.flatMap(g=>g.items.map(i=>i[0]));const n=all.filter(k=>x[k]).length;
      return `<div class="ctxrow"><span>Bastionado aplicado</span><div><details class="bastbox"${bastOpen?' open':''}><summary>${n} de ${all.length} medidas marcadas<span class="chev">&rsaquo;</span></summary>
      <p class="ctxhelp">Marca solo lo que has comprobado que está aplicado. Si una medida elimina el fallo o corta su camino principal, la prioridad de ese CVE baja un nivel, aunque lo que se está explotando nunca baja de P2. Solo ves las plataformas que tienes marcadas.</p>
      ${gs.map(g=>`<div class="envgrp"><h3>${esc(g.g)}</h3><div class="envopts">${g.items.map(([k,l])=>chk(k,esc(l))).join('')}</div></div>`).join('')}</details></div></div>`;})()}`;
  syncCtxOn();
  const ps=document.getElementById('przCtx');
  if(ps){const cur=ps.value||perfilAct; ps.innerHTML=perfiles.map(p=>`<option value="${esc(p.id)}"${p.id===cur?' selected':''}>${esc(p.nombre)}</option>`).join('');}
}
function syncCtxOn(){const t=document.getElementById('ctxOn');if(t)t.checked=ctxOn;const a=document.getElementById('ctxArea');if(a)a.classList.toggle('ctxoff',!ctxOn);const ps=document.getElementById('przCtx');if(ps)ps.disabled=!ctxOn;}
document.getElementById('ctxOn').addEventListener('change',e=>{ctxOn=e.target.checked;lsSet("cve:ctxOn",ctxOn?"1":"0");syncCtxOn();renderAll();});
function ctxChanged(){savePerfiles();renderCtx();renderAll();}
document.getElementById('ctxForm').addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(!b)return;ctxOf(perfilAct)[b.dataset.ck]=b.dataset.cv;ctxChanged();});
document.getElementById('ctxForm').addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('bastbox'))bastOpen=e.target.open;},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-bmark]');if(!b)return;e.preventDefault();const k=b.dataset.bmark;const x=ctxOf(perfilAct);x[k]=!x[k];ctxChanged();});
document.getElementById('ctxForm').addEventListener('change',e=>{const k=e.target.dataset.cb;if(!k)return;ctxOf(perfilAct)[k]=e.target.checked;ctxChanged();});
document.getElementById('ctxSel').addEventListener('change',e=>{perfilAct=e.target.value;ctxChanged();});
let ctxMode=null;
function ctxAsk(mode){ctxMode=mode;const b=document.getElementById('ctxName'),inp=document.getElementById('ctxNameIn');document.getElementById('ctxConf').hidden=true;b.hidden=false;inp.value=mode==='ren'?ctxOf(perfilAct).nombre:'';inp.focus();}
function ctxNameDone(ok){const inp=document.getElementById('ctxNameIn');const n=inp.value.trim();document.getElementById('ctxName').hidden=true;if(!ok||!n)return;
  if(ctxMode==='new'){const id='p'+Date.now().toString(36);perfiles.push({id,nombre:n,...CTX_DEF});perfilAct=id;} else ctxOf(perfilAct).nombre=n; ctxChanged();}
document.getElementById('ctxNew').addEventListener('click',()=>ctxAsk('new'));
document.getElementById('ctxRen').addEventListener('click',()=>ctxAsk('ren'));
document.getElementById('ctxNameOk').addEventListener('click',()=>ctxNameDone(true));
document.getElementById('ctxNameNo').addEventListener('click',()=>ctxNameDone(false));
document.getElementById('ctxNameIn').addEventListener('keydown',e=>{if(e.key==='Enter')ctxNameDone(true);if(e.key==='Escape')ctxNameDone(false);});
document.getElementById('ctxDel').addEventListener('click',()=>{if(perfiles.length<2)return;document.getElementById('ctxName').hidden=true;document.getElementById('ctxConfT').textContent=`¿Eliminar el perfil ${ctxOf(perfilAct).nombre}?`;document.getElementById('ctxConf').hidden=false;});
document.getElementById('ctxConfNo').addEventListener('click',()=>{document.getElementById('ctxConf').hidden=true;});
document.getElementById('ctxConfOk').addEventListener('click',()=>{const p=ctxOf(perfilAct);perfiles=perfiles.filter(q=>q.id!==p.id);perfilAct=perfiles[0].id;document.getElementById('ctxConf').hidden=true;ctxChanged();});
/* ---------- búsqueda de CVEs por tecnología y versión (NVD, diccionario CPE) ---------- */
const TEC_STOP=new Set(['plugin','plugins','version','versión','ver','v','de','the','for','para','theme','tema','app','software']);
let tecState={busy:false,found:null,unk:[],discard:0};

function tecParse(txt){
  let t=String(txt||'').trim(); let ver='';
  const m=t.match(/(?:^|\s)v?(\d+(?:[.\-]\w+)*)\s*$/i);
  if(m){ver=m[1]; t=t.slice(0,m.index).trim();}
  const words=t.toLowerCase().split(/[\s,;:/]+/).filter(w=>w&&!TEC_STOP.has(w));
  return {words,ver};
}
function verCmp(a,b){
  const pa=String(a).toLowerCase().split(/[.\-_+]/), pb=String(b).toLowerCase().split(/[.\-_+]/);
  for(let i=0;i<Math.max(pa.length,pb.length);i++){
    const x=pa[i]??'0', y=pb[i]??'0';
    const nx=/^\d+$/.test(x), ny=/^\d+$/.test(y);
    if(nx&&ny){const d=parseInt(x,10)-parseInt(y,10); if(d) return d<0?-1:1;}
    else if(x!==y) return x<y?-1:1;
  }
  return 0;
}
function tecJson(page){const a=page.indexOf('{'),b=page.lastIndexOf('}');if(a<0||b<a) throw {code:'parse'};try{return JSON.parse(page.slice(a,b+1));}catch(e){throw {code:'parse'};}}
const tecSleep=ms=>new Promise(r=>setTimeout(r,ms));
async function tecGet(url,max){
  for(let i=0;i<3;i++){
    const page=await browserGet(url,max);
    if(/403|429|rate limit|too many requests/i.test(page.slice(0,400)) && page.indexOf('{')<0){await tecSleep(7000);continue;}
    return tecJson(page);
  }
  throw {code:'rate'};
}

/* 1) productos candidatos, sacados de los CVEs que NVD ya ha analizado */
const TEC_ADDON=/addon|addons|_for_|extension|widgets?|kit$|pack$/;
async function tecProducts(words){
  const q=encodeURIComponent(words.join(' '));
  const j=await tecGet(`https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=${q}&noRejected&resultsPerPage=60`,900000);
  tecState.kwTotal=j.totalResults||0; tecState.kwFirst=j;
  const map=new Map();
  (j.vulnerabilities||[]).forEach(v=>(v.cve.configurations||[]).forEach(c=>(c.nodes||[]).forEach(n=>(n.cpeMatch||[]).forEach(m=>{
    if(!m.vulnerable) return; const f=String(m.criteria||'').split(':'); if(f.length<6) return;
    const key=`${f[2]}:${f[3]}:${f[4]}`;
    if(!map.has(key)) map.set(key,{key,part:f[2],vendor:f[3],product:f[4],tsw:f[10]&&f[10]!=='*'&&f[10]!=='-'?f[10]:'',ids:new Set()});
    map.get(key).ids.add(v.cve.id);}))));
  const ws=words.map(w=>w.toLowerCase());
  const prods=[...map.values()].map(p=>{
    const name=p.product.toLowerCase(), vend=p.vendor.toLowerCase(), hay=(vend+' '+name).replace(/[_-]/g,' ');
    let sc=p.ids.size;
    if(ws.includes(vend)) sc+=20;
    if(ws.includes(name)||ws.join('_')===name) sc+=15;
    sc+=ws.filter(w=>hay.includes(w)).length*5;
    if(TEC_ADDON.test(name)&&!ws.some(w=>/addon|extension|widget|pack|kit/.test(w))) sc-=25;
    const title=name.replace(/_/g,' ').replace(/\b\w/g,x=>x.toUpperCase());
    return {...p,n:p.ids.size,score:sc,title:(vend!==name&&!name.includes(vend)?vend.replace(/_/g,' ').replace(/\b\w/g,x=>x.toUpperCase())+' ':'')+title};
  });
  prods.forEach(p=>delete p.ids);
  return prods.sort((a,b)=>b.score-a.score).slice(0,8);
}
/* 2) CVEs del producto, paginados, con filtro local de versión */
function tecAffects(cve,prod,ver){
  let hit=null;
  const walk=nodes=>(nodes||[]).forEach(n=>{
    (n.cpeMatch||[]).forEach(m=>{
      if(!m.vulnerable) return;
      const f=String(m.criteria||'').split(':'); if(f[3]!==prod.vendor||f[4]!==prod.product) return;
      const v=f[5]; const r=[];
      if(m.versionStartIncluding) r.push('desde '+m.versionStartIncluding);
      if(m.versionStartExcluding) r.push('después de '+m.versionStartExcluding);
      if(m.versionEndIncluding) r.push('hasta '+m.versionEndIncluding+' incluida');
      if(m.versionEndExcluding) r.push('antes de '+m.versionEndExcluding);
      let txt, ok;
      if(v&&v!=='*'&&v!=='-'){txt='versión '+v; ok=!ver||verCmp(ver,v)===0;}
      else{
        txt=r.length?r.join(' y '):'todas las versiones';
        ok=!ver||(
          (!m.versionStartIncluding||verCmp(ver,m.versionStartIncluding)>=0)&&
          (!m.versionStartExcluding||verCmp(ver,m.versionStartExcluding)>0)&&
          (!m.versionEndIncluding||verCmp(ver,m.versionEndIncluding)<=0)&&
          (!m.versionEndExcluding||verCmp(ver,m.versionEndExcluding)<0));
      }
      if(!hit) hit={ok,txt,fix:m.versionEndExcluding||''};
      else if(ok&&!hit.ok) hit={ok,txt,fix:m.versionEndExcluding||''};
});
    if(n.children) walk(n.children);
  });
  (cve.configurations||[]).forEach(c=>walk(c.nodes));
  return hit;
}
function tecMetric(cve){
  const M=cve.metrics||{};
  for(const k of ['cvssMetricV31','cvssMetricV30']){const a=M[k]||[]; const x=a.find(e=>e.type==='Primary')||a[0]; if(x) return {score:x.cvssData.baseScore,vec:x.cvssData.vectorString,src:x.source};}
  const a=M.cvssMetricV40||[]; const x=a.find(e=>e.type==='Primary')||a[0]; if(x) return {score:x.cvssData.baseScore,vec:x.cvssData.vectorString,src:x.source,v4:true};
  return null;
}
function tecRow(cve,aff){
  const m=tecMetric(cve), vec=(m&&m.vec)||'';
  const g=k=>(vec.match(new RegExp('(?:^|/)'+k+':([A-Z])'))||[])[1];
  const av={N:'Red',A:'Adyacente',L:'Local',P:'Físico'}[g('AV')]||null, pr={N:'Ninguna',L:'Baja',H:'Alta'}[g('PR')]||null;
  const desc=((cve.descriptions||[]).find(d=>d.lang==='es')||(cve.descriptions||[]).find(d=>d.lang==='en')||{}).value||'';
  const rce=/remote code execution|ejecuci[oó]n remota|arbitrary code/i.test(desc);
  const kev=!!cve.cisaExploitAdd;
  const c={id:cve.id,kev,explotado:kev,cvss:m?Number(m.score):0,tipo:rce?'RCE':'',pr,av};
  const base=reglaBase(c); let p=base.p, why=base.t+'.';
  const e=getEpss(c); if(e&&p===3&&e.epss>=0.1){p=2;why='EPSS alto, '+(e.epss*100).toFixed(1)+' % de probabilidad de explotación.';}
  let ctxM='';
  if(ctxOn){const a=ajusteCtx(c,p,ctxOf(perfilAct)); p=a.p; ctxM=a.m;}
  const lib=has(cve.id);
  return {id:cve.id,p,why,ctxM,kev,kevAdd:cve.cisaExploitAdd||'',cvss:m?Number(m.score):null,v4:m&&m.v4,epss:e?e.epss:null,
    aff:aff?aff.txt:'',fix:aff?aff.fix:'',desc,status:cve.vulnStatus||'',pub:(cve.published||'').slice(0,10),lib,
    deduc:aff&&aff.deduc};
}

/* 3) CVEs aún sin configuración en NVD, versión deducida de la descripción */
function tecFromDesc(desc,ver){
  const d=desc.replace(/\s+/g,' ');
  let m;
  if((m=d.match(/up to,? and including,? (?:version )?v?([\d][\w.\-]*\d)/i))) return {txt:'hasta '+m[1]+' incluida (según la descripción)',ok:!ver||verCmp(ver,m[1])<=0,fix:'',deduc:true};
  if((m=d.match(/(?:from|versions?) v?([\d][\w.\-]*\d) (?:through|to) v?([\d][\w.\-]*\d)/i))) return {txt:`de ${m[1]} a ${m[2]} (según la descripción)`,ok:!ver||(verCmp(ver,m[1])>=0&&verCmp(ver,m[2])<=0),fix:'',deduc:true};
  if((m=d.match(/(?:through|<=)\s*v?([\d][\w.\-]*\d)/i))) return {txt:'hasta '+m[1]+' incluida (según la descripción)',ok:!ver||verCmp(ver,m[1])<=0,fix:'',deduc:true};
  if((m=d.match(/(?:before|prior to|<)\s*(?:version\s*)?v?([\d][\w.\-]*\d)/i))) return {txt:'antes de '+m[1]+' (según la descripción)',ok:!ver||verCmp(ver,m[1])<0,fix:m[1],deduc:true};
  return {txt:'versiones no indicadas, revísalo a mano',ok:null,fix:'',deduc:true};
}

async function tecCves(prod,ver,status){
  const out=[], seen=new Set(); let total=0, start=0, page=0;
  do{
    if(page>0) await tecSleep(6500);
    status(`Leyendo CVEs de ${prod.title} en NVD… ${start}${total?' de '+total:''}`);
    const j=await tecGet(`https://services.nvd.nist.gov/rest/json/cves/2.0?virtualMatchString=${encodeURIComponent(`cpe:2.3:${prod.part}:${prod.vendor}:${prod.product}`)}&noRejected&resultsPerPage=60&startIndex=${start}`,900000);
    total=j.totalResults||0;
    (j.vulnerabilities||[]).forEach(v=>{const c=v.cve; if(!c||seen.has(c.id)) return; seen.add(c.id); out.push(c);});
    start+=j.resultsPerPage||60; page++;
  }while(start<total && page<8);
  return {cves:out,total,truncated:start<total,seen};
}
async function tecPending(prod,words,ver,seen){
  let j=tecState.kwFirst;
  const tot=tecState.kwTotal||0;
  if(tot>60){ await tecSleep(6500); try{ j=await tecGet(`https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=${encodeURIComponent(words.join(' '))}&noRejected&resultsPerPage=100&startIndex=${Math.max(0,tot-100)}`,900000);}catch(e){return [];} }
  if(!j) return [];
  const ws=words.map(w=>w.toLowerCase());
  const phrase=prod.product.toLowerCase().replace(/_/g,' ');
  const needPhrase=!ws.includes(prod.product.toLowerCase())&&!ws.includes(phrase);
  const out=[];
  (j.vulnerabilities||[]).forEach(v=>{const c=v.cve; if(!c||seen.has(c.id)) return;
    if((c.configurations||[]).length) return;
    const desc=((c.descriptions||[]).find(d=>d.lang==='en')||{}).value||'';
    const dl=desc.toLowerCase();
    if(!ws.every(w=>dl.includes(w))) return;
    if(needPhrase&&!dl.includes(phrase)) return;
    const aff=tecFromDesc(desc,ver); if(aff.ok===false) return;
    out.push(tecRow(c,aff));});
  return out;
}
/* ---------- búsqueda abierta en internet + verificación en CVE.org ---------- */
const TEC_RE=/CVE-\d{4}-\d{4,7}/gi;
async function tecWeb(words,ver,say){
  const q=words.join(' ');
  const qs=[`${q}${ver?' '+ver:''} CVE`,`${q} vulnerability CVE`,`${q} security advisory CVE`];
  const ids=new Set();
  for(let i=0;i<qs.length;i++){
    say(`Buscando en internet… consulta ${i+1} de ${qs.length}`);
    const page=await browserGet('https://html.duckduckgo.com/html/?q='+encodeURIComponent(qs[i]),40000);
    (page.match(TEC_RE)||[]).forEach(x=>ids.add(x.toUpperCase()));
  }
  return ids;
}
async function tecOrg(id){
  const page=await browserGet(`https://cveawg.mitre.org/api/cve/${encodeURIComponent(id)}`,120000);
  return tecJson(page);
}
function tecOrgCheck(j,words,ver){
  const cna=((j.containers||{}).cna)||{};
  const desc=((cna.descriptions||[]).find(d=>/^en/.test(d.lang))||(cna.descriptions||[])[0]||{}).value||'';
  let title=(cna.title||'').trim();
  if(!title){title=desc.split(/(?<=\.)\s/)[0]||desc; if(title.length>160) title=title.slice(0,157)+'…';}
  const ws=words.map(w=>w.toLowerCase());
  const addonQ=ws.some(w=>/addon|extension|widget|pack|kit/.test(w));
  const affs=(cna.affected||[]).filter(a=>{
    const hay=`${a.vendor||''} ${a.product||''} ${a.packageName||''}`.toLowerCase();
    if(!ws.every(w=>hay.includes(w))) return false;
    if(!addonQ&&/addon|extension|widgets?\b|\bfor elementor|\bfor wordpress\b.*\bfor\b/.test((a.product||'').toLowerCase())) return false;
    if(!ws.includes('pro')&&/\bpro\b/.test((a.product||'').toLowerCase())&&!ws.some(w=>/pro\b/.test(w))) return false;
    return true;
  });
  if(!affs.length){
    const t=(title+' '+desc).toLowerCase();
    const rel=ws.every(w=>t.includes(w)) && (addonQ||!/addons?\b|extension|widgets? for|for elementor/.test(t));
    return {title,rel,state:rel?'unk':'out'};
  }
  if(!ver) return {title,rel:true,state:'yes'};
  let any=false,known=false;
  affs.forEach(a=>(a.versions||[]).forEach(v=>{
    if(v.status&&v.status!=='affected') return;
    const lo=v.version&&!/^(0|\*|n\/a|-)$/i.test(v.version)?v.version:null;
    if(!v.lessThan&&!v.lessThanOrEqual){ if(lo){known=true; if(verCmp(ver,lo)===0) any=true;} return; }
    known=true;
    const okLo=!lo||verCmp(ver,lo)>=0;
    const hi=v.lessThan||v.lessThanOrEqual; const okHi=/^\*$/.test(hi)?true:v.lessThan?verCmp(ver,v.lessThan)<0:verCmp(ver,v.lessThanOrEqual)<=0;
    if(okLo&&okHi) any=true;
  }));
  return {title,rel:true,state:any?'yes':(known?'no':'unk')};
}
/* ---------- Exploit-DB, exploits públicos de la tecnología ---------- */
const EDB_RE=/exploit-db\.com\/exploits\/(\d{3,6})/gi;
async function edbIds(words,ver,say){
  const q=words.join(' ');
  const qs=[`site:exploit-db.com/exploits ${q}${ver?' '+ver:''}`,`site:exploit-db.com/exploits ${q}`];
  const ids=new Set();
  for(let i=0;i<qs.length;i++){
    say(`Buscando exploits públicos en Exploit-DB… consulta ${i+1} de ${qs.length}`);
    const page=await browserGet('https://html.duckduckgo.com/html/?q='+encodeURIComponent(qs[i]),40000);
    let m; EDB_RE.lastIndex=0; while((m=EDB_RE.exec(page))) ids.add(m[1]);
    if(ids.size>=10) break;
  }
  return [...ids].slice(0,10);
}
function edbParse(id,page){
  const t=page.replace(/\r/g,'');
  const pick=re=>{const m=t.match(re);return m?m[1].trim():'';};
  const head=t.split(/EDB-ID\s*:/i)[0]||'';
  const lines=head.split('\n').map(x=>x.trim()).filter(x=>x.length>8&&/ - /.test(x)&&!/exploit database|offsec|search exploit/i.test(x));
  let title=lines.length?lines[lines.length-1]:'';
  if(!title){const m=t.match(/^\s*(.+?) - [A-Za-z0-9_ ]+ (?:webapps|remote|local|dos) Exploit/im); if(m) title=m[1];}
  const cveTxt=pick(/CVE\s*:\s*([\d\-,\s]+?)(?:\n|Author|Type|$)/i);
  const cves=(cveTxt.match(/\d{4}-\d{4,7}/g)||[]).map(x=>'CVE-'+x);
  return {id,title:title.slice(0,200),cves,type:pick(/Type\s*:\s*([A-Za-z ]{2,20}?)\s*(?:\n|Platform)/i),plat:pick(/Platform\s*:\s*([A-Za-z0-9_ ]{2,30}?)\s*(?:\n|Date)/i),date:pick(/Date\s*:\s*(\d{4}-\d{2}-\d{2})/i)};
}
async function edbRun(words,ver,say){
  const ids=await edbIds(words,ver,say); const out=[]; const ws=words.map(w=>w.toLowerCase());
  for(let i=0;i<ids.length;i++){
    say(`Leyendo exploits de Exploit-DB… ${i+1} de ${ids.length}`);
    let r;
    try{ r=edbParse(ids[i],await browserGet(`https://www.exploit-db.com/exploits/${ids[i]}`,8000)); }catch(e){ r={id:ids[i],title:'',cves:[],type:'',plat:'',date:''}; }
    if(r.title&&!ws.every(w=>r.title.toLowerCase().includes(w))) continue;
    r.verMatch=!!(ver&&r.title&&r.title.includes(ver));
    out.push(r);
  }
  return out;
}
function tecRender(){
  const res=document.getElementById('tecRes'), sum=document.getElementById('tecSum');
  const {found,unk,discard,label}=tecState;
  if(!found){res.innerHTML='';sum.innerHTML='';return;}
  const ord=(a,b)=>{const [,ya,na]=a.id.split('-'),[,yb,nb]=b.id.split('-');return (+yb-+ya)||(+nb-+na);};
  found.sort(ord); unk.sort(ord);
  sum.innerHTML=found.length
    ?`<b>${found.length}</b> CVE${found.length>1?'s':''} para ${esc(label)}.`
    :`<b>Ningún CVE conocido afecta a ${esc(label)}.</b>`;
  const edb=tecState.edb||[], byCve={};
  edb.forEach(x=>x.cves.forEach(c=>{(byCve[c]=byCve[c]||[]).push(x.id);}));
  const row=r=>`<li class="tecli"><span><a class="cid" href="https://nvd.nist.gov/vuln/detail/${encodeURIComponent(r.id)}" target="_blank" rel="noopener">${esc(r.id)}</a>${byCve[r.id]?`<a class="xpl" href="https://www.exploit-db.com/exploits/${encodeURIComponent(byCve[r.id][0])}" target="_blank" rel="noopener" title="Hay un exploit público en Exploit-DB">Exploit público</a>`:''}</span><span>${esc(r.title)}</span></li>`;
  const q=encodeURIComponent(tecState.q||'');
  const erow=x=>`<li class="tecli"><a class="cid" href="https://www.exploit-db.com/exploits/${encodeURIComponent(x.id)}" target="_blank" rel="noopener">EDB-${esc(x.id)}</a><span>${esc(x.title||'Exploit sin título leído, ábrelo en Exploit-DB')}<span class="edbmeta">${[x.type,x.plat,x.date?fmtF(x.date):'',x.cves.length?x.cves.join(', '):'sin CVE asociado'].filter(Boolean).map(esc).join(' · ')}${x.verMatch?' · <span class="edbver">menciona tu versión</span>':''}</span></span></li>`;
  let h='';
  if(found.length) h+=`<ul class="teclist">${found.map(row).join('')}</ul>`;
  if(unk.length) h+=`<h3 class="tech3">Sin versiones publicadas, compruébalos</h3><ul class="teclist">${unk.map(row).join('')}</ul>`;
  if(discard) h+=`<p class="przhint">${discard} CVE${discard>1?'s':''} del mismo producto encontrado${discard>1?'s':''} no afecta${discard>1?'n':''} a esta versión y se han descartado.</p>`;
  if(tecState.edbDone){
    h+=`<h3 class="tech3">Exploits públicos en Exploit-DB</h3>`;
    h+=edb.length?`<ul class="teclist">${edb.map(erow).join('')}</ul>`:`<p class="przhint">No he encontrado exploits públicos en Exploit-DB para esta tecnología.</p>`;
    h+=`<p class="edblink"><a href="https://www.exploit-db.com/search?q=${q}" target="_blank" rel="noopener">Ver la búsqueda completa en Exploit-DB</a></p>`;
    if(edb.length) h+=`<p class="przhint">Que exista un exploit público no significa que tu instalación sea vulnerable. Compara la versión del título con la tuya y usa esta lista para priorizar el parche, nunca para probar el exploit fuera de tu laboratorio.</p>`;
  }
  if(found.length||unk.length) h+=`<div class="przacts"><button class="btn ghost" id="tecToPrz">Enviar la lista al Priorizador</button></div>`;
  res.innerHTML=h;
}
async function tecRun(){
  if(tecState.busy) return;
  const st=document.getElementById('tecStatus'); let gen=tecGen; const say=t=>{if(gen===tecGen) st.textContent=t;};
  if(!mcp){say('La búsqueda usa el navegador de Claude y solo funciona dentro de la vista del artefacto en Claude.');return;}
  const {words,ver}=tecParse(document.getElementById('tecIn').value);
  if(!words.length){say('Escribe una tecnología, por ejemplo WordPress Elementor 3.18.0.');return;}
  gen=++tecGen;
  tecState={busy:true,q:words.join(' '),ver,label:words.join(' ')+(ver?' '+ver:''),found:null,unk:[],discard:0};
  document.getElementById('tecGo').disabled=true; tecRender();
  const cand=new Map(); // id -> origen
  const fails=[];
  try{ (await tecWeb(words,ver,say)).forEach(id=>cand.set(id,'web')); }catch(e){fails.push('el buscador web ('+brError(e,'').replace(/<[^>]+>/g,'')+')');}
  try{
    say('Consultando NVD…');
    const prods=await tecProducts(words);
    if(prods.length){ await tecSleep(6500); const r=await tecCves(prods[0],ver,say);
      r.cves.forEach(c=>{const a=tecAffects(c,prods[0],ver); if(a&&a.ok) cand.set(c.id,'nvd');}); }
  }catch(e){fails.push('NVD');}
  let edb=[];
  try{ edb=await edbRun(words,ver,say); edb.forEach(x=>x.cves.forEach(c=>{if(!cand.has(c)) cand.set(c,'edb');})); }catch(e){fails.push('Exploit-DB');}
  tecState.edb=edb; tecState.edbDone=true;
  const found=[],unk=[]; let discard=0, n=0;
  for(const [id,src] of cand){
    n++; say(`Comprobando en CVE.org… ${n} de ${cand.size}`);
    try{
      const ch=tecOrgCheck(await tecOrg(id),words,ver);
      if(src==='nvd'){found.push({id,title:ch.title});continue;}
      if(!ch.rel) continue;
      if(ch.state==='yes') found.push({id,title:ch.title});
      else if(ch.state==='unk') unk.push({id,title:ch.title});
      else discard++;
    }catch(e){ if(src==='nvd') found.push({id,title:'Afecta según NVD'}); }
  }
  if(gen!==tecGen) return;
  Object.assign(tecState,{found,unk,discard,busy:false});
  tecRender();
  say(`Búsqueda del ${fmtF(new Date().toISOString().slice(0,10))}. ${cand.size} CVEs candidatos revisados en CVE.org y ${edb.length} exploit${edb.length===1?'':'s'} público${edb.length===1?'':'s'} en Exploit-DB.${fails.length?' No respondió '+fails.join(' ni ')+'.':''}`);
  document.getElementById('tecGo').disabled=false;
}
var tecGen=0;
function tecClear(){
  tecGen++; tecState={busy:false,found:null,unk:[],discard:0,edb:[],edbDone:false};
  document.getElementById('tecIn').value='';
  document.getElementById('tecStatus').textContent='';
  document.getElementById('tecGo').disabled=false;
  tecRender(); document.getElementById('tecIn').focus();
}
function tecBind(){
  document.getElementById('tecClear').addEventListener('click',tecClear);
  document.getElementById('tecGo').addEventListener('click',()=>tecRun());
  document.getElementById('tecIn').addEventListener('keydown',e=>{if(e.key==='Enter')tecRun();});
  document.getElementById('tecRes').addEventListener('click',e=>{
    if(e.target.id==='tecToPrz'){const ids=[...tecState.found,...tecState.unk].map(x=>x.id);
      document.getElementById('przIn').value=ids.join('\n'); showTab('priorizar'); try{history.replaceState(null,'','#priorizar')}catch(_){}
      przRun(false);}
  });
}
renderEnv(); renderCtx(); renderGlos(); drawScore(); renderAll(); tecBind(); przBind();
showTab((location.hash||'').replace('#',''));
