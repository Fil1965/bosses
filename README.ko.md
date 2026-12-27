**한국어** · [English](README.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [中文](README.zh.md) · [Русский](README.ru.md)

# Bosses

*Made by [pMingo](https://www.curseforge.com/members/pmingo/projects).*

> *제 친구 **Katxikamo**에게 바칩니다. 이 버전은 당신을 위한 것입니다.*

**풀 전에 전투를 파악하고, 전투 중에는 살아남으세요.**

Bosses는 보스 전투가 어떻게 흘러가는지 — 몇 줄의 간결한 문장으로, 적절한 순간에, 적절한 채널로 알려줍니다. 보스를 대상으로 지정하면(또는 애드온이 전투 시작을 알아서 감지하면) 전술의 핵심을 얻습니다: 탱커가 무엇을 주시해야 하는지, 누가 무엇을 회피해야 하는지, 무엇을 끊어야 하는지, 절대 서 있으면 안 되는 곳은 어디인지. 애드온이 기본 바탕을 준비해 둡니다: 모든 레이드, 던전, 월드 보스마다 구조와 기본 제안이 들어 있어 아무것도 쓰지 않고 바로 쓸 수 있습니다. 진짜 재미는 그 위에서 시작합니다: 각 플레이어(길드)가 올리는 수정과 설명이 그 바탕을 여러분 길드만의 전술로 바꿔 줍니다.

## 지원 범위 — World of Warcraft 전 확장

**13개 데이터 팩 · 약 1,825개 보스 항목 · 스페인어 / 영어 / 프랑스어 / 독일어 / 포르투갈어(브라질) / 중국어(간체) / 러시아어 / 한국어.** Molten Core부터 Midnight까지 그 사이의 모든 것, 그리고 WoW Forever (Classic+) 타임라인:

| 확장 | 팩 | 보스 |
|---|---|---|
| Vanilla | Molten Core, BWL, AQ20/40, Naxxramas, Onyxia + 클래식 던전 (Gnomeregan, Scarlet Monastery, Maraudon, Uldaman, Zul'Farrak, Sunken Temple SoD, Stratholme, Dire Maul, Scholomance, Zul'Gurub…) | 347 |
| The Burning Crusade | Karazhan에서 Sunwell까지, 영웅 던전, Zul'Aman | 130 |
| Wrath of the Lich King | Naxxramas, Ulduar, ICC + 11 던전, Onyxia, Trial of the Champion | 173 |
| Cataclysm | Firelands, Dragon Soul, BWD + 던전, ZA/ZG 리메이크 | 113 |
| Mists of Pandaria | 레이드 5개 전체, 던전 9개, 월드 보스 | 135 |
| Warlords of Draenor | Highmaul, Blackrock Foundry, Hellfire Citadel + 던전 8개, Tanaan 정예 | 91 |
| Legion | 레이드 5개 전체, 던전 12개, 월드 보스 20 | 147 |
| Battle for Azeroth | Uldir → Ny'alotha, 던전 12개, 지역 전선 보스 | 133 |
| Shadowlands | Castle Nathria, Sanctum, Sepulcher + 던전 9개 + Tazavesh + 월드 보스 | 90 |
| Dragonflight | Aberrus, Amirdrassil, Vault of the Incarnates + 던전 9개 + 월드 보스 | 92 |
| The War Within | Khaz Algar의 레이드와 던전 | 80 |
| Midnight | 현 세대 레이드, 던전, 소굴, 월드 보스 | 71 |
| WoW Forever (Classic+) | Camelot 가지: City of Dalaran, Excavation Site, Ruins of Lordaeron, Hall of Thanes + 클래식 던전 18개 | 223 |

위의 모든 팩은 **여덟 언어를 전부 갖추고** 출시합니다; 언어는 해당 팩의 모든 항목이 완성될 때만 게임 안에 노출됩니다 — 보이는 것이 곧 동작하는 것입니다.

**리테일의 클래식 타임워킹? 다룬 클래식 던전은 그곳에서도 동작합니다**: Deadmines, Zul'Farrak, Dire Maul, 스트라솔메 두 입구, 그리고 Blackrock Depths 타임워킹 공격대 — 각 인카운터는 자체 encounter ID로 해석되므로 설명은 리메이크 이름으로 나타납니다.

## 기능

- **대상 NPC를 설명**합니다 — 명령 한 줄, 또는 전투 시작 때 완전 자동 (타이머 없음, 전투 자동화 없음; 자동 모드는 끌 수 있습니다)
- **바로 쓸 수 있고 언제든 고칠 수 있는 제안**과 검증된 주문 링크: 각 줄이 실제 기술 이름을 부르며, 채팅에 클릭 한 번으로 들어갑니다
- **자체 경고 프레임**: 전투 중에는 게임이 애드온 채팅을 막기 때문에 전체 설명이 화면에 뜹니다 — 드래그, 닫기(X / ESC), **크기 조절**이 가능하고, 제목줄 하나로 접을 수 있으며, 위치를 잠글 수 있고, «이전 / 다음» 버튼으로 이미 본 설명을 다시 볼 수 있으며, 불투명도·최대 높이·글자 크기를 조절할 수 있습니다(설정 패널의 «경고 프레임» 항목, 15초 뒤 자동으로 숨기지 않고 항상 표시하는 옵션 포함); 논전 상태에서는 **«채팅으로»** 버튼으로 파티와 공유하고, 프레임 전용 모드에서는 **«그룹으로»** 버튼이 레이드 / 인스턴스 / 파티 / say 채팅으로 보내 줍니다 — 또한 보스의 초상화, 현재 인카운터와 지역이 표시되는 머리글, 그리고 다섯 가지 강조 스타일(금색, 빨강, 파랑, 초록, 보라)을 선택할 수 있습니다
- **읽는 사람의 언어로 표시되는 주문 이름**, 게임 데이터베이스에서 실시간 조회 (마우스를 올리면 툴팁이 보입니다)
- **스마트 채널 선택**: 레이드 / 파티 / LFG 인스턴스 채팅 자동 — 또는 길드 / 로컬 / 프레임 전용으로 고정
- **채팅 한도에 맞습니다**: 클라이언트는 255자를 넘는 채팅 메시지를 거부하므로, 각 항목은 전송 전에 문장 끝 기준으로 잘린 뒤 와이어 240바이트 예산으로 점검됩니다(키릴 문자와 CJK 포함) — 긴 문장은 조용히 사라지는 대신 두 조각으로 흘러나오며, WTF 폴더에 저장한 옛 메모도 예외가 아닙니다
- **미니맵 버튼**: 인스턴스 안에서는 그 구역의 모든 보스 드롭다운을 열고, 밖에서는 대상을 설명합니다
- **내 메모가 데이터베이스보다 우선**: `/bosses + 텍스트`로 어떤 NPC에든 내 문장을 추가 — 모든 언어, 캐릭터별 저장
- **설명을 게임 안에서 편집**: 경고 프레임의 **편집** 버튼(또는 `/bosses EDITAR [id]`)이 메모 편집기를 열어줍니다 — 주문 링크와 줄 추가, 순서 변경, 삭제, 그리고 저장을 눌러 실시간 창 갱신; 항목이 없는 NPC도 프레임에 나타나 처음부터 직접 쓸 수 있습니다
- 설정 패널은 **설정 → AddOns → Bosses** — 변경 사항이 즉시 적용되며
- 선택 사항인 **디버그 모드**가 `WTF` 폴더에 감지 로그를 기록해, 말없이 지나가는 보스를 보고하기 쉽게 만듭니다

## 빠른 시작

```text
/bosses               대상 NPC를 설명합니다
/bosses <id>          해당 id의 NPC를 설명합니다
/bosses + 텍스트      대상 NPC에 내 문장을 추가합니다
/bosses !             대상 NPC의 설명을 제거합니다
/bosses CANAL auto    레이드 / 파티 / LFG 출력 (기본값)
/bosses CANAL guild   길드 채널 출력
/bosses CANAL local   내 채팅 프레임에만 출력
/bosses CANAL frame   경고 프레임에만 출력 (개인 브리핑)
/bosses IDIOMA auto|es|en|fr|de|ru|pt|zh|ko   설명 언어 (auto = 게임 클라이언트 따름)
/bosses DEBUG on|off  WTF에 감지 로그 기록; /bosses log 표시
/bosses EDITAR [id]   설명 편집기를 엽니다 (내 메모를 위한 실제 UI)
/bosses ?             전체 도움말
```

**지금 해보기:** `/bosses 23576` — Nalorakk, Zul'Aman.

## 설치

- **CurseForge** — 프로젝트 페이지에서 Bosses를 설치하세요. CurseForge 앱이 PMingLib를 별도 애드온으로 자동 설치합니다.
- **수동** — zip을 풀어 `Bosses` 폴더와 `Bosses_*` 데이터 팩이 `World of Warcraft\_retail_\Interface\AddOns\`(또는 사용 중인 클라이언트 폴더)에 들어가게 하고, 같은 폴더에 [PMingLib](https://www.curseforge.com/wow/addons/pminglib)를 설치하세요.

## 더 읽을거리

**GitHub** 컴패니언 프로젝트에 전체 변경 이력, 지원 범위 체크리스트와 추가 문서가 있습니다: [github.com/Fil1965/bosses](https://github.com/Fil1965/bosses). 설명되길 바라는 보스가 빠져 있나요? 모든 데이터는 캐릭터별로 저장됩니다 — 저장된 `Bosses.lua`를 보내주시면 여러분의 지식이 다음 버전에 실립니다.

## 알아둘 것

- 인스턴스 입장의 한 순간: 이 애드온은 우두머리를 설명하고, **[Kudos](https://www.curseforge.com/wow/addons/kudos)**는 지난번에 함께했던 동료를 떠올려 줍니다.
- **Retail 12.1.5 및 12.1.7(Midnight)**, **MoP Classic 5.5.4**, **TBC Classic 2.5.6**, **Classic Era 1.15.9**, **WoW Forever(1.60.1, Classic+)**에서 동작합니다
- Blizzard 애드온 정책과 완전히 일치: 정보는 당신의 통제 하에, 전투 자동화는 결코 없음
- **옛 Boses 애드온에서 업그레이드?** `WTF\Account\<계정>\SavedVariables\Boses.lua` → `Bosses.lua`(캐릭터별 사본 포함)로 복사하고 다시 불러오면 메모, 설정, 디버그 로그가 자동으로 넘어옵니다

## pMingo의 다른 애드온

- **[Nas](https://www.curseforge.com/wow/addons/nas)** — 로그인할 때 길드에, 인스턴스에 입장할 때 파티·공격대·전장에 자동으로 인사합니다.
- **[MarcoPolo](https://www.curseforge.com/wow/addons/marcopolo)** — 상인 자동화: 회색 아이템 판매, 장비 수리, 재료 재고 유지를 합니다.
- **[Kudos](https://www.curseforge.com/wow/addons/kudos)** — 각 인스턴스와 공격대에서 함께 플레이한 사람을 기억하고, 플레이어별 평가와 메모를 남깁니다.
- **[Ithildin](https://www.curseforge.com/wow/addons/ithildin-watching-your-group-come-together)** — 그룹 찾기 눈 아이콘의 대기열 점검: 부족한 역할, 역할별 대기 시간, 이미 그룹에 합류하는 사람을 보여 줍니다.
- **[RepostTracker](https://www.curseforge.com/wow/addons/reposttracker-count-auction-sale-attempts-per-item)** — 아이템별 경매 판매 시도 횟수를 집계합니다: 판매·만료·취소. 등록 시 시도 번호를 알리고 아이템 툴팁에 기록을 추가합니다.
- **[AutoBlacklist](https://www.curseforge.com/wow/addons/autoblacklist-standalone-remove-leveling-services)** — 독립형 스팸 차단기: 채팅 스패머를 자동으로 차단 목록에 추가하고 모든 메시지를 숨기며 BadBoy가 필요 없습니다.
- **[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — BadBoy와 함께 쓰는 동일한 감지 엔진으로, 이미 Funkeh의 스팸 차단기를 사용하는 플레이어용입니다.
- **[Gran Ganga](https://www.curseforge.com/wow/addons/gran-ganga)** — 경매장을 읽고 진짜 특가를 짚어 줍니다: 상인이 주는 값보다 싸게 걸려 있는 아이템(건당 정확한 마진, 더블 클릭 확인이 있는 선택형 직접 구매)과 재판매 후보, 건당 수익을 기록하는 장부까지.

어느 것도 서로를 필요로 하지 않으며, 같은 도구 상자에 함께 살고 있을 뿐입니다.

## 라이선스

MIT.
