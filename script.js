// Datos de las épocas literarias
const epocas = [
  {
    titulo: "Literatura Griega",
    periodo: "Siglo VIII a.C. - Siglo IV a.C.",
    descripcion:
      "La cuna de la literatura occidental. Épicas inmortales, tragedias que exploran la condición humana y filosofía que sigue iluminando el pensamiento contemporáneo.",
    imagen: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=800&q=80",
    autores: ["Homero", "Sófocles", "Eurípides", "Platón"],
  },
  {
    titulo: "Literatura Renacentista",
    periodo: "Siglo XIV - Siglo XVII",
    descripcion:
      "El redescubrimiento de los clásicos y el nacimiento del humanismo. Una era de genios que transformaron la poesía, el teatro y la novela para siempre.",
    imagen: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80",
    autores: ["Dante", "Petrarca", "Shakespeare", "Cervantes"],
  },
  {
    titulo: "Literatura Moderna",
    periodo: "1900 - 1950",
    descripcion:
      "La ruptura con las formas tradicionales. Experimentación radical, flujo de conciencia y nuevas formas de explorar la psique humana.",
    imagen: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&q=80",
    autores: ["James Joyce", "Virginia Woolf", "Franz Kafka", "Marcel Proust"],
  },
]

const todosLosAutores = [
  // Literatura Griega
  {
    nombre: "Homero",
    periodo: "Siglo VIII a.C.",
    epoca: "griega",
    epocaDisplay: "Literatura Griega",
    descripcion: "Poeta épico legendario, autor de las dos grandes epopeyas que fundaron la literatura occidental.",
    obras: ["La Ilíada", "La Odisea"],
  },
  {
    nombre: "Sófocles",
    periodo: "496 - 406 a.C.",
    epoca: "griega",
    epocaDisplay: "Literatura Griega",
    descripcion: "Maestro de la tragedia que introdujo el tercer actor y revolucionó el teatro griego.",
    obras: ["Edipo Rey", "Antígona", "Electra"],
  },
  {
    nombre: "Eurípides",
    periodo: "480 - 406 a.C.",
    epoca: "griega",
    epocaDisplay: "Literatura Griega",
    descripcion: "El más moderno de los trágicos, creador de personajes psicológicamente complejos.",
    obras: ["Medea", "Las Bacantes", "Hipólito"],
  },
  {
    nombre: "Platón",
    periodo: "427 - 347 a.C.",
    epoca: "griega",
    epocaDisplay: "Literatura Griega",
    descripcion: "Filósofo que elevó el diálogo a forma de arte literaria y filosófica.",
    obras: ["La República", "El Banquete", "Fedón"],
  },
  {
    nombre: "Esquilo",
    periodo: "525 - 456 a.C.",
    epoca: "griega",
    epocaDisplay: "Literatura Griega",
    descripcion: "Padre de la tragedia griega, introdujo el segundo actor al teatro.",
    obras: ["La Orestíada", "Prometeo Encadenado", "Los Persas"],
  },
  {
    nombre: "Aristófanes",
    periodo: "446 - 386 a.C.",
    epoca: "griega",
    epocaDisplay: "Literatura Griega",
    descripcion: "El mayor comediógrafo de la antigüedad, maestro de la sátira política.",
    obras: ["Las Nubes", "Lisístrata", "Las Ranas"],
  },
  // Renacimiento
  {
    nombre: "Dante Alighieri",
    periodo: "1265 - 1321",
    epoca: "renacimiento",
    epocaDisplay: "Renacimiento",
    descripcion: "Padre de la lengua italiana, autor de la obra cumbre de la literatura medieval.",
    obras: ["La Divina Comedia", "Vita Nuova", "Convivio"],
  },
  {
    nombre: "Francesco Petrarca",
    periodo: "1304 - 1374",
    epoca: "renacimiento",
    epocaDisplay: "Renacimiento",
    descripcion: "Padre del Humanismo, perfeccionó el soneto y creó el petrarquismo.",
    obras: ["Cancionero", "Triunfos", "Secretum"],
  },
  {
    nombre: "William Shakespeare",
    periodo: "1564 - 1616",
    epoca: "renacimiento",
    epocaDisplay: "Renacimiento",
    descripcion: "El Bardo de Avon, considerado el mayor escritor en lengua inglesa de todos los tiempos.",
    obras: ["Hamlet", "Romeo y Julieta", "Macbeth"],
  },
  {
    nombre: "Miguel de Cervantes",
    periodo: "1547 - 1616",
    epoca: "renacimiento",
    epocaDisplay: "Renacimiento",
    descripcion: "Creador de la novela moderna y figura cumbre de las letras españolas.",
    obras: ["Don Quijote", "Novelas Ejemplares", "La Galatea"],
  },
  {
    nombre: "Lope de Vega",
    periodo: "1562 - 1635",
    epoca: "renacimiento",
    epocaDisplay: "Renacimiento",
    descripcion: "El Fénix de los Ingenios, renovador del teatro español con más de 1.500 obras.",
    obras: ["Fuenteovejuna", "El perro del hortelano", "El caballero de Olmedo"],
  },
  {
    nombre: "Giovanni Boccaccio",
    periodo: "1313 - 1375",
    epoca: "renacimiento",
    epocaDisplay: "Renacimiento",
    descripcion: "Humanista italiano, padre de la prosa italiana y la narrativa breve europea.",
    obras: ["El Decamerón", "Filocolo", "Fiammetta"],
  },
  // Literatura Moderna
  {
    nombre: "James Joyce",
    periodo: "1882 - 1941",
    epoca: "moderna",
    epocaDisplay: "Modernismo",
    descripcion: "Revolucionario irlandés que transformó la novela con técnicas narrativas innovadoras.",
    obras: ["Ulises", "Dublineses", "Retrato del artista adolescente"],
  },
  {
    nombre: "Virginia Woolf",
    periodo: "1882 - 1941",
    epoca: "moderna",
    epocaDisplay: "Modernismo",
    descripcion: "Pionera del feminismo literario y maestra del flujo de conciencia.",
    obras: ["La señora Dalloway", "Al faro", "Orlando"],
  },
  {
    nombre: "Franz Kafka",
    periodo: "1883 - 1924",
    epoca: "moderna",
    epocaDisplay: "Modernismo",
    descripcion: "Visionario checo que creó el adjetivo 'kafkiano' para describir lo absurdo.",
    obras: ["La metamorfosis", "El proceso", "El castillo"],
  },
  {
    nombre: "Marcel Proust",
    periodo: "1871 - 1922",
    epoca: "moderna",
    epocaDisplay: "Modernismo",
    descripcion: "Maestro francés que exploró la memoria y el tiempo como nadie antes.",
    obras: ["En busca del tiempo perdido", "Por el camino de Swann"],
  },
  {
    nombre: "T.S. Eliot",
    periodo: "1888 - 1965",
    epoca: "moderna",
    epocaDisplay: "Modernismo",
    descripcion: "Poeta y crítico anglo-americano, premio Nobel, voz de una generación perdida.",
    obras: ["La tierra baldía", "Cuatro cuartetos", "Prufrock"],
  },
  {
    nombre: "Ernest Hemingway",
    periodo: "1899 - 1961",
    epoca: "moderna",
    epocaDisplay: "Modernismo",
    descripcion: "Maestro de la prosa minimalista, premio Nobel, creador de la 'teoría del iceberg'.",
    obras: ["El viejo y el mar", "Por quién doblan las campanas", "Fiesta"],
  },
]

// Función para cambiar la época mostrada
function cambiarEpoca(indice) {
  const epoca = epocas[indice]

  // Actualizar contenido
  document.getElementById("epoca-img").src = epoca.imagen
  document.getElementById("epoca-titulo").textContent = epoca.titulo
  document.getElementById("epoca-periodo").textContent = epoca.periodo
  document.getElementById("epoca-desc").textContent = epoca.descripcion

  // Actualizar autores
  const autoresContainer = document.getElementById("autores-tags")
  autoresContainer.innerHTML = epoca.autores.map((autor) => `<span class="autor-tag">${autor}</span>`).join("")

  // Actualizar tabs activos
  const tabs = document.querySelectorAll(".epoca-tab")
  tabs.forEach((tab, i) => {
    tab.classList.toggle("active", i === indice)
  })
}

function renderizarAutores(autores) {
  const galeria = document.getElementById("autores-galeria")

  galeria.innerHTML = autores
    .map(
      (autor) => `
    <div class="autor-galeria-card" data-epoca="${autor.epoca}">
      <div class="autor-galeria-header">
        <div class="autor-inicial">${autor.nombre.charAt(0)}</div>
        <h3>${autor.nombre}</h3>
        <span>${autor.periodo}</span>
      </div>
      <div class="autor-galeria-body">
        <span class="autor-galeria-epoca">${autor.epocaDisplay}</span>
        <p>${autor.descripcion}</p>
        <div class="autor-galeria-obras">
          <h4>Obras principales</h4>
          <ul>
            ${autor.obras.map((obra) => `<li>${obra}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `,
    )
    .join("")
}

function filtrarAutores(filtro) {
  // Actualizar botones activos
  const botones = document.querySelectorAll(".filtro-btn")
  botones.forEach((btn) => {
    btn.classList.remove("active")
    if (btn.textContent.toLowerCase().includes(filtro) || (filtro === "todos" && btn.textContent === "Todos")) {
      btn.classList.add("active")
    }
  })

  // Filtrar y renderizar
  let autoresFiltrados
  if (filtro === "todos") {
    autoresFiltrados = todosLosAutores
  } else {
    autoresFiltrados = todosLosAutores.filter((autor) => autor.epoca === filtro)
  }

  renderizarAutores(autoresFiltrados)
}

// Inicializar la página cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  // Renderizar todos los autores inicialmente
  renderizarAutores(todosLosAutores)

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetElement = document.querySelector(targetId)

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  const sections = document.querySelectorAll("section[id]")
  const navLinks = document.querySelectorAll("nav a")

  window.addEventListener("scroll", () => {
    let current = ""

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.style.color = ""
      if (link.getAttribute("href") === `#${current}`) {
        link.style.color = "#b8860b"
      }
    })
  })

  console.log("Letras Eternas - Página cargada correctamente")
})
