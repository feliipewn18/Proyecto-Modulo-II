const getCartProducts = localStorage.getItem("cart-user-products")

let cart = getCartProducts ? JSON.parse(getCartProducts) : []

const cartProductsContainer = document.getElementById ("products-cart-container")
const subTotalPrice = document.getElementById("subtotal")
const totalPrice = document.getElementById("total")

function renderCartProducts () {

   if (cart.length === 0)    {
    cartProductsContainer.innerHTML = `<p class="empty-cart">Your cart is empty...</p>`;
    calculateDiscount()
    return;
   } 

   cartProductsContainer.innerHTML = cart.map(product => `

    <div class="show-products">

    <img src="${product.image.replace(`./assets`, `../assets`)}" alt="${product.description}"/>

    <div class="products-information">

    <h3>${product.name}</h3>
    <span>${product.type}</span>
    </div>

    <div class="buttons">

    <button onclick="decreaseProductQuantity(${product.id})">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320z"/></svg>
    </button>

    <span>
    ${product.quantity}
    </span>

    <button onclick="increaseProductQuantity(${product.id})">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>
    </button>

    </div>

    <span class="product-price">$${product.price}</span>

    <button class="button-trash" onclick="removeAllProducts(${product.id})">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M232.7 69.9L224 96L128 96C110.3 96 96 110.3 96 128C96 145.7 110.3 160 128 160L512 160C529.7 160 544 145.7 544 128C544 110.3 529.7 96 512 96L416 96L407.3 69.9C402.9 56.8 390.7 48 376.9 48L263.1 48C249.3 48 237.1 56.8 232.7 69.9zM512 208L128 208L149.1 531.1C150.7 556.4 171.7 576 197 576L443 576C468.3 576 489.3 556.4 490.9 531.1L512 208z"/></svg>
    </button>

    </div>
    
    `).join("")
    calculateDiscount();
}

function increaseProductQuantity(productId) {
    const product = cart.find(product => product.id === productId);

    if (product) {
        product.quantity += 1;
        updateCart();
    }
}

function decreaseProductQuantity (productId) {
    const product = cart.find(product => product.id === productId);
    
    if (product) {
        if (product.quantity === 1){
            removeProduct(productId);
        } else {
            product.quantity -= 1;
            updateCart();
        }
    }
}

function removeAllProducts(productId) {
    cart = cart.filter(product => product.id !== productId);
    updateCart()
}

function updateCart() {
    localStorage.setItem("cart-user-products", JSON.stringify(cart));
    renderCartProducts();
}

let discount = 0;

function cuponUse() {
    const discountcupon = document.getElementById("discount-cupon").value;

    if (discountcupon === "hola" ) {
        discount = 30;
        alert("Felicidades! Tu siguiente compra tendrá un descuento de $30!.")
        calculateDiscount(); 
    } else {
        alert("Cupón no valido, prueba otro!.")
        discount = 0;
    }
    calculateDiscount();
}

function calculateDiscount() {
    if (cart.length === 0){
        if (subTotalPrice && totalPrice){
            subTotalPrice.innerHTML = "Subtotal:";
            totalPrice.innerHTML = "Total:";
        }
        return
        
    }
    let subtotal = 0;

    cart.forEach(product => {
        subtotal += (product.price * product.quantity)
    })

    let total = subtotal - discount;

    if (subTotalPrice && totalPrice) {
        subTotalPrice.innerHTML = `Subtotal: $${subtotal.toFixed(2)}`;
        totalPrice.innerHTML = `Total: $${total.toFixed(2)}`;
    }
}
renderCartProducts()