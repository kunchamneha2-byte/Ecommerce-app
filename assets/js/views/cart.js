import { products }
from "../products.js";

export default function(){

const cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

const items =
products.filter(product =>
cart.includes(product.id)
);

if(items.length===0){

return `
<h2>Cart</h2>
<p>No Products Added</p>
`;

}

return `

<h2>Cart</h2>

<div class="grid">

${items.map(item => `

<div class="card">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

</div>

`).join("")}

</div>

`;

}