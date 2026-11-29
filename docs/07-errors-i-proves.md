# 07 · Errors i pla de proves

> El professor ho provarà tot. Cada fila s'ha de provar **al mòbil o emulador** abans d'entregar.

## Pla de proves
| # | Prova | Resultat esperat | OK? |
|---|---|---|---|
| 1 | Obrir l'app per primer cop | Obre sense tancar-se, pantalla inicial clara | ☐ |
| 2 | Navegar per totes les tabs i tornar enrere des de cada detall | Mai quedar atrapat | ☐ |
| 3 | Cercar amb resultats | Loading → llista | ☑ (F3) |
| 4 | Cercar sense resultats | Missatge "no s'ha trobat res" | ☑ (F3) |
| 5 | Mode avió i obrir l'app | Avís sense connexió, l'app no peta, dades desades visibles | ☑ (F7) |
| 6 | Treure internet a mitja càrrega | Error visible + reintentar | ☑ (F3) |
| 7 | Recuperar connexió | L'avís desapareix / es pot tornar a cercar | ☑ (F7) |
| 8 | Denegar permís de càmera | Missatge clar, l'app continua | — No aplica: l'app no demana permís de càmera (`04`) |
| 9 | Cancel·lar la càmera | Sense error | ☑ (F7) |
| 10 | Denegar permís i tornar-ho a provar | Explica com activar-lo | — No aplica (com la 8) |
| 11 | Tancar i reobrir l'app | Les dades desades es mantenen | ☑ (F4) |
| 12 | Girar / pantalla petita | Res tallat | ☐ |
| 13 | Revisar permisos a Ajustos d'Android | Només els necessaris | ☐ |
| 14 | Inici: triar cinturó → tocar una categoria | Tècniques amb els filtres aplicats i visibles | ☑ (F6) |
| 15 | Treure filtres a Tècniques | Torna la llista completa | ☑ (F3) |
| 16 | "Només les que no domino" amb tot dominat | Estat buit amb missatge | ☑ (F4) |
| 17 | Mode repàs: tocar una targeta | Mostra/amaga traducció i fonètica | ☑ (F4) |
| 18 | Marcar "La domino" | Vibra, toast, el progrés d'Inici s'actualitza | ☑ (F7; vibració comprovada amb `dumpsys vibrator_manager`) |
| 19 | Vídeo amb connexió / sense connexió | S'obre YouTube / botó desactivat amb explicació | ☑ (F7) |
| 20 | Tècnica sense hangul o sense vídeo | No surt ni "undefined" ni parèntesis buits ni botó trencat | ☑ (F3) |
| 21 | Fer moltes fotos fins a omplir l'espai | Missatge clar, l'app no peta | ☑ (F7; `localStorage` omplert des de l'ordinador, veure a sota) |
| 22 | Obrir un detall amb un id que no existeix (`/tecniques/9999`) | Missatge d'error + tornar | ☑ (F3) |

## Com simular errors
- Sense internet: mode avió al mòbil; a l'emulador, botó de xarxa o `Extended controls → Cellular`.
- Revocar permisos: Ajustos → Aplicacions → [app] → Permisos.
- Esborrar dades: Ajustos → Aplicacions → [app] → Emmagatzematge → Esborrar dades.
- Navegador: DevTools → Network → **Offline** + **Disable cache**, i **sense refrescar** (si es refresca, Chrome mostra el dinosaure perquè `ionic serve` tampoc respon). Sense "Disable cache", els JSON de GitHub Pages es poden servir de la memòria cau (uns 10 minuts).
- Emulador des de la terminal (`adb` és a `%LOCALAPPDATA%\Android\Sdk\platform-tools\`):
  - Buidar la memòria cau (no esborra les dominades): `adb shell am force-stop cat.dojang.app` i després `adb shell pm trim-caches 999G`.
  - Mode avió: `adb shell cmd connectivity airplane-mode enable` / `disable`.
  - Vibració (l'emulador no vibra): `adb shell dumpsys vibrator_manager` → "Recent vibrations" ha de tenir una línia de `cat.dojang.app`.
  - Omplir el `localStorage` (prova 21) sense fer 30 fotos: amb l'app oberta (build de depuració), `adb forward tcp:9229 localabstract:webview_devtools_remote_<pid>` (`adb shell pidof cat.dojang.app`) i executar a la WebView un `setItem` d'una clau de prova fins que falli. També es pot fer des de `chrome://inspect` → Dojang → Console. Després, `removeItem` de la clau de prova i `adb forward --remove tcp:9229`. Mentre és ple, tampoc es desen les dominades (sense error visible).

## Registre de bugs
| Data | Bug | Causa | Solució | Estat |
|---|---|---|---|---|
