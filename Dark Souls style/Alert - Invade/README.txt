ALERTE FOLLOW — ENVAHISSEMENT AVEC SON
========================================

FICHIERS
--------
- html.html
- style.css
- widget.js
- preview.html
- README.txt

APERÇU LOCAL
------------
1. Place ton fichier audio dans ce dossier.
2. Renomme-le follow-sound.mp3.
3. Ouvre preview.html.
4. Clique sur « Tester le follow et le son ».

AUTRE NOM OU FORMAT
-------------------
Dans widget.js, modifie :

soundUrl: "follow-sound.mp3",

Par exemple :

soundUrl: "envahissement.ogg",

STREAMLABS
----------
Dans le Custom Widget, un fichier local présent sur ton ordinateur ne sera
pas forcément accessible à la page hébergée du widget.

Utilise donc une URL directe vers ton fichier audio :

soundUrl: "https://adresse-directe-vers-ton-son.mp3",

RÉGLAGES
--------
soundVolume: 0.65,

Valeurs :
- 0.00 = muet
- 0.50 = moitié du volume
- 1.00 = volume maximal

Pour décaler le son après le début de l'animation :

soundDelayMs: 0

Exemples :
- 150 = son après 0,15 seconde
- 400 = son après 0,4 seconde

FORMATS CONSEILLÉS
------------------
- MP3 : le plus simple
- OGG : généralement bien pris en charge
- WAV : très compatible, mais fichier plus lourd

ROUTAGE AUDIO
-------------
Dans les propriétés de la source Streamlabs, active le contrôle audio via
Streamlabs Desktop si tu veux voir et régler séparément le widget dans le
mélangeur audio.

DROITS
------
Un son extrait directement d'un jeu commercial n'est généralement pas
« libre de droits ». Utilise de préférence un son dont la licence autorise
explicitement l'utilisation en stream.
