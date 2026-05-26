const slider = document.querySelector('.slider__input');
const image = document.querySelector('.slider__image');

const changeSize = _.debounce(function () {
    const size = slider.value * 3;
    image.style.width = size + 'px';
}, 100);

slider.addEventListener('input', changeSize);


const box = document.getElementById('box');

const moveBox = _.debounce(function (event) {
    box.style.left = event.pageX + 'px';
    box.style.top = event.pageY + 'px';
}, 100);

document.addEventListener('mousemove', moveBox);
