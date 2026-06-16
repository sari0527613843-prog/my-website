const div = document.querySelector('div');
const btn = document.querySelectorAll('.search');

cardsNow.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.className = "itemDiv";
    const img = document.createElement('img');
    img.className = "img-g";
    img.src = item.img;
    const pc = document.createElement('p');
    pc.className = "pc";
    pc.innerText = item.category;
    const pt = document.createElement('p');
    pt.innerText = item.text;
    const pp = document.createElement('p');
    pp.innerText = item.price;
    const button = document.createElement('button');
    button.innerText = item.button;
    button.onclick = () => {
        addItem(item)
        location.href = "../pages/sal.html"
    }
    itemDiv.append(pc, pt, img, pp, button);
    item.divElement = itemDiv;//לשמור אותו בתור דיו שיהיה מוכר גם בחוץ
    div.append(itemDiv);

});
btn.forEach(itemSearch => {
    itemSearch.onclick = () => {
        cardsNow.forEach(x => {
            if (itemSearch.dataset.search != x.category) {
                x.divElement.style.display = "none"
            }
            else {
                x.divElement.style.display = "flex"
            }
        })
    }
});



