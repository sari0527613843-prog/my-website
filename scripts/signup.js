const form = document.querySelector('form');

form.onsubmit = (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target))
    if (usersNow.some(x => x.name == data.name && x.password == data.password)) {
        alert("User is exist, please go to login page");
        location.href = "../pages/login.html"
        return;
    }
    if (/^[a-zA-Z]\w{3,10}[a-zA-Z]$/.test(data.name) || /^[א-ת]{2,} [א-ת]{2,}$/.test(data.name)) {
        if (/^[0-9]{3,16}$/.test(data.password)) {
            addUser(data);
            alert("ההרשמה בוצעה בהצלחה!")
            CheckUser(data.name, data.password);
            kindUser("user");
            location.href = "../pages/galary.html"
        }
        else{
            alert('הסיסמה לא תקינה!')
        }
    }
    else {
        alert('שם משתמש לא תקין נסה שוב!')
    }



}
const CheckUser = (name, password) => {
    for (let x of usersNow) {
        if (x.name == name && x.password == password) {
            localStorage.setItem('Iuser', JSON.stringify(x));
            return true;
        }
    }
    return false;
}