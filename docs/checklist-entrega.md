# Checklist d'entrega

## De l'enunciat
- [x] Mínim 3 pantalles o vistes.
- [x] La navegació funciona correctament (mai quedar atrapat).
- [x] Consumeix una API externa real.
- [x] Loading i errors gestionats i visibles.
- [x] Es pot interactuar amb les dades (cerca/filtre/detall/…).
- [x] Mínim 2 natives integrades (objectiu: 3).
- [x] Permisos provats al dispositiu o emulador (acceptar i denegar). L'app no en demana cap; denegar el de l'app Càmera del sistema provat (8b).
- [x] L'app funciona a Android.
- [x] APK instal·lable generada.
- [x] Codi pujat a GitHub. (Commit `5c50054`, 07/12.)
- [x] `node_modules` NO és al repo.
- [x] README explica API, plugins, execució i compilació.
- [x] L'APK correspon a l'última versió del codi. (07/12: el JS i el CSS de l'APK són idèntics als d'un build del commit `a10ffbc`.)
- [x] Última prova completa feta. (07/12, amb l'APK final a l'emulador Pixel 9, API 37; veure `07`.)

## Notes del professor
- [x] No hi ha res fet que no s'hagi vist a classe (o està aprovat i justificat).
- [x] Arquitectura = la de classe.
- [x] Només els permisos necessaris a `AndroidManifest.xml` (revisat el manifest final a la Fase 8 i amb l'APK final el 07/12, veure `04`).
- [x] Proves sense internet i amb permisos denegats superades (proves 5, 6, 7, 8b, 19, 23 i 24).
- [x] Peticions a l'API limitades al que es mostra.
- [x] Codi tabulat, comentaris estratègics, sense codi mort ni `console.log`.
- [x] CSS ordenat i **sense estils no utilitzats**; fitxers del template eliminats.
- [x] README: nom, descripció (com per a un client), objectiu, API (lliure o no), funcionalitats, plugins, execució, compilació, captures.
- [x] Carpeta `docs/` completa i actualitzada; `CLAUDE.md` a l'arrel.
- [x] APK a `apk/` a l'arrel.
- [x] `npm install` funciona en un clon net del repo. (07/12: clon del commit `a10ffbc` → `npm install` + `npm run build` correctes.)

## Dojang
- [x] L'API (`dojang-api` a GitHub Pages) respon el dia de l'entrega. (07/12/2026: els 8 fitxers que demana l'app, p. ex. `https://marccodinallonch.github.io/dojang-api/api/tecniques.json`, responen 200 amb JSON vàlid.)
- [x] README: explica que l'API és pròpia, pública i sense claus, amb l'enllaç al repositori i la font (programa RFET).
- [x] Cap tècnica o poomsae mostra camps buits trencats ("undefined", parèntesis buits).
- [x] Les dades del meu examen estan revisades per mi. (07/12: contingut de `db.json` revisat per l'usuari.)
- [x] Res del "Fora d'abast" de `01-idea.md` s'ha colat al codi.

## Mail d'entrega
- [x] URL del repositori GitHub
- [x] APK (adjunt o enllaç)
- [x] Observacions per provar l'app (dir-hi que la càmera no demana permís, perquè fa servir l'app de càmera del sistema, i que per això les proves de denegar-lo no hi apliquen)
- [x] Referència a `docs/*.md`
