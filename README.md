# 🎮 Dark Souls Style Overlays

Collection gratuite d'overlays et de widgets inspirés de l'univers **Dark Souls**, conçus pour **OBS Studio** et **Streamlabs Desktop**.

Les effets sont réalisés en **HTML**, **CSS** et **JavaScript**, sans vidéos ni GIF en boucle, afin de proposer des animations procédurales légères et facilement personnalisables.

> [!IMPORTANT]
> Ce projet est un projet de fan. Il n'est ni affilié, ni approuvé par FromSoftware ou Bandai Namco Entertainment.

---

# ✨ Fonctionnalités

- 🌫️ Fumée procédurale
- 🔥 Chute de cendres procédurale
- ⚔️ Alertes de follow inspirées des invasions
- 🎨 Entièrement personnalisable
- 🆓 Gratuit
- ❤️ Open Source

---

# 📦 Widgets disponibles

| Widget | Description | Plateforme |
|:-------|:------------|:----------:|
| **Invade Alert** | Affiche *"L'esprit sombre `<follower>` vous a envahi !"* | Streamlabs |
| **Smoke** | Fumée procédurale animée | OBS / Streamlabs |
| **Ashes** | Chute de cendres procédurale | OBS / Streamlabs |

---

# 📁 Structure

```text
Dark Souls style/
├── Alert - Invade/
│   ├── html.html
│   ├── preview.html
│   ├── README.txt
│   ├── style.css
│   └── widget.js
├── Ashes/
│   └── ashes.html
├── Smoke/
│   └── smoke.html
└── README.md
```

---

# 🚀 Installation

## Smoke / Ashes

### OBS Studio

1. Ajouter une **Source navigateur**
2. Cocher **Fichier local**
3. Sélectionner :

```text
Smoke/smoke.html
```

ou

```text
Ashes/ashes.html
```

Résolution recommandée :

```text
1920 × 1080
30 FPS
```

---

## Streamlabs Desktop

Même principe :

- Ajouter une **Source navigateur**
- Sélectionner le fichier HTML
- Régler la source sur :

```text
1920 × 1080
```

---

# ⚔️ Installation de l'alerte Follow

Le widget se trouve dans :

```text
Alert - Invade/
```

## Tester le rendu

Avant de l'installer dans Streamlabs :

```
preview.html
```

permet de tester l'animation directement dans le navigateur.

---

## Ajouter le widget

Dans un **Custom Widget Streamlabs** :

| Fichier | Onglet |
|:---------|:------|
| html.html | HTML |
| style.css | CSS |
| widget.js | JavaScript |

Enregistrer le widget puis effectuer un **Test Follow**.

---

# 🎨 Personnalisation

Dans `widget.js` :

```js
const CONFIG = {
    duration: 6000,
    textTemplate: "L'esprit sombre {name} vous a envahi !"
}
```

Le marqueur `{name}` sera remplacé automatiquement par le pseudo du follower.

---

# ⚡ Performances

Les widgets sont prévus pour fonctionner en temps réel.

Pour de meilleures performances :

- 1920×1080
- 30 FPS
- Éviter plusieurs copies d'un même widget

---

# 🐞 Dépannage

### Fond noir

Vérifier que vous utilisez bien :

```
smoke.html
```

et non

```
preview.html
```

---

### Le widget ne s'affiche pas

- Vérifier la Source navigateur
- Vérifier la résolution
- Recharger le cache

---

### Pas de son

Si **Contrôler l'audio via Streamlabs Desktop** est activé :

- vérifier le mélangeur audio
- vérifier la surveillance audio

---

# 📜 Licence

Le code de ce repository est distribué sous licence **MIT**.

Les ressources officielles de Dark Souls (sons, musiques, textures, logos...) ne sont **pas** incluses.

---

## ❤️ Vous aimez ce projet ?

Si vous appréciez ces widgets, un lien vers ce repository ou une mention est toujours apprécié, mais ce n'est pas une obligation.

Vous pouvez également aider le projet en :

- ⭐ Ajoutant une étoile au repository GitHub
- 🐞 Signalant un bug
- 💡 Proposant une idée
- 🤝 Contribuant avec une Pull Request

---

# ☕ Soutenir le projet

Ce projet est entièrement gratuit.

Si vous appréciez mon travail et souhaitez soutenir le développement de nouveaux widgets, vous pouvez faire un don sur Tipeee.

## 👉 [Me soutenir sur Tipeee](https://tipeee.com/ton-profil)

Chaque contribution, même modeste, m'aide à consacrer davantage de temps au développement de nouveaux widgets.

**Merci pour votre soutien ❤️**
