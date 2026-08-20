// Funciones exportadas para controlar el modal de confirmación

export function showModal() {
  const modal = document.getElementById('confirmation-modal');
  if (modal) {
    modal.classList.remove('hidden');
  }
}

export function closeModal() {
  const modal = document.getElementById('confirmation-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

export function initModalListeners() {
  const modal = document.getElementById('confirmation-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const closeXBtn = document.getElementById('modal-x-btn');

  // Botón "Aceptar"
  if (closeBtn && !closeBtn.dataset.listenerAdded) {
    closeBtn.addEventListener('click', closeModal);
    closeBtn.dataset.listenerAdded = "true";
  }

  // Botón "X"
  if (closeXBtn && !closeXBtn.dataset.listenerAdded) {
    closeXBtn.addEventListener('click', closeModal);
    closeXBtn.dataset.listenerAdded = "true";
  }

  // Cerrar haciendo clic en el fondo oscuro
  if (modal && !modal.dataset.listenerAdded) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
    modal.dataset.listenerAdded = "true";
  }
}