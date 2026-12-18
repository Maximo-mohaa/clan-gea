// ==========================================
// CONFIGURACIÓN PRINCIPAL DEL CLAN GEA
// ==========================================

// 1. Poné tu número de WhatsApp con código de país (sin signos + ni espacios)
const WHATSAPP_MAXIMO = "5492615660727";

// 2. Pegá aquí el enlace de invitación permanente de su Discord
const LINK_DISCORD = "https://discord.gg/PHhYXphXz";

// 3. Pegá aquí tus enlaces compartidos de Google Drive
const DRIVE_JUEGO_COMPLETO_REVIVAL = "https://drive.google.com/file/d/18BpTr8vOCZ5JT1XyQCanTLMyKRaG8MWy/view?usp=sharing";
const DRIVE_MAPAS_TDM-FFA-1     = " https://drive.usercontent.google.com/download?id=1OgxbG67ZID-B_KwrCkYL78rWXRXUy3G0&export=download";
const DRIVE_MAPAS_OBJ-COMUNIDAD      = " https://drive.google.com/file/d/1Aui40NRn4o2WYLWvECDqgrlaQ2V33aBE/view?usp=share_link";
const DRIVE_MAPAS_TDM_FFA-2  = "https://drive.google.com/file/d/1kw_zH3Vi31C9y1jUYoTHnKX07I5IVC50/view?usp=sharing";

// ==========================================
// FUNCIONES AUTOMÁTICAS (NO HACE FALTA TOCAR)
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // Conectar todos los botones de Discord
    ["link-discord", "btn-discord-hero", "btn-discord-unirse"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.href = LINK_DISCORD;
    });

    // Conectar los 4 botones de descarga de Google Drive
    const btnJuego = document.getElementById("btn-drive-juego");
    const btnCfg   = document.getElementById("btn-drive-cfg");
    const btnObj   = document.getElementById("btn-drive-obj");
    const btnTdm   = document.getElementById("btn-drive-tdm");

    if (btnJuego) btnJuego.href = DRIVE_JUEGO_COMPLETO_REVIVAL;
    if (btnCfg)   btnCfg.href   = DRIVE_MAPAS_TDM_FFA_1;
    if (btnObj)   btnObj.href   = DRIVE_MAPAS_OBJ_COMUNIDAD;
    if (btnTdm)   btnTdm.href   = DRIVE_MAPAS_TDM_FFA_2;
});

// Función para pedir la IP oculta del servidor por WhatsApp
function pedirAccesoServer() {
    const mensaje = "¡Hola Maximo! Vengo desde la web oficial del Clan GEA. Quisiera solicitar acceso e IP para entrar al servidor de Breakthrough.";
    const url = `https://wa.me{WHATSAPP_MAXIMO}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
}

// Función para enviar el formulario de reclutamiento por WhatsApp
function enviarWhatsApp(event) {
    event.preventDefault();
    
    const nick = document.getElementById("nick").value.trim();
    const pais = document.getElementById("pais").value.trim();
    const exp = document.getElementById("exp").value;
    
    const mensaje = `¡Hola Maximo! Quiero postularme para sumarme al Clan GEA.\n\n` +
                    `• *Nick:* ${nick}\n` +
                    `• *País:* ${pais}\n` +
                    `• *Experiencia:* ${exp}`;
                    
    const url = `https://wa.me{WHATSAPP_MAXIMO}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
}
