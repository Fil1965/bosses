#!/usr/bin/env node
/**
 * _readme-afinar.mjs — las afinaciones posteriores a la 2.0.02/2.0.03 en los
 * 8 README (el README.md es la fuente de la descripción del proyecto en
 * publish.json; los otros 7 van al GitHub):
 *
 *   1. recuentos: Vanilla 336 -> 347, Forever 222 -> 223, total ~1.810 -> ~1.825
 *   2. párrafo nuevo: el Timewalking clásico de retail (Deadmines, Zul'Farrak,
 *      Dire Maul, las dos entradas de Stratholme y la banda Timewalking de BRD)
 *   3. viñeta nueva: el límite del chat (troceo por fin de frase, 240 bytes al cable)
 *   4. la línea del panel sin la contradicción «sin librerías externas»
 *      (PMingLib es requisito de la 2.x)
 *   5. el editor: Guardar refresca la ventana en vivo (rediseño 2.0.01)
 *   6. Gran Ganga entra en «Más addons de pMingo»
 *
 * Idempotente: si la frase nueva ya está, no hace nada.
 *
 * Uso: node scripts/_readme-afinar.mjs [--ensayo]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENSAYO = process.argv.includes("--ensayo");

const GANGA = "https://www.curseforge.com/wow/addons/gran-ganga";

// los cambios por regex llevan su patrón «ya sustituido»: sin él, una 2.ª
// pasada los contaría como sin casar y el script fallaría sin motivo
const YA_REGEX = {
	"347$1|": /347(\s+)\|/,
	"223$1|": /223(\s+)\|/,
};

// fichero -> [ [viejo, nuevo], ... ] — el «nuevo» ya presente = nada que hacer
const FICHEROS = {
	"README.md": [
		["~1,810 boss entries", "~1,825 boss entries"],
		[/336(\s+)\|/, "347$1|"],
		[/222(\s+)\|/, "223$1|"],
		[
			"Every pack above ships with **all eight languages complete**; a locale is only listed in-game once every entry of that pack is done, so what you see is what works.",
			"Every pack above ships with **all eight languages complete**; a locale is only listed in-game once every entry of that pack is done, so what you see is what works.\n\n**Play in Retail's Classic Timewalking? The covered classics work there too**: Deadmines, Zul'Farrak, Dire Maul, both Stratholme entrances and the Blackrock Depths Timewalking raid — every encounter resolves by its own encounter ID, so the explanations land on the remastered names.",
		],
		[
			"- **Smart channel choice**: raid / party / LFG instance chat automatically — or force guild / local / frame-only",
			"- **Smart channel choice**: raid / party / LFG instance chat automatically — or force guild / local / frame-only\n- **Fits the chat limit**: the client rejects messages over 255 characters, so every bullet is pre-cut at sentence boundaries against a 240-byte-by-wire budget (Cyrillic and CJK included) — a long line drips in two parts instead of dying silently, even when the text is one of your own saved notes",
		],
		[", no external libraries", ""],
		[
			"reorder or remove them, and preview on the frame;",
			"reorder or remove them, and hit Save to refresh the live window;",
		],
		[
			"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — the same detection engine as a companion for BadBoy, for players who already run Funkeh's spam blocker.",
			"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — the same detection engine as a companion for BadBoy, for players who already run Funkeh's spam blocker.\n- **[Gran Ganga](GANGA_URL)** — reads the auction house and points out the real bargains: items listed below what a merchant pays (exact margin per unit, opt-in direct buy with double-click confirmation) and resale candidates, with a ledger of what each flip earns.",
		],
	],
};

FICHEROS["README.es.md"] = [
	["~1.810 entradas de jefe", "~1.825 entradas de jefe"],
	[/336(\s+)\|/, "347$1|"],
	[/222(\s+)\|/, "223$1|"],
	[
		"Los trece packs de arriba embarcan con **los ocho idiomas completos**; un locale solo se lista in-game cuando cada entrada de ese pack está acabada, así que lo que ves es lo que funciona.",
		"Los trece packs de arriba embarcan con **los ocho idiomas completos**; un locale solo se lista in-game cuando cada entrada de ese pack está acabada, así que lo que ves es lo que funciona.\n\n**¿Timewalking clásico en Retail? Las clásicas cubiertas también funcionan ahí**: Deadmines, Zul'Farrak, Dire Maul, las dos entradas de Stratholme y la banda Timewalking de Brazanegra — cada encuentro se resuelve por su propio encounter ID, así que las explicaciones salen con los nombres del remake.",
	],
	[
		"- **Elección inteligente de canal**: raid / grupo / chat de mazmorra LFG automáticamente — o fuerza gremio / local / solo frame",
		"- **Elección inteligente de canal**: raid / grupo / chat de mazmorra LFG automáticamente — o fuerza gremio / local / solo frame\n- **Cabe en el límite del chat**: el cliente rechaza los mensajes de chat de más de 255 caracteres, así que cada viñeta se reparte antes de salir — cortada por fin de frase con el presupuesto de 240 bytes al cable (cirílico y CJK incluidos) — una línea larga gotea en dos partes en lugar de morir en silencio, incluso cuando el texto es una de tus propias notas guardadas",
	],
		[", sin librerías externas", ""],
	[
		"reordénalas o quítalas, y prueba el resultado en el frame",
		"reordénalas o quítalas, y con Guardar refrescas la ventana en vivo",
	],
	[
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — el mismo motor de detección como complemento de BadBoy, para quien ya usa el bloqueador de spam de Funkeh.",
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — el mismo motor de detección como complemento de BadBoy, para quien ya usa el bloqueador de spam de Funkeh.\n- **[Gran Ganga](GANGA_URL)** — lee la casa de subastas y señala las gangas de verdad: objetos listados por debajo de lo que paga un mercader (margen exacto por unidad, compra directa opcional con confirmación de doble clic) y candidatos de reventa, con un libro de lo que gana cada operación.",
	],
];

FICHEROS["README.fr.md"] = [
	["~1 810 ennemis", "~1 825 ennemis"],
	[/336(\s+)\|/, "347$1|"],
	[/222(\s+)\|/, "223$1|"],
	[
		"Chacun des treize packs ci-dessus embarque **les huit langues complètes** ; une localisation n'est listée dans le jeu qu'une fois que toutes les entrées de ce pack ont été terminées, donc ce que vous voyez fonctionne.",
		"Chacun des treize packs ci-dessus embarque **les huit langues complètes** ; une localisation n'est listée dans le jeu qu'une fois que toutes les entrées de ce pack ont été terminées, donc ce que vous voyez fonctionne.\n\n**Le Timewalking classique de Retail ? Les classiques couvertes fonctionnent aussi là-bas** : Deadmines, Zul'Farrak, Dire Maul, les deux entrées de Stratholme et le raid Timewalking de Blackrock Depths — chaque rencontre se résout par son propre encounter ID, donc les explications arrivent avec les noms du remake.",
	],
	[
		"- **Choix intelligent du canal** : sortie automatique par le chat de raid / groupe / instance LFG — ou force gilde / local / cadre uniquement",
		"- **Choix intelligent du canal** : sortie automatique par le chat de raid / groupe / instance LFG — ou force gilde / local / cadre uniquement\n- **Tient dans la limite du chat** : le client refuse les messages de plus de 255 caractères, donc chaque puce est découpée avant l'envoi en fin de phrase avec le budget de 240 octets à l'émetteur (cyrillique et CJK compris) — une ligne longue coule en deux parties au lieu de mourir en silence, même quand le texte est une de vos notes enregistrées",
	],
	[
		"réorganisez-les ou supprimez-les, et testez le résultat sur le cadre",
		"réorganisez-les ou supprimez-les, et avec Enregistrer la fenêtre en cours se rafraîchit",
	],
	[
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — le même moteur de détection en complément de BadBoy, pour ceux qui utilisent déjà le bloqueur de spam de Funkeh.",
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — le même moteur de détection en complément de BadBoy, pour ceux qui utilisent déjà le bloqueur de spam de Funkeh.\n- **[Gran Ganga](GANGA_URL)** — lit l'hôtel des ventes et signale les vraies bonnes affaires : objets listés en dessous de ce que paie un marchand (marge exacte par unité, achat direct en option avec confirmation en double clic) et candidats à la revente, avec un livre de ce que rapporte chaque opération.",
	],
];

FICHEROS["README.de.md"] = [
	["~1.810 Boss-Einträge", "~1.825 Boss-Einträge"],
	[/336(\s+)\|/, "347$1|"],
	[/222(\s+)\|/, "223$1|"],
	[
		"Jedes der dreizehn oben genannten Pakete liefert mit **allen acht Sprachen vollständig**; eine Locale wird erst dann im Spiel aufgelistet, wenn alle Einträge dieses Pakets fertig sind, sodass Sie sehen, was funktioniert.",
		"Jedes der dreizehn oben genannten Pakete liefert mit **allen acht Sprachen vollständig**; eine Locale wird erst dann im Spiel aufgelistet, wenn alle Einträge dieses Pakets fertig sind, sodass Sie sehen, was funktioniert.\n\n**Der klassische Timewalking im Retail? Die abgedeckten Klassiker funktionieren auch dort**: Deadmines, Zul'Farrak, Dire Maul, beide Stratholme-Eingänge und der Timewalking-Raid von Blackrock Depths — jede Begegnung löst über ihre eigene Encounter-ID auf, sodass die Erklärungen mit den Namen des Remakes kommen.",
	],
	[
		"- **Intelligente Kanalauswahl**: automatische Kommunikation im Raid-/Party-/LFG-Instanz-Chat – oder Erzwingen von Kommunikation in der Gilde / lokal / nur im Frame",
		"- **Intelligente Kanalauswahl**: automatische Kommunikation im Raid-/Party-/LFG-Instanz-Chat – oder Erzwingen von Kommunikation in der Gilde / lokal / nur im Frame\n- **Passt in das Chat-Limit**: der Client lehnt Chat-Nachrichten über 255 Zeichen ab, daher wird jeder Punkt vor dem Senden am Satzende aufgeteilt — mit einem Budget von 240 Bytes auf der Leitung (Kyrillisch und CJK inklusive); eine lange Zeile rinnt in zwei Teilen heraus, statt still zu sterben, auch wenn der Text eine deiner eigenen gespeicherten Notizen ist",
	],
	[
		"umordnen oder entfernen und das Ergebnis im Fenster testen",
		"umordnen oder entfernen und mit Speichern das laufende Fenster auffrischen",
	],
	[
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — dieselbe Erkennungs-Engine als Begleiter für BadBoy, für Spieler, die Funkehs Spam-Blocker bereits nutzen.",
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — dieselbe Erkennungs-Engine als Begleiter für BadBoy, für Spieler, die Funkehs Spam-Blocker bereits nutzen.\n- **[Gran Ganga](GANGA_URL)** — liest das Auktionshaus und markiert echte Schnäppchen: Gegenstände, die unter dem stehen, was ein Händler zahlt (exakte Marge pro Stück, optionaler Direktkauf mit Zwei-Klick-Bestätigung) und Wiederverkaufskandidaten, mit einem Buch, was jeder Flip einbringt.",
	],
];

FICHEROS["README.pt.md"] = [
	["~1.810 entradas de chefe", "~1.825 entradas de chefe"],
	[/336(\s+)\|/, "347$1|"],
	[/222(\s+)\|/, "223$1|"],
	[
		"Cada um dos treze packs acima embarca com **os oito idiomas completos**; um locale só é listado no jogo quando todas as entradas daquele pack estão prontas, então o que você vê é o que funciona.",
		"Cada um dos treze packs acima embarca com **os oito idiomas completos**; um locale só é listado no jogo quando todas as entradas daquele pack estão prontas, então o que você vê é o que funciona.\n\n**Timewalking clássico no Retail? As clássicas cobertas também funcionam lá**: Deadmines, Zul'Farrak, Dire Maul, as duas entradas de Stratholme e a raide Timewalking de Blackrock Depths — cada encontro resolve pelo seu próprio encounter ID, então as explicações chegam com os nomes do remake.",
	],
	[
		"- **Escolha inteligente de canal**: raid / grupo / chat de masmorra LFG automaticamente — ou force guilda / local / apenas frame",
		"- **Escolha inteligente de canal**: raid / grupo / chat de masmorra LFG automaticamente — ou force guilda / local / apenas frame\n- **Cabe no limite do chat**: o cliente rejeita mensagens de chat com mais de 255 caracteres, então cada tópico é cortado antes de sair — dividido por fim de frase com o orçamento de 240 bytes no fio (cirílico e CJK incluídos) — uma linha longa escorre em duas partes em vez de morrer em silêncio, mesmo quando o texto é uma das suas notas salvas",
	],
		[", sem bibliotecas externas", ""],
	[
		"reordene ou remova, e teste o resultado no frame",
		"reordene ou remova, e com Salvar o frame em uso se atualiza",
	],
	[
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — o mesmo motor de detecção como complemento do BadBoy, para quem já usa o bloqueador de spam do Funkeh.",
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — o mesmo motor de detecção como complemento do BadBoy, para quem já usa o bloqueador de spam do Funkeh.\n- **[Gran Ganga](GANGA_URL)** — lê a casa de leilões e aponta as verdadeiras pechinchas: itens listados abaixo do que um mercador paga (margem exata por unidade, compra direta opcional com confirmação de duplo clique) e candidatos de revenda, com um livro do que cada operação rende.",
	],
];

FICHEROS["README.ru.md"] = [
	["~1 810 записей о боссах", "~1 825 записей о боссах"],
	[/336(\s+)\|/, "347$1|"],
	[/222(\s+)\|/, "223$1|"],
	[
		"Каждый пак идёт **полностью во всех восьми языках**; язык появляется в игре только тогда, когда каждая запись пака готова, — то, что вы видите, работает.",
		"Каждый пак идёт **полностью во всех восьми языках**; язык появляется в игре только тогда, когда каждая запись пака готова, — то, что вы видите, работает.\n\n**Классический Timewalking в Retail? Покрытые классики работают и там**: Deadmines, Zul'Farrak, Dire Maul, оба входа Stratholme и рейд Timewalking по Blackrock Depths — каждый бой разрешается по собственному encounter ID, поэтому объяснения выходят под названиями ремейка.",
	],
	[
		"- **Умный выбор канала**: рейд / группа / чат инстанса LFG автоматически — или вручную гильдия / локально / только окно",
		"- **Умный выбор канала**: рейд / группа / чат инстанса LFG автоматически — или вручную гильдия / локально / только окно\n- **Влезает в лимит чата**: клиент отклоняет сообщения длиннее 255 символов, поэтому каждый пункт делится до отправки — по концу фразы, с бюджетом 240 байт на провод (кириллица и CJK учтены); длинная строка выходит двумя порциями вместо того, чтобы молча погибнуть, даже когда текст — одна из ваших сохранённых заметок",
	],
		[", без внешних библиотек", ""],
	[
		"меняйте порядок, удаляйте и смотрите предпросмотр",
		"меняйте порядок, удаляйте, а кнопка «Сохранить» освежает живое окно",
	],
	[
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — тот же движок обнаружения как дополнение к BadBoy, для тех, кто уже пользуется блокировщиком спама от Funkeh.",
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — тот же движок обнаружения как дополнение к BadBoy, для тех, кто уже пользуется блокировщиком спама от Funkeh.\n- **[Gran Ganga](GANGA_URL)** — читает аукцион и подсвечивает настоящие находки: предметы, выставленные дешевле, чем платит торговец (точная маржа за штуку, опциональная прямая покупка с подтверждением в два клика) и кандидатов на перепродажу, с книгой заработка по каждой сделке.",
	],
];

FICHEROS["README.zh.md"] = [
	["~1,810 个首领条目", "~1,825 个首领条目"],
	[/336(\s+)\|/, "347$1|"],
	[/222(\s+)\|/, "223$1|"],
	[
		"以上 13 个数据包全部随 **八种语言完整** 出货；只有该包的每一条说明都完成，对应语言才会进入游戏列表——所见即所得。",
		"以上 13 个数据包全部随 **八种语言完整** 出货；只有该包的每一条说明都完成，对应语言才会进入游戏列表——所见即所得。\n\n**零售客户端的经典时空漫游？已覆盖的经典在那里同样可用**：死亡矿井、祖尔法拉克、厄运之槌、斯坦索姆的两个入口，以及黑石深渊的时空漫游团队副本——每个遭遇都按自身的 encounter ID 解析，说明文字以重制版名称呈现。",
	],
	[
		"- **智能频道选择**：自动使用 raid / 小队 / 战场分组频道——也可指定公会 / 本地 / 仅警报框",
		"- **智能频道选择**：自动使用 raid / 小队 / 战场分组频道——也可指定公会 / 本地 / 仅警报框\n- **挤进聊天的字数上限**：客户端会拒绝超过 255 字符的聊天消息，因此每条要点都在发送前按句子结尾切分，以线缆上的 240 字节预算衡量（西里尔字母和 CJK 算在内）——长行会分两段滴送，而不是悄悄消失，哪怕是保存在 WTF 文件夹里的旧备注",
	],
		["，无外部依赖", ""],
	[
		"重新排序或删除，并在框架上预览结果",
		"重新排序或删除，点“保存”后活动中的窗口随之刷新",
	],
	[
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — 与 BadBoy 配套的同一检测引擎，适合已经使用 Funkeh 垃圾信息屏蔽器的玩家。",
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — 与 BadBoy 配套的同一检测引擎，适合已经使用 Funkeh 垃圾信息屏蔽器的玩家。\n- **[Gran Ganga](GANGA_URL)** — 读取拍卖行并指出真正的便宜货：定价低于商人收购价的物品（单位的确切利润，可选的直接购买带双击确认）与转售候选，并记账每一笔的收益。",
	],
];

FICHEROS["README.ko.md"] = [
	["약 1,810명 보스 항목", "약 1,825개 보스 항목"],
	[/336(\s+)\|/, "347$1|"],
	[/222(\s+)\|/, "223$1|"],
	[
		"위의 모든 팩은 **여덟 언어를 전부 갖추고** 출시합니다; 언어는 해당 팩의 모든 항목이 완성될 때만 게임 안에 노출됩니다 — 보이는 것이 곧 동작하는 것입니다.",
		"위의 모든 팩은 **여덟 언어를 전부 갖추고** 출시합니다; 언어는 해당 팩의 모든 항목이 완성될 때만 게임 안에 노출됩니다 — 보이는 것이 곧 동작하는 것입니다.\n\n**리테일의 클래식 타임워킹? 다룬 클래식 던전은 그곳에서도 동작합니다**: Deadmines, Zul'Farrak, Dire Maul, 스트라솔메 두 입구, 그리고 Blackrock Depths 타임워킹 공격대 — 각 인카운터는 자체 encounter ID로 해석되므로 설명은 리메이크 이름으로 나타납니다.",
	],
	[
		"- **스마트 채널 선택**: 레이드 / 파티 / LFG 인스턴스 채팅 자동 — 또는 길드 / 로컬 / 프레임 전용으로 고정",
		"- **스마트 채널 선택**: 레이드 / 파티 / LFG 인스턴스 채팅 자동 — 또는 길드 / 로컬 / 프레임 전용으로 고정\n- **채팅 한도에 맞습니다**: 클라이언트는 255자를 넘는 채팅 메시지를 거부하므로, 각 항목은 전송 전에 문장 끝 기준으로 잘린 뒤 와이어 240바이트 예산으로 점검됩니다(키릴 문자와 CJK 포함) — 긴 문장은 조용히 사라지는 대신 두 조각으로 흘러나오며, WTF 폴더에 저장한 옛 메모도 예외가 아닙니다",
	],
	[" 외부 라이브러리가 없습니다", ""],
	[
		"순서 변경, 삭제, 프레임 미리보기",
		"순서 변경, 삭제, 그리고 저장을 눌러 실시간 창 갱신",
	],
	[
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — BadBoy와 함께 쓰는 동일한 감지 엔진으로, 이미 Funkeh의 스팸 차단기를 사용하는 플레이어용입니다.",
		"**[BadBoy_AutoBlacklist](https://www.curseforge.com/wow/addons/badboy-autoblacklist-remove-services-spam-pay-in)** — BadBoy와 함께 쓰는 동일한 감지 엔진으로, 이미 Funkeh의 스팸 차단기를 사용하는 플레이어용입니다.\n- **[Gran Ganga](GANGA_URL)** — 경매장을 읽고 진짜 특가를 짚어 줍니다: 상인이 주는 값보다 싸게 걸려 있는 아이템(건당 정확한 마진, 더블 클릭 확인이 있는 선택형 직접 구매)과 재판매 후보, 건당 수익을 기록하는 장부까지.",
	],
];

let fallaAlgo = false;

for (const [fichero, cambios] of Object.entries(FICHEROS)) {
	const ruta = path.join(RAIZ, fichero);
	let txt = fs.readFileSync(ruta, "utf8");
	const eol = txt.includes("\r\n") ? "\r\n" : "\n";
	const aplicados = [];
	const ya = [];
	const faltan = [];

	for (const [viejo, nuevo] of cambios) {
		const nuevoConUrl = String(nuevo).replace("GANGA_URL", GANGA);
		// las delecciones (nuevo = "") son idempotentes por AUSENCIA del viejo:
		// si ya no está, se aplicó antes (o nunca existió) y no es un fallo
		const esBorrado = nuevoConUrl === "" && !(viejo instanceof RegExp);
		if (!esBorrado && txt.includes(nuevoConUrl)) {
			ya.push(nuevoConUrl.slice(0, 60).replace(/\r?\n/g, "⏎"));
			continue;
		}
		if (viejo instanceof RegExp) {
			const m = viejo.exec(txt);
			if (!m) {
				const yaPat = YA_REGEX[String(nuevo)];
				if (yaPat && yaPat.test(txt)) {
					ya.push(String(nuevo));
				} else {
					faltan.push(String(viejo));
				}
				continue;
			}
			txt = txt.replace(viejo, nuevo);
			aplicados.push(String(nuevo).replace(/\$(\d)/g, "?$1"));
			continue;
		}
		if (!txt.includes(viejo)) {
			if (esBorrado) {
				ya.push("(borrado antes)");
			} else {
				faltan.push(viejo.slice(0, 60).replace(/\r?\n/g, "⏎"));
			}
			continue;
		}
		// el viejo puede traer \n «lógico»: se casan con el EOL real del fichero
		const viejoReal = viejo.replace(/\n/g, eol);
		const nuevoReal = String(nuevo).replace("GANGA_URL", GANGA).replace(/\n/g, eol);
		if (!esBorrado && txt.includes(nuevoReal)) continue;
		txt = txt.replace(viejoReal, nuevoReal);
		aplicados.push(nuevoReal === "" ? `- «${viejoReal}»` : nuevoReal.replace(/\r?\n/g, "⏎").slice(0, 60));
	}

	console.log(`${ENSAYO ? "[ensayo] " : ""}${fichero}: ${aplicados.length} aplicados, ${ya.length} ya estaban, ${faltan.length} sin casar`);
	for (const a of aplicados) console.log(`   + ${a}`);
	for (const y of ya) console.log(`   = ${y}`);
	for (const f of faltan) {
		fallaAlgo = true;
		console.log(`   ! SIN CASAR: ${f}`);
	}
	if (!ENSAYO) fs.writeFileSync(ruta, txt, "utf8");
}

if (fallaAlgo) {
	console.error("\nSe han quedado sin casar cambios: revisar arriba antes de publicar.");
	process.exitCode = 1;
}
