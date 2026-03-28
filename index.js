const products = [
  {
    id: 1,
    name: 'Adicolor Classics Joggers',
    price: 63.85,
    type: 'Dress',
    description: 'Joggers',
    quantity: 1,
    image: "./assets/products-imgs/dresses-img/product-image-1.jpg",
  },
  {
    id: 2,
    name: 'Nike Sportswear Futura',
    price: 130.00,
    type: 'Bag',
    description: 'Luxury sports bag',
    quantity: 1,
    image: "./assets/products-imgs/bags-img/product-img-bag-1.jpg",
  },
  {
    id: 3,
    name: 'Geometric Print Scarf',
    price: 53.00,
    type: 'Scarf',
    description: 'Colorful scarf',
    quantity: 1,
    image: "./assets/products-imgs/scarfs-img/product-img-scarf-1.jpg",
  },
  {
    id: 4,
    name: 'Yellow Reserved Hoodie',
    price: 364.00,
    type: 'Dress',
    description: 'Warm hoodie',
    quantity: 1,
    image: "./assets/products-imgs/dresses-img/dress-img2.jpg",
  },
  {
    id: 5,
    name: 'Basic Green Dress',
    price: 236.00,
    type: 'Dress',
    description: 'Casual dress',
    quantity: 1,
    image: "./assets/products-imgs/dresses-img/dress-img3.jpg",
  },
  {
    id: 6,
    name: 'Nike Air Zoom Pegasus',
    price: 220.00,
    type: 'Shoes',
    description: 'Running shoes',
    quantity: 1,
    image: "./assets/products-imgs/shoes-img/shoes-img1.jpg",
  },
  {
    id: 7,
    name: 'Nike Repel Miler',
    price: 120.50,
    type: 'Jacket',
    description: 'Sport jacket',
    quantity: 1,
    image: "./assets/products-imgs/dresses-img/dress-img4.jpg",
  },
  {
    id: 8,
    name: 'Classic Sunglasses',
    price: 160.00,
    type: 'Glasses',
    description: 'Stylish sunglasses',
    quantity: 1,
    image: "./assets/products-imgs/glasses-img/glasses-img1.jpg",
  }
];
const productsSecondPart = [
  // --- Wedding & Party ---
  {
    id: 9,
    name: 'Elegant Lace Wedding Veil',
    price: 145.50,
    type: 'Accessories',
    description: 'Hand-crafted lace veil for brides',
    quantity: 1,
    // Imagen de prueba:
    image: "./assets/most-wanted-imgs/wedding-dress-img.jpg",
  },
  {
    id: 10,
    name: 'Rose Gold Party Balloons',
    price: 15.99,
    type: 'Decoration',
    description: 'Pack of 50 metallic helium balloons',
    quantity: 1,
    // Imagen de prueba:
    image: "./assets/most-wanted-imgs/rose-gold-orb-balloons-img.webp",
  },
  
  // --- Toys & Entertainment ---
  {
    id: 11,
    name: 'Vintage Wooden Chess Set',
    price: 85.00,
    type: 'Game',
    description: 'Classic hand-carved wooden chess',
    quantity: 1,
    // Imagen de prueba:
    image: "./assets/most-wanted-imgs/Wooden-Chess-Pieces-img.webp",
  },
  {
    id: 12,
    name: 'Remote Control Drone 4K',
    price: 299.99,
    type: 'Electronics',
    description: 'High-speed drone with HD camera',
    quantity: 1,
    // Imagen de prueba:
    image: "./assets/most-wanted-imgs/remote-control-drone-img.webp",
  },

  // --- Art & Collectibles ---
  {
    id: 13,
    name: 'Abstract Canvas Painting',
    price: 450.00,
    type: 'Art',
    description: 'Original acrylic painting on canvas',
    quantity: 1,
    // Imagen de prueba:
    image: "./assets/most-wanted-imgs/Abstract-Canvas-Painting-img.jpg",
  },
  {
    id: 14,
    name: 'Antique Brass Compass',
    price: 110.00,
    type: 'Collectible',
    description: '19th-century maritime pocket compass',
    quantity: 1,
    // Imagen de prueba:
    image: "./assets/most-wanted-imgs/Antique-Brass-Compass-img.jpg",
  },

  // --- Craft Supplies & Tools ---
  {
    id: 15,
    name: 'Professional Watercolor Set',
    price: 48.25,
    type: 'Supplies',
    description: '24 half-pan vibrant watercolor paints',
    quantity: 1,
    // Imagen de prueba:
    image: "./assets/most-wanted-imgs/professional-watercolor-set-img.jpg",
  },
  {
    id: 16,
    name: 'Heavy Duty Sewing Machine',
    price: 215.00,
    type: 'Tool',
    description: 'Multi-stitch electric sewing machine',
    quantity: 1,
    // Imagen de prueba:
    image: "./assets/most-wanted-imgs/heavy-duty-sewing-machine-img.webp",
  }
];

const getCartProducts = localStorage.getItem("cart-user-products");
const transformCartToObj = JSON.parse(getCartProducts) || [];

let cart = [...transformCartToObj];

const modelingProductsContainer = document.getElementById("products-modeling");
const modelingProductsContainer2 = document.getElementById("products-modeling-2");

const cartModalProducts = document.getElementById("cart-modal");
const cartBtn = document.getElementById("cart-products-btn");

const showProducts = document.getElementById("cart-modal-products");
const buttonRedirection = document.getElementById("redirect-button");
const modalPrice = document.getElementById( "cart-modal-price");
const modalExit = document.getElementById("cart-modal-exit");
   
cartBtn.addEventListener("click", () => {
 cartModalProducts.style.display = cartModalProducts.style.display === "block" ? "none" : "block"
} );

function renderProducts(productsToShowFirst = products){
    modelingProductsContainer.innerHTML = productsToShowFirst.map(
        (product) => `
      <div class="pm-cards">

          <img class="img-product" src="${product.image}" alt="${product.description}">

          <div class="pm-cards-bottom">

            <div class="pm-cards-title">
              <h3>
                ${product.name}
             </h3>
            </div>

            <div class="pm-cards-information">

                <span>
                    ${product.type}
                </span>

                <span class="price">
                    $${product.price}
                </span>

            </div>

            <div class="buy-btn-container">
            <button class="buy-btn" onclick="addToCart(${product.id})">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z"/></svg>
            AGREGAR AL CARRITO
            </button>
            </div>

          </div>
        </div>         
        `,
    ).join("");
}
renderProducts();

function renderProductsSecondPart(productsToShow = productsSecondPart ){
    modelingProductsContainer2.innerHTML = productsToShow.map(
        (product) => `
      <div class="pm-cards">

            <img class="img-product" src="${product.image}" alt="${product.description}">

            <div class="pm-cards-bottom">

            <div class="pm-cards-title">
              <h3>
                ${product.name}
             </h3>
            </div>

            <div class="pm-cards-information">

                <span>
                    ${product.type}
                </span>

                <span class="price">
                    $${product.price}
                </span>

            </div>
            <div class="buy-btn-container">
            <button class="buy-btn" onclick="addToCart(${product.id})">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z"/></svg>
           AGREGAR AL CARRITO
            </button>
            </div>
            </div>
        </div>         
        `,
    ).join("");
}
renderProductsSecondPart();

function addToCart(productId){
  const allProducts = [...products, ...productsSecondPart];
  let product = allProducts.find((product) => product.id === productId)
  const productExists = cart.find((product) => product.id === productId);

   if (!productExists){
    cart.push({...product, quantity: 1})
   } else {
    productExists.quantity +=1;
   }

   localStorage.setItem("cart-user-products", JSON.stringify(cart));

   addProducts();
}

function addProducts() {
   if (cart.length === 0)  {
    showProducts.innerHTML = `<p class="empty-cart">Your cart is empty...</p>`;

    
      modalPrice.innerHTML = `
      <div class="modal-price-both modal-price-border">
      Subtotal: $0.00
      </div>
      <div class="modal-price-both">
      Total: $0.00
      </div>
      `;
      buttonRedirection.innerHTML = `<a href="./cart/index.html" class="redirect-button" class="redirect-button" >CONFIRM PURCHASE</a>`;
   } else {
    showProducts.innerHTML = cart.map(cart => `

      <div class="cart-product">
       
        <div class="cart-product-left" >
        <img src="${cart.image}" alt="${cart.description}" >
        </div>
        
        <div class="cart-product-mid">
        <span>${cart.name}</span>
        <span>$${cart.price}</span>
        </div>

        <div class="cart-product-right">
        <span>${cart.quantity}</span>
        </div>
              
       </div>
      
      `).join("");

      let subtotal = 0

      cart.forEach(product => {
      subtotal += (product.price + product.quantity);

      modalPrice.innerHTML = `
      <div class="modal-price-both modal-price-border">

      Subtotal: $${subtotal.toFixed(2)}
      </div>
      <div class="modal-price-both">
      Total: $${subtotal.toFixed(2)}
      </div>
      `;
      buttonRedirection.innerHTML = `<a href="./cart/index.html" class="redirect-button">CONFIRM PURCHASE</a>`;
      })
   }
}
addProducts();

document.addEventListener("click", (event) => {
  const outOfModal = !cartModalProducts.contains (event.target);
  const outOfModalBtn = !cartBtn.contains (event.target);
  const insideBuyBtn = event.target.closest(".buy-btn");

  if (outOfModal && outOfModalBtn && !insideBuyBtn) {
    cartModalProducts.style.display = "none";
  }
});

const filterProductsSecond = (...type) => {
  const productsToShow = productsSecondPart.filter(product => type.includes(product.type));
  renderProductsSecondPart(productsToShow);
}

const showAllProductsBtn = document.getElementById("allproducts-btn");
const showArtAndCollectiblesBtn = document.getElementById("art-and-collectibles-btn");
const showSuppliesAndToolsBtn = document.getElementById("supplies-and-tools-btn");
const showEntertainmentBtn = document.getElementById("entertainment-btn");

showArtAndCollectiblesBtn.addEventListener('click', () => {
  filterProductsSecond('Art', 'Collectible');
});

showAllProductsBtn.addEventListener('click', () => {
  renderProductsSecondPart(productsSecondPart)
});

showSuppliesAndToolsBtn.addEventListener('click', () => {
  filterProductsSecond('Supplies', 'Tool');
});

showEntertainmentBtn.addEventListener('click', () => {
  filterProductsSecond('Game', 'Electronics');
});

const filterProductsFirst = (...type) => {
const productsToShowFirst = products.filter(product => type.includes(product.type));
renderProducts(productsToShowFirst);
}

const allProductsBtn = document.getElementById("show-products-btn");
const dressesBtn = document.getElementById("show-dresses-btn");
const shoesBtn = document.getElementById("show-shoes-btn");
const bagsBtn = document.getElementById("show-bags-btn");

dressesBtn.addEventListener('click', () => {
  filterProductsFirst('Dress','Jacket', 'Scarf');
});

allProductsBtn.addEventListener('click', () => {
  renderProducts(products);
});

shoesBtn.addEventListener('click', () => {
  filterProductsFirst('Shoes');
});

bagsBtn.addEventListener('click', () => {
  filterProductsFirst('Bag','Glasses');
});