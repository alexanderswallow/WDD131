let selectElem = document.querySelector('select');
let logo = document.querySelector('img');
let page = document.querySelector('.page');

selectElem.addEventListener('change', changeTheme);

function changeTheme() {
    let current = selectElem.value;

    if (current === 'dark') {
        page.classList.add('dark');
        logo.src = 'images/byui-logo-white.png';
    } else {
        page.classList.remove('dark');
        logo.src = 'images/byui-logo-blue.webp';
    }
}
