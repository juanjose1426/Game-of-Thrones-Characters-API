import { db } from '../firebaseConfig.js';
import { collection, addDoc, getDocs, query, orderBy, limit } from 'firebase/firestore';

export default function mostrarOriginal() {
    const contenedor = document.getElementById("app");
    contenedor.innerHTML = "";

    const interfaz = document.createElement("div");
    interfaz.innerHTML = `
        <div class="got-header">
            <div class="throne-animation"></div>
            <h2 class="got-title">Game of Thrones API - Guardar Personajes</h2>
            <p class="got-subtitle">Explora y guarda personajes de los Siete Reinos</p>
        </div>
        
        <div class="got-filters">
            <h3>🔍 Controles del Reino</h3>
            <div class="filter-controls">
                <button id="btnObtenerPersonaje" class="got-button primary-btn">
                    Obtener Personaje Aleatorio
                </button>
                <button id="btnGuardarPersonaje" class="got-button secondary-btn" style="display:none;">
                    Guardar en Firebase
                </button>
                <button id="btnVerGuardados" class="got-button primary-btn">
                    Ver Personajes Guardados
                </button>
            </div>
        </div>
        
        <div id="infoPersonaje" class="got-character-card" style="margin: 20px 0; display: none;">
            <!-- Aquí se mostrará la info del personaje -->
        </div>
        
        <div id="listaPersonajes" class="got-grid-container"></div>
    `;

    contenedor.appendChild(interfaz);

    let personajeActual = null;

    document.getElementById('btnObtenerPersonaje').onclick = async () => {
        try {
            const btn = document.getElementById('btnObtenerPersonaje');
            btn.textContent = 'Buscando en los Siete Reinos...';
            btn.disabled = true;

            // Obtener todos los personajes y elegir uno aleatorio
            const response = await fetch('https://thronesapi.com/api/v2/Characters');
            const personajes = await response.json();
            const randomIndex = Math.floor(Math.random() * personajes.length);
            personajeActual = personajes[randomIndex];

            const infoDiv = document.getElementById('infoPersonaje');
            infoDiv.style.display = 'block';
            
            // Determinar color según familia
            const coloresFamilias = {
                "Stark": "#666666",
                "Lannister": "#C0C0C0",
                "Targaryen": "#8B0000",
                "Baratheon": "#FFD700",
                "Greyjoy": "#000080",
                "Tyrell": "#008000",
                "Martell": "#FF8C00"
            };
            
            const colorFamilia = coloresFamilias[personajeActual.family] || "#8B0000";
            
            infoDiv.innerHTML = `
                <div class="character-image-container">
                    <img src="${personajeActual.imageUrl}" alt="${personajeActual.fullName}" class="character-image">
                    <div class="family-indicator" style="background: ${colorFamilia};"></div>
                </div>
                
                <h3 class="character-name">${personajeActual.fullName}</h3>
                
                <div class="character-tags">
                    <span class="character-tag family-tag" style="background: ${colorFamilia};">
                        ${personajeActual.family || "Sin familia"}
                    </span>
                    <span class="character-tag title-tag">
                        ${personajeActual.title || "Sin título"}
                    </span>
                </div>
                
                <div class="character-info">
                    <p><strong>🎭 Nombre:</strong> ${personajeActual.firstName} ${personajeActual.lastName}</p>
                    <p><strong>👑 Título:</strong> ${personajeActual.title || "No especificado"}</p>
                    <p><strong>🏰 Familia:</strong> ${personajeActual.family || "No especificada"}</p>
                </div>
            `;

            document.getElementById('btnGuardarPersonaje').style.display = 'inline-block';

        } catch (error) {
            console.error("Error al obtener personaje:", error);
            alert("❌ Error al obtener el personaje del reino.");
        } finally {
            const btn = document.getElementById('btnObtenerPersonaje');
            btn.textContent = 'Obtener Personaje Aleatorio';
            btn.disabled = false;
        }
    };

    document.getElementById('btnGuardarPersonaje').onclick = async () => {
        if (!personajeActual) {
            alert("⚠️ Primero obtén un personaje de los Siete Reinos.");
            return;
        }

        try {
            const datosPersonaje = {
                id: personajeActual.id,
                nombreCompleto: personajeActual.fullName,
                nombre: personajeActual.firstName,
                apellido: personajeActual.lastName,
                titulo: personajeActual.title || "No especificado",
                familia: personajeActual.family || "No especificada",
                imagen: personajeActual.imageUrl,
                apiUrl: `https://thronesapi.com/api/v2/Characters/${personajeActual.id}`,
                fechaGuardado: new Date(),
                timestamp: Date.now()
            };

            await addDoc(collection(db, "personajes_game_of_thrones"), datosPersonaje);
            alert(`✅ "${personajeActual.fullName}" guardado correctamente en Firebase!`);
            document.getElementById('btnGuardarPersonaje').style.display = 'none';

        } catch (error) {
            console.error("Error al guardar en Firebase:", error);
            alert("❌ Error al conectar con la base de datos del reino.");
        }
    };

    document.getElementById('btnVerGuardados').onclick = async () => {
        try {
            const q = query(
                collection(db, "personajes_game_of_thrones"), 
                orderBy("timestamp", "desc"), 
                limit(10)
            );
            const querySnapshot = await getDocs(q);
            
            const listaDiv = document.getElementById('listaPersonajes');
            listaDiv.innerHTML = '<h3 class="got-title">Últimos 10 Personajes Guardados:</h3>';
            
            if (querySnapshot.empty) {
                listaDiv.innerHTML += '<p class="text-center text-westeros">No hay personajes guardados aún.</p>';
                return;
            }

            querySnapshot.forEach((doc) => {
                const personaje = doc.data();
                const personajeElement = document.createElement('div');
                personajeElement.className = 'got-character-card';
                personajeElement.innerHTML = `
                    <h4 class="character-name">${personaje.nombreCompleto}</h4>
                    <div class="character-tags">
                        <span class="character-tag family-tag">${personaje.familia}</span>
                        <span class="character-tag title-tag">${personaje.titulo}</span>
                    </div>
                    <div class="character-info">
                        <p><strong>📅 Guardado:</strong> ${new Date(personaje.fechaGuardado?.toDate()).toLocaleString()}</p>
                        <p><strong>🏰 Familia:</strong> ${personaje.familia}</p>
                    </div>
                `;
                listaDiv.appendChild(personajeElement);
            });

        } catch (error) {
            console.error("Error al obtener personajes guardados:", error);
            alert("❌ Error al acceder a los archivos del reino.");
        }
    };
}