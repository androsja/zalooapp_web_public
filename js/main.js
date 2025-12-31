document.addEventListener('DOMContentLoaded', () => {
    console.log('Zaloo Landing Page Loaded');

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(15, 15, 26, 0.9)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'transparent';
            header.style.backdropFilter = 'none';
        }
    });

    // Internationalization (i18n)
    const translations = {
        es: {
            nav_home: "Inicio",
            nav_features: "Características",
            nav_features_id: "features", // For internal link
            nav_download: "Descargar",
            hero_welcome: "Bienvenido a Zaloo",
            hero_title: "Conexiones Reales<br>En Tiempo Real",
            hero_subtitle: "Descubre quién está cerca, rompe el hielo y conecta al instante. La red social de proximidad que revoluciona tus eventos y espacios universitarios.",
            download_android: "Google Play",
            learn_more: "Saber más",
            features_title: "Experiencia Zaloo",
            feature1_title: "Radar de Proximidad",
            feature1_desc: "Tu radar detecta usuarios cercanos vía Bluetooth Low Energy. Mira quién está a tu alrededor en tiempo real.",
            feature2_title: "Perfiles Profundos",
            feature2_desc: "Más que una foto. Descubre si son Introvertidos o Extrovertidos, y sus pasiones (Música, Arte, Viajes) antes de hablar.",
            feature3_title: "Conexiones Híbridas",
            feature3_desc: "Inicia la conexión en persona (sin internet) y continúa el chat privado por internet donde quieras.",
            join_community: "Únete a la Comunidad",
            available_platforms: "Disponible ahora para Android.",
            download_android_large: "Descargar en Android",
            footer_text: "&copy; 2025 Zaloo App. <br> Conexiones Reales En Tiempo Real",

            // Festivales Landing
            nav_back: "Volver al Inicio",
            download_android_store: "Descargar para Android",
            fest_hero_title_1: "¿Sin Señal en el",
            fest_hero_title_2: "Festival?",
            fest_hero_p: "La red colapsó. Tus mensajes de WhatsApp no salen. Perdiste a tu grupo. <br> <strong>No entres en pánico. Usa Zaloo.</strong>",
            fest_problem_title: "El Problema de Siempre 😫",
            fest_feat1_title: "Red Saturada",
            fest_feat1_desc: "Miles de personas subiendo historias = Tus mensajes no salen.",
            fest_feat2_title: "Sin Datos",
            fest_feat2_desc: "Se te acabaron los datos o estás en modo ahorro de batería.",
            fest_feat3_title: "Parche Nuevo",
            fest_feat3_desc: "¿Tus amigos fueron a otro escenario? Conecta con quienes están vibrando con tu misma música.",
            fest_solution_title: "La Solución: Zaloo Bluetooth ⚡",
            fest_solution_desc: "Zaloo crea un <strong>puente directo</strong> entre celulares usando Bluetooth. No pasa por antenas ni satélites. Si estás cerca (en el mismo escenario o carpa), el mensaje llega GRATIS.",
            fest_list_1: "✅ Funciona en Modo Avión (con Bluetooth encendido)",
            fest_list_2: "✅ Sin necesidad de Wi-Fi ni saldo",
            fest_list_3: "✅ 100% Anónimo y Seguro",
            fest_cta_concert: "Pruébala en tu próximo Concierto",
            footer_landing: "&copy; 2025 Zaloo App. <a href='/'>Inicio</a>",

            // Universidad Landing
            uni_hero_title_1: "¿Tu Crush está en la",
            uni_hero_title_2: "Cafetería?",
            uni_hero_p: "La ves todos los días pero no te atreves a hablarle. O quieres armar parche para estudiar. <br> <strong>Rompe el hielo sin \"incomodidad\".</strong>",
            uni_problem_title: "Cosas Típicas de la U 📚",
            uni_feat1_title: "El Miedo al Rechazo",
            uni_feat1_desc: "Acercarse en persona da miedo. ¿Y si te ignora frente a todos?",
            uni_feat2_title: "Sin WhatsApp",
            uni_feat2_desc: "No quieres dar tu número personal a un desconocido de inmediato.",
            uni_feat3_title: "Solo en la U",
            uni_feat3_desc: "Necesitas un grupo de estudio un viernes y todos tus amigos se fueron.",
            uni_solution_title: "Conecta en el Campus 🏫",
            uni_solution_desc: "Abre Zaloo y el radar te mostrará los perfiles interesantes que están en tu facultad, biblioteca o cafetería en este momento.",
            uni_list_1: "✅ Rompe el hielo digitalmente primero",
            uni_list_2: "✅ Pide el Insta o WhatsApp solo cuando haya \"Flow\"",
            uni_list_3: "✅ Ideal para hacer nuevos amigos de otras carreras",
            uni_cta_download: "Descargar con WiFi de la U",

            // Viajeros Landing
            travel_hero_title_1: "¿Aburrido en el",
            travel_hero_title_2: "Avión?",
            travel_hero_p: "10 horas de vuelo. El Wi-Fi es carísimo. No conoces a nadie. <br> <strong>Convierte tu vuelo en una aventura social.</strong>",
            travel_problem_title: "El Dolor de Viajar ✈️",
            travel_feat1_title: "Wi-Fi Carísimo",
            travel_feat1_desc: "$20 dólares por internet lento en el avión. No gracias.",
            travel_feat2_title: "Sin Roaming",
            travel_feat2_desc: "Llegas a otro país y quedas desconectado en el aeropuerto.",
            travel_feat3_title: "Aburrimiento Total",
            travel_feat3_desc: "Ya viste todas las películas. Solo queda dormir o mirar el techo.",
            travel_solution_title: "Tu Sala de Chat a 30.000 pies ☁️",
            travel_solution_desc: "Zaloo funciona en <strong>Modo Avión</strong> (solo activando Bluetooth). Puedes chatear con otros pasajeros de tu vuelo, jugar o conocer a alguien interesante en la fila de migración.",
            travel_list_1: "✅ Perfecto para vuelos largos y escalas",
            travel_list_2: "✅ Conecta con mochileros y viajeros",
            travel_list_3: "✅ 0% Consumo de Datos",
            travel_cta_download: "Descargar antes de Despegar",

            // Home - Use Cases
            use_cases_title: "¿Dónde usar Zaloo? 📍",
            uc_fest_title: "Festivales",
            uc_fest_desc: "Encuentra a tus amigos en el Estéreo Picnic o festivales sin señal.",
            uc_uni_title: "Universidades",
            uc_uni_desc: "Rompe el hielo en el campus y encuentra gente de tu carrera.",
            uc_travel_title: "Viajeros",
            uc_travel_desc: "Chatea en el avión o aeropuerto sin pagar Wi-Fi ni Roaming."
        },
        en: {
            nav_home: "Home",
            nav_features: "Features",
            nav_features_id: "features",
            nav_download: "Download",
            hero_welcome: "Welcome to Zaloo",
            hero_title: "Real Connections<br>In Real Time",
            hero_subtitle: "Discover who is nearby, break the ice, and connect instantly. The proximity social network that revolutionizes your events and college spaces.",
            download_android: "Google Play",
            learn_more: "Learn More",
            features_title: "Zaloo Experience",
            feature1_title: "Proximity Radar",
            feature1_desc: "Your radar detects nearby users via Bluetooth Low Energy. See who is around you in real-time.",
            feature2_title: "Deep Profiles",
            feature2_desc: "More than a photo. Discover if they are Introverts/Extroverts, and their passions (Music, Art, Travel) before talking.",
            feature3_title: "Hybrid Connections",
            feature3_desc: "Start the connection in person (offline) and continue the private chat over the internet anywhere.",
            join_community: "Join the Community",
            available_platforms: "Available now for Android.",
            download_android_large: "Download on Android",
            footer_text: "&copy; 2025 Zaloo App. <br> Real Connections In Real Time",

            // Festivales Landing (EN)
            nav_back: "Back to Home",
            download_android_store: "Download for Android",
            fest_hero_title_1: "No Signal at the",
            fest_hero_title_2: "Festival?",
            fest_hero_p: "The network crashed. WhatsApp messages won't send. You lost your group. <br> <strong>Don't panic. Use Zaloo.</strong>",
            fest_problem_title: "The Usual Problem 😫",
            fest_feat1_title: "Network Overload",
            fest_feat1_desc: "Thousands of people posting stories = Your messages won't send.",
            fest_feat2_title: "No Data",
            fest_feat2_desc: "You ran out of data or are in battery saver mode.",
            fest_feat3_title: "New Crew",
            fest_feat3_desc: "Your friends went to another stage? Connect with people vibing to the same music right here.",
            fest_solution_title: "The Solution: Zaloo Bluetooth ⚡",
            fest_solution_desc: "Zaloo creates a <strong>direct bridge</strong> between phones using Bluetooth. No cell towers or satellites. If you are close (same stage or tent), the message arrives for FREE.",
            fest_list_1: "✅ Works in Airplane Mode (with Bluetooth On)",
            fest_list_2: "✅ No Wi-Fi or Credit needed",
            fest_list_3: "✅ 100% Anonymous and Secure",
            fest_cta_concert: "Try it at your next Concert",
            footer_landing: "&copy; 2025 Zaloo App. <a href='/'>Home</a>",

            // Universidad Landing (EN)
            uni_hero_title_1: "Is your Crush at the",
            uni_hero_title_2: "Cafeteria?",
            uni_hero_p: "You see them every day but are afraid to talk. Or you want to find a study group. <br> <strong>Break the ice without the \"awkwardness\".</strong>",
            uni_problem_title: "Typical College Struggles 📚",
            uni_feat1_title: "Fear of Rejection",
            uni_feat1_desc: "Approaching in person is scary. What if they ignore you in front of everyone?",
            uni_feat2_title: "No WhatsApp",
            uni_feat2_desc: "You don't want to give your personal number to a stranger right away.",
            uni_feat3_title: "Alone on Campus",
            uni_feat3_desc: "You need a study group on a Friday and all your friends have left.",
            uni_solution_title: "Connect on Campus 🏫",
            uni_solution_desc: "Open Zaloo and the radar will show you interesting profiles in your faculty, library, or cafeteria right now.",
            uni_list_1: "✅ Break the ice digitally first",
            uni_list_2: "✅ Ask for Insta/number only when there is a \"Vibe\"",
            uni_list_3: "✅ Great for making friends from other majors",
            uni_cta_download: "Download with Campus WiFi",

            // Viajeros Landing (EN)
            travel_hero_title_1: "Bored on the",
            travel_hero_title_2: "Plane?",
            travel_hero_p: "10-hour flight. Expensive Wi-Fi. You don't know anyone. <br> <strong>Turn your flight into a social adventure.</strong>",
            travel_problem_title: "The Pain of Travel ✈️",
            travel_feat1_title: "Expensive Wi-Fi",
            travel_feat1_desc: "$20 for slow internet on the plane. No thanks.",
            travel_feat2_title: "No Roaming",
            travel_feat2_desc: "You land in a new country and are disconnected at the airport.",
            travel_feat3_title: "Total Boredom",
            travel_feat3_desc: "You've watched all the movies. Only sleep or ceiling staring left.",
            travel_solution_title: "Your Chat Room at 30,000 feet ☁️",
            travel_solution_desc: "Zaloo works in <strong>Airplane Mode</strong> (just enable Bluetooth). You can chat with other passengers, play games, or meet someone interesting in the immigration line.",
            travel_list_1: "✅ Perfect for long flights and layovers",
            travel_list_2: "✅ Connect with backpackers and travelers",
            travel_list_3: "✅ 0% Data Usage",
            travel_cta_download: "Download before Takeoff",

            // Home - Use Cases
            use_cases_title: "Where to use Zaloo? 📍",
            uc_fest_title: "Festivals",
            uc_fest_desc: "Find your friends at crowded festivals without signal.",
            uc_uni_title: "Universities",
            uc_uni_desc: "Break the ice on campus and meet people from your major.",
            uc_travel_title: "Travelers",
            uc_travel_desc: "Chat on the plane or airport without paying for Wi-Fi or Roaming."
        }
    };

    // Language Switching Logic
    const langToggle = document.getElementById('lang-toggle');
    let currentLang = localStorage.getItem('zaloo_lang');

    // If no stored preference, detect browser language
    if (!currentLang) {
        const userLang = navigator.language || navigator.userLanguage;
        currentLang = userLang.startsWith('en') ? 'en' : 'es';
    }

    function updateLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('zaloo_lang', lang);

        // Update text content
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }
        });

        // Update button text to show the OTHER option
        if (langToggle) { // Check if the toggle button exists
            langToggle.innerText = lang === 'es' ? '🇺🇸 EN' : '🇪🇸 ES';
        }
        document.documentElement.lang = lang;
    }

    // Initialize
    updateLanguage(currentLang);

    // Toggle Event
    if (langToggle) { // Check if the toggle button exists before adding listener
        langToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const newLang = currentLang === 'es' ? 'en' : 'es';
            updateLanguage(newLang);
        });
    }
});
