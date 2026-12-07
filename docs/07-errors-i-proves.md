# 07 · Errors i pla de proves

> El professor ho provarà tot. Cada fila s'ha de provar **al mòbil o emulador** abans d'entregar.

## Pla de proves
| # | Prova | Resultat esperat | OK? |
|---|---|---|---|
| 1 | Obrir l'app per primer cop | Obre sense tancar-se, pantalla inicial clara | ☑ (F8; `adb shell pm clear` + captura) |
| 2 | Navegar per totes les tabs i tornar enrere des de cada detall | Mai quedar atrapat | ☑ (F8) |
| 3 | Cercar amb resultats | Loading → llista | ☑ (F3) |
| 4 | Cercar sense resultats | Missatge "no s'ha trobat res" | ☑ (F3) |
| 5 | Mode avió i obrir l'app | Avís sense connexió, l'app no peta, dades desades visibles | ☑ (F7) |
| 6 | Treure internet a mitja càrrega | Error visible + reintentar | ☑ (F3) |
| 7 | Recuperar connexió | L'avís desapareix / es pot tornar a cercar | ☑ (F7) |
| 8 | Denegar permís de càmera | Missatge clar, l'app continua | — No aplica: l'app no demana permís de càmera (`04`) |
| 8b | Denegar el permís de càmera a l'app Càmera del sistema (Ajustos) i fer una foto des de Dojang | Dojang no peta ni mostra cap error; la càmera del sistema demana el permís o es tanca | ☑ (F8: la Càmera avisa i es tanca; Dojang ho rep com a cancel·lació, sense error ni tancar-se) |
| 9 | Cancel·lar la càmera | Sense error | ☑ (F7) |
| 10 | Denegar permís i tornar-ho a provar | Explica com activar-lo | — No aplica (com la 8) |
| 11 | Tancar i reobrir l'app | Les dades desades es mantenen | ☑ (F4) |
| 12 | Girar / pantalla petita | Res tallat | ☑ (F8; horitzontal i 720×1280 a 320 dpi amb `adb shell wm`) |
| 13 | Revisar permisos a Ajustos d'Android | Només els necessaris | ☑ (F8: "No permissions allowed" / "No permissions denied"; "Nearby devices" el posa Android 17, veure `04`. 07/12, APK v1.0, `adb shell dumpsys package cat.dojang.app`: install `INTERNET`, `ACCESS_NETWORK_STATE`, `VIBRATE` (granted); runtime `ACCESS_LOCAL_NETWORK` granted amb `REVOKE_WHEN_REQUESTED`, que no és al manifest: concessió implícita d'Android 17) |
| 14 | Inici: triar cinturó → tocar una categoria | Tècniques amb els filtres aplicats i visibles | ☑ (F6) |
| 15 | Treure filtres a Tècniques | Torna la llista completa | ☑ (F3) |
| 16 | "Només les que no domino" amb tot dominat | Estat buit amb missatge | ☑ (F4) |
| 17 | Mode repàs: tocar una targeta | Mostra/amaga traducció i fonètica | ☑ (F4) |
| 18 | Marcar "La domino" | Vibra, toast, el progrés d'Inici s'actualitza | ☑ (F7; vibració comprovada amb `dumpsys vibrator_manager`) |
| 19 | Vídeo amb connexió / sense connexió | S'obre YouTube / botó desactivat amb explicació | ☑ (F7) |
| 20 | Tècnica sense hangul o sense vídeo | No surt ni "undefined" ni parèntesis buits ni botó trencat | ☑ (F3) |
| 21 | Fer moltes fotos fins a omplir l'espai | Missatge clar, l'app no peta | ☑ (F7; `localStorage` omplert des de l'ordinador, veure a sota) |
| 22 | Obrir un detall amb un id que no existeix (`/tecniques/9999`) | "Aquesta tècnica no existeix." + "Torna a Tècniques", sense "Torna-ho a provar" | ☑ (F3; text nou provat per l'usuari el 07/12) |
| 22b | Obrir una ruta que no existeix (`/xyz`) | Porta a Inici | ☑ (07/12, usuari) |
| 22c | Connexió molt lenta (throttling a DevTools) | Al cap de 10 s, "…l'API tarda massa a respondre" + "Torna-ho a provar" | ☑ (07/12, usuari) |
| 23 | Inici sense connexió amb un cinturó desat | El cinturó triat es manté; els requisits mostren l'error + "Torna-ho a provar" | ☑ (F8; amb la memòria cau buidada: error + un sol "Torna-ho a provar" ho torna a carregar tot, amb el cinturó desat) |
| 24 | Tècniques: triar un Examen sense connexió | Error de l'examen + "Torna-ho a provar"; "Treure filtres" torna a la llista | ☑ (F8) |
| 25 | Detall d'una tècnica amb imatge (amb connexió / sense i sense memòria cau) i d'una sense imatge | Es veu la imatge sota la traducció / "No s'ha pogut carregar la imatge." / no surt res | ☑ (07/12, APK v1.0) |

**Prova final (07/12)**: totes les proves repetides per l'usuari amb l'APK final `apk/Dojang-v1.0.apk` a l'emulador (Pixel 9, API 37), inclòs tancar i reobrir l'app des de recents: totes superades. La 8 i la 10 continuen sense aplicar (l'app no demana permís de càmera).

## Com simular errors
- Sense internet: mode avió al mòbil; a l'emulador, botó de xarxa o `Extended controls → Cellular`.
- Revocar permisos: Ajustos → Aplicacions → [app] → Permisos.
- Esborrar dades: Ajustos → Aplicacions → [app] → Emmagatzematge → Esborrar dades.
- Navegador: DevTools → Network → **Offline** + **Disable cache**, i **sense refrescar** (si es refresca, Chrome mostra el dinosaure perquè `ionic serve` tampoc respon). Sense "Disable cache", els JSON de GitHub Pages es poden servir de la memòria cau (uns 10 minuts).
- Emulador des de la terminal (`adb` és a `%LOCALAPPDATA%\Android\Sdk\platform-tools\`):
  - Buidar la memòria cau (no esborra les dominades): `adb shell am force-stop cat.dojang.app` i després `adb shell pm trim-caches 999G`. Cal fer-ho per provar "sense connexió" de debò: si no, la WebView fa servir els JSON que ja tenia (GitHub Pages en deixa guardar uns 10 minuts) i es veu tot.
  - Mode avió: `adb shell cmd connectivity airplane-mode enable` / `disable`.
  - Teclat: si s'escriu amb el teclat de l'ordinador, Gboard creu que hi ha un teclat físic i es plega en una bombolla rodona amb ☰ (no és de l'app). Tocar-la → "Show on-screen keyboard". Per escriure des de la terminal: `adb shell input text chagui`.
  - Vibració (l'emulador no vibra): `adb shell dumpsys vibrator_manager` → "Recent vibrations" ha de tenir una línia de `cat.dojang.app`.
  - Omplir el `localStorage` (prova 21) sense fer 30 fotos: amb l'app oberta (build de depuració), `adb forward tcp:9229 localabstract:webview_devtools_remote_<pid>` (`adb shell pidof cat.dojang.app`) i executar a la WebView un `setItem` d'una clau de prova fins que falli. També es pot fer des de `chrome://inspect` → Dojang → Console. Després, `removeItem` de la clau de prova i `adb forward --remove tcp:9229`. Mentre és ple, tampoc es desen les dominades (sense error visible).

## Registre de bugs
| Data | Bug | Causa | Solució | Estat |
|---|---|---|---|---|
| 29/11 | En escriure al cercador, la barra de tabs queda flotant per sobre del teclat | S'havia tret `@capacitor/keyboard` (Fase 8): Ionic el fa servir per saber quan s'obre el teclat | Tornat a instal·lar (8.0.6) i justificat a `04` | Resolt: amb el teclat obert la barra no surt i torna en tancar-lo |
| 29/11 | Prova 23: Inici sense connexió i sense res a la memòria cau demana "Torna-ho a provar" dues vegades | En obrir, fallen les dues càrregues (`loadDades` i `loadDetall`), però el botó principal només repeteix la primera | El botó principal crida `reintentar()`, que repeteix `loadDades` i `loadDetall` | Resolt (reprovat a l'emulador) |
