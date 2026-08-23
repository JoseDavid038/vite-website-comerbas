document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Hacemos el Fetch del HTML del modal
  fetch("./components/modal-credits.html") // Cambia esto si tu archivo se llama modal-info.html
    .then(res => res.text())
    .then(html => {
      // 2. Insertamos el HTML en el Body
      document.body.insertAdjacentHTML("beforeend", html);

      // 3. AHORA SÍ, capturamos los elementos porque ya existen en el DOM
      const heroCreditBtn = document.getElementById('hero-credit-btn');
      const creditModal = document.getElementById('credit-redirect-modal');
      const closeXBtn = document.getElementById('credit-close-x-btn');
      const proceedBtn = document.getElementById('credit-proceed-btn');

      // 4. Asignamos el evento para abrir el modal
      if (heroCreditBtn && creditModal) {
        heroCreditBtn.addEventListener('click', (e) => {
          e.preventDefault(); 
          creditModal.classList.remove('hidden'); 
        });
      } else {
        console.warn("No se encontró el botón del Hero o el modal.");
      }

      // 5. Funciones para cerrar el modal
      const closeCreditModal = () => {
        if (creditModal) creditModal.classList.add('hidden');
      };

      if (closeXBtn) closeXBtn.addEventListener('click', closeCreditModal);
      if (proceedBtn) proceedBtn.addEventListener('click', closeCreditModal); 

      // 6. Cerrar al hacer clic en el overlay oscuro
      if (creditModal) {
        creditModal.addEventListener('click', (e) => {
          if (e.target === creditModal) {
            closeCreditModal();
          }
        });
      }
    })
    .catch(err => console.error("Error cargando el modal de créditos:", err));
});