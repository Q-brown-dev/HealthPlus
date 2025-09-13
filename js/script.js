document.getElementById("form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("respond").textContent = "Thanks for getting in touch! we will respond as soon as possible.";
  this.resizeTo();
})



// function addToCart() {

//   document.getElementById("view").classList.add("active")


//   setTimeout(() => {
//     document.getElementById("view").classList.add("fade-Out")
//   }, 5000)
// };




// const btn = document.getElementById("btn").addEventListener("click", () => {
//   document.getElementById(".view").classList.add("active");
//   setTimeout(() => {
//   document.getElementById(".view").classList.add("fade-Out");
// }, 5000);
// });

let cart = [];
let total = 0;

function openCart(name, price, image) {
  // Show the cart
  document.getElementById("cart").classList.add("open")
  
  
}
function addToCart(name, price, image) {
  //  document.getElementById("view").classList.add("active");
  //Add item to cart
  cart.push({ name, price, image });
}
function addToCart(name, price, image) {
  //Show the cart 
  // document.getElementById("cart").classList.add("open");

  //Add item to cart
  cart.push({ name, price, image });
}

function closeCart() {
  document.getElementById("cart").classList.remove("open")
}

function addToCart(name, price, image) {
  // document.getElementById("cart").classList.add("open");

  const cartItemsDiv = document.getElementById("cart-items");

  // Create item wrapper 
  const itemDiv = document.createElement("div");
  itemDiv.classList.add("cart-item");

  // Create item content 
  itemDiv.innerHTML = `
      <img src="${image}" alt="${name}">
      ${name} - $${price}
      <button class="remove-btn">Remove</button>
      `;

  //Append to cart 
  cartItemsDiv.appendChild(itemDiv);

  //Update total
  total += price;
  document.getElementById("total").textContent = `Total: ₦${total}`;

  //Handle remove button 
  itemDiv.querySelector(".remove-btn").addEventListener("click", () => {
    cartItemsDiv.removeChild(itemDiv);
    total -= price;
    document.getElementById("total").textContent = `Total: $${total}`;
  });

  function addToCart(name, price, image) {
    addToCart.addEventListener('click', function (event) {
      event.preventDefault();
    })
  }
}