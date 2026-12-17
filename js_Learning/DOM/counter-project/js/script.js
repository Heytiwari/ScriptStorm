let like = document.querySelector('#like');

like.addEventListener('click', function(event) {
    event.preventDefault();
    like.classList.toggle('active');

    let icon = like.querySelector('i');

    if (like.classList.contains('active')) {
        icon.classList.replace('fa-regular', 'fa-solid');
    } else {
        icon.classList.replace('fa-solid', 'fa-regular');
    }
});


const count = document.querySelector('#count');
const decrement = document.querySelector('#decrement');
const increment = document.querySelector('#increment');

decrement.addEventListener('click', () => {
    let counter = Number(count.innerText);

    if (counter > 1) {
        count.innerText = counter - 1;
    }

    document.getElementById('count').value = "";
});

increment.addEventListener('click', () => {
    let counter = Number(count.innerText);

    if (counter < 50) {
        count.innerText = counter + 1;
    }
});


// button

const cartBtn = document.querySelector('#cart-btn');

cartBtn.addEventListener('click', () => {
    msg.innerHTML = "Add to cart Successfully...";
     count.innerText = 1;
});