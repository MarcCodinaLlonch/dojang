# 08 · Entorn, sincronització i generació de l'APK

## Sincronitzar canvis amb Android
Cada cop que canviïs codi i vulguis provar-lo al mòbil, o instal·lis un plugin:
```bash
ionic build
npx cap sync android
npx cap open android      # i ▶ Run a Android Studio
```
`sync` és el que fa que els plugins natius (càmera, xarxa…) es tradueixin al projecte Android. Sense això, al mòbil no funcionen.

## Generar l'APK (debug)
1. `ionic build && npx cap sync android`
2. Android Studio → **Build → Generate App Bundles or APKs → Generate APKs**.
3. Quan acabi, clica "locate". El fitxer és a:
   `android/app/build/outputs/apk/debug/app-debug.apk`
4. Copia'l a la carpeta `apk/` de l'arrel amb un nom clar: `apk/NomApp-v1.0.apk`.

Alternativa per terminal (Windows): `cd android` → `gradlew.bat assembleDebug`.

APK vs AAB: l'APK (debug) s'instal·la directament activant les opcions de desenvolupador; l'AAB és per a Play Store (certificat + quota). **Entreguem APK.**

## Instal·lar l'APK al mòbil
Passar el fitxer al mòbil → obrir-lo → permetre "instal·lar apps desconegudes". O amb USB: `adb install -r apk/NomApp-v1.0.apk`.

## Icona i pantalla de càrrega
- La carpeta `assets/` de l'arrel guarda les fonts gràfiques que **no entren a l'app**: `icon-foreground.png` (icona i pantalla de càrrega) i `dojang-header-lletres-negres.png` / `dojang-header-lletres-blanques.png` (logotip transparent del README: lletres negres per al tema clar i blanques per al fosc).
- Origen: `assets/icon-foreground.png` (1024×1024, fons transparent). És la mateixa imatge per a la icona i per a la pantalla de càrrega.
- Les mides de `android/app/src/main/res/` es van generar **a mà** (PowerShell, 30/11): `mipmap-*/ic_launcher_foreground.png` (108 dp), `mipmap-*/ic_launcher.png` i `ic_launcher_round.png` (48 dp, amb fons blanc), `drawable-nodpi/splash_logo.png` (Android 12+) i les `drawable*/splash.png` (Android 7–11).
- **No executar `npx @capacitor/assets`**: reformata `AndroidManifest.xml` i genera la icona a partir d'una altra imatge.
- `styles.xml` (`AppTheme.NoActionBarLaunch`): `windowSplashScreenBackground` blanc i `windowSplashScreenAnimatedIcon` = `@drawable/splash_logo`.
- Per veure una icona nova al mòbil: desinstal·lar l'app i tornar a fer Run ▶ (el launcher guarda la vella).

## Problemes habituals
| Problema | Solució |
|---|---|
| Gradle falla el primer cop | Esperar que acabi la primera sincronització; `File → Sync Project with Gradle Files` |
| "SDK location not found" | Obrir el projecte `android/` des d'Android Studio un cop (crea `local.properties`) |
| Canvis no es veuen al mòbil | Has fet `ionic build` + `npx cap sync android`? |
| Plugin "not implemented" | Falta `npx cap sync android` després d'instal·lar-lo |
| Mòbil no detectat | Depuració USB activada + acceptar el diàleg al mòbil + cable de dades |
