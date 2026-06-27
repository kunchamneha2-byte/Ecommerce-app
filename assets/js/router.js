import Home from "./views/home.js";
import Products from "./views/products.js";
import Cart from "./views/cart.js";

const routes = {

"/": Home,

"/products": Products,

"/cart": Cart

};

export function router(){

const path =
location.hash.slice(1)
|| "/";

const view =
routes[path]
? routes[path]()
: "<h2>404 Page Not Found</h2>";

document
.getElementById("app")
.innerHTML = view;

}