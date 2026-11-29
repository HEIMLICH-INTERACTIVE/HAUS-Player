const languageLinks = document.querySelectorAll('.languages a');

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
