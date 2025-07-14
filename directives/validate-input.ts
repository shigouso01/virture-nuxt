import type { Directive } from 'vue';

export default {
  mounted(el: HTMLElement) {
    const input = el.querySelector('input, textarea, select, button');

    if (!input) return;

    // Verifica si el input ya tiene la propiedad aria-invalid
    if (input.getAttribute('aria-invalid') === 'true') {
      el.classList.add('invalid');
    }

    // Observa cambios futuros en el atributo aria-invalid
    const observer = new MutationObserver(() => {
      const isInvalid = input.getAttribute('aria-invalid') === 'true';
      const isOpened = input.getAttribute('data-state') === 'open';
      el.classList.toggle('invalid', isInvalid);
      el.classList.toggle('opened', isOpened);
    });

    observer.observe(input, { attributes: true, attributeFilter: ['aria-invalid', 'data-state'] });

    // Limpieza
    el._observer = observer;
  },

  unmounted(el: HTMLElement) {
    el._observer?.disconnect();
  },
} as Directive;
