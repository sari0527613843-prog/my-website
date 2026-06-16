const Check = () => {
    if (!localStorage.getItem('users'))
        localStorage.setItem('users', JSON.stringify(Users));
    if (!localStorage.getItem('items'))
        localStorage.setItem('items', JSON.stringify(shop));
    if (!localStorage.getItem('cards'))
        localStorage.setItem('cards', JSON.stringify(cards));
}
Check();

const kindUser = (kuser) => {
    localStorage.setItem('kindUser', JSON.stringify(kuser));
}
const getKindUser = () => {
    return JSON.parse(localStorage.getItem('kindUser'));
}
const usersNow = JSON.parse(localStorage.getItem('users'));
const addUser = (user) => {
    usersNow.push(user);
    localStorage.setItem('users', JSON.stringify(usersNow));
}

const itemsNow = JSON.parse(localStorage.getItem('items'));
const addItem = (item) => {
    const user = JSON.parse(localStorage.getItem('Iuser'));
    const isExists = itemsNow.some(existingItem => existingItem.id === item.id && existingItem.owner === user.name);
    if (!isExists) {
        const newItem = { ...item, owner: user.name };
        itemsNow.push(newItem);
        localStorage.setItem('items', JSON.stringify(itemsNow));
    } else {
        alert("קיים כבר!")
    }
}

const removeItem = (id) => {
    const user = JSON.parse(localStorage.getItem('Iuser'));
    const getItem1 = JSON.parse(localStorage.getItem('items'));
    const newItem = getItem1.filter(x => x.id != id && x.owner == user.name);
    localStorage.setItem('items', JSON.stringify(newItem));
}
const removeSal = (item) => {
    localStorage.setItem('items', JSON.stringify([]));
}
const cardsNow = JSON.parse(localStorage.getItem('cards')) || [];
const addCard = (item) => {
    cardsNow.push(item);
    localStorage.setItem('cards', JSON.stringify(cardsNow));

}



