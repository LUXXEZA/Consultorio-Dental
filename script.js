// JUEGO ATRAPA LAS CARIES
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const btnJuego = document.getElementById('btn-juego');
const vidasEl = document.getElementById('vidas');
const puntosEl = document.getElementById('puntos');

let vidas = 3;
let puntos = 0;
let jugando = false;
let intervaloCaries;
let caries = [];
let cepillo = { x: 170, y: 360, ancho: 60, alto: 20 };

// Mueve el cepillo con el mouse
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  cepillo.x = e.clientX - rect.left - cepillo.ancho / 2;
});

// Mueve el cepillo con el dedo en móvil
canvas.addEventListener('touchmove', (e) => {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  cepillo.x = e.touches[0].clientX - rect.left - cepillo.ancho / 2;
});

function crearCarie() {
  caries.push({
    x: Math.random() * (canvas.width - 30),
    y: 0,
    tamaño: 20 + Math.random() * 15,
    velocidad: 2 + Math.random() * 2,
  });
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Fondo
  ctx.fillStyle = '#f0f8ff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Cepillo
  ctx.fillStyle = '#0077b6';
  ctx.beginPath();
  ctx.roundRect(cepillo.x, cepillo.y, cepillo.ancho, cepillo.alto, 10);
  ctx.fill();

  // Caries
  caries.forEach((c, i) => {
    c.y += c.velocidad;

    ctx.font = `${c.tamaño}px serif`;
    ctx.fillText('🦠', c.x, c.y);

    // Atrapó la carie
    if (
      c.y + c.tamaño >= cepillo.y &&
      c.x + c.tamaño >= cepillo.x &&
      c.x <= cepillo.x + cepillo.ancho
    ) {
      caries.splice(i, 1);
      puntos++;
      puntosEl.textContent = puntos;
    }

    // Carie llegó abajo
    if (c.y > canvas.height) {
      caries.splice(i, 1);
      vidas--;
      vidasEl.textContent = vidas;

      if (vidas <= 0) {
        terminarJuego();
      }
    }
  });

  if (jugando) requestAnimationFrame(dibujar);
}

function terminarJuego() {
  jugando = false;
  clearInterval(intervaloCaries);
  ctx.fillStyle = 'rgba(0,0,0,0.75)';
ctx.fillRect(0, 0, canvas.width, canvas.height);
ctx.textAlign = 'center';

ctx.fillStyle = 'white';
ctx.font = 'bold 26px Segoe UI';
ctx.fillText('¡Juego Terminado!', canvas.width / 2, 140);

ctx.font = '20px Segoe UI';
ctx.fillText(`⭐ Puntos: ${puntos}`, canvas.width / 2, 190);

ctx.font = '15px Segoe UI';
ctx.fillStyle = '#90e0ef';
ctx.fillText('¡Si eres tan bueno atrapando caries,', canvas.width / 2, 260);
ctx.fillText('ven y atrapa las que tienes tú! 😄', canvas.width / 2, 290);
  ctx.font = '20px Segoe UI';
  ctx.fillText(`Puntos: ${puntos}`, canvas.width / 2, canvas.height / 2 + 20);
  btnJuego.textContent = '🔄 Jugar de nuevo';
}

btnJuego.addEventListener('click', () => {
  vidas = 3;
  puntos = 0;
  caries = [];
  jugando = true;
  vidasEl.textContent = vidas;
  puntosEl.textContent = puntos;
  btnJuego.textContent = '🎮 Jugando...';
  clearInterval(intervaloCaries);
  intervaloCaries = setInterval(crearCarie, 1000);
  dibujar();
});

// FORMULARIO AGENDAR CITA
const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', (e) => {
  e.preventDefault();

  formulario.innerHTML = `
    <div style="text-align: center; padding: 20px;">
      <p style="font-size: 50px;">✅</p>
      <h3 style="color: #0077b6; font-size: 22px; margin-bottom: 10px;">¡Cita Agendada!</h3>
      <p style="color: #666; font-size: 15px; line-height: 1.6;">Nos pondremos en contacto contigo pronto para confirmar tu cita. ¡Gracias por confiar en DentalCare!</p>
    </div>
  `;
});