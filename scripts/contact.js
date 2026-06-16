const form = document.querySelector('form');

form.onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target))
}