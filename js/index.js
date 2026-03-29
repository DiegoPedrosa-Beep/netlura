document.addEventListener('DOMContentLoaded', () => {
    const profileItems = document.querySelectorAll('.profile');

    profileItems.forEach(profile => {
        const link = profile.querySelector('a');
        const image = profile.querySelector('img');
        const nameElement = profile.querySelector('p');

        if (!link || !image || !nameElement) return;

        link.addEventListener('click', () => {
            localStorage.setItem('perfilAtivoNome', nameElement.textContent.trim());
            localStorage.setItem('perfilAtivoImagem', image.src);
        });
    });
});