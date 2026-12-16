# L2J Academy — app iPhone (Expo)

App React Native qui affiche le site en plein écran.

## Préparation (une fois)
npx create-expo-app@latest l2j-mobile --template blank
cd l2j-mobile
npx expo install react-native-webview expo-status-bar
Remplacer App.js par celui de ce dossier.
Remplacer app.json par celui de ce dossier.

## Build IPA
npx expo prebuild -p ios
npx expo run:ios --device

## Archive IPA
Ouvrir ios/L2JAcademy.xcworkspace dans Xcode
Signing : Team = ton identifiant Apple
Product > Destination : Any iOS Device (arm64)
Product > Archive > Distribute App > Debug > Export

## Installation
Sideloadly : glisser l'ipa, Apple ID, mot de passe d'application, Start.
iPhone : Réglages > Général > VPN et gestion de l'appareil > faire confiance.
Validité 7 jours, puis resigner avec Sideloadly.
