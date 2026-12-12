// ==========================================
// CONFIGURACIÓN PRINCIPAL DEL CLAN GEA
// ==========================================

// 1. Poné tu número de WhatsApp con código de país (sin signos + ni espacios)
// Ejemplo Argentina: "5491122334455"
const WHATSAPP_MAXIMO = "5490000000000";

// 2. Pegá aquí el enlace de invitación permanente de su Discord
const LINK_DISCORD = "https://discord.com";

// 3. Pegá aquí el enlace de la web donde tienen el sistema de ranking
const LINK_RANKING = "#";

// ==========================================
// FUNCIONES AUTOMÁTICAS (NO HACE FALTA TOCAR)
// ==========================================

// Cargar enlaces personalizados al abrir la página
document.addEventListener("DOMContentLoaded", () => {
    const discordBtn = document.getElementById("link-discord");
    const rankingBtn = document.getElementById("link-ranking-completo");
    
    if (discordBtn) discordBtn.href = LINK_DISCORD;
    if (rankingBtn) rankingBtn.href = LINK_RANKING;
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
