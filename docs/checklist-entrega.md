# Checklist d'entrega

## De l'enunciat
- [ ] Mínim 3 pantalles o vistes.
- [ ] La navegació funciona correctament (mai quedar atrapat).
- [ ] Consumeix una API externa real.
- [ ] Loading i errors gestionats i visibles.
- [ ] Es pot interactuar amb les dades (cerca/filtre/detall/…).
- [ ] Mínim 2 natives integrades (objectiu: 3).
- [x] Permisos provats al dispositiu o emulador (acceptar i denegar). L'app no en demana cap; denegar el de l'app Càmera del sistema provat (8b).
- [ ] L'app funciona a Android.
- [ ] APK instal·lable generada.
- [ ] Codi pujat a GitHub.
- [ ] `node_modules` NO és al repo.
- [ ] README explica API, plugins, execució i compilació.
- [ ] L'APK correspon a l'última versió del codi.
- [ ] Última prova completa feta. (Feta a l'emulador a la Fase 8; s'ha de repetir amb l'APK final de la Fase 10.)

## Notes del professor
- [ ] No hi ha res fet que no s'hagi vist a classe (o està aprovat i justificat).
- [ ] Arquitectura = la de classe.
- [x] Només els permisos necessaris a `AndroidManifest.xml` (revisat el manifest final a la Fase 8, veure `04`).
- [x] Proves sense internet i amb permisos denegats superades (proves 5, 6, 7, 8b, 19, 23 i 24).
- [ ] Peticions a l'API limitades al que es mostra.
- [ ] Codi tabulat, comentaris estratègics, sense codi mort ni `console.log`.
- [ ] CSS ordenat i **sense estils no utilitzats**; fitxers del template eliminats.
- [ ] README: nom, descripció (com per a un client), objectiu, API (lliure o no), funcionalitats, plugins, execució, compilació, captures.
- [ ] Carpeta `docs/` completa i actualitzada; `CLAUDE.md` a l'arrel.
- [ ] APK a `apk/` a l'arrel.
- [ ] `npm install` funciona en un clon net del repo.

## Dojang
- [ ] L'API (`dojang-api` a GitHub Pages) respon el dia de l'entrega.
- [ ] README: explica que l'API és pròpia, pública i sense claus, amb l'enllaç al repositori i la font (programa RFET).
- [ ] Cap tècnica o poomsae mostra camps buits trencats ("undefined", parèntesis buits).
- [ ] Les dades del meu examen estan revisades per mi.
- [ ] Res del "Fora d'abast" de `01-idea.md` s'ha colat al codi.

## Mail d'entrega
- [ ] URL del repositori GitHub
- [ ] APK (adjunt o enllaç)
- [ ] Observacions per provar l'app (dir-hi que la càmera no demana permís, perquè fa servir l'app de càmera del sistema, i que per això les proves de denegar-lo no hi apliquen)
- [ ] Referència a `docs/*.md`
