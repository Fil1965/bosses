[English](README.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [中文](README.zh.md) · [Русский](README.ru.md) · [한국어](README.ko.md)

# Bosses

*Made by [pMingo](https://www.curseforge.com/members/pmingo/projects).*

> *Dédiée à mon ami **Katxikamo**. Celle-ci est pour toi.*

**Comprendre la bataille avant de se lancer. Survivre pendant.**

Bosses vous explique comment se déroule une phase de combat contre un boss — en quelques lignes claires, au moment opportun, sur le bon canal. Marquez le boss (ou laissez l'addon détecter le début de l'épreuve) et obtenez les informations tactiques essentielles : ce que le tank doit surveiller, qui doit esquiver quoi, ce qu'il faut interrompre, ce qu'il ne faut jamais faire. L'addon vous laisse la base toute faite : structure et suggestions pour chaque raid, donjon et boss mondial, prêtes à l'emploi sans rien écrire. Le vrai jeu vient par-dessus : les corrections et les explications qu'apportent chaque joueur — ou chaque guilde — transforment cette base en la tactique de votre groupe.

## Couverture — toutes les extensions de World of Warcraft

**13 packs de données · ~1 825 ennemis · Espagnol / Anglais / Français / Allemand / Portugais (Brésil) / Chinois (simplifié) / Russe / Coréen.** De Molten Core à Midnight et tout ce qui se trouve entre les deux, plus la ligne WoW Forever (Classic+) :

| Extension | Packs | Boss |
|---|---|---|
| Vanilla | Molten Core, BWL, AQ20/40, Naxxramas, Onyxia + the classic dungeons (Gnomeregan, Scarlet Monastery, Maraudon, Uldaman, Zul'Farrak, Sunken Temple SoD, Stratholme, Dire Maul, Scholomance, Zul'Gurub…) | 347 |
| The Burning Crusade | Karazhan to Sunwell, Heroic dungeons, Zul'Aman | 130 |
| Wrath of the Lich King | Naxxramas, Ulduar, ICC + 11 dungeons, Onyxia, Trial of the Champion | 173 |
| Cataclysm | Firelands, Dragon Soul, BWD + dungeons, ZA/ZG remakes | 113 |
| Mists of Pandaria | All 5 raids, 9 dungeons, world bosses | 135 |
| Warlords of Draenor | Highmaul, Blackrock Foundry, Hellfire Citadel + 8 dungeons, Tanaan elites | 91 |
| Legion | All 5 raids, 12 dungeons, 20 world bosses | 147 |
| Battle for Azeroth | Uldir → Ny'alotha, 12 dungeons, warfront bosses | 133 |
| Shadowlands | Castle Nathria, Sanctum, Sepulcher + 9 dungeons + Tazavesh + world bosses | 90 |
| Dragonflight | Aberrus, Amirdrassil, Vault of the Incarnates + 9 dungeons + world bosses | 92 |
| The War Within | The raids and dungeons of Khaz Algar | 80 |
| Midnight | Current-expansion raids, dungeons, lairs and world bosses | 71 |
| WoW Forever (Classic+) | La ligne Camelot : City of Dalaran, Excavation Site, Ruins of Lordaeron, Hall of Thanes + 18 donjons classiques | 223 |

Chacun des treize packs ci-dessus embarque **les huit langues complètes** ; une localisation n'est listée dans le jeu qu'une fois que toutes les entrées de ce pack ont été terminées, donc ce que vous voyez fonctionne.

**Le Timewalking classique de Retail ? Les classiques couvertes fonctionnent aussi là-bas** : Deadmines, Zul'Farrak, Dire Maul, les deux entrées de Stratholme et le raid Timewalking de Blackrock Depths — chaque rencontre se résout par son propre encounter ID, donc les explications arrivent avec les noms du remake.

## Ce qu'il fait

- Explique **le PNJ ciblé** en quelques lignes concises — une commande, ou entièrement automatique dès le début de chaque rencontre (sans compteurs, sans automatisation du combat ; le mode automatique peut être désactivé)
- **Suggestions prêtes à l'emploi et corrigibles** avec des liens de sorts vérifiés : chaque puce nomme l'aptitude réelle, envoyée directement dans votre chat
- **Votre propre cadre d'alerte** : pendant le combat, le jeu bloque le chat des addons, de sorte que l'explication complète reste à l'écran — déplaçable, fermable (X / ESC), **redimensionnable**, repliable en une simple barre de titre, à position verrouillable, avec des boutons précédent/suivant pour revenir aux explications déjà vues, et une opacité, une hauteur maximale et une taille de police réglables (section « Cadre d'alerte » du panneau, avec l'option de le garder toujours visible au lieu de le masquer automatiquement après 15 s) ; hors combat, un bouton "**Au chat**" la partage avec le groupe, et en mode cadre seul un bouton "**Au groupe**" l'envoie vers votre chat de raid / instance / groupe / say — il affiche en plus le portrait du boss, un en-tête avec la rencontre en cours et la zone où vous êtes, et cinq styles d'accent au choix (doré, rouge, bleu, vert, violet)
- **Noms des sorts dans la langue du lecteur**, résolus en direct contre la base de données du jeu (l'infobulle affiche l'aptitude au survol)
- **Choix intelligent du canal** : sortie automatique par le chat de raid / groupe / instance LFG — ou force gilde / local / cadre uniquement
- **Tient dans la limite du chat** : le client refuse les messages de plus de 255 caractères, donc chaque puce est découpée avant l'envoi en fin de phrase avec le budget de 240 octets à l'émetteur (cyrillique et CJK compris) — une ligne longue coule en deux parties au lieu de mourir en silence, même quand le texte est une de vos notes enregistrées
- **Bouton de la mini-carte**: à l'intérieur d'une instance, il ouvre une liste déroulante contenant tous les boss de cette zone ; à l'extérieur, il explique votre cible
- **Vos notes ont priorité sur la base de données**: `/bosses + texte` ajoute votre propre ligne à tout PNJ, dans n'importe quelle langue, par personnage
- **Modifiez n'importe quelle explication en jeu**: le bouton **éditer** du cadre d'alerte (ou `/bosses EDITAR [id]`) ouvre l'éditeur de notes — ajoutez des liens et des lignes, réorganisez-les ou supprimez-les, et avec Enregistrer la fenêtre en cours se rafraîchit ; un PNJ sans entrée apparaît lui aussi dans le cadre, prêt à être rédigé de zéro
- Le mode **débogage** facultatif écrit un journal de détection dans votre dossier `WTF`, ce qui permet de signaler facilement un boss silencieux.

## Démarrage rapide

```text
/bosses               explique le PNJ ciblé
/bosses <id>          explique le PNJ portant cet id
/bosses + texte       ajoute ta propre ligne au PNJ ciblé
/bosses !             retire l'explication du PNJ ciblé
/bosses CANAL auto    sortie raid / groupe / LFG (par défaut)
/bosses CANAL guild   sortie en guilde
/bosses CANAL local   seulement votre fenêtre de chat
/bosses CANAL frame   seulement votre cadre d'alerte (briefings privés)
/bosses IDIOMA auto|es|en|fr|de|ru|pt|zh|ko   langue de l'explication (auto = suit votre jeu)
/bosses DEBUG on|off  journal de détection dans WTF ; /bosses log l'affiche
/bosses EDITAR [id]   ouvre l'éditeur d'explications (l'interface pour vos propres notes)
/bosses ?             aide complète
```

**À tester :** `/bosses 23576` — Nalorakk, Zul'Aman.

## Installation

- **CurseForge** — installez Bosses depuis la page de son projet ; l'application CurseForge installe PMingLib automatiquement comme addon séparé.
- **Manuel** — extrayez le zip de sorte que le dossier `Bosses` et les packs de données `Bosses_*` arrivent dans `World of Warcraft\_retail_\Interface\AddOns\` (ou dans celui de votre client), et installez [PMingLib](https://www.curseforge.com/wow/addons/pminglib) dans le même dossier.

## Plus de ressources

Le projet **GitHub** associé contient le journal des modifications complet, les listes de contrôle et la documentation supplémentaire : [github.com/Fil1965/bosses](https://github.com/Fil1965/bosses). Un boss que vous aimeriez voir expliqué ? Tout est stocké par personnage — envoyez-moi votre fichier `Bosses.lua` sauvegardé et vos connaissances voyageront dans la prochaine version.

## Bon à savoir

- Le même moment en deux addons : dès votre arrivée en instance, celui-ci explique le boss et **[Kudos](https://www.curseforge.com/wow/addons/kudos)** vous rappelle avec qui vous avez joué la dernière fois.
- Fonctionne sur **Retail 12.1.5 et 12.1.7 (Midnight)**, **MoP Classic 5.5.4**, **TBC Classic 2.5.6**, **Classic Era 1.15.9** et **WoW Forever (1.60.1, Classic+)**
- Conforme à la politique des addons de Blizzard : information sous votre contrôle, jamais d'automatisation de combat
- **Mise à niveau à partir de l'ancien addon Boses ?** Copiez `WTF\Account\<account>\SavedVariables\Boses.lua` → `Bosses.lua` (ainsi que les copies par caractère), rechargez, et vos notes, paramètres et journal de débogage seront transférés automatiquement.

## Plus d'addons par pMingo

- **[Nas](https://www.curseforge.com/wow/addons/nas)** — salutations automatiques pour votre guilde à la connexion et pour votre groupe, raid ou champ de bataille lorsque vous entrez dans une instance.
- **[MarcoPolo](https://www.curseforge.com/wow/addons/marcopolo)** — automatisation des marchands : vend les objets gris, répare l'équipement et maintient un stock de réactifs.
- **[Kudos](https://www.curseforge.com/wow/addons/kudos)** — se souvient des joueurs avec qui vous avez joué dans chaque instance et raid, avec vos notes et évaluations.
- **[Ithildin](https://www.curseforge.com/wow/addons/ithildin-watching-your-group-come-together)** — inspection de la file d'attente de l'œil du Cherchegroupe : rôles manquants, temps d'attente par rôle et qui rejoint déjà le groupe.
- **[RepostTracker](https://www.curseforge.com/wow/addons/reposttracker-count-auction-sale-attempts-per-item)** — compte vos tentatives de vente à l'hôtel des ventes, objet par objet : vendu, expiré et annulé ; annonce le numéro de tentative lors de la mise en vente et ajoute l'historique à l'infobulle de l'objet.
- **[AutoBlacklist](https://www.curseforge.com/wow/addons/autoblacklist-standalone-remove-leveling-services)** — le bloqueur de spam autonome : il met automatiquement les spammeurs du chat sur liste noire et masque tous leurs messages, sans BadBoy.
- **[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — le même moteur de détection en complément de BadBoy, pour ceux qui utilisent déjà le bloqueur de spam de Funkeh.
- **[Gran Ganga](https://www.curseforge.com/wow/addons/gran-ganga)** — lit l'hôtel des ventes et signale les vraies bonnes affaires : objets listés en dessous de ce que paie un marchand (marge exacte par unité, achat direct en option avec confirmation en double clic) et candidats à la revente, avec un livre de ce que rapporte chaque opération.

Aucun d'eux n'a besoin des autres ; ils cohabitent simplement dans la même boîte à outils.

## Licence

MIT.
