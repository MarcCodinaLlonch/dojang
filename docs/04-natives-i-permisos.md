# 04 · Funcionalitats natives i permisos

## Plugins
| Plugin | Paquet | Ús dins l'app | Pantalla |
|---|---|---|---|
| Càmera | `@capacitor/camera` (8.2.7, instal·lat a la Fase 7; `Camera.takePhoto`, com a RenfeLiveMap) | Foto pròpia fent la tècnica | Detall de tècnica |
| Haptics | `@capacitor/haptics` (ja ve a la plantilla) | Vibració curta en marcar "La domino" | Detall, Poomsaes |
| Network | `@capacitor/network` (8.0.1, instal·lat a la Fase 7) | Avís sense connexió + enllaços de vídeo desactivats | Totes (avís), Detall i Poomsaes (enllaços) |

Cap altre plugin. De la plantilla (Fase 8, A-a): fora `@capacitor/status-bar` (no es feia servir). Es mantenen, sense codi propi perquè els fa servir Ionic: `@capacitor/app` (el botó enrere d'Android, per tornar del detall o de Tècniques a Inici) i `@capacitor/keyboard` (Ionic amaga la barra de tabs quan s'obre el teclat; sense el plugin quedava flotant al mig de la pantalla, provat a l'emulador). Cap dels dos afegeix permisos. Al registre d'Android surt `Keyboard.getResizeMode … UNIMPLEMENTED`: Ionic pregunta una opció que només existeix a iPhone i continua; no és cap error de l'app.
Després d'instal·lar-ne un: `ionic build && npx cap sync android`.

## Com s'integren (estil de classe)
- **Càmera**: funció `async takePhoto()` a la pàgina, amb `try/catch` i l'error mostrat amb `IonText color="danger"`. Si l'usuari cancel·la, no es mostra cap error.
- **Haptics**: `Haptics.impact({ style: ImpactStyle.Light })` dins `try/catch`. Si falla, l'acció es fa igualment (la vibració és un extra).
- **Network**: `Network.getStatus()` a l'inici + `Network.addListener('networkStatusChange', …)` dins un `useEffect` amb neteja (`listener.remove()`). L'estat `online` es guarda a `App.tsx` i es passa per props a les pàgines que el necessiten.
- **Enllaços de vídeo**: botó que obre l'URL de YouTube fora de l'app. Si `video` és buit, el botó no surt. Desactivat i amb el text "Necessites connexió per veure el vídeo" si `online === false`. Comprovar al mòbil que s'obre l'app de YouTube o el navegador.

## Fotos i `localStorage`
`localStorage` té un límit d'espai (uns pocs MB):
- Una sola foto per tècnica (una de nova substitueix l'anterior).
- Qualitat i mida reduïdes en fer la foto (consultar les opcions de `takePhoto` a la documentació de Capacitor 8).
- En desar, `try/catch`: si l'espai s'esgota, missatge "No queda espai per a més fotos. Esborra'n alguna." i l'app continua funcionant.
- Botó per esborrar la foto d'una tècnica.
- Fet (Fase 7): `takePhoto({ quality: 50, targetWidth: 800, targetHeight: 800 })` → `fetch(webPath)` → blob → `FileReader.readAsDataURL` → text `data:image/jpeg;base64,…` desat a `localStorage` (uns 100–150 KB per foto, unes 30 fotos).

## Permisos Android
Regla: **exactament els necessaris**. Revisar `android/app/src/main/AndroidManifest.xml` després de cada `cap sync` i al final.

| Permís | Qui el necessita |
|---|---|
| `INTERNET` | API (ve per defecte) |
| `ACCESS_NETWORK_STATE` | Network (el posa el manifest del plugin; Android el fusiona en compilar) |
| `VIBRATE` | Haptics (el posa el manifest del plugin; Android el fusiona en compilar) |
| Càmera | **Cap** (decisió a, 29/11). Segons la documentació de la v8, el plugin només demana `CAMERA` si l'app el declara; si no, obre l'app de càmera del sistema, que ja té el seu permís. Sense galeria ni emmagatzematge (`saveToGallery` és `false`) |
| `…DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` | La llibreria `androidx` (l'afegeix sola a totes les apps). És intern de l'app i no surt a Ajustos |

Prohibit: ubicació, micròfon, contactes, notificacions i qualsevol altre.

### Revisió final (Fase 8, emulador amb Android 17)
- Manifest final (fusionat en compilar): `INTERNET`, `ACCESS_NETWORK_STATE`, `VIBRATE` i el permís intern d'`androidx`. Cap de càmera, galeria, emmagatzematge ni ubicació.
- Ajustos → Apps → Dojang → Permisos: "No permissions allowed" i "No permissions denied" (l'usuari no ha d'acceptar ni denegar res).
- Hi surt **"Nearby devices"** a "Allowed to keep app working": és `ACCESS_LOCAL_NETWORK`, que **no és al nostre manifest**. Android 17 el concedeix sol, per compatibilitat, a les apps amb `INTERNET` fetes per a versions anteriors (la nostra té `targetSdk` 36). En un mòbil amb Android 16 o anterior no surt.
- En Android 17 apareix `ACCESS_LOCAL_NETWORK`: no el declara l'app; el sistema el concedeix implícitament a les apps amb `INTERNET` que apunten a SDK < 37.

## Casos d'error
| Plugin | Cas | Comportament |
|---|---|---|
| Càmera | Permís denegat | No passa amb la decisió a (l'app no declara `CAMERA`). Si el plugin retornés igualment un error de permís: "Per fer la foto cal permís de càmera. Pots activar-lo a Ajustos." L'app continua |
| Càmera | Cancel·lar | Res, sense error |
| Càmera | Sense espai a `localStorage` | "No queda espai per a més fotos. Esborra'n alguna." La foto no es desa |
| Càmera | Qualsevol altre error | "No s'ha pogut fer la foto. Torna-ho a provar." |
| Haptics | No disponible (navegador) | L'acció es fa igualment |
| Network | Es perd la connexió | Avís visible; vídeos desactivats; el que ja s'ha carregat es continua veient i les càrregues noves mostren error + "Torna-ho a provar" |
| Network | Torna la connexió | L'avís desapareix sol |
