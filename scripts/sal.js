const btnToRemove = document.querySelector('button')
const sal = document.querySelector('.sal');
const loggedInUser = localStorage.getItem('Iuser');

if (loggedInUser) {
    const myUser = JSON.parse(loggedInUser);
    const allItems = JSON.parse(localStorage.getItem('items')) || [];
    const show = allItems.filter(item => item.owner === myUser.name);
    show.forEach(element => {
        const itemDivSal = document.createElement('div');
        itemDivSal.className = "itemDivSal";
        const img = document.createElement('img');
        img.src = element.img;
        const pt = document.createElement('p');
        pt.innerText = element.text;
        pt.className = "text";
        const pp = document.createElement('p');
        pp.innerText = `המחיר הוא :${element.price}`;
        pp.className = "price"
        const pa = document.createElement('p');
        pa.innerText = `הכמות היא ${element.amount}`
        pa.className = "amount";
        const btn = document.createElement('button');
        btn.innerText = "הסר"
        btn.className = "buttonToRemove"
        itemDivSal.append(img, pt, pp, pa, btn);
        sal.append(itemDivSal);
        btn.onclick = () => {
            itemDivSal.remove();
            removeItem(element.id);
        }
    });

    btnToRemove.onclick = () => {
        sal.remove();
        removeSal(sal);
    }
    const addImg = () => {
        const chat = document.createElement('img');
        chat.src="../imag/message.png";
        chat.className="chat";
        chat.style.position="fixed"
        chat.style.width="70px"
        chat.style.bottom="10px"
        chat.style.right="12px"
        body.append(chat);
    }
    addImg();
    

}

