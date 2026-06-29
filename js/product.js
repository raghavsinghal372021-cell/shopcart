const id =

new URLSearchParams(

window.location.search

)

.get(
"id"
);

fetch(

`https://dummyjson.com/products/${id}`

)

.then(
res=>
res.json()
)

.then(
product=>{

document
.getElementById(
"product"
)

.innerHTML =

`

<div
class="card">

<img
src=
"${product.thumbnail}"

>

<h1>

${product.title}

</h1>

<p>

${product.description}

</p>

<h2>

₹${product.price}

</h2>

<button

onclick=

"addCart(
${product.id},
'${product.title}',
${product.price}
)"

>

Add To Cart

</button>

</div>

`;

});

function addCart(
id,
title,
price
){

let cart =

JSON.parse(

localStorage.getItem(
"cart")

)

||

[];

cart.push({

id,
title,
price

});

localStorage.setItem(

"cart",

JSON.stringify(
cart)

);

alert(
"Added"
);

}