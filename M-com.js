// Product Data
const products=[
    {id: 1, name: "laptop", price: 50000},
    {id: 2, name: "Phone", price: 20000},
    {id: 3, name: "HeadPhones", price: 2000}
];

let cart=JSON.parse(localStorage.getItem("cart")) || [];

const productList=document.getElementById("productList");
const cartList=document.getElementById("cartList");
const totalPrice=document.getElementById("totalPrice");

// Render Products
function renderProducts(){
    productList.innerHTML="";
    products.forEach(product =>{
        const div=document.createElement("div");
        div.classList.add("product");

        div.innerHTML=`
        <h4>${product.name}</h4>
        <p>Price: ₹ ${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productList.appendChild(div);
    });
}

// Add to Cart
function addToCart(id){
    const product=products.find(p=> p.id===id);
    const existingItem=cart.find(item=> item.id===id);

    if (existingItem){
        existingItem.quantity++;
    }else{
        cart.push({...product,quantity:1});
    }
    updateCart();
}

// Remove From Cart
function removeFromCart(id){
    cart=cart.filter(item=> item.id !==id);
    updateCart();
}

// Change Quantity
function changeQuantity(id,amount){
    const item=cart.find(item=>item.id===id);
    if (item){
        item.quantity+=amount;
        if(item.quantity <=0){
            removeFromCart(id);
        }
    }
    updateCart();
}

// Update Cart UI
function updateCart(){
    cartList.innerHTML="";
    let total=0;

    cart.forEach(item=>{
        total+=item.price*item.quantity;

        const div=document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML=`
        <h4>${item.name}</h4>
        <p>₹ ${item.price} x ${item.quantity}</p>
        <button onclick="changeQuantity(${item.id},1)">+</button>
        <button onclick="changeQuantity(${item.id},-1)">-</button>
        <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartList.appendChild(div);
    });
    totalPrice.textContent=total;
    localStorage.setItem("cart",JSON.stringify(cart));
}

// Initial Render
renderProducts();
updateCart();