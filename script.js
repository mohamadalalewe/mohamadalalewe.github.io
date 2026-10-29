


const nav = document.getElementById('nav-links');

document.body.addEventListener('click',() => {
    if (nav.style.opacity === '0') {
        nav.style.opacity = '1';
        nav.style.pointerEvents ='auto';

    } else {
        nav.style.opacity = '0';
        nav.style.pointerEvents ='none';
    }
});