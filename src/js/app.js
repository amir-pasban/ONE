// Load Components
function loadComponent(elementId, filePath) {
    fetch(filePath)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Failed to load: ${filePath}`);
            }
            return response.text();
        })
        .then(data => {
            document.getElementById(elementId).innerHTML = data;
        })
        .catch(error => console.error(error));
}

// Call Components
loadComponent('banner', './src/components/banner/banner.html');
loadComponent('header', './src/components/header/header.html');
loadComponent('hero', './src/components/hero/hero.html');

// loadComponent('footer', './src/components/footer/footer.html');