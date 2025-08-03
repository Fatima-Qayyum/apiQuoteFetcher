let button = document.getElementById('generate');
let quote = document.getElementById('quote');


let url = 'http://api.quotable.io/random';   
button.addEventListener('click', function () {
    fetch(url)
        .then(response => response.json())
        .then(data => {
            quote.textContent = `"${data.content}" - ${data.author}`;
        })
        .catch(error => {
            console.error('Error fetching quote:', error);
            quote.textContent = 'Failed to load quote. Please try again later.';
        });
})