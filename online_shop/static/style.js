
// ________________________________________________cart ________________________________________________
let carticon = document.querySelector('#cart-icon')
let cart = document.querySelector('.cart')
let closecart = document.querySelector('#close-cart')
// ________________________________________________open cart ________________________________________________
carticon.onclick = () =>{
    cart.classList.add('active')
};
// ________________________________________________close carp ________________________________________________
closecart.onclick = () =>{
    cart.classList.remove('active')
};
// ________________________________________________cart working jc ________________________________________________
if (document.readyState == 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
}else {
 ready();
}
// ________________________________________________making function ________________________________________________
function ready(){
    //remove items from cart
    var removeCartButtons = document.getElementsByClassName('cart-remove')
    console.log(removeCartButtons)
    for (var i = 0; i < removeCartButtons.length; i++){
        var button = removeCartButtons[i]
        button.addEventListener('click', removeCartItem)
    }
}
// ________________________________________________quantity changes ________________________________________________
var quantityinputs = document.getElementsByClassName('cart-quantity');
for (var i = 0; i < quantityinputs.length; i++){
    var input = quantityinputs[i];
    input.addEventListener('change', quantityChanged);
}

// ________________________________________________add to cart ________________________________________________
var addCart = document.getElementsByClassName('add-cart');
for (var i = 0; i < addCart.length; i ++){
    var button = addCart[i];
    button.addEventListener('click', addCartClicked);
// ________________________________________________buy button work ________________________________________________
    document
      .getElementsByClassName('btn-buy')[0]
      document
      .getElementsByClassName('btn-buy')[0]
      .addEventListener('click', buyButtonClicked);

}
// ________________________________________________buy button ________________________________________________
function buyButtonClicked(){
    alert('თქვენი შეკვეთა განთავსებულია')
    var cartContent = document.getElementsByClassName('cart-content')[0]
    while(cartContent.hasChildNodes()) {   
        cartContent.removeChild(cartContent.firstChild);
    }
    updatetotal();
}
// ________________________________________________remove items from cart________________________________________________
function removeCartItem(event){
    var buttonClicked = event.target
    buttonClicked.parentElement.remove()
    updatetotal();
}
// რაოდენობის შეცცვლა
function  quantityChanged(event){
    var input = event.target
    if (isNaN(input.value) || input.value <= 0) {
        input.value = 1
    }
    updatetotal()
}
// ________________________________________________add to cart ________________________________________________
function addCartClicked(event){
    var button = event.target;
    var shopProducts = button.parentElement;
    var title = shopProducts.getElementsByClassName('product-title')[0].innerText;
    var price = shopProducts.getElementsByClassName('price')[0].innerText;
    var productImg = shopProducts.getElementsByClassName('product-img')[0].src;

 
    var ratingHtml = shopProducts.getElementsByClassName('rating')[0].innerHTML;

    addProductToCart(title, price, productImg, ratingHtml);
    updatetotal();
} 


function addProductToCart(title, price, productImg, ratingHtml) {
    var cartShopBox = document.createElement('div');
    cartShopBox.classList.add('cart-box');

    var cartItems = document.getElementsByClassName('cart-content')[0];
    var cartItemsNames = cartItems.getElementsByClassName('cart-product-title');

   
    for (var i = 0; i < cartItemsNames.length; i++) {
        if (cartItemsNames[i].innerText == title) {
            alert('თქვენ უკვე დამატეთ ეს ნივთი');
            return;
        }
    }

    
    var cartBoxContent = `
        <img src="${productImg}" alt="" class="cart-img">
        <div class="detail-box">
            <div class="cart-product-title">${title}</div>
            <div class="cart-price">${price}</div>
            <input type="number" value="1" class="cart-quantity">
            <div class="cart-rating">${ratingHtml}</div> <!-- რეიტინგი კალათაში -->
        </div>
        <i class='bx bxs-trash-alt cart-remove'></i>
    `;

    cartShopBox.innerHTML = cartBoxContent;
    cartItems.append(cartShopBox);

   
    cartShopBox
        .getElementsByClassName('cart-remove')[0]
        .addEventListener('click', removeCartItem);

    cartShopBox
        .getElementsByClassName('cart-quantity')[0]
        .addEventListener('change', quantityChanged);
}
// ________________________________________________კალათის ფასი ________________________________________________
function updatetotal(){
    var cartContent = document.getElementsByClassName('cart-content')[0]
    var cartBoxes = cartContent.getElementsByClassName('cart-box')
    var total = 0;
    for (var i = 0; i < cartBoxes.length; i++){
        var cartBox = cartBoxes[i]
        var priceElement = cartBox.getElementsByClassName('cart-price')[0]
        var quantityElement = cartBox.getElementsByClassName('cart-quantity')[0]
        var price = parseFloat(priceElement.innerText.replace('$',''));
        var quantity = quantityElement.value;
        total = total + (price * quantity);
    }
// __________
        total = Math.round(total * 100) / 100;

        document.getElementsByClassName('total-price')[0].innerText = '$' + total;
}
// _____________________________________________________პროდუქტის გვერდი__________________________________________________________________
function openModal(title, price, imgSrc, desc) {
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-price").innerText = price;
  document.getElementById("modal-img").src = imgSrc;
  document.getElementById("modal-desc").innerText = desc;
  document.getElementById("productModal").style.display = "flex";
}
function closeModal() {
  document.getElementById("productModal").style.display = "none";
}

// _____________________________________________________შეფასების (rating) ღილაკი__________________________________________________________________
function rateProduct() {
    const btn = document.querySelector(".rate-btn");

    if(btn.dataset.rated === "true") return;

    btn.style.backgroundColor = "green";
    btn.style.color = "white";

    btn.innerText = "შეფასებულია ✅";

    btn.dataset.rated = "true";
}

function closeModal() {
    const btn = document.querySelector(".rate-btn");

    btn.style.backgroundColor = ""; 
    btn.style.color = "";
    btn.innerText = "შეაფასე";
    btn.dataset.rated = "false";

    document.getElementById("productModal").style.display = "none";
}
// ___________________________________________________________SEARCH____________________________________________________________
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('keyup', function() {
    let filter = searchInput.value.toLowerCase();
    let products = document.getElementsByClassName('products-box');

    for (let i = 0; i < products.length; i++) {
        let title = products[i].getElementsByClassName('product-title')[0].innerText.toLowerCase();
        if (title.includes(filter)) {
            products[i].style.display = ""; 
        } else {
            products[i].style.display = "none"; 
        }
    }
});
// _______________________________________________________პროდუქტების ფილტრი________________________________________________________________
const categoryFilters = document.querySelectorAll('.filter-category');
const subcategoryFilters = document.querySelectorAll('.filter-subcategory');
const brandFilters = document.querySelectorAll('.filter-brand');
const priceFilters = document.querySelectorAll('.filter-price');
const ratingFilters = document.querySelectorAll('.filter-rating');

const allFilters = [categoryFilters, subcategoryFilters, brandFilters, priceFilters, ratingFilters];

allFilters.forEach(group => {
    group.forEach(checkbox => {
        checkbox.addEventListener('change', filterProducts);
    });
});

function filterProducts() {
    const products = document.getElementsByClassName('products-box');

    for (let i = 0; i < products.length; i++) {
        let show = true;
        const product = products[i];

        const categories = Array.from(categoryFilters).filter(f => f.checked).map(f => f.value);
        if (categories.length > 0 && !categories.includes(product.dataset.category)) {
            show = false;
        }

        // Subcategory
        const subcategories = Array.from(subcategoryFilters).filter(f => f.checked).map(f => f.value);
        if (subcategories.length > 0 && !subcategories.includes(product.dataset.subcategory)) {
            show = false;
        }

        // Brand
        const brands = Array.from(brandFilters).filter(f => f.checked).map(f => f.value);
        if (brands.length > 0 && !brands.includes(product.dataset.brand)) {
            show = false;
        }

        // Price
        const prices = Array.from(priceFilters).filter(f => f.checked).map(f => f.value);
        if (prices.length > 0) {
            const price = parseFloat(product.dataset.price);
            let priceMatch = false;
            prices.forEach(range => {
                if (range === '0-50' && price <= 50) priceMatch = true;
                if (range === '51-100' && price >= 51 && price <= 100) priceMatch = true;
                if (range === '101-200' && price >= 101 && price <= 200) priceMatch = true;
                if (range === '201+' && price >= 201) priceMatch = true;
            });
            if (!priceMatch) show = false;
        }

        // Rating
        const ratings = Array.from(ratingFilters).filter(f => f.checked).map(f => f.value);
        if (ratings.length > 0 && !ratings.includes(product.dataset.rating)) {
            show = false;
        }

        // Final display
        product.style.display = show ? "" : "none";
    }
}
// ____________________________________________________________api___________________________________________________________

  fetch('/api/products/')
  .then(res => res.json())
  .then(data => {
      const container = document.getElementById('products-container');
      data.forEach(p => {
          container.innerHTML += `
          <div class="product">
              <img src="${p.image}" alt="${p.title}">
              <h2>${p.title}</h2>
              <p>$${p.price}</p>
          </div>
          `;
      });
  });


// _______________________________________________________________________________________________________________________