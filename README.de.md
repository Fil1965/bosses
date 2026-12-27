[English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [中文](README.zh.md) · [Русский](README.ru.md) · [한국어](README.ko.md)

# Bosses

*Made by [pMingo](https://www.curseforge.com/members/pmingo/projects).*

> *Meinem Freund **Katxikamo** gewidmet. Diese Version ist für dich.*

**Kennen Sie den Kampf, bevor Sie ihn beginnen. Überleben Sie ihn während.**

Bosses erklärt Ihnen, wie ein Bosskampf funktioniert – in wenigen präzisen Zeilen, zum richtigen Zeitpunkt und über den richtigen Kanal. Markieren Sie den Boss (oder lassen Sie das Addon den Kampfbeginn erkennen) und erhalten Sie die taktische Auskunft: was der Tank beachten muss, wer was ausweichen muss, was unterbrochen werden muss, was man niemals blockieren sollte. Das Addon legt Ihnen die Basis hin: Struktur und Vorschläge für jeden Raid, jede Dungeon und jeden Weltboss, sofort einsatzbereit ohne eigene Texte. Das Eigentliche kommt obendrauf: Die Korrekturen und Erklärungen, die jeder Spieler – oder jede Gilde – ergänzt, machen aus dieser Basis die Taktik Ihrer eigenen Truppe.

## Abdeckung — alle World-of-Warcraft-Erweiterungen

**13 Datensets · ~1.825 Boss-Einträge · Spanisch / Englisch / Französisch / Deutsch / Portugiesisch (Brasilien) / Chinesisch (vereinfacht) / Russisch / Koreanisch.** Von Molten Core bis Midnight und allem dazwischen, plus die WoW-Forever-Linie (Classic+):

| Erweiterung | Packs | Bosse |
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
| WoW Forever (Classic+) | Die Camelot-Linie: City of Dalaran, Excavation Site, Ruins of Lordaeron, Hall of Thanes + 18 klassische Dungeons | 223 |

Jedes der dreizehn oben genannten Pakete liefert mit **allen acht Sprachen vollständig**; eine Locale wird erst dann im Spiel aufgelistet, wenn alle Einträge dieses Pakets fertig sind, sodass Sie sehen, was funktioniert.

**Der klassische Timewalking im Retail? Die abgedeckten Klassiker funktionieren auch dort**: Deadmines, Zul'Farrak, Dire Maul, beide Stratholme-Eingänge und der Timewalking-Raid von Blackrock Depths — jede Begegnung löst über ihre eigene Encounter-ID auf, sodass die Erklärungen mit den Namen des Remakes kommen.

## Was es kann

- **Erklärt das anvisierte NPC** in wenigen prägnanten Zeilen – entweder mit einem Befehl oder vollständig automatisch, sobald jede Begegnung beginnt (keine Timer, keine Automatisierung des Kampfes; der Automodus kann deaktiviert werden)
- **Fertige Vorschläge, jederzeit korrigierbar** mit verifizierten Zauberlinks: jeder Punkt nennt die tatsächliche Fähigkeit, die direkt in Ihren Chat eingefügt wird
- **Ihr eigenes Warnfenster**: während des Kampfes blockiert das Spiel Addon-Chat, sodass die vollständige Erklärung auf Ihrem Bildschirm angezeigt wird – verschiebbar, schließbar (X / ESC), **in der Größe änderbar**, auf eine einfache Titelleiste einklappbar, mit feststellbarer Position, mit Vorher/Nachher-Schaltflächen, um zu bereits gesehenen Erklärungen zurückzukehren, und mit einstellbarer Deckkraft, maximaler Höhe und Schriftgröße (Abschnitt "Warnfenster" im Panel, mit der Option, es dauerhaft sichtbar zu lassen, statt es nach 15 Sekunden automatisch auszublenden); außerhalb des Kampfes teilt ein "Zum Chat"-Button es mit der Gruppe, und im reinen Fenster-Modus schickt ein "Zur Gruppe"-Button es in deinen Raid- / Instanz- / Gruppen- / Say-Chat — zeigt außerdem das Porträt des Bosses, eine Kopfzeile mit dem laufenden Encounter und der Zone, in der Sie sind, sowie fünf Akzentstile zur Auswahl (Gold, Rot, Blau, Grün, Violett)
- **Zaubernamen in der Sprache des Lesers**, wobei die Informationen live aus der Spiel-Datenbank abgerufen werden (der Tooltip zeigt die Fähigkeit beim Hovern an)
- **Intelligente Kanalauswahl**: automatische Kommunikation im Raid-/Party-/LFG-Instanz-Chat – oder Erzwingen von Kommunikation in der Gilde / lokal / nur im Frame
- **Passt in das Chat-Limit**: der Client lehnt Chat-Nachrichten über 255 Zeichen ab, daher wird jeder Punkt vor dem Senden am Satzende aufgeteilt — mit einem Budget von 240 Bytes auf der Leitung (Kyrillisch und CJK inklusive); eine lange Zeile rinnt in zwei Teilen heraus, statt still zu sterben, auch wenn der Text eine deiner eigenen gespeicherten Notizen ist
- **Minimapsymbol**: innerhalb einer Instanz öffnet es ein Dropdown mit jedem Boss dieser Zone; außerhalb erklärt es, welches Ziel Sie haben
- **Ihre Notizen überschreiben die Datenbank**: `/bosses + text` fügt Ihre eigene Zeile zu jedem NPC in jeder Sprache hinzu, pro Charakter
- **Bearbeiten Sie jede Erklärung im Spiel**: der **Bearbeiten**-Button des Warnfensters (oder `/bosses EDITAR [id]`) öffnet den Notiz-Editor — Zauber-Links und Zeilen hinzufügen, umordnen oder entfernen und mit Speichern das laufende Fenster auffrischen; ein NPC ohne Eintrag erscheint ebenfalls im Fenster und kann von Grund auf beschrieben werden
- Optionaler **Debug-Modus** schreibt ein Erkennungsprotokoll in Ihren `WTF`-Ordner, so dass ein "stummer" Boss leicht zu melden ist

## Schnellstart

```text
/bosses               erklärt das anvisierte NPC
/bosses <id>          erklärt das NPC mit dieser id
/bosses + Text        fügt dem anvisierten NPC Ihre eigene Zeile hinzu
/bosses !             entfernt die Erklärung des anvisierten NPCs
/bosses CANAL auto    Ausgabe Raid / Gruppe / LFG (Standard)
/bosses CANAL guild   Ausgabe an die Gilde
/bosses CANAL local   nur Ihr Chatfenster
/bosses CANAL frame   nur Ihr Alarmfenster (private Briefings)
/bosses IDIOMA auto|es|en|fr|de|ru|pt|zh|ko   Sprache der Erklärung (auto = folgt Ihrem Spiel)
/bosses DEBUG on|off  Erkennungsprotokoll in WTF; /bosses log zeigt es
/bosses EDITAR [id]   öffnet den Erklärungs-Editor (die Oberfläche für Ihre eigenen Notizen)
/bosses ?             volle Hilfe
```

**Sofort testen:** `/bosses 23576` — Nalorakk, Zul'Aman.

## Installation

- **CurseForge** — installiere Bosses über die Projektseite; die CurseForge-App installiert PMingLib automatisch als eigenes Addon.
- **Manuell** — entpacke die ZIP so, dass der Ordner `Bosses` und die Datenpakete `Bosses_*` in `World of Warcraft\_retail_\Interface\AddOns\` (oder im Ordner deines Clients) landen, und installiere [PMingLib](https://www.curseforge.com/wow/addons/pminglib) im selben Ordner.

## Weitere Ressourcen

Das zugehörige **GitHub-Projekt** enthält den vollständigen Changelog, die Abdeckungslisten und zusätzliche Dokumentation: [github.com/Fil1965/bosses](https://github.com/Fil1965/bosses). Fehlt ein Boss, den Sie erklärt haben möchten? Alles ist pro Charakter gespeichert — senden Sie mir Ihre gespeicherte `Bosses.lua`-Datei und Ihr Wissen wird in der nächsten Version enthalten sein.

## Gut zu wissen

- Ein Moment, zwei Addons: sobald du die Instanz betrittst, erklärt dieses den Boss und **[Kudos](https://www.curseforge.com/wow/addons/kudos)** erinnert dich daran, mit wem du zuletzt gespielt hast.
- Läuft auf **Retail 12.1.5 und 12.1.7 (Midnight)**, **MoP Classic 5.5.4**, **TBC Classic 2.5.6**, **Classic Era 1.15.9** und **WoW Forever (1.60.1, Classic+)**
- Voll in Übereinstimmung mit der Add-on-Richtlinie von Blizzard: Informationen unter Ihrer Kontrolle, niemals Kampfautomatisierung
- **Upgrade vom alten Boses-Addon?** Kopieren Sie `WTF\Account\<account>\SavedVariables\Boses.lua` → `Bosses.lua` (plus die per-Charakter-Kopie), laden Sie neu, und Ihre Notizen, Einstellungen und Ihr Debug-Protokoll werden automatisch übertragen

## Weitere Addons von pMingo

- **[Nas](https://www.curseforge.com/wow/addons/nas)** — automatische Begrüßungen für deine Gilde beim Login und für deine Gruppe, Schlachtzug oder Schlachtfeld beim Betreten einer Instanz.
- **[MarcoPolo](https://www.curseforge.com/wow/addons/marcopolo)** — Händlerautomatisierung: verkauft Graues, repariert Ausrüstung und hält einen Vorrat an Reagenzien.
- **[Kudos](https://www.curseforge.com/wow/addons/kudos)** — merkt sich, mit wem du in jeder Instanz und jedem Schlachtzug gespielt hast, mit deinen Bewertungen und Notizen.
- **[Ithildin](https://www.curseforge.com/wow/addons/ithildin-watching-your-group-come-together)** — Warteschlangen-Inspektion für das Group-Finder-Auge: welche Rollen fehlen, wie lange jede wartet und wer bereits der Gruppe beitritt.
- **[RepostTracker](https://www.curseforge.com/wow/addons/reposttracker-count-auction-sale-attempts-per-item)** — zählt deine Verkaufsversuche pro Gegenstand im Auktionshaus: verkauft, abgelaufen und storniert; nennt beim Einstellen die Versuchsnummer und fügt die Historie dem Tooltip des Gegenstands hinzu.
- **[AutoBlacklist](https://www.curseforge.com/wow/addons/autoblacklist-standalone-remove-leveling-services)** — der eigenständige Spam-Blocker: er setzt Chat-Spammer automatisch auf die Sperrliste und versteckt alle ihre Nachrichten, ohne BadBoy.
- **[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — dieselbe Erkennungs-Engine als Begleiter für BadBoy, für Spieler, die Funkehs Spam-Blocker bereits nutzen.
- **[Gran Ganga](https://www.curseforge.com/wow/addons/gran-ganga)** — liest das Auktionshaus und markiert echte Schnäppchen: Gegenstände, die unter dem stehen, was ein Händler zahlt (exakte Marge pro Stück, optionaler Direktkauf mit Zwei-Klick-Bestätigung) und Wiederverkaufskandidaten, mit einem Buch, was jeder Flip einbringt.

Keines von ihnen benötigt die anderen; sie leben einfach in derselben Werkzeugkiste.

## Lizenz

MIT.
