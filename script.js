const container = document.querySelector(".container");

const palabras = [
  "Te amo 💖", "Amor de mi vida", "Mi cielo ✨", "Eres preciosa", "My love",
  "Siempre tú", "Contigo todo", "Eres única", "Mi universo", "Eres magia",
  "Mi reina 👑", "Te extraño", "Eres mi todo", "Mi estrella ⭐", "Te necesito",
  "Eres luz", "Mi corazón", "Mi princesa", "Nuestro amor", "Eres mi razón",
  "Mi tesoro 💎", "Siempre juntos", "Para siempre", "Eres increíble",
  "Mi alegría", "Mi locura", "Eres mi paz", "Mi cielo azul", "Te adoro",
  "Mi sol ☀️", "Eres especial", "Mi destino", "Mi canción 🎶", "Mi inspiración",
  "Eres mi hogar", "Mi vida entera", "Te pienso", "Mi sueño", "Mi ilusión",
  "Mi locura linda", "Eres arte 🎨", "Mi galaxia 🌌", "Nuestro infinito ♾️"
];

const imagenes = [
  "https://i.ibb.co/t4N7pH8/lovers1.jpg",
  "https://i.ibb.co/R7C4Qdm/lovers2.jpg",
  "https://i.ibb.co/ZVZykVh/lovers3.jpg"
];

function crearElemento() {
  const elemento = document.createElement("div");
  elemento.classList.add("falling");

  // 70% palabras, 30% imágenes
  if (Math.random() > 0.3) {
    elemento.innerText = palabras[Math.floor(Math.random() * palabras.length)];
  } else {
    const img = document.createElement("img");
    img.src = imagenes[Math.floor(Math.random() * imagenes.length)];
    elemento.appendChild(img);
  }

  // posición y duración aleatoria
  elemento.style.left = Math.random() * 100 + "vw";
  elemento.style.animationDuration = (3 + Math.random() * 5) + "s";

  container.appendChild(elemento);

  // eliminar al final de la animación
  setTimeout(() => {
    elemento.remove();
  }, 9000);
}

// Genera muchos (cada 0.4 segundos)
setInterval(crearElemento, 400);
