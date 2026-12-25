--[[
	Bosses_Vanilla_enc.lua
		Índice de encuentros del pack: encounterID → NPC IDs del pack
		(estilo DBM, SetEncounterID/SetCreatureID). El core lo usa para
		resolver ENCOUNTER_START sin depender del diario (EJ).

		OJO: `enc` se queda VACÍO a propósito. En los clientes clásicos
		(TBC/MoP) los jefes de Vanilla no disparan ENCOUNTER_START y, si
		se rellenara, el core suprimiría sus gritos de entrada y se
		quedaría callado. El índice `encRetail` solo se entrega cuando el
		cliente es retail (Bosses_Vanilla.lua); en retail sí hay
		ENCOUNTER_START y es la vía fiable para Timewalking.

		In memory of Romy 1996 - 25th May 2011
--]]

local _, P = ...;
local enc = {};
local encRetail = {};

-- Retail / Timewalking Classic: las encounterID que manda el cliente (DBM y
-- LittleWigs_Classic, rama Retail) y los NPC ids clásicos del pack. Las
-- mismas IDs valen para la versión clásica cuando el juego las usa; el
-- índice clásico sigue vacío para no suprimir gritos en TBC/MoP.

-- Deadmines clásica (Timewalking) — NPC ids clásicos; ver LittleWigs_Classic\Deadmines
encRetail["2967"] = "644";          -- Rhahk'Zor
encRetail["2968"] = "642,643";     -- Segador y Segadero (Sneed's Shredder / Sneed)
encRetail["2969"] = "1763";        -- Gilnid
encRetail["2970"] = "646";         -- Maese Golpe (Mr. Smite)
encRetail["2971"] = "647";         -- Capitán Serragruma (Captain Greenskin)
encRetail["2972"] = "639";         -- Edwin VanCleef
encRetail["2986"] = "645";         -- Galleta (Cookie)

-- Zul'Farrak — DBM-Party-Vanilla\Shared\ZulFarrak
encRetail["593"] = "7795";         -- Hidromántica Velratha
encRetail["594"] = "7273";         -- Gahz'rilla
encRetail["595"] = "8127";         -- Antu'sul
encRetail["596"] = "7272";         -- Theka el Mártir
encRetail["597"] = "7271";         -- Médico brujo Zum'rah
encRetail["598"] = "7796,7275";    -- Nekrum / Sezz'ziz (un encuentro por jefe)
encRetail["599"] = "7796,7275";    -- Nekrum / Sezz'ziz (el otro encounterID)
encRetail["600"] = "7267,7797";    -- Jefe Ukorz / Ruuzlu (Ruuzlu comparte entrada)

-- Stratholme — DBM-Party-Vanilla\Shared\Stratholme
encRetail["472"] = "10516";        -- El imperdonable (retail: La Imperdonable)
encRetail["473"] = "10558";        -- Cantachimeneas Forresten
encRetail["474"] = "10808";        -- Timmy el Cruel
encRetail["475"] = "10997";        -- Cañonero Jefe Willey (retail: Willey Rompeesperanzas)
encRetail["476"] = "11032";        -- Malor el Entusiasta (retail: Comandante Malor)
encRetail["477"] = "10811";        -- Archivista Galford (retail: Instructor Galford)
encRetail["478"] = "10812,10813";  -- Balnazzar / Dathrohan
encRetail["479"] = "10436";        -- Baronesa Anastari
encRetail["480"] = "10437";        -- Nerub'enkan
encRetail["481"] = "10438";        -- Maleki el Pálido
encRetail["482"] = "10435";        -- Magistrado Barthilas
encRetail["483"] = "10439";        -- Ramstein el Empachador
encRetail["484"] = "45412";        -- Lord Aurius Osahendido (retail)
encRetail["1885"] = "11143";       -- Jefe de correos Gassol (opcional)

-- Dire Maul — DBM-Party-Vanilla\Shared\DireMaul / LittleWigs_Classic\DireMaul
encRetail["343"] = "11490";        -- Zevrim Pezuñahendida
encRetail["344"] = "13280";        -- Hidromilecio
encRetail["345"] = "14327";        -- Lethtendris
encRetail["346"] = "11492";        -- Alzzin el Formaferal
encRetail["347"] = "11488";        -- Illyanna Roblecuervo
encRetail["348"] = "11487";        -- Magister Kalendris
encRetail["349"] = "11496";        -- Immol'thar
encRetail["350"] = "11489";        -- Tendris Alabeo
encRetail["361"] = "11486";        -- Príncipe Tortheldrin
encRetail["362"] = "14326";        -- Guardia Mol'dar
encRetail["363"] = "14322";        -- Vapuleador Kreeg
encRetail["364"] = "14321";        -- Guardia Fengus
encRetail["365"] = "14323";        -- Guardia Slip'kik
encRetail["366"] = "14325";        -- Capitán Kromcrush
encRetail["367"] = "14324";        -- Cho'Rush el Observador
encRetail["368"] = "11501";        -- Rey Gordok

-- SIN ENC: Jefe festivo de Hallow's End (23682 cuerpo, 23775 cabeza) — resuelve por GUID.

P.enc = enc;
P.encRetail = encRetail;
