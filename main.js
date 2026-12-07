// Scripts comunes del portfolio (ES / EN)
(function () {
    const en = document.documentElement.lang === 'en';

    // Año actual en el pie
    document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

    // Animación de aparición al hacer scroll
    const items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        items.forEach(el => io.observe(el));
    } else {
        items.forEach(el => el.classList.add('visible'));
    }

    // Filtro de proyectos
    const filters = document.querySelectorAll('.filter-btn');
    filters.forEach(btn => btn.addEventListener('click', () => {
        filters.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        document.querySelectorAll('.project-item').forEach(card => {
            const show = f === 'all' || card.dataset.category.split(' ').includes(f);
            card.classList.toggle('hide', !show);
        });
    }));

    // Abrir el detalle de un proyecto desde un enlace (proyectos.html#carsmeeting)
    const hash = location.hash.slice(1);
    const modal = hash && document.getElementById('modal-' + hash);
    if (modal && window.bootstrap) {
        document.getElementById(hash).classList.add('visible');
        bootstrap.Modal.getOrCreateInstance(modal).show();
    }

    // Formulario de contacto (Formspree)
    const form = document.getElementById('formContacto');
    if (form) {
        const ok = document.getElementById('mensajeExito');
        const btn = document.getElementById('btnEnviar');
        const label = btn.textContent;
        form.addEventListener('submit', async e => {
            e.preventDefault();
            btn.disabled = true;
            btn.textContent = en ? 'Sending...' : 'Enviando...';
            try {
                const res = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { 'Accept': 'application/json' }
                });
                if (!res.ok) throw new Error();
                form.reset();
                form.classList.add('d-none');
                ok.classList.remove('d-none');
            } catch {
                btn.disabled = false;
                btn.textContent = label;
                alert(en ? 'There was an error sending your message. Please try again.'
                         : 'Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.');
            }
        });
    }
})();
