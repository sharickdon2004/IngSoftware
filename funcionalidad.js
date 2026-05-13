
const respuestasBot = {
    //Inicio
    'hola': '¡Hola! ¿Cómo puedo ayudarte con tu productividad? 🌟',
    'buenas': '¡Buenas! ¿En qué te ayudo hoy? 💪',
    'holi': '¡Holi! Cuéntame, ¿qué necesitas? 🐾',
    'hey': '¡Hey! ¿Todo bien? Estoy aquí para ayudarte ✨',
    'que tal': '¡Todo bien! ¿Y tú? ¿Listo para ser más productivo? 🎯',
    
    // Preguntas sobre el bot
    'quien eres': 'Soy Rangel, tu asistente virtual de FocusPet. Estoy aquí para ayudarte a ser más productivo 🐾✨',
    'que haces': 'Te ayudo a combatir la procrastinación, te doy consejos de productividad y respondo tus dudas 📚',
    'para que sirves': 'FocusPet te ayuda a mantener el enfoque y reducir la procrastinación con técnicas efectivas 🎯',
    
    // Ayuda con menú numerado
    'ayuda': '📋 MIS FUNCIONES DISPONIBLES:\n\n1️⃣ Consejos de productividad\n2️⃣ Técnica Pomodoro\n3️⃣ Frases motivadoras\n4️⃣ Tips anti-procrastinación\n5️⃣ Responder preguntas\n',
    
    'funciones': '1️⃣ Consejos de productividad\n2️⃣ Técnica Pomodoro\n3️⃣ Frases motivadoras\n4️⃣ Tips anti-procrastinación\n5️⃣ Responder preguntas',
    
    'menu': '📋 MENÚ:\n\n1️⃣ Consejos de productividad\n2️⃣ Técnica Pomodoro\n3️⃣ Frases motivadoras\n4️⃣ Tips anti-procrastinación\n5️⃣ Responder preguntas\n\nEscribe SOLO el número que deseas',
    
    // Gracias y despedidas
    'gracias': '¡De nada! Estoy aquí para ayudarte 🙌',
    'gracias por tu ayuda': '¡Con gusto! Para eso estoy. ¿Necesitas algo más? 💚',
    'adios': '¡Hasta luego! Mantén el enfoque y sé productivo 👋',
    'chao': '¡Chao! Éxito en tus tareas de hoy 🍀',
    'bye': '👋 ¡Bye! Sigue siendo productivo, ¡tú puedes!',
    'nos vemos': '🌟 ¡Nos vemos! Que tengas un día muy productivo',
    'salir': '👋 ¡Hasta pronto! Recuerda: pequeños pasos cada día = grandes resultados',
    
    // FocusPet
    'focuspet': 'FocusPet es tu compañero para mantener el enfoque y vencer la procrastinación 🐾🎯 ¡Juntos lograremos más!',
    'que es focuspet': 'FocusPet es una plataforma que te ayuda a ser más productivo con técnicas efectivas y acompañamiento virtual',
    
    // Chistes
    'chiste': '😂 ¿Por qué el libro de matemáticas era triste? ¡Porque tenía demasiados problemas!',
    'chiste malo': '😅 ¿Qué le dice un techo a otro techo? ¡Te echo de menos!',
    'joke': '🐝 ¿Qué hace una abeja en el gimnasio? ¡Zum-ba!'
};

// RESPUESTAS ESPECÍFICAS PARA CADA NÚMERO (1 al 5)
const respuestasPorNumero = {
    '1': '💡 CONSEJOS DE PRODUCTIVIDAD:\n\n✅ Usa la técnica Pomodoro (25 min trabajo / 5 descanso)\n✅ Prioriza tareas importantes vs urgentes\n✅ Haz listas de tareas diarias\n✅ Elimina distracciones (redes sociales, notificaciones)\n✅ Trabaja en bloques de 90 minutos\n✅ Toma descansos activos cada hora\n✅ Aplica la regla de los 2 minutos\n\n¿Quieres saber más sobre alguno de estos consejos? Solo pregúntame 📝',
    
    '2': '🍅 TÉCNICA POMODORO:\n\n¿CÓMO FUNCIONA?\n\n1️⃣ Elige una tarea para trabajar\n2️⃣ Configura un temporizador de 25 minutos\n3️⃣ Trabaja sin interrupciones hasta que suene\n4️⃣ Toma un descanso corto de 5 minutos\n5️⃣ Repite el ciclo 4 veces\n6️⃣ Después de 4 ciclos, toma un descanso largo de 15-30 minutos\n\n🎯 ¡Es muy efectiva para mantener el enfoque! ¿Quieres probarla ahora?',
    
    '3': '✨ FRASES MOTIVADORAS:\n\n💪 "El 80% del éxito se debe solo a presentarse" - Woody Allen\n\n🌟 "No tienes que ser genial para empezar, pero tienes que empezar para ser genial" - Zig Ziglar\n\n🎯 "Pequeños pasos cada día te llevan a grandes resultados"\n\n🚀 "La disciplina supera al talento cuando el talento no trabaja duro"\n\n📚 "El secreto para avanzar es comenzar" - Mark Twain\n\n¿Quieres otra frase motivadora? ¡Solo pídemelo!',
    
    '4': '🚀 TIPS ANTI-PROCASTINACIÓN:\n\n✅ Divide tareas grandes en pasos pequeños (5-10 min cada uno)\n✅ Usa la regla de los 2 minutos (si toma menos de 2 min, hazlo YA)\n✅ Elimina distracciones (teléfono en modo avión o en otra habitación)\n✅ Recompénsate después de completar tareas difíciles\n✅ Comprométete a trabajar solo 5 minutos (después es más fácil seguir)\n✅ Usa un temporizador para crear urgencia\n✅ Cambia de ambiente si te sientes estancado\n✅ Cuéntale a alguien tu meta para crear compromiso\n\n🎯 ¡Empieza AHORA mismo con solo 5 minutos! ⏰',
    
    '5': '🤖 RESPUESTA A PREGUNTAS:\n\nPuedo responder preguntas sobre:\n\n📌 Técnicas de estudio\n📌 Gestión del tiempo\n📌 Cómo mantener el enfoque\n📌 Organización personal\n📌 Hábitos productivos\n📌 Cómo vencer la procrastinación\n📌 Métodos de trabajo efectivos\n\n🔍 ¡Hazme tu pregunta específica y te ayudaré! 📝\n\nPor ejemplo: "¿Cómo organizar mi día?" o "¿Qué hago si me distraigo fácil?"'
};

// por defecto
const respuestasDefault = [
    "🤔 No entendí tu respuesta. Escribe 'ayuda' para ver las funciones disponibles (1, 2, 3, 4, 5)",
    "😅 Lo siento, no sé responder eso. Escribe 'ayuda' y te mostraré mi menú de funciones",
    "💭 Por favor, escribe SOLO el número de la función que deseas: 1, 2, 3, 4 o 5",
    "📝 Escribe 'ayuda' para ver el menú de funciones numeradas. Es más fácil de usar 🎯",
    "🔄 No reconozco ese comando. Prueba escribiendo 'ayuda' o directamente un número del 1 al 5"
];

// Función para obtener respuesta del bot
function obtenerRespuesta(mensaje) {
    mensaje = mensaje.toLowerCase().trim();
    
    // 1. VERIFICAR SI ES UN NÚMERO DEL 1 AL 5
    const esNumeroValido = /^[1-5]$/.test(mensaje);
    if (esNumeroValido) {
        return respuestasPorNumero[mensaje];
    }
    
    // 2. VERIFICAR PALABRAS CLAVE
    for (let key in respuestasBot) {
        if (mensaje.includes(key)) {
            return respuestasBot[key];
        }
    }
    
    // 3. VERIFICAR SI EL MENSAJE CONTIENE UN NÚMERO (ej: "dame el 3", "opción 2")
    const numeroEnTexto = mensaje.match(/\d/);
    if (numeroEnTexto) {
        const numero = numeroEnTexto[0];
        if (numero >= 1 && numero <= 5) {
            return `✅ Te refieres a la opción ${numero}:\n\n${respuestasPorNumero[numero]}`;
        }
    }
    
    // 4. RESPUESTA POR DEFECTO (aleatoria)
    return respuestasDefault[Math.floor(Math.random() * respuestasDefault.length)];
}

// Función para obtener hora actual
function obtenerHora() {
    const ahora = new Date();
    let horas = ahora.getHours();
    let minutos = ahora.getMinutes();
    const ampm = horas >= 12 ? 'PM' : 'AM';
    horas = horas % 12;
    horas = horas ? horas : 12;
    minutos = minutos < 10 ? '0' + minutos : minutos;
    return `${horas}:${minutos} ${ampm}`;
}

// Función para agregar mensaje al chat
function agregarMensaje(texto, tipo) {
    const chatMensajes = document.getElementById('chatMensajes');
    const mensajeDiv = document.createElement('div');
    mensajeDiv.className = `mensaje ${tipo}`;
    
    // Crear contenedor del contenido
    const contenido = document.createElement('div');
    contenido.className = 'mensaje-contenido';
    
    // Manejar saltos de línea
    if (texto.includes('\n')) {
        const lineas = texto.split('\n');
        lineas.forEach(linea => {
            if (linea.trim()) {
                const p = document.createElement('div');
                p.textContent = linea;
                contenido.appendChild(p);
            } else {
                // Línea vacía (salto entre párrafos)
                const br = document.createElement('br');
                contenido.appendChild(br);
            }
        });
    } else {
        contenido.textContent = texto;
    }
    
    // Crear elemento de hora
    const hora = document.createElement('div');
    hora.className = 'mensaje-hora';
    hora.textContent = obtenerHora();
    
    mensajeDiv.appendChild(contenido);
    mensajeDiv.appendChild(hora);
    
    chatMensajes.appendChild(mensajeDiv);
    chatMensajes.scrollTop = chatMensajes.scrollHeight;
}

// Mostrar indicador de escritura
function mostrarEscribiendo() {
    const chatMensajes = document.getElementById('chatMensajes');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'mensaje bot';
    typingDiv.id = 'typing-indicator';
    
    const typingContent = document.createElement('div');
    typingContent.className = 'mensaje-contenido';
    
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.innerHTML = '<span></span><span></span><span></span>';
    
    typingContent.appendChild(indicator);
    typingDiv.appendChild(typingContent);
    
    chatMensajes.appendChild(typingDiv);
    chatMensajes.scrollTop = chatMensajes.scrollHeight;
}

// Ocultar indicador de escritura
function ocultarEscribiendo() {
    const typing = document.getElementById('typing-indicator');
    if (typing) {
        typing.remove();
    }
}

// Función para enviar mensaje
function enviarMensaje() {
    const input = document.getElementById('mensajeInput');
    const mensaje = input.value.trim();
    
    if (mensaje === '') return;
    
    // Agregar mensaje del usuario
    agregarMensaje(mensaje, 'usuario');
    
    // Limpiar input
    input.value = '';
    
    // Mostrar indicador de escritura
    mostrarEscribiendo();
    
    // Simular tiempo de respuesta (el bot "piensa")
    setTimeout(() => {
        ocultarEscribiendo();
        const respuesta = obtenerRespuesta(mensaje);
        agregarMensaje(respuesta, 'bot');
        
        // Si el usuario escribió "ayuda", mostrar recordatorio adicional
        if (mensaje.toLowerCase().includes('ayuda')) {
            setTimeout(() => {
                agregarMensaje("💡 RECUERDA: Puedes escribir SOLO el número (1, 2, 3, 4 o 5) para obtener la información de forma rápida", 'bot');
            }, 800);
        }
        
        // Si el usuario escribió un número, ofrecer más ayuda
        if (/^[1-5]$/.test(mensaje)) {
            setTimeout(() => {
                agregarMensaje("¿Necesitas más información sobre este tema? Solo pregúntame o escribe 'ayuda' para ver el menú completo", 'bot');
            }, 1000);
        }
    }, 1000);
}

// ============================================
// INICIALIZACIÓN DEL CHATBOT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const modalChat = document.getElementById('modalChat');
    const btnAbrirChat = document.getElementById('btnAbrirChat');
    const btnCerrarChat = document.getElementById('btnCerrarChat');
    const mascotaChat = document.getElementById('mascotaChat');
    const btnEnviar = document.getElementById('btnEnviar');
    const mensajeInput = document.getElementById('mensajeInput');
    
    // Abrir chat al hacer clic en "Habla con Rangel"
    if (btnAbrirChat) {
        btnAbrirChat.addEventListener('click', () => {
            modalChat.style.display = 'flex';
            // Mostrar mensaje de bienvenida con el menú al abrir el chat
            setTimeout(() => {
                agregarMensaje("💡 Escribe 'ayuda' para ver el menú completo o directamente un número del 1 al 5", 'bot');
            }, 500);
        });
    }
    
    // Abrir chat al hacer clic en la mascota
    if (mascotaChat) {
        mascotaChat.addEventListener('click', () => {
            modalChat.style.display = 'flex';
        });
    }
    
    // Cerrar chat
    if (btnCerrarChat) {
        btnCerrarChat.addEventListener('click', () => {
            modalChat.style.display = 'none';
        });
    }
    
    // Enviar mensaje con botón
    if (btnEnviar) {
        btnEnviar.addEventListener('click', enviarMensaje);
    }
    
    // Enviar mensaje con tecla Enter
    if (mensajeInput) {
        mensajeInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                enviarMensaje();
            }
        });
    }
    
    // Cerrar modal si se clickea fuera del chat
    window.addEventListener('click', (e) => {
        if (e.target === modalChat) {
            modalChat.style.display = 'none';
        }
    });
    
    console.log('🤖 Chatbot FocusPet - Rangel cargado correctamente');
    console.log('💡 Funciones disponibles: Escribe 1, 2, 3, 4 o 5 para respuestas rápidas');
});

// Exportar funciones para uso global (opcional)
window.enviarMensaje = enviarMensaje;
window.agregarMensaje = agregarMensaje;