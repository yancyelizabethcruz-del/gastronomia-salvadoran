document.addEventListener('DOMContentLoaded', () => {

    // --- MANIPULACIÓN DEL DOM (NAVBAR & SCROLL) ---
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Efecto Scroll Cambiante en Navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Menú Hamburguesa Interactivo
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer click en un enlace (Móvil)
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });


    // --- VALIDACIÓN DE FORMULARIO ESTRICTA ---
    const form = document.getElementById('reservationForm');
    const successMessage = document.getElementById('successMessage');

    // Inputs
    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    const personasInput = document.getElementById('personas');

    // RegEx para Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Detener envío por defecto

        let isValid = true;

        // Limpiar mensajes previos antes de verificar
        clearErrors();

        // 1. Validar Nombre
        if (nombreInput.value.trim() === "") {
            showError('error-nombre', 'El nombre completo es requerido.');
            isValid = false;
        } else if (nombreInput.value.trim().length < 4) {
            showError('error-nombre', 'El nombre debe tener al menos 4 caracteres.');
            isValid = false;
        }

        // 2. Validar Correo con Regex
        if (correoInput.value.trim() === "") {
            showError('error-correo', 'El correo electrónico es obligatorio.');
            isValid = false;
        } else if (!emailRegex.test(correoInput.value.trim())) {
            showError('error-correo', 'Por favor, ingresa un correo con formato válido (ejemplo@dominio.com).');
            isValid = false;
        }

        // 3. Validar Personas
        if (personasInput.value === "") {
            showError('error-personas', 'Debes ingresar el número de asistentes.');
            isValid = false;
        } else if (parseInt(personasInput.value) < 1 || parseInt(personasInput.value) > 20) {
            showError('error-personas', 'El número de personas debe estar entre 1 y 20.');
            isValid = false;
        }

        // Si todo está correcto
        if (isValid) {
            successMessage.classList.remove('hidden');
            form.reset(); // Reiniciar formulario

            // Ocultar mensaje de éxito después de 5 segundos
            setTimeout(() => {
                successMessage.classList.add('hidden');
            }, 5000);
        }
    });

    // Limpieza dinámica de errores mientras el usuario escribe (Exigido en rúbrica)
    [nombreInput, correoInput, personasInput].forEach(input => {
        input.addEventListener('input', () => {
            const errorId = `error-${input.id}`;
            document.getElementById(errorId).textContent = "";
        });
    });

    function showError(id, message) {
        document.getElementById(id).textContent = message;
    }

    function clearErrors() {
        document.querySelectorAll('.error-message').forEach(span => span.textContent = "");
        successMessage.classList.add('hidden');
    }
});