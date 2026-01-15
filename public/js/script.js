// get DOM element to the submit button
const submitBtn = document.getElementById('submit-btn');

submitBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    console.log(' button clicked ');

    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';

    getMovies('test');

});

async function getMovies(prompt) {

    try {
        console.log('in the try catch on the client side: ');
        const response = await fetch('/getMovies', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({prompt})
        })
        const data = await response.json();
        console.log('Response data: ', data);
        submitBtn.disabled = false;
        submitBtn.textContent = 'Trigger Backend again!';
    } catch (error) {
        console.log('Error at the clint side getting pdcast data: ', error);
        submitBtn.disabled = false;
        submitBtn.textContent = 'Trigger Backend again!';
    }
}