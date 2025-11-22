import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig.js';

export default function mostrarRegistro() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="game-of-thrones-container">
      <div class="throne-background"></div>
      <div class="register-form">
        <div class="got-header">
          <h2 class="got-title">¡Unirse a la Nobleza!</h2>
          <p class="got-subtitle">Registra tu casa en los Siete Reinos</p>
        </div>
        
        <div class="input-group">
          <input type="text" id="nombre" class="got-input" placeholder=" " required>
          <label class="got-label">🏰 Nombre de la Casa</label>
        </div>
        
        <div class="input-group">
          <input type="email" id="correo" class="got-input" placeholder=" " required>
          <label class="got-label">📧 Correo del reino</label>
        </div>
        
        <div class="input-group">
          <input type="password" id="contrasena" class="got-input" placeholder=" " required>
          <label class="got-label">🗝️ Contraseña secreta</label>
        </div>
        
        <div class="input-group">
          <input type="text" id="fecha" class="got-input" placeholder=" " required>
          <label class="got-label">📅 Juramento de lealtad (Fecha)</label>
        </div>
        
        <div class="input-group">
          <input type="tel" id="telefono" class="got-input" placeholder=" ">
          <label class="got-label">📯 Cuervo mensajero (Teléfono)</label>
        </div>
        
        <button id="btnRegistro" class="got-button primary-btn" style="width: 100%; margin: 20px 0;">
          <span class="btn-text">⚔️ ¡Fundar Casa Noble!</span>
        </button>
        
        <div class="text-center">
          <button id="btnIrLogin" class="got-button secondary-btn" style="width: 100%;">
            ↩️ Volver al Juramento
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("btnRegistro").addEventListener("click", async () => {
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const contrasena = document.getElementById("contrasena").value;
    const fecha = document.getElementById("fecha").value;
    const telefono = document.getElementById("telefono").value;
    
    let ganados = 0;
    let perdidos = 0;

    if (!nombre || !correo || !contrasena || !fecha) {
      alert("⚠️ ¡Todos los campos del juramento son obligatorios!");
      return;
    }

    try {
      const btn = document.getElementById("btnRegistro");
      btn.innerHTML = '<span class="btn-text">🏰 Fundando casa...</span>';
      btn.disabled = true;

      const userCredential = await createUserWithEmailAndPassword(auth, correo, contrasena);
      const user = userCredential.user;
      
      await setDoc(doc(db, 'usuarios', user.uid), {
        uid: user.uid,
        nombre,
        correo,
        fecha,
        telefono,
        ganados,
        perdidos,
        fechaRegistro: new Date(),
        casa: nombre
      });
      
      alert('🏰 ¡Casa noble registrada correctamente! El invierno se acerca...');
      
      // Redirigir al login
      import('./login.js').then(module => {
        module.default();
      });
      
    } catch (error) {
      alert('💥 Error al fundar casa: ' + error.message);
      const btn = document.getElementById("btnRegistro");
      btn.innerHTML = '<span class="btn-text">⚔️ ¡Fundar Casa Noble!</span>';
      btn.disabled = false;
    }
  });

  // Botón para volver al login
  document.getElementById("btnIrLogin").addEventListener("click", () => {
    import('./login.js').then(module => {
      module.default();
    });
  });

  // Permitir submit con Enter
  document.addEventListener("keypress", (e) => {
    if (e.key === 'Enter') {
      document.getElementById("btnRegistro").click();
    }
  });
}