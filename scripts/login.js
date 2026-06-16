const form = document.querySelector('form')


form.onsubmit = (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.target))
    if (Admin.password == data.password && Admin.name == data.name) {
        alert(`Hello to Admin`)
        CheckUser(data.name, data.password);
        kindUser("manager");
        location.href = "../pages/admin.html";

    }
    else
        if (usersNow.some(x => x.name == data.name && x.password == data.password)) {
            alert(`Hello to ${data.name}`);
            CheckUser(data.name, data.password);
            kindUser("user");
            location.href = "../pages/galary.html";
        }
        else {
            alert("Hoops, go to signup page");
            location.href = "../pages/signup.html"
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
//form.reset();
