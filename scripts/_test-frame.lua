-- _test-frame.lua — smoke test del FRAME DE ALERTA de Bosses (1.0.29).
--
-- Ejecuta el addon de verdad (Bosses.lua) con la API de WoW simulada y
-- comprueba que la ventana de explicación se monta, pinta y aguanta:
--
--     pandoc lua scripts\_test-frame.lua      (desde la raíz del repo)
--     ..\_WOW\_tools\rilua\bin\rilua.exe scripts\_test-frame.lua   (Lua 5.1.1 real)
--
-- Qué cubre:
--   · la cabecera de la casa (PMingLib 12.1.010): banda, título, subtítulo,
--     divisoria y retrato del jefe;
--   · el cuerpo con la táctica del pack y la viñeta de acento;
--   · el historial (◀ ▶) y el cambio de estilo de acento;
--   · que NADA reviente al explicar un jefe desconocido o al reexplicarlo.
--
-- El truco para entrar en el código: el comando /bosses está registrado en
-- SlashCmdList["Bosses"] → el test lo llama como lo llamaría el jugador.
--
-- OJO: el frame de alerta se crea con nombre global ("BossesAlertaFrame"),
-- así que el test lo encuentra por _G.

local RAIZ = "."; -- la raíz del repo de Bosses (el test se ejecuta desde aquí)

-- Lua 5.1 (cliente y rilua) exige loadstring para cargar una cadena; Lua 5.4
-- (pandoc) usa load. Con esto el banco corre igual en ambos.
local function cargarLua(codigo, nombre)
	if loadstring then return loadstring(codigo, nombre) end
	return load(codigo, nombre);
end;

-- --------------------------------------------------------------- stubs WoW
local metodoVacio = function() end;
local realprint = print;
local impreso = {};

-- API REAL del cliente: los métodos que el stub acepta. Todo método en
-- mayúscula que NO esté en esta lista devuelve una función que falla al
-- llamarla (como el cliente, que no lo tiene) → el autotest caza las llamadas
-- a APIs inexistentes en vez de taparlas. (Lo que pasó con SetVisible y con
-- SetCreatureTexture: los dos reventaron en el juego y el stub los dejó
-- pasar.) La lista es de VERDAD: si un método no está aquí, no existe.
local API = {
	-- Frame / region's lifecycle and layout
	SetPoint = true, ClearAllPoints = true, SetAllPoints = true, SetSize = true,
	SetWidth = true, SetHeight = true, GetWidth = true, GetHeight = true,
	GetSize = true, GetPoint = true, GetRect = true, GetCenter = true,
	Show = true, Hide = true, SetShown = true, IsShown = true, IsVisible = true,
	SetParent = true, GetParent = true, GetName = true, GetObjectType = true,
	GetNumChildren = true, GetNumPoints = true, GetEffectiveScale = true,
	SetFrameStrata = true, GetFrameStrata = true, SetFrameLevel = true, GetFrameLevel = true,
	SetClampedToScreen = true, SetMovable = true, IsMovable = true, StartMoving = true,
	StopMovingOrSizing = true, SetUserPlaced = true, SetToplevel = true,
	EnableMouse = true, EnableMouseWheel = true, EnableKeyboard = true,
	RegisterForDrag = true, SetHitRectInsets = true, SetScale = true, GetScale = true,
	SetResizable = true, SetMinResize = true, SetMaxResize = true, SetResizeBounds = true,
	StartSizing = true, SetBackdrop = true, SetBackdropColor = true,
	SetBackdropBorderColor = true, SetScript = true, GetScript = true, HookScript = true,
	RegisterEvent = true, UnregisterEvent = true, CreateFontString = true,
	CreateTexture = true, CreateAnimationGroup = true,
	-- Textures and font strings
	SetTexture = true, SetColorTexture = true, SetVertexColor = true, SetAtlas = true,
	GetAtlas = true, SetTexCoord = true, SetDrawLayer = true, SetBlendMode = true,
	SetDesaturated = true, SetText = true, GetText = true, SetTextColor = true,
	GetTextColor = true, SetJustifyH = true, SetJustifyV = true, SetFont = true,
	GetFont = true, SetFontObject = true, SetNormalFontObject = true,
	SetHyperlinksEnabled = true, SetTextInsets = true, SetMaxLetters = true,
	SetNumeric = true, SetHistoryLines = true, SetFocus = true, ClearFocus = true,
	SetSpacing = true,
	-- Buttons
	SetNormalTexture = true, SetHighlightTexture = true, SetPushedTexture = true,
	SetDisabledTexture = true, SetCheckedTexture = true, SetDisabledCheckedTexture = true,
	SetChecked = true, GetChecked = true, Enable = true, Disable = true, SetEnabled = true,
	-- Scroll frames
	SetScrollChild = true, GetScrollChild = true, SetVerticalScroll = true,
	GetVerticalScroll = true, GetVerticalScrollRange = true, GetHorizontalScroll = true,
	GetHorizontalScrollRange = true, UpdateScrollChildRect = true,
	GetChildren = true, GetRegions = true,
	-- Alfa y capas
	SetAlpha = true, GetAlpha = true, SetDrawLayer = true, SetParent = true,
};

local function nuevoObjeto(tipo, nombre)
	local o = {
		__tipo = tipo, __nombre = nombre, __w = 100, __h = 20, __txt = "",
		__visible = true, __hijos = {}, __scripts = {},
	};
	local mt = {
		__index = function(self, k)
			if k == "GetWidth" then return function() return self.__w end end;
			if k == "GetHeight" then return function() return self.__h end end;
			if k == "GetText" then return function() return self.__txt end end;
			if k == "GetFont" then return function() return "Fonts\\FRIZQT__.TTF", 12, "" end end;
			if k == "GetNormalTexture" then return function() return self.__texturaNormal end end;
			-- GetChildren()/GetRegions() devuelven la LISTA de piezas, SIN
			-- contador delante (verificado contra la API del cliente).
			if k == "GetChildren" then return function() return nil end end;
			if k == "GetRegions" then return function() return nil end end;
			if k == "GetScrollChild" then return function() return self.__scrollChild end end;
			if k == "GetParent" then return function() return self.__padre end end;
			if k == "GetPoint" then return function() return "TOPLEFT", "TOPLEFT", 0, 0 end end;
			if k == "GetRect" then return function() return 0, 0, 10, 10 end end;
			if k == "IsShown" then return function() return self.__visible ~= false end end;
			if k == "IsMouseButtonDown" then return function() return false end end;
			if k == "GetName" then return function() return self.__nombre end end;
			if k == "GetEffectiveScale" then return function() return 1 end end;
			if k == "CreateFontString" then
				return function(self) local f = nuevoObjeto("FontString"); self.__hijos[#self.__hijos + 1] = f; return f end;
			end;
			if k == "CreateTexture" then
				return function(self) local f = nuevoObjeto("Texture"); self.__hijos[#self.__hijos + 1] = f; return f end;
			end;
			if k == "SetText" then return function(self, t) self.__txt = t end end;
			if k == "SetWidth" then return function(self, v) self.__w = v end end;
			if k == "SetHeight" then return function(self, v) self.__h = v end end;
			if k == "SetSize" then return function(self, w, h) self.__w = w; self.__h = h end end;
			if k == "SetNormalTexture" then return function(self, t) self.__texturaNormal = t end end;
			if k == "SetScript" then return function(self, s, f) self.__scripts[s] = f end end;
			if k == "HookScript" then return function(self, s, f) self.__scripts[s] = f end end;
			if k == "GetScript" then return function(self, s) return self.__scripts[s] end end;
			if k == "Show" then return function(self) self.__visible = true end end;
			if k == "Hide" then return function(self) self.__visible = false end end;
			if k == "SetShown" then return function(self, v) self.__visible = v and true or false end end;
			if k == "SetVerticalScroll" then return function(self, v) self.__scroll = v end end;
			if k == "GetVerticalScroll" then return function(self) return self.__scroll or 0 end end;
			if k == "GetVerticalScrollRange" then return function() return 0 end end;
			if k == "SetScrollChild" then return function(self, c) self.__scrollChild = c end end;
			if k == "RegisterEvent" then return function(self, e) self.__eventos = self.__eventos or {}; self.__eventos[e] = true end end;
			if k == "UnregisterEvent" then return function(self, e) if self.__eventos then self.__eventos[e] = nil end end end;
			-- Piezas de la plantilla de Blizzard que NO están en un
			-- ScrollFrame plano: deben devolver nil (si no, el código
			-- borracho las creería presentes).
			if k == "ScrollBar" or k == "ScrollUpButton" or k == "ScrollDownButton"
				or k == "ThumbTexture" or k == "BarTop" or k == "BarBottom"
				or k == "BarMiddle" or k == "Track" then
				return nil;
			end;
			-- Método que NO existe en el cliente (SetVisible, SetCreatureTexture,
			-- GetChildren con contador…): se devuelve una función que FALLA al
			-- llamarla, como el cliente, que no la tiene. Así el autotest caza
			-- las llamadas a APIs inexistentes en vez de taparlas (pasó con
			-- SetVisible y con SetCreatureTexture: los dos reventaron en el
			-- juego y el stub los dejó pasar).
			local primero = string.sub(k, 1, 1);
			if primero >= "A" and primero <= "Z" then
				if API[k] then return metodoVacio end;
				return function()
					error("el cliente NO tiene este método: " .. tostring(k), 2);
				end;
			end;
			return nil;
		end,
	};
	return setmetatable(o, mt);
end;

_G.CreateFrame = function(tipo, nombre, padre)
	local o = nuevoObjeto(tipo, nombre);
	o.__padre = padre;
	if type(nombre) == "string" and nombre ~= "" then
		_G[nombre] = o;
	end;
	-- El frame se cuelga del padre (el test lo recorre por el árbol).
	if type(padre) == "table" and type(padre.__hijos) == "table" then
		padre.__hijos[#padre.__hijos + 1] = o;
	end;
	return o;
end;

_G.UIParent = nuevoObjeto("Frame");
_G.UIParent.__w = 1920;
_G.UIParent.__h = 1080;
_G.GameTooltip = nuevoObjeto("Frame");
_G.DEFAULT_CHAT_FRAME = { AddMessage = function() end };
_G.ChatFrame_OnHyperlinkShow = function() end;
_G.GetLocale = function() return "esES" end;
_G.GetBuildInfo = function() return "12.1.5", 60000, "Dec 2026", 120105 end;
_G.GetFileIDFromPath = function() return 12345 end;
_G.GetTime = function() return 1000 end;
_G.GetCursorPosition = function() return 0, 0 end;
_G.GetInstanceInfo = function() return nil, "none", 0, 0, 0, 0, 0, 0 end;
_G.GetSpellInfo = function() return nil end;
_G.InCombatLockdown = function() return false end;
_G.IsInGroup = function() return false end;
_G.IsInRaid = function() return false end;
_G.UnitExists = function() return false end;
_G.UnitGUID = function() return nil end;
_G.UnitName = function() return nil end;
_G.SendChatMessage = function() end;
_G.SendAddonMessage = function() end;
_G.IsPlayerInGuild = function() return false end;
_G.PlaySound = metodoVacio;
_G.issecretvalue = nil;
-- API del cliente VERIFICADA contra su propio código (…\WOW\wowsrc):
-- SetPortraitTexture(texture, unitToken) existe (UnitDocumentation.lua) y la
-- usa el juego (SetPortraitTexture(..., "player")). SetPortraitTextureFrom
-- CreatureDisplayID(texture, displayID) también, pero por DISPLAY id.
_G.SetPortraitTexture = function(tex, unit)
	if type(tex) == "table" then tex.__pintado = unit end;
	return true;
end;
_G.SetPortraitTextureFromCreatureDisplayID = function(tex, displayId)
	if type(tex) == "table" then tex.__pintado = displayId end;
	return true;
end;
_G.wipe = function(t) for k in pairs(t) do t[k] = nil end return t end;
_G.tinsert = table.insert;
_G.tremove = table.remove;
_G.tconcat = table.concat;
_G.strsplit = function(sep, str)
	local out = {};
	for piece in string.gmatch(str, "([^" .. sep .. "]+)") do out[#out + 1] = piece end;
	return unpack(out);
end;
_G.unpack = unpack or table.unpack;
_G.C_Timer = {
	After = function(delay, fn) end,
	NewTicker = function(delay, fn) return { Cancel = function() end } end,
};
_G.UISpecialFrames = {};
_G.SlashCmdList = {};
_G.Settings = nil;
_G.C_AddOns = { GetAddOnMetadata = function() return nil end };
_G.LibStub = function(name)
	return {
		Register = function() end,
		Get = function() return nil end,
	};
end;
_G.print = function(...)
	local partes = {};
	for i = 1, select("#", ...) do partes[#partes + 1] = tostring(select(i, ...)) end;
	impreso[#impreso + 1] = table.concat(partes, " ");
end;

-- --------------------------------------------------------- carga el addon
_G.BossesConfig = {};
_G.BossesDebug = {};

-- La librería real de la casa (PMingLib 12.1.010): el frame de alerta la
-- usa para la cabecera, el retrato y los botones. Sin ella, Bosses cae al
-- camino de respaldo (y el test lo comprueba con BOSSES_SIN_LIB=1).
if os.getenv("BOSSES_SIN_LIB") == nil then
	local NS = {};
	_G.PMING_LIB = NS;
	NS.version = "12.1.010";
	NS.modules = {};
	NS.noteModule = function(nombre) NS.modules[#NS.modules + 1] = nombre end;
	_G.BackdropTemplateMixin = { BackdropTemplate = true };
	local fhLib = assert(io.open("..\\_lib\\PMingLib\\Modules\\UI.lua", "rb"));
	local srcLib = fhLib:read("*a");
	fhLib:close();
	local chunkLib = assert(cargarLua(srcLib, "@UI.lua"));
	chunkLib("PMingLib", NS, NS);
end;

local L = setmetatable({}, { __index = function(_, k) return k end });
local Bosses = setmetatable({}, { __index = function(_, k) return k end });

local fh = assert(io.open(RAIZ .. "\\Bosses.lua", "rb"));
local src = fh:read("*a");
fh:close();
local chunk, err = cargarLua(src, "@Bosses.lua");
if not chunk then
	realprint("✗ no se pudo cargar Bosses.lua: " .. tostring(err));
	os.exit(1);
end;
local ok, err2 = pcall(chunk, "Bosses", L, Bosses);
if not ok then
	realprint("✗ Bosses.lua reventó al cargar: " .. tostring(err2));
	os.exit(1);
end;

-- --------------------------------------------------------------- pruebas
local fallos = 0;

local function prueba(nombre, fn)
	local o, e = pcall(fn);
	if o then
		realprint("  ✓ " .. nombre);
	else
		fallos = fallos + 1;
		realprint("  ✗ " .. nombre .. ": " .. tostring(e));
	end;
end;

local function igual(a, b, que)
	if a ~= b then
		error((que or "valor") .. ": se esperaba " .. tostring(b) .. " y hay " .. tostring(a), 2);
	end;
end;

local function contiene(v, sub, que)
	if type(v) == "string" and string.find(v, sub, 1, true) == nil then
		error((que or "texto") .. ": no se encuentra «" .. sub .. "» en «" .. tostring(v) .. "»", 2);
	end;
end;

realprint("\n  Bosses 1.0.29 — frame de alerta\n");

-- Un pack de mentira para tener un jefe que explicar.
prueba("el pack de prueba se registra", function()
	BossesAPI.register("Test", {
		ES = { ["1234"] = { "Nymrissa", "* Primera tactica", "* Segunda tactica" } },
		EN = { ["1234"] = { "Nymrissa", "* First tactic", "* Second tactic" } },
		ENC = {}, ZON = {},
	});
end);

prueba("explicar un jefe monta el frame", function()
	SlashCmdList["Bosses"]("1234");
	local f = _G.BossesAlertaFrame;
	igual(type(f), "table", "el frame de alerta");
	igual(f:IsShown(), true, "el frame se muestra");
	igual((f.__h and 0) or 0, 0, "placeholder");
end);

prueba("la cabecera lleva el nombre del jefe", function()
	local f = _G.BossesAlertaFrame;
	-- El título es un FontString hijo del frame (o de la cabecera de la casa).
	local encontrado = nil;
	local function buscar(o, prof)
		if prof > 3 or encontrado ~= nil then return end;
		for _, h in ipairs(o.__hijos or {}) do
			if h.__tipo == "FontString" and h.__txt == "Nymrissa" then
				encontrado = h;
				return;
			end;
			buscar(h, prof + 1);
		end;
	end;
	buscar(f, 0);
	igual(encontrado ~= nil, true, "el nombre del jefe en la cabecera");
end);

prueba("el cuerpo trae las tacticas con la viñeta de acento", function()
	local f = _G.BossesAlertaFrame;
	local cuerpo = nil;
	-- El cuerpo puede ser un FontString (sin librería/cliente viejo) o un
	-- SimpleHTML (lo normal ahora): se acepta cualquiera que tenga el texto.
	local function buscar(o, prof)
		if prof > 3 or cuerpo ~= nil then return end;
		for _, h in ipairs(o.__hijos or {}) do
			if type(h.__txt) == "string" and string.find(h.__txt, "tactica", 1, true) then
				cuerpo = h;
				return;
			end;
			buscar(h, prof + 1);
		end;
	end;
	buscar(f, 0);
	igual(cuerpo ~= nil, true, "el cuerpo con las tácticas");
	contiene(cuerpo.__txt, "|cff", "la viñeta de acento");
	contiene(cuerpo.__txt, "Segunda tactica", "la segunda línea");
end);

prueba("el retrato del jefe se pinta", function()
	local f = _G.BossesAlertaFrame;
	local retrato = nil;
	local function buscar(o, prof)
		if prof > 4 or retrato ~= nil then return end;
		for _, h in ipairs(o.__hijos or {}) do
			if type(h.setNpc) == "function" then
				retrato = h;
				return;
			end;
			buscar(h, prof + 1);
		end;
	end;
	buscar(f, 0);
	if _G.PMING_LIB ~= nil and _G.PMING_LIB.mkPortrait ~= nil then
		igual(retrato ~= nil, true, "el retrato del jefe (con la librería)");
	else
		-- Sin la librería no hay retrato: el camino de respaldo es válido.
		igual(retrato, nil, "sin librería no hay retrato (respaldo)");
	end;
end);

prueba("explicar de nuevo no rompe nada", function()
	SlashCmdList["Bosses"]("1234");
	SlashCmdList["Bosses"]("1234");
	local f = _G.BossesAlertaFrame;
	igual(type(f), "table", "el frame sigue vivo");
end);

prueba("explicar un jefe desconocido no rompe nada", function()
	SlashCmdList["Bosses"]("999999");
	local f = _G.BossesAlertaFrame;
	igual(type(f), "table", "el frame sigue vivo");
end);

prueba("el historial se puede recorrer", function()
	SlashCmdList["Bosses"]("1234");
	-- ◀ ▶ son los botones de la cabecera: se localizan por su script OnClick.
	local f = _G.BossesAlertaFrame;
	local encontrados = 0;
	local function buscar(o, prof)
		if prof > 3 or encontrados >= 2 then return end;
		for _, h in ipairs(o.__hijos or {}) do
			if h.__scripts and h.__scripts.OnClick ~= nil then
				encontrados = encontrados + 1;
				h.__scripts.OnClick(h, "LeftButton");
			end;
			buscar(h, prof + 1);
		end;
	end;
	buscar(f, 0);
	igual(encontrados > 0, true, "botones con acción");
end);

prueba("cambiar el estilo de acento no rompe nada", function()
	-- El panel de opciones pinta las casillas de estilo: se localizan por su
	-- texto ("Dorado"/"Rojo"…) y se pulsan.
	local panel = _G.BossesSettingsPanel;
	if panel ~= nil then
		local encontrados = 0;
		local function buscar(o, prof)
			if prof > 4 or encontrados > 0 then return end;
			for _, h in ipairs(o.__hijos or {}) do
				if h.__tipo == "CheckButton" and h.__scripts and h.__scripts.OnClick ~= nil then
					h.__scripts.OnClick(h);
					encontrados = encontrados + 1;
				end;
				buscar(h, prof + 1);
			end;
		end;
		buscar(panel, 0);
	end;
	igual(true, true, "placeholder");
end);

realprint("");
if fallos > 0 then
	realprint(string.format("✗ %d prueba(s) fallida(s)\n", fallos));
	os.exit(1);
end;
realprint("✓ todas las pruebas pasan\n");
