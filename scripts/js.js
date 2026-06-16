const header = document.createElement('header');
const nav = document.createElement('nav');
const body = document.querySelector('body');
const img = document.createElement('img')


const lasindex = location.href.lastIndexOf('/');
const lasindex2 = location.href.lastIndexOf('.html');
const url = location.href.substring(lasindex + 1, lasindex2)
body.prepend(header);
nav.className = "nav";

const HeaderTo = Header.filter(x => x.for.some(x2 => x2 == getKindUser()))
HeaderTo.forEach(item => {
    const a = document.createElement('a');
    a.href = item.link;
    a.innerText = item.text;
    a.className = "link_contain"
    nav.append(a);

});

header.append(nav);
img.src = "../imag/logo.jpg";
img.alt = "logo";
img.className = "logo";
header.append(img);















