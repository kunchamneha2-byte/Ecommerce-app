import { router }
from "./router.js";

window.addEventListener(
"load",
router
);

window.addEventListener(
"hashchange",
router
);

document.addEventListener(
"click",
e => {

if(
e.target.classList.contains(
"add-cart"
)
){

const id =
Number(
e.target.dataset.id
);

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

cart.push(id);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert(
"Product Added!"
);

}

});