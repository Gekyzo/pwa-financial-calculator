# Compound for Google Play

Build from the repository root with JDK 21, Gradle 9.9.2 and Android SDK 36. Set ANDROID_HOME to the SDK directory.

```sh
gradle -p android bundleRelease assembleDebug
adb install -r android/build/outputs/apk/debug/Compound-debug.apk
```

The debug APK and Play edition have different signatures. Use a test device or profile. Uninstalling clears saved scenarios. Browser data is separate. Use a current Android System WebView for ES modules and import maps.

## Before upload

1. Confirm the application ID in build.gradle before first upload. Increase versionCode for each subsequent upload. The display version comes from version.json.
2. On a device, start in airplane mode, finish onboarding, change languages, calculate and save a scenario, rotate, restart and verify persistence. Test JSON export, cancellation, reset and import. Verify version and privacy text. Test a Play internal build before production.
3. Review [privacy.md](privacy.md), add publisher contact details, keep the in-app translations aligned and publish a public HTML copy. Supply its URL and a monitored support email in Play Console. Review [User Data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en), Data safety, ads, audience, content rating and [Financial features](https://support.google.com/googleplay/android-developer/answer/13849271?hl=en). Compound calculates estimates and does not issue or broker loans.
4. Open android/ in Android Studio and generate a signed Android App Bundle for release using a private upload key. Keep the keystore and credentials outside the repository and back them up securely. The command above produces an unsigned bundle. See [Play App Signing](https://developer.android.com/studio/publish/app-signing).
5. Upload the signed bundle to internal testing. Add icons/icon-512.png from the repository root, a feature graphic and device screenshots. Check Play Console for account-specific testing and target API requirements before requesting production access.

## Listing drafts

### Compound Financial Calculator

Compare loans, savings and investments offline. Estimate take-home pay in Spain.

See how a different monthly contribution changes your savings, compare loan payments or check interest on a term deposit. Explore charts and yearly tables, then save scenarios on your device. Switch between English and Spanish. Salary estimates use the Spanish assumptions shown in the calculator.

### Compound Calculadora

Compara préstamos, ahorro e inversión sin conexión y estima tu sueldo en España.

Descubre cómo cambia tu ahorro con otra aportación mensual, compara cuotas de préstamos o calcula los intereses de un depósito. Consulta gráficos y tablas anuales y guarda escenarios en tu dispositivo. Elige español o inglés. Las estimaciones salariales usan los supuestos para España que muestra la calculadora.
