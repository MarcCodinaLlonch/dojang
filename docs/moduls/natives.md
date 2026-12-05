# Mòdul: Natives (Network, Haptics, Càmera)

- Ruta: — (estat a `App.tsx` i components comuns)
- Fitxers: `src/App.tsx`, `src/components/AvisConnexio.tsx`, `src/components/BotoVideo.tsx` + `.css`, `src/components/BotoDomino.tsx`, `src/components/FotoTecnica.tsx` + `.css`
- Estat: validat a l'emulador (Fase 7: Network, Haptics i Càmera)

## Què fa
- **Network**: si no hi ha connexió, franja taronja (`AvisConnexio`, `IonToolbar color="warning"`) sota el títol de les 5 pàgines: "Sense connexió. Pots continuar veient el que ja s'ha carregat." Desapareix sola quan torna la connexió. La separació entre la icona i el text és a `AvisConnexio.css` (Fase 9).
- **Vídeos** (`BotoVideo`, al detall i a Poomsaes): botó "Vídeo" (estil base `.boto-app` d'`App.css`; el logo de YouTube vermell, a `BotoVideo.css`) si hi ha `video`; sense connexió, desactivat i amb "Necessites connexió per veure el vídeo.".
- **Haptics**: vibració curta (`ImpactStyle.Light`) en tocar "La domino" (`BotoDomino`, al detall i a Poomsaes). No vibra en tocar "Ja no la domino".

- **Càmera** (`FotoTecnica`, al detall): targeta "La meva foto" amb la foto o el text "Fes-te una foto fent la tècnica per veure com et surt."; botó "Fer-me una foto" / "Canviar la foto" (desactivat mentre es fa) i "Esborrar la foto" (tots dos amb la forma de `.boto-app`; la foto, fons negre i text blanc, i esborrar, text vermell d'avís, a `FotoTecnica.css`).

## Dades i estat
- Font de dades: plugin `@capacitor/network` 8.0.1.
- `useState` a `App.tsx`: `online` (comença a `true` perquè l'avís no surti abans de saber-ho).
- `useEffect` a `App.tsx`: `Network.getStatus()` (dins `try/catch`) + `Network.addListener('networkStatusChange')`; la neteja treu el listener (`addListener` retorna una promesa, per això `listener.then((handle) => handle.remove())`).
- Props: `online` → les 5 pàgines · `fotos` + `onCanviarFoto` → `TecnicaDetallPage` → `FotoTecnica` (veure `persistencia.md`).

## Estats de la UI
- Amb connexió: no es veu res.
- Sense connexió: franja + vídeos desactivats. Les càrregues noves mostren el seu error amb "Torna-ho a provar" (`EstatCarrega`).
- Error del plugin: no es mostra l'avís (les càrregues ja ensenyen el seu error).
- Càmera: cancel·lar → res · sense espai → "No queda espai per a més fotos. Esborra'n alguna." · error de permís (no hauria de passar) → instruccions d'Ajustos · altres → "No s'ha pogut fer la foto. Torna-ho a provar.".

## Decisions i notes
- Fase 7 · Avís com a franja a cada pàgina amb un component comú (A-a), no un toast global.
- Fase 7 · No es torna a carregar sol en recuperar la connexió: l'usuari toca "Torna-ho a provar".
- Fase 7 · El vídeo s'obre amb un enllaç `target="_blank"`: Capacitor obre les URL externes fora de l'app (navegador o app de YouTube). Sense dependències noves.
- Haptics: `vibrar()` dins `try/catch` i sense `await` al clic: la vibració és un extra i mai frena ni trenca l'acció (al navegador no fa res).
- Càmera (decisió a): sense permís `CAMERA` al manifest. El plugin el demana només si està declarat; sense, obre l'app de càmera del sistema. El cancel·lar es detecta perquè el missatge d'error conté "cancel".
- Càmera: el `webPath` és temporal, per això es passa a base64 (`llegirComDataUrl`) abans de desar-la.
- Permís `VIBRATE`: igual que `ACCESS_NETWORK_STATE`, el declara el manifest del plugin.
- Permís `ACCESS_NETWORK_STATE`: el declara el manifest del plugin i Android el fusiona sol en compilar; no cal posar-lo a `AndroidManifest.xml`.
