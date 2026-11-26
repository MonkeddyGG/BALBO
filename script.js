document.addEventListener('DOMContentLoaded', () => {
    /* 1. Año dinámico en el Footer */
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* 2. Menú Móvil Responsivo */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-xmark');
            });
        });
    }

    /* 3. Header Sticky con Sombra y Enlace Activo al Hacer Scroll */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 130;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    /* 4. Preselección de Servicio desde Tarjetas hacia Formulario de Cotización */
    const serviceLinks = document.querySelectorAll('.service-link');
    const serviceSelect = document.getElementById('servicio');

    serviceLinks.forEach(btn => {
        btn.addEventListener('click', () => {
            const chosenService = btn.getAttribute('data-service');
            if (serviceSelect && chosenService) {
                serviceSelect.value = chosenService;
            }
        });
    });

    /* 5. Filtro de Galería de Proyectos */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    /* 6. Lightbox Modal para Ampliar Imágenes de la Galería */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h4').textContent;
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCaption.textContent = title;
            lightbox.classList.add('open');
        });
    });

    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('open');
            }
        });
    }

    /* 7. Indicador Dinámico de Metros Cuadrados y Envío de Cotización */
    const metrosInput = document.getElementById('metros');
    const estimateBox = document.getElementById('estimate-box');
    const estM2Text = document.getElementById('est-m2');
    const quoteForm = document.getElementById('quote-form');
    const btnEmailQuote = document.getElementById('btn-email-quote');
    const formFeedback = document.getElementById('form-feedback');

    if (metrosInput && estimateBox && estM2Text) {
        metrosInput.addEventListener('input', () => {
            const val = parseFloat(metrosInput.value);
            if (val > 0) {
                estimateBox.style.display = 'flex';
                estM2Text.textContent = `${val} m²`;
            } else {
                estimateBox.style.display = 'none';
            }
        });
    }

    function getFormData() {
        return {
            nombre: document.getElementById('nombre').value.trim(),
            telefono: document.getElementById('telefono').value.trim(),
            servicio: document.getElementById('servicio').value,
            metros: document.getElementById('metros').value.trim() || 'Por definir en revisión',
            alcaldia: document.getElementById('alcaldia').value.trim(),
            detalles: document.getElementById('detalles').value.trim() || 'Sin detalles adicionales'
        };
    }

    /* Envío Directo por WhatsApp (Número principal de cotizaciones: 55 4640 0834) */
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = getFormData();

            const mensaje = `Hola *BalBo*, solicito una cotización sin costo:%0A%0A` +
                `*Nombre:* ${encodeURIComponent(data.nombre)}%0A` +
                `*Teléfono:* ${encodeURIComponent(data.telefono)}%0A` +
                `*Servicio:* ${encodeURIComponent(data.servicio)}%0A` +
                `*Superficie aprox.:* ${encodeURIComponent(data.metros)} m²%0A` +
                `*Ubicación (CDMX):* ${encodeURIComponent(data.alcaldia)}%0A` +
                `*Detalles:* ${encodeURIComponent(data.detalles)}`;

            const whatsappUrl = `https://wa.me/5215546400834?text=${mensaje}`;
            formFeedback.textContent = 'Redirigiendo a WhatsApp para atención inmediata...';
            window.open(whatsappUrl, '_blank', 'noopener');
        });
    }

    /* Envío Alternativo por Correo Electrónico (balbo.contacto@gmail.com) */
    if (btnEmailQuote) {
        btnEmailQuote.addEventListener('click', () => {
            if (!quoteForm.checkValidity()) {
                quoteForm.reportValidity();
                return;
            }
            const data = getFormData();
            const subject = encodeURIComponent(`Solicitud de Cotización - ${data.servicio} (${data.nombre})`);
            const body = encodeURIComponent(
                `Hola equipo BalBo,\n\nSolicito una cotización con los siguientes datos:\n\n` +
                `Nombre: ${data.nombre}\n` +
                `Teléfono: ${data.telefono}\n` +
                `Servicio: ${data.servicio}\n` +
                `Superficie aproximada: ${data.metros} m²\n` +
                `Alcaldía / Zona: ${data.alcaldia}\n` +
                `Detalles del proyecto: ${data.detalles}\n\nQuedo atento a su respuesta.`
            );

            formFeedback.textContent = 'Abriendo cliente de correo para balbo.contacto@gmail.com...';
            window.location.href = `mailto:balbo.contacto@gmail.com?subject=${subject}&body=${body}`;
        });
    }

    /* 8. Animación de Aparición al Hacer Scroll (Intersection Observer) */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => revealObserver.observe(el));
});