# L2J Academy — app iPhone (IPA)

L'app est un site. L'app iPhone est une coque native qui l'affiche en plein écran.

## 1. Projet
Xcode > File > New > Project > iOS > App
- Product Name : L2J Academy
- Interface : SwiftUI
- Language : Swift
- Bundle Identifier : com.jilyes.academy
- Minimum Deployment : iOS 16.0

## 2. Fichier
Supprimer ContentView.swift et le fichier App créés par Xcode,
puis glisser ios/L2JAcademy.swift dans le projet (Copy items if needed coché).

## 3. Signing
Target > Signing & Capabilities
- Team : ton identifiant Apple (Personal Team)
- Automatically manage signing coché

## 4. IPA
Product > Destination : Any iOS Device (arm64)
Product > Archive
Organizer > Distribute App > Debug > Export > enregistrer le dossier
Le fichier .ipa est dedans.

## 5. Installation
Sideloadly sur le Mac : glisser l'ipa, Apple ID, mot de passe d'application, Start.
iPhone : Réglages > Général > VPN et gestion de l'appareil > faire confiance au profil.
Durée de signature : 7 jours. Au-delà : relancer Sideloadly pour resigner.
