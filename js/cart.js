let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

let div =
document.getElementById(
"cart"
);

function displayCart(){

div.innerHTML="";

let total = 0;

cart.forEach(
(item,index)=>{

if(!item.qty){
item.qty=1;
}

total +=
item.price *
item.qty;

div.innerHTML +=

`

<div class="card">

<h2>
${item.title}
</h2>

<p>

Price:
₹${item.price}

</p>

<div>

<button
onclick=
"decrease(${index})"
>

−

</button>

<span>

 Quantity:
${item.qty}

</span>

<button
onclick=
"increase(${index})"
>

+

</button>

</div>

<p>

Total:
₹${item.price*item.qty}

</p>

<button
onclick=
"removeItem(${index})"
>

Remove

</button>

</div>

`;

}

);

div.innerHTML +=

`

<div class="total">

<h2>

Bill Summary

</h2>

Total Amount:

₹${total}

</div>

`;

localStorage.setItem(
"cart",
JSON.stringify(
cart
)
);

}

function increase(index){

cart[index].qty++;

displayCart();

}

function decrease(index){

if(
cart[index].qty>1
){

cart[index].qty--;

}else{

removeItem(
index
);

}

displayCart();

}

function removeItem(index){

cart.splice(
index,
1
);

displayCart();

}

displayCart();