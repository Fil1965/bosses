**English** · [Español](https://github.com/Fil1965/bosses/blob/main/README.es.md) · [Français](https://github.com/Fil1965/bosses/blob/main/README.fr.md) · [Deutsch](https://github.com/Fil1965/bosses/blob/main/README.de.md) · [Português](https://github.com/Fil1965/bosses/blob/main/README.pt.md) · [中文](https://github.com/Fil1965/bosses/blob/main/README.zh.md) · [Русский](https://github.com/Fil1965/bosses/blob/main/README.ru.md) · [한국어](https://github.com/Fil1965/bosses/blob/main/README.ko.md)

# Bosses

*Made by [pMingo](https://www.curseforge.com/members/pmingo/projects).*

> *Dedicated to my friend **Katxikamo** — this one's for you.*

**Know the fight before the pull. Survive it during.**

Bosses tells you how a boss fight works — in a few sharp lines, at the right moment, on the right channel. Mark the boss (or let the addon spot the encounter starting) and get the tactical gist: what the tank must watch, who needs to dodge what, what to interrupt, what to never stand in. The addon does the groundwork for you: structure and suggestions for every raid, dungeon and world boss, ready to use without writing anything. The good part comes on top: the corrections and explanations each player —or each guild— contributes turn that base into your raid's own tactics.

> **Requires [PMingLib](https://www.curseforge.com/wow/addons/pminglib)** — the CurseForge app installs it automatically as its own addon; if you install Bosses by hand, download PMingLib too.

## Coverage — every World of Warcraft expansion

**13 data packs · ~1,825 boss entries · Spanish / English / French / German / Portuguese (Brazil) / Chinese (Simplified) / Russian / Korean.** From Molten Core to Midnight and everything in between, plus the WoW Forever (Classic+) timeline:

| Expansion | Packs | Bosses |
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
| WoW Forever (Classic+) | City of Dalaran, Excavation Site, Ruins of Lordaeron, Hall of Thanes + 18 classic dungeons | 223 |

Every pack above ships with **all eight languages complete**; a locale is only listed in-game once every entry of that pack is done, so what you see is what works.

**Play in Retail's Classic Timewalking? The covered classics work there too**: Deadmines, Zul'Farrak, Dire Maul, both Stratholme entrances and the Blackrock Depths Timewalking raid — every encounter resolves by its own encounter ID, so the explanations land on the remastered names.

## What it does

- **Explains the targeted NPC** in a few telegraphic lines — one command, or fully automatic as each encounter starts (no timers, no combat automation; automatic mode can be turned off)
- **Ready-made, correctable suggestions** with verified spell links: each bullet names the actual ability, clicked straight into your chat
- **Your own alert frame**: during combat the game blocks addon chat, so the full explanation lives on your screen — draggable, closable (X / ESC), **resizable**, collapsible to a single header bar, lockable in place, with previous/next buttons to walk back through the explanations you have already seen, and configurable opacity, maximum height and font size (the panel's "Alert frame" section, with an option to keep it always visible instead of auto-hiding after 15s); out of combat a **"To chat"** button shares it with the group, and in frame-only mode a **"To group"** button sends it to your raid / instance / party / say chat — it also shows the boss portrait, a header with the encounter you are in and the zone you are in, and five accent styles to choose from (gold, red, blue, green, violet)
- **Spell names in the reader's own language**, resolved live from the game database (the tooltip shows the ability on hover)
- **Smart channel choice**: raid / party / LFG instance chat automatically — or force guild / local / frame-only
- **Fits the chat limit**: the client rejects messages over 255 characters, so every bullet is pre-cut at sentence boundaries against a 240-byte-by-wire budget (Cyrillic and CJK included) — a long line drips in two parts instead of dying silently, even when the text is one of your own saved notes
- **Minimap button**: inside an instance it opens a dropdown with every boss of that zone; outside, it explains your target
- **Your notes override the database**: `/bosses + text` adds your own line to any NPC, in any language, per character
- **Edit any explanation in-game**: the alert frame's **edit** button (or `/bosses EDITAR [id]`) opens the note editor — add spell links and lines, reorder or remove them, and hit Save to refresh the live window; an NPC with no entry yet also shows up in the frame, ready to be written from scratch
- Settings panel in **Settings → AddOns → Bosses** — changes apply instantly
- Optional **debug mode** writes a detection log to your `WTF` folder, so a silent boss is easy to report

## Quick start

```text
/bosses               explains the targeted NPC
/bosses <id>          explains the NPC with that id
/bosses + text        adds your own line to the targeted NPC
/bosses !             removes the targeted NPC explanation
/bosses CANAL auto    raid / party / LFG output (default)
/bosses CANAL guild   guild output
/bosses CANAL local   only your chat frame
/bosses CANAL frame   only your alert frame (private briefings)
/bosses IDIOMA auto|es|en|fr|de|ru|pt|zh|ko   explanation language (auto = follows your game)
/bosses DEBUG on|off  detection log to WTF; /bosses log displays it
/bosses EDITAR [id]   opens the explanation editor (a real UI to edit your own notes)
/bosses ?             full help
```

**Try it now:** `/bosses 23576` — Nalorakk, Zul'Aman.

## Install

- **CurseForge** — install Bosses from its project page; the CurseForge app installs PMingLib automatically as its own addon.
- **Manual** — extract the zip so that the `Bosses` folder and the `Bosses_*` data packs land in `World of Warcraft\_retail_\Interface\AddOns\` (or the folder of your client), and install [PMingLib](https://www.curseforge.com/wow/addons/pminglib) in the same folder.

## More resources

The companion **GitHub project** carries the full changelog, coverage checklists and extra documentation: [github.com/Fil1965/bosses](https://github.com/Fil1965/bosses). Missing a boss you want explained? Everything is stored per character — send me your saved `Bosses.lua` and your knowledge rides in the next version.

## Good to know

- One entrance, two addons: as you zone in, Bosses explains the fight and **[Kudos](https://www.curseforge.com/wow/addons/kudos)** reminds you who played with you last time.
- Runs on **Retail 12.1.5 and 12.1.7 (Midnight)**, **MoP Classic 5.5.4**, **TBC Classic 2.5.6**, **Classic Era 1.15.9** and **WoW Forever (1.60.1, Classic+)**
- Fully in line with Blizzard's addon policy: information under your control, never combat automation
- **Upgrading from the old Boses addon?** Copy `WTF\Account\<account>\SavedVariables\Boses.lua` → `Bosses.lua` (plus the per-character copy), reload, and your notes, settings and debug log carry over automatically

## More addons by pMingo

- **[Nas](https://www.curseforge.com/wow/addons/nas)** — automated greetings for your guild on login and for your party, raid or battleground when you enter an instance.
- **[MarcoPolo](https://www.curseforge.com/wow/addons/marcopolo)** — vendor automation: sells junk, repairs gear and keeps a stock of reagents.
- **[Kudos](https://www.curseforge.com/wow/addons/kudos)** — remembers who you played with in every instance and raid, with your own ratings and notes for each player.
- **[Ithildin](https://www.curseforge.com/wow/addons/ithildin-watching-your-group-come-together)** — queue inspection for the Group Finder eye: which roles are missing, how long each wait is and who is already joining the group.
- **[RepostTracker](https://www.curseforge.com/wow/addons/reposttracker-count-auction-sale-attempts-per-item)** — counts your auction sale attempts per item: sold, expired and cancelled; announces the attempt number when you post and adds the history to the item's tooltip.
- **[AutoBlacklist](https://www.curseforge.com/wow/addons/autoblacklist-standalone-remove-leveling-services)** — the standalone spam blocker: it auto-blacklists chat spammers and hides all their messages, with no BadBoy needed.
- **[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — the same detection engine as a companion for BadBoy, for players who already run Funkeh's spam blocker.
- **[Gran Ganga](https://www.curseforge.com/wow/addons/gran-ganga)** — reads the auction house and points out the real bargains: items listed below what a merchant pays (exact margin per unit, opt-in direct buy with double-click confirmation) and resale candidates, with a ledger of what each flip earns.

None of them requires any of the others; they simply live in the same toolbox.

## License

MIT.
