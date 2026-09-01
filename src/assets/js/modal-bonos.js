document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Hacemos el Fetch del HTML del modal
  fetch("./components/modal-bonos.html") 
    .then(res => res.text())
    .then(html => {
      // 2. Insertamos el HTML en el Body
      document.body.insertAdjacentHTML("beforeend", html);

      // 3. Capturamos los elementos del DOM
      // Seleccionamos TODOS los botones de crédito usando sus selectores
      const creditTriggerBtns = document.querySelectorAll('#hero-credit-btn, .js-open-creditbonos-modal');
      const creditModal = document.getElementById('creditbonos-redirect-modal');
      const closebXBtn = document.getElementById('creditbonos-close-x-btn');
      const proceedBtn = document.getElementById('credit-proceed-btn');

      // 4. Asignamos el evento para abrir el modal a cada botón encontrado
      if (creditTriggerBtns.length > 0 && creditModal) {
        creditTriggerBtns.forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.preventDefault(); 
            creditModal.classList.remove('hidden'); 
          });
        });
      } else {
        console.warn("No se encontraron botones de crédito o el modal.");
      }

      // 5. Funciones para cerrar el modal
      const closeCreditModal = () => {
        if (creditModal) creditModal.classList.add('hidden');
      };

      if (closebXBtn) closebXBtn.addEventListener('click', closeCreditModal);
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