

let like = document.querySelector('#like i');

like.parentElement.addEventListener('click', (event) => {
    event.preventDefault();
    like.classList.toggle('fa-solid');
    like.classList.toggle('fa-regular');
    console.log(like.style.backgroundColor);
    if (like.style.color === "") {
        like.style.color = "red";
        like.style.height = "30px";
        like.style.width = "30px";
        like.style.borderRadius = "50%";
        like.style.display = "flex";
        like.style.justifyContent = "center";
        like.style.alignItems = "center";
        like.style.backgroundColor = "rgb(249, 204, 204)";
    } else {
        like.style.color = "";
        like.style.backgroundColor = "";
    }

});

const count = document.querySelector('#count');
const priceElement = document.querySelector(".sell-price");
const decrement = document.querySelector('#decrement');
const increment = document.querySelector('#increment');

function decrementLogic(mainPrice, counter, price, qty) {

    if (counter > 1) {
        count.innerText = counter - 1;
    }

    priceElement.innerText = `₹ ${Math.max(mainPrice, Math.floor(price / (qty + 1))).toLocaleString("en-IN")}`;
}

decrement.addEventListener('click', () => {

    let counter = Number(count.innerText);

    let priceString = priceElement.innerText;

    for (let i = 0; i < priceString.length; i++) {
        if (priceString[i] === "₹" || priceString[i] === ",") {
            priceString = priceString.slice(0, i) + priceString.slice(i + 1);
        }
    }


    let price = Number(priceString);


    // console.log(priceString);
    // console.log(price);

    let qty = Number(count.innerText)

    decrementLogic(14999, counter, price, qty);
});


increment.addEventListener('click', () => {
    let counter = Number(count.innerText);

    if (counter < 4) {
        count.innerText = counter + 1;
        let priceString = priceElement.innerText;

        for (let i = 0; i < priceString.length; i++) {
            if (priceString[i] === "₹" || priceString[i] === ",") {
                priceString = priceString.slice(0, i) + priceString.slice(i + 1);
            }
        }


        let price = Number(priceString);


        // console.log(priceString);
        // console.log(price);


        priceElement.innerText = `₹ ${(price * Number(count.innerText)).toLocaleString("en-IN")}`;
    }

});


// button

const cartBtn = document.querySelector('#cart-btn');

cartBtn.addEventListener('click', () => {
    msg.style.display = "block";
    msg.innerHTML = "Add to cart Successfully...";
    count.innerText = 1;

    setTimeout(() => {
        msg.style.display = "none";
    }, 2000)
});