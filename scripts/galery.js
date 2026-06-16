const div = document.querySelector('div');

galery.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.className="itemDiv"
    const img = document.createElement('img');
    img.className="img-g"
    img.src = item.img;
    const p1 = document.createElement('p');
    p1.innerText = item.text;
    const a = document.createElement('a');
    a.innerText = item.s;
    a.href="../pages/contact.html"
    itemDiv.append(p1, img, a);
    div.append(itemDiv);
});
