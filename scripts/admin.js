const form = document.querySelector('form');


const addToCard = (data) => {
    console.log(data)
    const { id, text, img, category, price, button, amount } = data;
    const card = { id: id, text: text, img: img, category: category, price: price, button: "הוספה לסל", amount: amount };
    addCard(card);
    location.href="../pages/cards.html"
}

form.onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target))
    addToCard(data);

}
console.log(JSON.parse(localStorage.getItem('cards')));

