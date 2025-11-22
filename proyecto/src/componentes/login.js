import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig.js';

export default function mostrarLogin() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="game-of-thrones-container">
      <div class="throne-background"></div>
      <div class="login-form">
        <div class="got-header">
          <h2 class="got-title">¡Acceder a los Siete Reinos!</h2>
          <p class="got-subtitle">Demuestra tu lealtad a la corona</p>
        </div>
        
        <div class="input-group">
          <input type="email" id="correoLogin" class="got-input" placeholder=" " required>
          <label class="got-label">📧 Correo del reino</label>
        </div>
        
        <div class="input-group">
          <input type="password" id="contrasenaLogin" class="got-input" placeholder=" " required>
          <label class="got-label">🗝️ Contraseña secreta</label>
        </div>
        
        <button id="btnLogin" class="got-button primary-btn" style="width: 100%; margin: 20px 0;">
          <span class="btn-text">👑 ¡Jurar Lealtad!</span>
        </button>
        
        <div class="text-center mt-20">
          <p class="text-westeros" style="margin-bottom: 15px;">¿Primera vez en los Siete Reinos?</p>
          <button id="btnIrRegistro" class="got-button secondary-btn" style="width: 100%;">
            🏰 Unirse a la Nobleza
          </button>
        </div>
      </div>
    </div>
  `;
  
  document.getElementById("btnLogin").addEventListener("click", async () => {
    const correo = document.getElementById("correoLogin").value;
    const contrasena = document.getElementById("contrasenaLogin").value;

    if (!correo || !contrasena) {
      alert("⚠️ ¡Se necesitan credenciales de la nobleza!");
      return;
    }

    try {
      const btn = document.getElementById("btnLogin");
      btn.innerHTML = '<span class="btn-text">⚔️ Verificando linaje...</span>';
      btn.disabled = true;

      await signInWithEmailAndPassword(auth, correo, contrasena);
      // El onAuthStateChanged se encargará de recargar la interfaz
    } catch (error) {
      alert("💥 Error del reino: " + error.message);
      const btn = document.getElementById("btnLogin");
      btn.innerHTML = '<span class="btn-text">👑 ¡Jurar Lealtad!</span>';
      btn.disabled = false;
    }
  });

  // Agregar funcionalidad para ir al registro
  document.getElementById("btnIrRegistro").addEventListener("click", () => {
    import('./registro.js').then(module => {
      module.default();
    });
  });

  // Permitir submit con Enter
  document.getElementById("contrasenaLogin").addEventListener("keypress", (e) => {
    if (e.key === 'Enter') {
      document.getElementById("btnLogin").click();
    }
  });
}