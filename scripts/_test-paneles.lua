-- _test-paneles.lua — autotest de las piezas nuevas de UI de PMingLib
-- (tema, retrato, cabecera, botón de icono) y del contrato que Bosses usa.
--
-- Se ejecuta con el Lua que lleva Pandoc (el de la casa):
--
--   pandoc lua scripts\_test-paneles.lua
--   ..\_WOW\_tools\rilua\bin\rilua.exe scripts\_test-paneles.lua   (Lua 5.1.1 real)
--
-- El trick: se falsea la API de WoW con stubs (CreateFrame, texturas,
-- fontstrings…) y se carga Modules\UI.lua de la librería REAL contra ellos.
-- Así se cazan los errores de ejecución (nil, método inexistente, variable
-- mal cerrada) sin necesidad del juego.
--
-- OJO: el fichero carga la librería por ruta RELATIVA a la raíz del repo de
-- Bosses (…\WOW\Boses): la librería vive en …\WOW\_lib\PMingLib.

local RAIZ = "..\\_lib\\PMingLib";

-- ---------------------------------------------------------------- stubs WoW
local metodoVacio = function() end;

-- API REAL del cliente: los métodos que el stub acepta. Todo método en
-- mayúscula que NO esté en esta lista devuelve una función que falla al
-- llamarla (como el cliente, que no lo tiene) → el autotest caza las llamadas
-- a APIs inexistentes (SetVisible, SetCreatureTexture…) en vez de taparlas.
-- OJO: es una tabla HASH (nombre = true), NO una lista: en una lista
-- API["SetAllPoints"] sería nil y el stub rechazaría métodos que sí existen.
local API = {
	SetPoint = true, ClearAllPoints = true, SetAllPoints = true, SetSize = true,
	SetWidth = true, SetHeight = true, GetWidth = true, GetHeight = true,
	GetSize = true, GetPoint = true, GetRect = true,
	GetLeft = true, GetRight = true, GetBottom = true, GetTop = true,
	Show = true, Hide = true, SetShown = true, IsShown = true,
	SetParent = true, GetParent = true, GetName = true, GetObjectType = true,
	GetEffectiveScale = true, SetFrameStrata = true, SetFrameLevel = true,
	SetClampedToScreen = true, SetMovable = true, StartMoving = true,
	StopMovingOrSizing = true, SetUserPlaced = true, SetToplevel = true,
	EnableMouse = true, EnableMouseWheel = true, EnableKeyboard = true,
	RegisterForDrag = true, SetResizable = true, SetMinResize = true,
	SetMaxResize = true, SetResizeBounds = true, StartSizing = true,
	SetBackdrop = true, SetBackdropColor = true, SetBackdropBorderColor = true,
	SetScript = true, GetScript = true, HookScript = true,
	RegisterEvent = true, UnregisterEvent = true,
	CreateFontString = true, CreateTexture = true,
	SetTexture = true, SetColorTexture = true, SetVertexColor = true,
	SetAtlas = true, SetTexCoord = true,
	SetText = true, GetText = true, SetTextColor = true, SetJustifyH = true,
	SetFont = true, GetFont = true, SetFontObject = true, SetNormalFontObject = true,
	SetHyperlinksEnabled = true, SetTextInsets = true,
	SetNormalTexture = true, SetHighlightTexture = true, SetPushedTexture = true,
	SetDisabledTexture = true, SetCheckedTexture = true, SetDisabledCheckedTexture = true,
	SetChecked = true, GetChecked = true,
	SetScrollChild = true, GetScrollChild = true, SetVerticalScroll = true,
	GetVerticalScroll = true, GetVerticalScrollRange = true, UpdateScrollChildRect = true,
	GetChildren = true, GetRegions = true,
};

local function nuevoObjeto(tipo)
	local o = { __tipo = tipo, __w = 100, __h = 20, __txt = "", __padre = nil };
	local mt = {
		__index = function(self, k)
			-- Los métodos que el código consulta de verdad.
			if k == "GetWidth" then return function() return self.__w end end;
			if k == "GetHeight" then return function() return self.__h end end;
			if k == "GetText" then return function() return self.__txt end end;
			if k == "GetFont" then return function() return "Fonts\\FRIZQT__.TTF", 12, "" end end;
			if k == "GetNormalTexture" then return function() return self.__texturaNormal end end;
			-- GetChildren()/GetRegions() devuelven la LISTA de piezas, SIN
			-- contador delante (verificado contra la API del cliente).
			if k == "GetChildren" then
				return function(self) return unpack(self.__hijos or {}) end;
			end;
			if k == "GetRegions" then return function() return nil end end;
			if k == "GetScrollChild" then return function() return self.__scrollChild end end;
			if k == "GetParent" then return function() return self.__padre end end;
			if k == "GetPoint" then return function() return "TOPLEFT", "TOPLEFT", 0, 0 end end;
			if k == "GetRect" then return function() return 0, 0, 10, 10 end end;
			if k == "IsShown" then return function() return self.__visible ~= false end end;
			if k == "GetName" then return function() return self.__nombre end end;
			-- Piezas que trae la plantilla del cliente (no son métodos):
			-- sin la plantilla, el frame no las tiene (nil).
			if k == "TitleText" then return self.__titleText end;
			if k == "CloseButton" then return self.__closeButton end;
			if k == "Bg" then return self.__bg end;
			if k == "CreateFontString" then
				return function(self) return nuevoObjeto("FontString") end;
			end;
			if k == "CreateTexture" then
				return function(self) return nuevoObjeto("Texture") end;
			end;
			if k == "SetText" then return function(self, t) self.__txt = t end end;
			if k == "SetWidth" then return function(self, v) self.__w = v end end;
			if k == "SetHeight" then return function(self, v) self.__h = v end end;
			if k == "SetSize" then return function(self, w, h) self.__w = w; self.__h = h end end;
			if k == "SetNormalTexture" then return function(self, t) self.__texturaNormal = t end end;
			if k == "SetScript" then return function(self, s, f) self.__scripts = self.__scripts or {}; self.__scripts[s] = f end end;
			if k == "HookScript" then return function(self, s, f) self.__hooks = self.__hooks or {}; self.__hooks[s] = f end end;
			if k == "GetScript" then return function(self, s) return self.__scripts and self.__scripts[s] end end;
			-- El backdrop del frame (lo pinta la librería): el stub lo
			-- registra para que el autotest pueda comprobar si una ventana
			-- lleva fondo propio o no.
			if k == "SetBackdrop" then
				return function(self, bd) self.__backdrop = bd end;
			end;
			if k == "SetBackdropColor" then
				return function(self, r, g, b, a) self.__backdropColor = { r, g, b, a } end;
			end;
			if k == "SetBackdropBorderColor" then
				return function(self, r, g, b, a) self.__backdropBorderColor = { r, g, b, a } end;
			end;
			if k == "Show" then return function(self) self.__visible = true end end;
			if k == "Hide" then return function(self) self.__visible = false end end;
			if k == "SetShown" then return function(self, v) self.__visible = v and true or false end end;
			-- Método que NO existe en el cliente: se devuelve una función que
			-- FALLA al llamarla (como el cliente). El autotest caza así las
			-- llamadas a APIs inexistentes (SetVisible, SetCreatureTexture…)
			-- en vez de taparlas. Los que SÍ existen van en la lista API.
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

_G.CreateFrame = function(tipo, nombre, padre, plantilla)
	local o = nuevoObjeto(tipo);
	o.__nombre = nombre;
	o.__padre = padre;
	-- El backdrop solo existe con la plantilla BackdropTemplate (cliente).
	o.__conBackdrop = (type(plantilla) == "string"
		and string.find(plantilla, "BackdropTemplate", 1, true) ~= nil);
	-- Con la plantilla del cliente, el frame trae su fondo, su título y su
	-- aspa (como en el juego).
	if type(plantilla) == "string"
		and string.find(plantilla, "BasicFrameTemplate", 1, true) ~= nil then
		o.__bg = nuevoObjeto("Texture");
		o.__titleText = nuevoObjeto("FontString");
		o.__closeButton = nuevoObjeto("Button");
		o.__closeButton.__padre = o;
	end
	-- Los hijos se registran como en el cliente (el primer hijo de un
	-- scrollframe es el contenido de las áreas de scroll de la casa).
	if padre ~= nil and type(padre) == "table" then
		padre.__hijos = padre.__hijos or {};
		padre.__hijos[#padre.__hijos + 1] = o;
	end
	return o;
end;
-- UISpecialFrames: la lista donde el cliente busca las ventanas que se
-- cierran con ESC (la ventana de la casa se apunta ahí).
_G.UISpecialFrames = {};
_G.UIParent = nuevoObjeto("Frame");
_G.GameTooltip = nuevoObjeto("Frame");
_G.GetLocale = function() return "esES" end;
_G.GetBuildInfo = function() return "12.1.5", 60000, "Dec 2026", 120105 end;
_G.GetFileIDFromPath = function(ruta) return 12345 end; -- "el archivo existe"
-- Retratos del cliente: por DISPLAY id (retail 8.0.1+) y por UNIDAD. No hay
-- ninguna API de retrato por npcID (SetCreatureTexture no existe).
_G.SetPortraitTextureFromCreatureDisplayID = function(tex, displayId)
	tex.__displayId = displayId;
end;
_G.SetPortraitTexture = function(tex, unit)
	tex.__unit = unit;
end;
_G.PlaySound = metodoVacio;
_G.issecretvalue = nil;
-- API del cliente VERIFICADA contra su propio código (…\WOW\wowsrc):
-- SetPortraitTexture(texture, unitToken) y
-- SetPortraitTextureFromCreatureDisplayID(texture, displayID) existen.
_G.SetPortraitTexture = function(tex, unit)
	if type(tex) == "table" then tex.__pintado = unit end;
	return true;
end;
_G.SetPortraitTextureFromCreatureDisplayID = function(tex, displayId)
	if type(tex) == "table" then tex.__pintado = displayId end;
	return true;
end;

-- ------------------------------------------------------------- carga la lib
local NS = {};
_G.PMING_LIB = NS;
NS.version = "12.1.010";
NS.modules = {};
NS.noteModule = function(nombre) NS.modules[#NS.modules + 1] = nombre end;

-- El módulo UI usa BackdropTemplateMixin y unpack: se falsean.
_G.BackdropTemplateMixin = { BackdropTemplate = true };
_G.unpack = table.unpack;

local chunk, err = loadfile(RAIZ .. "\\Modules\\UI.lua");
if not chunk then
	print("✗ no se pudo cargar UI.lua: " .. tostring(err));
	os.exit(1);
end
chunk("PMingLib", NS, NS);

-- ------------------------------------------------------------------ pruebas
local fallos = 0;

local function prueba(nombre, fn)
	local ok, err = pcall(fn);
	if ok then
		print("  ✓ " .. nombre);
	else
		fallos = fallos + 1;
		print("  ✗ " .. nombre .. ": " .. tostring(err));
	end;
end;

local function igual(a, b, que)
	if a ~= b then
		error((que or "valor") .. ": se esperaba " .. tostring(b) .. " y hay " .. tostring(a), 2);
	end;
end;

print("\n  PMingLib 12.1.010 — piezas de UI\n");

prueba("NS.TEMA tiene la paleta de la casa", function()
	igual(type(NS.TEMA), "table", "TEMA");
	igual(type(NS.TEMA.acento), "table", "acento");
	igual(NS.TEMA.acento[1], 1.0, "acento rojo");
end);

prueba("temaDe resuelve los estilos", function()
	local t = NS.temaDe("rojo");
	igual(t.acento[1], 0.95, "acento del estilo rojo");
	igual(t.fondo, NS.TEMA.fondo, "el fondo no cambia con el estilo");
	local d = NS.temaDe("no-existe");
	igual(d.acento, NS.TEMA.acento, "un estilo desconocido cae en el de por omisión");
end);

prueba("mkPortrait pinta el retrato de la criatura", function()
	local p = NS.mkPortrait(nil, {});
	igual(p, nil, "sin padre no hay retrato");
	local padre = nuevoObjeto("Frame");
	local r = NS.mkPortrait(padre, { tam = 44, npcId = 1234 });
	igual(type(r.setNpc), "function", "setNpc");
	igual(type(r.setIcon), "function", "setIcon");
	igual(type(r.setDisplayId), "function", "setDisplayId");
	igual(type(r.setUnit), "function", "setUnit");
	igual(r:GetWidth(), 44, "ancho");
	-- El cliente NO tiene ninguna API de retrato por npcID (SetCreatureTexture
	-- no existe): con un npcID el hueco se queda vacío y se avisa con false.
	igual(r.setNpc(1234), false, "setNpc con npcID (el cliente no tiene esa API)");
	igual(r.setNpc(nil), false, "setNpc sin id");
	-- El retrato del cliente es por DISPLAY id (retail 8.0.1+) o por UNIDAD.
	igual(r.setDisplayId(4242), true, "setDisplayId con display id");
	igual(r.setUnit("boss1"), true, "setUnit con una unidad");
end);

prueba("mkHeader devuelve las piezas y mide la pila", function()
	local padre = nuevoObjeto("Frame");
	local h = NS.mkHeader(padre, {
		ancho = 300, etiqueta = "BOSSES", titulo = "Nymrissa",
		subtitulo = "Zona de prueba", retrato = true, tamRetrato = 44,
	});
	igual(h.etiqueta:GetText(), "BOSSES", "etiqueta");
	igual(h.titulo:GetText(), "Nymrissa", "titulo");
	igual(h.subtitulo:GetText(), "Zona de prueba", "subtitulo");
	igual(type(h.retrato), "table", "retrato");
	igual(type(h.divisor), "table", "divisoria");
	igual(type(h.banda), "table", "banda");
	igual(type(h.actualizar), "function", "actualizar");
	igual(type(h.setAncho), "function", "setAncho");
	-- El alto de la pila: etiqueta + 4 + título (+2 + subtítulo) + 6 + 1.
	-- (el stub da 20 px de alto a cada fontstring).
	local alto = h.actualizar();
	igual(alto, 20 + 4 + 20 + 2 + 20 + 6 + 1, "alto de la cabecera");
	-- Cambiar el ancho reenvuelve el texto.
	h.setAncho(200);
	igual(h.ancho, 200, "ancho nuevo");
end);

prueba("mkIconButton monta el botón y cambia de estado", function()
	local padre = nuevoObjeto("Frame");
	local b = NS.mkIconButton(padre, {
		tam = 18, atlas = "RedButton-Exit",
		estados = { { { "Interface\\Buttons\\UI-PanelCloseButton-Up" } } },
		textos = { "x" },
	});
	igual(type(b), "table", "botón");
	igual(b:GetWidth(), 18, "tamaño");
	igual(type(b.pmTexIcono), "table", "textura del icono");
	-- En cliente moderno manda el atlas: el estado 2 sin atlas no lo cambia.
	NS.setIconButtonState(b, 1);
	igual(b.__texturaNormal, b.pmTexIcono, "la textura normal es la del icono");
end);

prueba("el ascensor NO oculta el contenido", function()
	-- La casa cuelga el contenido como PRIMER hijo del scrollframe y fija
	-- SetScrollChild DESPUÉS (Ithildin, Bosses, RepostTracker): el ascensor
	-- no puede tocar ese primer hijo. Regresión del 25/12/2026: al corregir
	-- la premissa del "contador" de GetChildren se empezó en el índice 1 y la
	-- lista de Ithildin se quedó en blanco (sin errores en el log).
	local padre = nuevoObjeto("Frame");
	local area = NS.mkScrollArea(padre, 120, 100);
	igual(type(area), "table", "área");
	igual(type(area.scroll), "table", "scroll");
	igual(type(area.contenido), "table", "contenido");
	igual(area.contenido.__visible, nil, "el contenido NO se oculta");
	igual(area.scroll.__visible, nil, "el scroll NO se oculta");
	-- Y con el scroll child ya fijado (Kudos, RepostTracker), tampoco.
	local padre2 = nuevoObjeto("Frame");
	local area2 = NS.mkScrollArea(padre2, 120, 100);
	area2.scroll.__scrollChild = area2.contenido;
	igual(area2.contenido.__visible, nil, "el contenido NO se oculta (con scroll child)");
end);

prueba("la ventana de la casa admite fondo propio", function()
	-- SIN pedirlo, la ventana NO lleva fondo: un addon viejo recibe
	-- EXACTAMENTE la ventana de siempre (compatibilidad: ni un píxel
	-- cambia y no se pinta nada).
	local v1 = NS.mkWindow("PruebaFondoSinPedir", "Uno", 300, 200);
	igual(type(v1), "table", "ventana");
	igual(v1.__backdrop, nil, "sin fondo pedido NO se pinta backdrop");
	igual(v1.__backdropColor, nil, "sin fondo pedido NO hay color");

	-- PIDIÉNDOLO, la ventana nace con fondo y con su color.
	local v2 = NS.mkWindow("PruebaFondoPedido", "Dos", 300, 200,
		{ fondo = { 0.06, 0.06, 0.08, 0.85 } });
	igual(type(v2), "table", "ventana con fondo");
	igual(v2.__backdrop ~= nil, true, "se pinta el fondo");
	igual(v2.__backdropColor[4], 0.85, "la opacidad del fondo");
	-- Y se puede repintar después (por ejemplo al cambiar de estilo).
	igual(NS.setFondo(v2, { 0.2, 0.1, 0.3, 0.5 }), true, "setFondo repinta");
	igual(v2.__backdropColor[4], 0.5, "la opacidad nueva");
	igual(v2.__backdropColor[1], 0.2, "el color nuevo");
	-- Un frame que NO tiene la capacidad no se rompe: devuelve false.
	igual(NS.setFondo({}, { 1, 0, 0, 0.5 }), false, "sin capacidad, setFondo no hace nada");
end);

prueba("rutaExiste usa el CASC", function()
	igual(NS.rutaExiste("Interface\\Buttons\\UI-PanelCloseButton-Up"), true, "existe");
	igual(NS.rutaExiste(""), false, "ruta vacía");
	-- Una ruta que NO está en el CASC devuelve un fileID NEGATIVO (temporal):
	-- no basta con mirar que no sea nil.
	local guardado = _G.GetFileIDFromPath;
	_G.GetFileIDFromPath = function() return -2 end;
	igual(NS.rutaExiste("Interface\\Icons\\EstaNoExiste"), false, "ruta que no está");
	_G.GetFileIDFromPath = guardado;
end);

print("");
if fallos > 0 then
	print(string.format("✗ %d prueba(s) fallida(s)\n", fallos));
	os.exit(1);
end;
print("✓ todas las pruebas pasan\n");
