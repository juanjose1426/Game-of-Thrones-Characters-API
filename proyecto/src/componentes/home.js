export default async function mostrarHome() {
    const appContainer = document.getElementById("app");
    appContainer.innerHTML = "<h2>Cargando personajes de Game of Thrones...</h2>";
    
    try {
        // Cargar datos de la API de Game of Thrones
        const response = await fetch("https://thronesapi.com/api/v2/Characters");
        const personajes = await response.json();
        
        // Limpiar contenedor
        appContainer.innerHTML = "";
        
        // Crear header atractivo
        const header = document.createElement("div");
        header.style.textAlign = "center";
        header.style.padding = "30px";
        header.style.background = "linear-gradient(135deg, #8B0000 0%, #D4AF37 100%)";
        header.style.color = "white";
        header.style.borderRadius = "10px";
        header.style.marginBottom = "30px";
        header.innerHTML = `
            <h1 style="margin: 0; font-size: 2.5em;">🏰 Game of Thrones Universe</h1>
            <p style="font-size: 1.2em; opacity: 0.9;">Explora todos los personajes de la serie</p>
            <div style="margin-top: 15px;">
                <span style="background: rgba(255,255,255,0.2); padding: 5px 15px; border-radius: 20px; margin: 0 5px;">
                    ${personajes.length} Personajes
                </span>
                <span style="background: rgba(255,255,255,0.2); padding: 5px 15px; border-radius: 20px; margin: 0 5px;">
                    Casas Nobles
                </span>
            </div>
        `;
        appContainer.appendChild(header);
        
        // Filtros
        const filtros = document.createElement("div");
        filtros.style.marginBottom = "20px";
        filtros.style.padding = "15px";
        filtros.style.background = "#f5f5f5";
        filtros.style.borderRadius = "10px";
        filtros.innerHTML = `
            <h3 style="margin: 0 0 10px 0;">🔍 Filtros</h3>
            <select id="filtroFamilia" style="padding: 8px; margin-right: 10px; border-radius: 5px; border: 1px solid #ddd;">
                <option value="">Todas las familias</option>
                <option value="Stark">Stark</option>
                <option value="Lannister">Lannister</option>
                <option value="Targaryen">Targaryen</option>
                <option value="Baratheon">Baratheon</option>
                <option value="Greyjoy">Greyjoy</option>
                <option value="Tyrell">Tyrell</option>
                <option value="Martell">Martell</option>
            </select>
            <button id="btnAplicarFiltros" style="padding: 8px 15px; background: #8B0000; color: white; border: none; border-radius: 5px; cursor: pointer;">
                Aplicar Filtros
            </button>
        `;
        appContainer.appendChild(filtros);
        
        // Crear contenedor de tarjetas
        const gridContainer = document.createElement("div");
        gridContainer.style.display = "grid";
        gridContainer.style.gridTemplateColumns = "repeat(auto-fill, minmax(300px, 1fr))";
        gridContainer.style.gap = "20px";
        gridContainer.style.padding = "20px 0";
        
        // Función para crear tarjeta de personaje
        function crearTarjetaPersonaje(personaje) {
            const card = document.createElement("div");
            card.classList.add("character-card");
            card.style.border = "1px solid #ddd";
            card.style.borderRadius = "15px";
            card.style.padding = "15px";
            card.style.background = "white";
            card.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
            card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
            card.style.cursor = "pointer";
            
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
            
            const colorFamilia = coloresFamilias[personaje.family] || "#8B0000";
            
            // Efecto hover
            card.addEventListener('mouseenter', () => {
                card.style.transform = "translateY(-5px)";
                card.style.boxShadow = "0 8px 15px rgba(0, 0, 0, 0.2)";
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = "translateY(0)";
                card.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)";
            });
            
            card.innerHTML = `
                <div style="text-align: center; margin-bottom: 15px;">
                    <img src="${personaje.imageUrl}" alt="${personaje.fullName}" 
                         style="width: 120px; height: 120px; border-radius: 50%; border: 3px solid ${colorFamilia}; object-fit: cover;">
                </div>
                
                <h3 style="margin: 0 0 10px 0; color: #333; text-align: center; font-size: 1.2em;">
                    ${personaje.fullName}
                </h3>
                
                <div style="margin-bottom: 10px; text-align: center;">
                    <span style="background: ${colorFamilia}; color: white; padding: 3px 8px; border-radius: 12px; font-size: 0.8em;">
                        ${personaje.family || "Sin familia"}
                    </span>
                    <span style="background: #D4AF37; color: white; padding: 3px 8px; border-radius: 12px; font-size: 0.8em; margin-left: 5px;">
                        ${personaje.title || "Sin título"}
                    </span>
                </div>
                
                <div style="font-size: 0.9em; color: #666;">
                    <p style="margin: 5px 0;"><strong>🎭 Nombre:</strong> ${personaje.firstName} ${personaje.lastName}</p>
                    <p style="margin: 5px 0;"><strong>👑 Título:</strong> ${personaje.title || "No especificado"}</p>
                    <p style="margin: 5px 0;"><strong>🏰 Familia:</strong> ${personaje.family || "No especificada"}</p>
                </div>
                
                <div style="text-align: center; margin-top: 15px;">
                    <button class="btn-ver-detalles" data-id="${personaje.id}"
                            style="padding: 8px 15px; background: #8B0000; color: white; 
                                   border: none; border-radius: 5px; cursor: pointer; font-size: 0.9em;">
                        👁️ Ver Detalles
                    </button>
                </div>
            `;
            
            return card;
        }
        
        // Mostrar personajes
        personajes.forEach(personaje => {
            gridContainer.appendChild(crearTarjetaPersonaje(personaje));
        });
        
        appContainer.appendChild(gridContainer);
        
        // Agregar event listeners a los botones de detalles
        document.querySelectorAll('.btn-ver-detalles').forEach(btn => {
            btn.onclick = () => {
                const id = btn.dataset.id;
                alert(`Verías los detalles del personaje con ID: ${id}\n\nEn una aplicación real, esto abriría un modal o página de detalles.`);
            };
        });
        
        // Funcionalidad de filtros
        document.getElementById('btnAplicarFiltros').onclick = () => {
            const familia = document.getElementById('filtroFamilia').value;
            
            gridContainer.innerHTML = "";
            
            if (familia) {
                const personajesFiltrados = personajes.filter(personaje => 
                    personaje.family && personaje.family.includes(familia)
                );
                
                if (personajesFiltrados.length === 0) {
                    gridContainer.innerHTML = "<p style='text-align:center; padding: 20px;'>No se encontraron personajes de esta familia.</p>";
                } else {
                    personajesFiltrados.forEach(personaje => {
                        gridContainer.appendChild(crearTarjetaPersonaje(personaje));
                    });
                }
            } else {
                // Mostrar todos los personajes
                personajes.forEach(personaje => {
                    gridContainer.appendChild(crearTarjetaPersonaje(personaje));
                });
            }
            
            // Actualizar event listeners después del filtrado
            document.querySelectorAll('.btn-ver-detalles').forEach(btn => {
                btn.onclick = () => {
                    const id = btn.dataset.id;
                    alert(`Verías los detalles del personaje con ID: ${id}`);
                };
            });
        };
        
    } catch (error) {
        console.error("Error al cargar los datos:", error);
        appContainer.innerHTML = `
            <div style="text-align: center; padding: 50px; color: #666;">
                <div style="font-size: 4em;">😢</div>
                <h2>Error al cargar los personajes</h2>
                <p>No se pudieron cargar los personajes en este momento.</p>
                <button onclick="location.reload()" 
                        style="padding: 10px 20px; margin-top: 15px; 
                               background: #8B0000; color: white; 
                               border: none; border-radius: 5px; cursor: pointer;">
                    🔄 Intentar de nuevo
                </button>
            </div>
        `;
    }
}