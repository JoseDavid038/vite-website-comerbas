import emailjs from '@emailjs/browser';
import { showModal, initModalListeners } from './modal-form.js';

document.addEventListener('DOMContentLoaded', function() {
  // 1. Carga el formulario de contacto
  loadComponent("contact-form", "components/contact-form.html", () => {
    changeTitle();
    setupForm();

    // 2. Carga el HTML del modal en su propio contenedor
    loadComponent("modal-container", "components/modal-form.html", () => {
      initModalListeners(); // Asigna los eventos del botón cuando el modal ya existe en el DOM
    });
  });
});

// Función para cargar componentes HTML
function loadComponent(tag, file, callback = null){
  fetch(file)
      .then(response => response.text())
      .then(data => {
        const element = document.getElementById(tag);
        if (element) {
          element.innerHTML = data;
        }
        if (callback) callback();
      })
      .catch(error => console.error(`Error loading ${file}:`, error));
}

function changeTitle(){
   const titleForm = document.querySelector('.js-title-form');
   const paragraphForm = document.querySelector('.js-paragraph-form');
   const path = window.location.pathname;

   if (path.includes("ips.html")){
    titleForm.textContent = "Mejora la salud ocupacional en tu empresa";
    paragraphForm.textContent = "Contáctanos, estamos aquí para brindarte el mejor servicio.";
   } else if (path === "/" || path.endsWith("/") || path.includes("index.html")){
    titleForm.textContent = "¿Tienes preguntas? Estamos para ayudarte.";
    paragraphForm.textContent = "Déjanos tus datos y un asesor de Comerbas revisará tu consulta y te responderá.";
   } else {
    titleForm.textContent = "Impulsa el bienestar de tu empresa";
    paragraphForm.textContent = "Contáctanos, estamos aquí para brindarte el mejor servicio.";
   }
}

let recaptchaWidgetId = null;

function setupForm() {
  const form = document.getElementById('contact__form');
  const recaptchaContainer = document.getElementById("recaptcha-container");

  if (!form || !recaptchaContainer) return;

  if (typeof grecaptcha !== "undefined") {
    grecaptcha.ready(() => {
      if (recaptchaContainer.innerHTML.trim() === "") {
        recaptchaWidgetId = grecaptcha.render(recaptchaContainer, {
          sitekey: "6LeAGk8rAAAAAG77eJw_s7eid0UjdVftn2tyAPp2"
        });
      }
    });
  }

  if (!form.dataset.listenerAdded) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const consentCheckbox = document.getElementById("data-consent");
      const recaptchaResponse = grecaptcha.getResponse();

      if (!consentCheckbox.checked) {
        alert("Debes aceptar la política de tratamiento de datos.");
        return;
      }

      if (!recaptchaResponse) {
        alert("Por favor confirma que no eres un robot.");
        return;
      }

      // 1. Obtener la referencia al botón de envío y guardar su contenido original
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;

      // 2. Bloquear botón y cambiar texto a estado de carga
      submitBtn.disabled = true;
      submitBtn.style.opacity = "0.7";
      submitBtn.style.cursor = "not-allowed";
      submitBtn.innerHTML = 'Enviando... <i class="ri-loader-4-line ri-spin"></i>';

      // 3. Petición a EmailJS
      emailjs.sendForm('service_n3ikulq', 'template_zdq9of5', this, 'K0jm7Mkr3VCbKfM0l')
        .then(() => {
          showModal();
          form.reset();
          if (typeof grecaptcha !== "undefined") grecaptcha.reset();
        })
        .catch((error) => {
          console.error('Error al enviar el mensaje:', error);
          alert('Ocurrió un error. Inténtalo de nuevo.');
        })
        .finally(() => {
          // 4. Restaurar el botón al finalizar (éxito o error)
          submitBtn.disabled = false;
          submitBtn.style.opacity = "1";
          submitBtn.style.cursor = "pointer";
          submitBtn.innerHTML = originalBtnText;
        });
    });

    form.dataset.listenerAdded = "true";
  }
}