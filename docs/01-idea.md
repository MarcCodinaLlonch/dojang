# 01 · Idea del projecte

> Estat: **DEFINITIVA** (28/11/2026). Abast tancat: tot el que no surt aquí queda fora.

## Resum
- **Nom**: Dojang
- **Descripció (README)**: Dojang és la teva llibreta de taekwondo de butxaca. Consulta les tècniques i poomsaes del programa oficial d'examen de la RFET, aprèn què volen dir els noms en coreà i repassa el que entra al teu proper examen de gup o de Dan.
- **Usuari**: practicant de taekwondo WT que prepara un examen.
- **Necessitats que resol**: saber què entra a cada grau, consultar-ho al dojang des del mòbil, repassar-ho i portar el control del que ja domines.

## Pantalles (4 pestanyes + 1 detall)
```
Tabs
├── Inici          /inici           → el meu examen
├── Tècniques      /tecniques       → catàleg
│   └── Detall     /tecniques/:id
├── Poomsaes       /poomsaes        → llistat en targetes
└── Coreà          /corea           → números + diccionari
```

| Pantalla | Què fa |
|---|---|
| **Inici** | Desplegable per triar el cinturó objectiu. Mostra els seus requisits, les poomsaes que es demanen i el progrés per categoria ("Maki: 12/18"). Tocar una categoria porta a Tècniques amb aquest filtre i aquest grau ja aplicats |
| **Tècniques** | Cerca + filtres (categoria, examen, **només les que no domino**) + interruptor **Mode repàs** |
| **Detall de tècnica** | Nom, hangul, pronunciació, traducció, imatge de la tècnica (si en té), "La domino", la meva foto, enllaç al vídeo (si en té) |
| **Poomsaes** | Una targeta per poomsae: nom, hangul, pronunciació, significat, "La domino", enllaç al vídeo |
| **Coreà** | "Compta fins a 10" (els dos sistemes) + diccionari de paraules, amb **Mode repàs** |

**Mode repàs**: les targetes només mostren el nom en coreà. En tocar-ne una, es mostren la traducció i la pronunciació. És un sol estat (`useState`) controlat amb un `IonToggle`, com a RenfeLiveMap.

## Flux principal
Inici → tries "1r Dan" → veus "Maki 3/18" → toques Maki → Tècniques filtrat per Maki + 1r Dan → actives "Només les que no domino" i "Mode repàs" → repasses → obres una tècnica → "La domino" (vibra) + foto → tornes enrere i el progrés s'ha actualitzat.

## Funcionalitats natives
1. **Càmera**: al detall d'una tècnica, foto pròpia fent-la.
2. **Haptics**: vibració en marcar "La domino".
3. **Network**: avís sense connexió; enllaços de vídeo desactivats amb explicació; el que ja s'ha carregat i el que està desat (dominades, cinturó, fotos) es continuen veient.

**Persistència** (`localStorage`): cinturó objectiu, tècniques i poomsaes dominades, fotos.

## Imatges
Icona d'ionicons per categoria. Els vídeos són només un enllaç extern, sense miniatura. Cap imatge generada amb IA.

**Imatges de les tècniques** (decisió del 04/12): captures que l'usuari té permís per fer servir, en WebP (600 px d'ample, ~5 KB cadascuna) a l'API (`api/imatges/`). Només al detall, sota la traducció. 56 de les 93 tècniques en tenen; la resta no mostren res.

## Fora d'abast (no es fa)
Diagrama del cos humà · paraula del dia · descripcions llargues · vídeos inserits a l'app · veu o micròfon · test amb puntuació · cronòmetre · graus superiors a 2n Dan · imatges al llistat del catàleg · miniatures de vídeo.
