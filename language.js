const languagePicker = document.querySelector('.languages');
const languageLinks = languagePicker.querySelectorAll('a');

function syncLanguageLinks() {
    const section = document.getElementById(location.hash.slice(1));
    for (const link of languageLinks) {
        const destination = new URL(link.getAttribute('href'), document.baseURI);
        destination.hash = section ? location.hash : '';
        link.href = destination.href;
    }
}

syncLanguageLinks();
window.addEventListener('hashchange', syncLanguageLinks);

document.addEventListener('click', (event) => {
    if (languagePicker.open && !languagePicker.contains(event.target)) {
        languagePicker.open = false;
    }
});

languagePicker.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && languagePicker.open) {
        event.preventDefault();
        languagePicker.open = false;
        languagePicker.querySelector('summary').focus();
    }
});

for (const link of languageLinks) {
    link.addEventListener('click', () => { languagePicker.open = false; });
}
