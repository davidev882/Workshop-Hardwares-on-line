/* ============================================================
   contact.js — Formulário de Contato
   Intercepta o envio do formulário, processa os dados
   e exibe mensagem de feedback ao usuário.
   Em produção, aqui seria feita a chamada à API de e-mail.
   ============================================================ */

/* ──────────────────────────────────────────
   INICIALIZAÇÃO
   Aguarda o DOM e conecta o listener de submit
   ao formulário de contato.
   ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleSubmit);
    }
});

/* ──────────────────────────────────────────
   handleSubmit(e)
   Intercepta o submit nativo do formulário (e.preventDefault).
   Coleta os dados dos campos, simula envio e exibe
   mensagem de sucesso. Reseta o form após envio.

   Em produção, substituir o bloco de feedback
   por uma chamada fetch() a uma API de e-mail
   como EmailJS, Resend ou Formspree.
   ────────────────────────────────────────── */
function handleSubmit(e) {
    e.preventDefault(); // Impede redirecionamento padrão do form

    const formMessage = document.getElementById('formMessage');
    const form        = e.target;

    // Coleta os dados do formulário (para futura integração com API)
    const formData = {
        name:    form.name.value.trim(),
        email:   form.email.value.trim(),
        phone:   form.phone.value.trim(),
        subject: form.subject.value,
        message: form.message.value.trim()
    };

    // TODO: Integrar com API de envio de e-mail
    // Exemplo: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })

    /* Exibe mensagem de sucesso */
    formMessage.className     = 'form-message success';
    formMessage.textContent   = '✅ Mensagem enviada com sucesso! Entraremos em contato em breve.';
    formMessage.style.display = 'block';

    /* Reseta todos os campos do formulário */
    form.reset();

    /* Oculta a mensagem após 5 segundos */
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}
