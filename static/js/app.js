console.log("✅ Archivo JS cargado correctamente");

// Variable global
let fixtureData = null;

// 🟦 FUNCIÓN PARA OBTENER CÓDIGO DE PAÍS Y SU BANDERA
function obtenerBandera(pais) {
    const codigos = {
        "México": "MX",
        "Sudáfrica": "ZA",
        "Corea del Sur": "KR",
        "Chequia": "CZ",
        "Canadá": "CA",
        "Bosnia y Herzegovina": "BA",
        "Estados Unidos": "US",
        "Paraguay": "PY",
        "Haití": "HT",
        "Escocia": "GB-SCT",
        "Australia": "AU",
        "Turquía": "TR",
        "Brasil": "BR",
        "Marruecos": "MA",
        "Qatar": "QA",
        "Suiza": "CH",
        "Costa de Marfil": "CI",
        "Ecuador": "EC",
        "Alemania": "DE",
        "Curazao": "CW",
        "Países Bajos": "NL",
        "Japón": "JP",
        "Suecia": "SE",
        "Túnez": "TN",
        "Arabia Saudita": "SA",
        "Uruguay": "UY",
        "España": "ES",
        "Cabo Verde": "CV",
        "Irán": "IR",
        "Nueva Zelanda": "NZ",
        "Bélgica": "BE",
        "Egipto": "EG",
        "Francia": "FR",
        "Senegal": "SN",
        "Irak": "IQ",
        "Noruega": "NO",
        "Argentina": "AR",
        "Argelia": "DZ",
        "Austria": "AT",
        "Jordania": "JO",
        "Ghana": "GH",
        "Panamá": "PA",
        "Inglaterra": "GB-ENG",
        "Croacia": "HR",
        "Portugal": "PT",
        "RD Congo": "CD",
        "Uzbekistán": "UZ",
        "Colombia": "CO"
    };

    const codigo = codigos[pais] || "XX"; // Si no está, pone bandera gris
    // Convertir código a emoji de bandera
    return codigo.replace(/./g, c => String.fromCodePoint(c.charCodeAt(0) + 127397));
}

// 🔹 CARGAR DATOS DEL ARCHIVO JSON
async function cargarDatos() {
    try {
        console.log("🔄 Cargando fixture.json...");
        const respuesta = await fetch('/fixture.json');
        
        if (!respuesta.ok) throw new Error("No se pudo leer el archivo");
        
        fixtureData = await respuesta.json();
        console.log("✅ Datos cargados:", fixtureData);

        // Mostramos la sección apenas carga
        mostrarSeccion('grupos');

    } catch (error) {
        console.error("❌ ERROR:", error);
        alert("No se pudo cargar el fixture. Revisa la consola F12 para ver el error.");
    }
}

// 🔹 FUNCIÓN PARA CAMBIAR DE PANTALLA
function mostrarSeccion(idSeccion) {
    console.log("📌 Mostrando sección:", idSeccion);

    // Ocultar todo
    document.querySelectorAll("section").forEach(sec => sec.style.display = "none");

    // Mostrar la sección elegida
    const seccionActiva = document.getElementById(idSeccion);
    if (!seccionActiva) {
        console.error("❌ No existe la sección:", idSeccion);
        return;
    }
    seccionActiva.style.display = "block";

    let contenido = "";

    // 🟦 SECCIÓN GRUPOS
    if (idSeccion === "grupos") {
        if (!fixtureData || !fixtureData.partidos) {
            contenido = "<p style='text-align:center; color:red;'>❌ No hay datos de partidos cargados</p>";
            seccionActiva.innerHTML = contenido;
            return;
        }

        contenido = `<h2 style="text-align:center; color:white; margin:20px 0; font-size:2rem;">Fase de Grupos</h2>`;

        // Obtener grupos únicos ordenados
        const gruposUnicos = [...new Set(fixtureData.partidos.map(p => p.grupo))].sort();

        // Recorrer cada grupo
        gruposUnicos.forEach(grupo => {
            contenido += `
            <div style="background:#ffffff; color:#000; border-radius:12px; max-width:650px; margin:20px auto; padding:20px; box-shadow: 0 0 15px rgba(0,0,0,0.2);">
                <h3 style="text-align:center; color:#1a237e; border-bottom: 2px solid #f57c00; padding-bottom:10px; font-size:1.3rem;">Grupo ${grupo}</h3>
            `;

            // Filtrar partidos de este grupo
            const partidosGrupo = fixtureData.partidos
                .filter(p => p.grupo === grupo)
                .sort((a,b) => new Date(a.fecha) - new Date(b.fecha));

            // Recorrer partidos
            partidosGrupo.forEach(partido => {
                // 🟥 ACÁ AGREGO LAS BANDERAS
                const banderaLocal = obtenerBandera(partido.local);
                const banderaVisitante = obtenerBandera(partido.visitante);

                contenido += `
                <div style="padding:12px 0; border-bottom:1px solid #ddd; text-align:center;">
                    <h4 style="margin:5px 0; font-size:1.1rem;">
                        ${banderaLocal} ${partido.local}  <b>VS</b>  ${partido.visitante} ${banderaVisitante}
                    </h4>
                    <p style="font-size:0.85rem; color:#555; margin:4px 0;">
                        📅 ${partido.fecha} | ⏰ ${partido.hora} <br>
                        🏟️ ${partido.estadio} - ${partido.ciudad}
                    </p>
                    <div style="margin-top:8px;">
                        <input type="number" id="l${partido.id}" value="${partido.goles_local}" min="0" style="width:45px; padding:4px; text-align:center; font-weight:bold;">
                        <input type="number" id="v${partido.id}" value="${partido.goles_visitante}" min="0" style="width:45px; padding:4px; text-align:center; margin:0 8px; font-weight:bold;">
                        
                        <!-- 🟩 BOTÓN GUARDAR -->
                        <button onclick="guardar(${partido.id})" style="background:#1a237e; color:white; border:0; padding:6px 12px; border-radius:4px; cursor:pointer; margin:0 4px; font-weight:500;">
                            Guardar
                        </button>

                        <!-- 🟥 BOTÓN BORRAR -->
                        <button onclick="borrar(${partido.id})" style="background:#d32f2f; color:white; border:0; padding:6px 12px; border-radius:4px; cursor:pointer; margin:0 4px; font-weight:500;">
                            Borrar
                        </button>
                    </div>
                </div>
                `;
            });

            contenido += `</div>`; // Cierre tarjeta grupo
        });
    }

    // 🟩 SECCIONES RESTANTES
    else if (idSeccion === "octavos") {
        contenido = `<h2 style="text-align:center; color:white;">Octavos de Final</h2><p style="text-align:center; color:white;">Clasifican los 2 primeros de cada grupo</p>`;
    }
    else if (idSeccion === "cuartos") {
        contenido = `<h2 style="text-align:center; color:white;">Cuartos de Final</h2>`;
    }
    else if (idSeccion === "semi") {
        contenido = `<h2 style="text-align:center; color:white;">Semifinales</h2>`;
    }
    else if (idSeccion === "final") {
        contenido = `<h2 style="text-align:center; color:white;">Final</h2><p style="text-align:center; color:#f57c00; font-weight:bold; font-size:1.2rem;">🏆 19 Julio 2026 🏆</p>`;
    }

    // Insertar todo el contenido generado
    seccionActiva.innerHTML = contenido;
}

// 🔹 FUNCIÓN GUARDAR RESULTADO
window.guardar = function(id) {
    const gl = document.getElementById(`l${id}`).value;
    const gv = document.getElementById(`v${id}`).value;
    const p = fixtureData.partidos.find(x => x.id === id);
    if(p) {
        p.goles_local = gl;
        p.goles_visitante = gv;
        alert("✅ Resultado guardado");
    }
};

// 🔹 FUNCIÓN BORRAR RESULTADO
window.borrar = function(id) {
    document.getElementById(`l${id}`).value = 0;
    document.getElementById(`v${id}`).value = 0;
    
    const p = fixtureData.partidos.find(x => x.id === id);
    if(p) {
        p.goles_local = 0;
        p.goles_visitante = 0;
        alert("🗑️ Resultado borrado");
    }
};

// 🔹 AL CARGAR LA PÁGINA
window.onload = function() {
    cargarDatos();
};
