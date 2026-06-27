import { products }
from "../products.js";

export default function(){

return `

<h2>Products</h2>

<div class="grid">

${products.map(product => `

<div class="card">

<img
src="${product.image}"
alt="${product.name}">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button
class="add-cart"
data-id="${product.id}">
Add To Cart
</button>

</div>

`).join("")}

</div>

`;

}