const form = document.querySelector('form');
const btn=document.querySelector('button');


form.onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target))
}
btn.onclick=()=>{
    alert('הפרטים נשלחו בהצלחה!')
}
