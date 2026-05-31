function openContact() { document.getElementById('contact-modal').style.display = 'block'; }
function closeContact() { document.getElementById('contact-modal').style.display = 'none'; }

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('mobile-menu').addEventListener('click', () => {
        document.getElementById('nav-links').classList.toggle('active');
    });

    document.getElementById('contact-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        btn.textContent = 'Enviando...';
        btn.disabled = true;
        setTimeout(() => {
            alert('Recebemos sua mensagem! Entraremos em contato em breve.');
            closeContact();
            btn.textContent = 'Enviar Mensagem';
            btn.disabled = false;
        }, 1500);
    });

    window.addEventListener('click', (e) => {
        if (e.target === document.getElementById('contact-modal')) closeContact();
    });

    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) { e.preventDefault();
            const t = document.querySelector(this.getAttribute('href'));
            if (t) t.scrollIntoView({ behavior: 'smooth' });
        });
    });
});