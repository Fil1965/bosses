-- Bosses
-- (c) Copyright 2011 By Philippe Mingo
-- Textos de interfaz en español.
--
-- NOTA (2026-09): los datos de encuentros (jefes) que vivieron aquí
-- migraron al pack Bosses_Cata (formato multilenguaje ES/EN). Backup del
-- fichero original de 2011: _backups/localization.es.lua.2011.bak

local _, L = ...;

if GetLocale() == "esES" or GetLocale() == "esMX" then
    L["Version"] = "Versión";
    L["Select output channel"] = "Selecciona el canal de salida";
    L["Auto"] = "Automático";
    L["Guild"] = "Guild";
    L["Language"] = "Idioma";
    L["Spanish"] = "Español";
    L["English"] = "Inglés";
    L["French"] = "Francés";
    L["German"] = "Alemán";
    L["CanalGrupo"] = "Grupo/Banda actual";
    L["OutputNormal"] = "Output normal (solo tú)";
    L["CanalFrame"] = "Frame de alerta (solo tú)";
    L["MenuObjetivo"] = "Explicar objetivo";
    L["MenuConfig"] = "Configuración";
    L["BotonAlChat"] = "Al chat";
    L["BotonAlGrupo"] = "Al grupo";
    L["EnviaAlCanal"] = "Envía la explicación al chat %s";
    L["BotonEditar"] = "editar";
    L["Data packs"] = "Packs de datos";
    L["FirmaCortesia"] = "Firma de cortesía en canales compartidos";
    L["Cortesia"] = "Explicación cortesía del addon Bosses";
    L["Encuentros"] = "Explicación automática";
    L["AutoEnc"] = "Automático: al empezar el encuentro";
    L["Depuracion"] = "Depuración";
    L["Debug"] = "Registro de depuración (fichero en WTF, se escribe al salir)";
    L["VaciarLog"] = "Vaciar registro de depuración";

    -- Editor in-game de explicaciones (2026)
    L["Editor"] = "EDITOR";
    L["MenuEditor"] = "Editor de explicaciones";
    L["EditorNombre"] = "Nombre:";
    L["EditorSpell"] = "id de spell:";
    L["EditorAnadir"] = "+ enlace";
    L["EditorLinea"] = "+ línea";
    L["EditorCopiar"] = "copiar del pack";
    L["EditorProbar"] = "probar en el frame";
    L["EditorQuitar"] = "quitar nota";
    L["EditorGuardar"] = "Guardar";
    L["EditorGuardado"] = "nota guardada";
    L["EditorFilaSubir"] = "subir línea";
    L["EditorFilaBajar"] = "bajar línea";
    L["EditorFilaQuitar"] = "quitar línea";
    L["EditorDeNota"] = "nota personal";
    L["EditorDePack"] = "copia del pack";
    L["EditorSinBase"] = "jefe sin base";
    L["EditorSinTarget"] = "Marca el jefe (o usa /bosses EDITAR <id>) para abrir el editor";

    -- Idiomas nuevos del editor web (RU/PT/ZH/KO)
    L["Russian"] = "Ruso";
    L["Portuguese"] = "Portugués (Brasil)";
    L["ChineseSimple"] = "Chino (simplificado)";
    L["Korean"] = "Coreano";

    L["HELP1"] = "/bosses : Explica el npc en target.";
    L["HELP2"] = "/bosses id : Explica el npc del id.";
    L["HELP3"] = "/bosses + Texto : Añade la explicación Texto al npc en target.";
    L["HELP4"] = "/bosses ! : Elimina la explicación del npc en target.";
    L["HELP5"] = "/bosses CANAL AUTO : Saca la información por el canal por omisión.";
    L["HELP6"] = "/bosses CANAL LOCAL : Saca la información localmente.";
    L["HELP7"] = "/bosses CANAL GUILD : Saca la información por el canal de la guild.";
    L["HELP8"] = "/bosses IDIOMA auto|es|en|fr|de|ru|pt|zh|ko : Idioma de las explicaciones.";
    L["HELP9"] = "/bosses DEBUG on|off|vaciar|clear : registro de depuración (fichero en WTF); /bosses LOG [n] : muestra las últimas líneas.";
    L["HELP10"] = "/bosses CANAL FRAME : Todo en el frame de alerta (solo tú).";
    L["HELP11"] = "/bosses EDITAR [id] : Abre el editor de explicaciones (la UI para tus propias notas).";
    L["HELP12"] = "/bosses METRICAS [vaciar] : Muestra o borra las métricas persistentes de jefes.";

    L[": This NPC is not described."] = ": Este NPC no está descrito.";
    L["|cff33ff99Left click|r - Explains target NPC"] = "|cff33ff99Click izdo.|r - Explica el NPC seleccionado.";
    L["loaded"] = " cargada";

    -- Frame de alerta: mejoras 1.0.18
    L["Alert frame"] = "Frame de alerta";
    L["Frame max height"] = "Alto máximo del frame (fracción de pantalla, 0 = sin límite)";
    L["Frame opacity"] = "Opacidad del fondo del frame";
    L["Always visible"] = "Mantener el frame visible (no auto-ocultar a los 15 s)";
    L["Font scale"] = "Escala de fuente del cuerpo";
    L["Small"] = "Pequeña";
    L["Normal"] = "Normal";
    L["Large"] = "Grande";
    L["Lock position"] = "Bloquear posición (clic izdo desactivado)";
    L["Start collapsed"] = "Empezar colapsado (solo cabecera)";
    L["Auto height"] = "Alto automático (el frame crece con el texto)";
    L["Collapse"] = "Colapsar";
    L["Expand"] = "Expandir";
    L["Lock"] = "Bloquear";
    L["Unlock"] = "Desbloquear";
    L["Target boss"] = "Seleccionar jefe";
    L["Previous"] = "Anterior";
    L["Next"] = "Siguiente";
    -- Frame de alerta: estilo de acento (1.0.29)
    L["Accent style"] = "Estilo de acento";
    L["Gold"] = "Dorado";
    L["Red"] = "Rojo";
    L["Blue"] = "Azul";
    L["Green"] = "Verde";
    L["Purple"] = "Violeta";
end
