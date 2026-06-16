const button = document.querySelector('button');
const body = document.querySelector('body');
const lasindex = location.href.lastIndexOf('/');
const lasindex2 = location.href.lastIndexOf('.html');

const url = location.href.substring(lasindex + 1, lasindex2)


if (url == "index") {

    setTimeout(() => {
        const img = document.createElement('img');
        img.src = "imag/advertisement.jpg";
        img.style.position = "fixed";
        img.style.width = "800px";
        img.style.height = "400px";
        img.style.borderRadius = "10px"
        img.style.right = "25%"
        body.append(img);
        button.style.display = "flex";
        button.onclick = () => {
            img.remove();
            button.remove();
        }
    }, 3000)


}






