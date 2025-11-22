import './style.css'
import mostrarRegistro from './componentes/registro.js';
import mostrarLogin from './componentes/login.js';
import mostrarOriginal from './componentes/original.js';
import mostrarHome from './componentes/home.js';
import { auth } from './firebaseConfig.js';
import { onAuthStateChanged, signOut } from 'firebase/auth';

function mostrarLogout() {
  if (confirm('¿Estás seguro de que quieres abandonar los Siete Reinos?')) {
    signOut(auth)
      .then(() => console.log("Sesión cerrada"))
      .catch(err => console.log(err));
  }
}

function actualizarMenu(user) {
  const menu = document.getElementById("menu");
  
  if (user) {
    menu.innerHTML = `
      <nav class="got-nav">
        <button id="menuHome" class="got-button">🏰 Inicio</button>
        <button id="menuOriginal" class="got-button secondary-btn">🎮 Personajes</button>
        <button id="menuLogout" class="got-button danger-btn">🚪 Salir del Reino</button>
      </nav>
    `;

    document.getElementById("menuHome").addEventListener("click", mostrarHome);
    document.getElementById("menuOriginal").addEventListener("click", mostrarOriginal);
    document.getElementById("menuLogout").addEventListener("click", mostrarLogout);

    mostrarHome();
  } else {
    menu.innerHTML = `
      <nav class="got-nav">
        <button id="menuLogin" class="got-button primary-btn">🔑 Juramento</button>
        <button id="menuRegistro" class="got-button secondary-btn">🏰 Unirse a la Nobleza</button>
      </nav>
    `;

    document.getElementById("menuLogin").addEventListener("click", mostrarLogin);
    document.getElementById("menuRegistro").addEventListener("click", mostrarRegistro);

    mostrarLogin();
  }
}

onAuthStateChanged(auth, (user) => {
  actualizarMenu(user);
});