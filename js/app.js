const productsDiv =
document.getElementById(
"products"
);

fetch(
"https://dummyjson.com/products?limit=194"
)

.then(
res=>
res.json()
)

.then(
data=>{

data.products.forEach(
product=>{

productsDiv.innerHTML
+=

`

<div
class="card">

<img
src="${product.thumbnail}">

<h3>

${product.title}

</h3>

<p>

₹${product.price}

</p>

<button
onclick=
"goProduct(
${product.id}
)"

>

View

</button>

<button
onclick=
"addCart(
${product.id},
'${product.title}',
${product.price}
)"

>

Add

</button>

</div>

`;

}

);

}

);

function goProduct(
id
){

location.href=

`product.html?id=${id}`;

}

function addCart(
id,
title,
price
){

let cart =

JSON.parse(

localStorage.getItem(
"cart"
)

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
cart
)

);

alert(
"Added"
);

}