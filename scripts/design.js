const div = document.querySelector('.overlay');
const btn = document.querySelectorAll('button');
const button = document.querySelector('.save');


const loggedInUser = localStorage.getItem('Iuser');
if (loggedInUser) {
    const myUser = JSON.parse(loggedInUser);
    const savedColor = localStorage.getItem('lastColor');
    if (savedColor) {
        div.style.backgroundColor = savedColor;
    }
    btn.forEach(item => {
        item.style.backgroundColor = item.dataset.color;
        item.style.borderColor = item.dataset.color;;
        item.onclick = () => {
            div.style.backgroundColor = item.dataset.color;
            save(item.dataset.color);
        }
    });
    const save = (colorSave) => {
        button.onclick = () => {
            const dataToSave = { [myUser.name]: colorSave };
            localStorage.setItem('lastColor', JSON.stringify(dataToSave));
            console.log("נשמר בהצלחה:", dataToSave);
        }
    }
    console.log("משתמש מחובר:", myUser.name);
}
document.addEventListener('DOMContentLoaded', () => {
    const loggedInUser = JSON.parse(localStorage.getItem('Iuser'));
    const saveWall = JSON.parse(localStorage.getItem('lastColor'));
    if (loggedInUser) {
        div.style.backgroundColor = saveWall[loggedInUser.name];
    }
})
















