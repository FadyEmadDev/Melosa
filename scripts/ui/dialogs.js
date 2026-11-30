(function (app) {
    "use strict";
    const { state, elements, content } = app;
    const { contactDialog, legalDialog } = elements;
    const { en, ar } = content;
    let legalType = "privacy";
    document.querySelectorAll('[data-open-contact]').forEach(b => b.addEventListener('click', () => contactDialog.showModal()));
    document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
    [contactDialog, legalDialog].forEach(d => d.addEventListener('click', e => {
        if (e.target === d)
            d.close();
    }));
    document.querySelector('#enquiry').addEventListener('submit', e => {
        e.preventDefault();
        document.querySelector('.form-note').textContent = state.language === 'ar' ? 'لم تُرسل الرسالة: خدمة استقبال الاستفسارات غير مفعّلة بعد.' : 'Message not sent: enquiry delivery has not been configured yet.';
    });
    function renderLegal() {
        document.querySelector('#legal-title').textContent = (state.language === 'ar' ? ar : en)[legalType];
        document.querySelector('#legal-text').textContent = state.language === 'ar' ? 'لم يتم توفير الوثيقة القانونية الرسمية بعد. ستُضاف النسخة المعتمدة قبل الإطلاق.' : 'The official legal document has not been supplied. The approved version must be added before launch.';
    }
    document.querySelectorAll('[data-legal]').forEach(b => b.addEventListener('click', () => {
        legalType = b.dataset.legal;
        renderLegal();
        legalDialog.showModal();
    }));
    app.dialogs = {
        renderLegal
    };
})(window.MELOSA);
