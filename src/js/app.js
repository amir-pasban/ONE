fetch('/src/components/header.html')
    .then(response => {
        if (!response.ok) {
            throw new Error('Header file not found');
        }
        return response.text();
    })
    .then(data => {
        document.getElementById('header').innerHTML = data;
    })
    .catch(error => console.error(error));