const wrapper = document.querySelector(".sliderWrapper");
const menuItems = document.querySelectorAll(".menuItem");
const products = [
  {
    id: 1,
    title: "Evoworks Evo80",
    price: 9300.00,
    colors: [
      {
        code: "black",
        img: "./img/keyboard.png",
      },
      {
        code: "white",
        img: "./img/keyboard2.png",
      },
    ],
  },
  {
    id: 2,
    title: "MK x WLMOUSE Beast X Pro Wireless",
    price: 8500.00,
    colors: [
      {
        code: "black",
        img: "./img/mice.png",
      },
      {
        code: "orange",
        img: "./img/mice2.png",
      },
    ],
  },
  {
    id: 3,
    title: "HYPER X Cloud Jet",
    price: 4500,
    colors: [
      {
        code: "black",
        img: "./img/headphone.png",
      },
      {
        code: "blue ",
        img: "./img/headphone2.png",
      },
    ],
  },
  {
    id: 4,
    title: "HyperX QuadCast S",
    price: 7500,
    colors: [
      {
        code: "black",
        img: "./img/m.png",
      },
      {
        code: "white",
        img: "./img/m2.png",
      },
    ],
  },
];

let choosenProduct = products[0];

const currentProductImg = document.querySelector(".productImg");
const currentProductTitle = document.querySelector(".productTitle");
const currentProductPrice = document.querySelector(".productPrice");
const currentProductColors = document.querySelectorAll(".color");
const currentProductSizes = document.querySelectorAll(".size");

// User Session Management
// User Session Management
class UserSession {
  constructor() {
    this.currentUser = this.getCurrentUser();
    this.initializeAccountDisplay();
  }

  // Get current user from localStorage or set default
  getCurrentUser() {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      return JSON.parse(storedUser);
    }
    // Default guest user
    return {
      name: "Guest User",
      email: "guest@bortechs.com",
      isLoggedIn: false
    };
  }

  // Set current user and update display
  setCurrentUser(userData) {
    this.currentUser = userData;
    localStorage.setItem('currentUser', JSON.stringify(userData));
    this.updateAccountDisplay();
  }

  // Update account name in the UI
  updateAccountDisplay() {
    const accountElement = document.querySelector(".account");
    if (accountElement && this.currentUser) {
      const displayName = this.currentUser.name.split(' ')[0];
      accountElement.textContent = displayName;
    }
  }

  // Initialize account display on page load
  initializeAccountDisplay() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.updateAccountDisplay();
      });
    } else {
      this.updateAccountDisplay();
    }
  }

  // Login function
  login(userData) {
    userData.isLoggedIn = true;
    this.setCurrentUser(userData);
  }

  // Logout function
  logout() {
    localStorage.removeItem('currentUser');
    this.currentUser = {
      name: "Guest User",
      email: "",
      isLoggedIn: false
    };
    this.updateAccountDisplay();
  }

  // Check if user is logged in
  isLoggedIn() {
    return this.currentUser && this.currentUser.isLoggedIn;
  }
}

// Initialize user session
const userSession = new UserSession();

// Demo function to simulate different users logging in
function simulateLogin() {
  const demoUsers = [
    { name: "John Doe", email: "john@example.com" },
    { name: "Sarah Wilson", email: "sarah@example.com" },
    { name: "Mike Chen", email: "mike@example.com" },
    { name: "Anna Garcia", email: "anna@example.com" }
  ];
  
  const randomUser = demoUsers[Math.floor(Math.random() * demoUsers.length)];
  userSession.login(randomUser);
  alert(`Welcome ${randomUser.name}! Account name updated.`);
}

// Add this function to your login page/process
function handleUserLogin(userName, userEmail) {
  const userData = {
    name: userName,
    email: userEmail
  };
  userSession.login(userData);
}

menuItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    //change the current slide
    wrapper.style.transform = `translateX(${-100 * index}vw)`;
    //change the choosen product
    choosenProduct = products[index];
    //change texts
    currentProductTitle.textContent = choosenProduct.title;
    currentProductPrice.textContent = "₱" + choosenProduct.price;
    currentProductImg.src = choosenProduct.colors[0].img;
    //assing new colors
    currentProductColors.forEach((color, index) => {
      color.style.backgroundColor = choosenProduct.colors[index].code;
    });
  });
});

currentProductColors.forEach((color, index) => {
  color.addEventListener("click", () => {
    currentProductImg.src = choosenProduct.colors[index].img;
  });
});

currentProductSizes.forEach((size, index) => {
  size.addEventListener("click", () => {
    currentProductSizes.forEach((size) => {
      size.style.backgroundColor = "white";
      size.style.color = "black";
    });
    size.style.backgroundColor = "black";
    size.style.color = "white";
  });
});

const productButton = document.querySelector(".productButton");
const payment = document.querySelector(".payment");
const close = document.querySelector(".close");
const payButton = document.querySelector(".payButton");
const successCard = document.querySelector(".successCard");
const successButton = document.querySelector(".successButton");

productButton.addEventListener("click", () => {
  payment.style.display = "flex";
});

close.addEventListener("click", () => {
  payment.style.display = "none";
});

payButton.addEventListener("click", () => {
  payment.style.display = "none";
  successCard.style.display = "flex";
});

successButton.addEventListener("click", () => {
  successCard.style.display = "none";
});

// Account Dropdown Functionality
const accountWrapper = document.querySelector(".accountWrapper");
const accountDropdown = document.querySelector(".accountDropdown");
const account = document.querySelector(".account");

// Toggle dropdown on click
account.addEventListener("click", (e) => {
  e.stopPropagation();
  accountDropdown.classList.toggle("show");
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!accountWrapper.contains(e.target)) {
    accountDropdown.classList.remove("show");
  }
});

// Handle dropdown item clicks
const dropdownItems = document.querySelectorAll(".dropdownItem");

dropdownItems.forEach(item => {
  item.addEventListener("click", (e) => {
    e.stopPropagation();
    const itemId = item.getAttribute("id");
    
    switch(itemId) {
      case "accountSettings":
        if (userSession.isLoggedIn()) {
          alert(`Opening Account Settings for ${userSession.currentUser.name}...`);
          // window.location.href = "account-settings.html";
        } else {
          alert("Please log in to access account settings.");
          // window.location.href = "login.html";
        }
        break;
      case "orderHistory":
        if (userSession.isLoggedIn()) {
          alert(`Loading Order History for ${userSession.currentUser.name}...`);
          // window.location.href = "order-history.html";
        } else {
          alert("Please log in to view order history.");
          // window.location.href = "login.html";
        }
        break;
      case "wishlist":
        if (userSession.isLoggedIn()) {
          alert(`Opening Wishlist for ${userSession.currentUser.name}...`);
          // window.location.href = "wishlist.html";
        } else {
          alert("Please log in to access wishlist.");
          // window.location.href = "login.html";
        }
        break;
      case "logout":
        if (userSession.isLoggedIn()) {
          if(confirm(`Are you sure you want to logout, ${userSession.currentUser.name}?`)) {
            userSession.logout();
            alert("Successfully logged out!");
            window.location.href = "index.html"; // or login.html
          }
        } else {
          alert("You are not currently logged in.");
        }
        break;
    }
    
    // Close dropdown after selection
    accountDropdown.classList.remove("show");
  });
});

// Prevent dropdown from closing when clicking inside it
accountDropdown.addEventListener("click", (e) => {
  e.stopPropagation();
});

// Demo: Remove the demo button and simulate login since you have actual login system
// Export functions for use with login system
window.BortechsAuth = {
  login: (userData) => userSession.login(userData),
  logout: () => userSession.logout(),
  getCurrentUser: () => userSession.currentUser,
  isLoggedIn: () => userSession.isLoggedIn()
};

// ==========================================
// SHOPPING CART LOGIC
// ==========================================

// State
let cart = [];

// DOM Elements
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.querySelector(".cartModal");
const closeCartBtn = document.querySelector(".closeCart");
const addCartBtn = document.querySelector(".addCartBtn");
const cartItemsContainer = document.querySelector(".cartItems");
const totalElement = document.querySelector(".totalPrice");
const cartBadge = document.querySelector(".cartBadge");
const checkoutBtn = document.querySelector(".checkoutBtn");

// 1. Toggle Cart Modal
cartBtn.addEventListener("click", () => {
    cartModal.classList.add("active");
});

closeCartBtn.addEventListener("click", () => {
    cartModal.classList.remove("active");
});

// 2. Add to Cart Functionality
addCartBtn.addEventListener("click", () => {
    // Get current product details
    // Note: choosenProduct is already defined in your existing code
    // We also need to grab the CURRENTLY displayed image in case color changed
    const currentImgSrc = document.querySelector(".productImg").src;
    
    const productToAdd = {
        id: choosenProduct.id,
        title: choosenProduct.title,
        price: choosenProduct.price,
        img: currentImgSrc, // Use the currently displayed image (specific color)
        quantity: 1
    };

    // Check if item already exists in cart
    const existingItem = cart.find(item => item.id === productToAdd.id && item.img === productToAdd.img);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(productToAdd);
    }

    renderCart();
    cartModal.classList.add("active"); // Open cart to show user
});

// 3. Render Cart UI
function renderCart() {
    cartItemsContainer.innerHTML = "";
    let totalPrice = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="emptyCartMsg">Your cart is empty.</div>';
    } else {
        cart.forEach((item, index) => {
            totalPrice += item.price * item.quantity;
            totalItems += item.quantity;

            const cartItem = document.createElement("div");
            cartItem.classList.add("cartItem");
            
            cartItem.innerHTML = `
                <img src="${item.img}" alt="" class="cartItemImg">
                <div class="cartItemDetails">
                    <span class="cartItemTitle">${item.title}</span>
                    <span class="cartItemPrice">₱${item.price.toLocaleString()}</span>
                    <div class="cartItemQuantity">
                        <button class="qtyBtn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qtyBtn" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <div class="removeBtn" onclick="removeFromCart(${index})">
                    <i class="fa-solid fa-trash"></i> X
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }

    // Update Totals
    totalElement.textContent = "₱" + totalPrice.toLocaleString();
    cartBadge.textContent = totalItems;
}

// 4. Update Quantity (Global functions needed for inline HTML onclicks)
window.updateQuantity = function(index, change) {
    if (cart[index].quantity + change > 0) {
        cart[index].quantity += change;
    } else {
        // Optional: Remove if quantity goes to 0
        // cart.splice(index, 1);
    }
    renderCart();
};

// 5. Remove Item
window.removeFromCart = function(index) {
    cart.splice(index, 1);
    renderCart();
};

// 6. Checkout Logic
checkoutBtn.addEventListener("click", () => {
    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    // Close cart
    cartModal.classList.remove("active");
    // Open the existing Payment Modal (defined in your original code)
    document.querySelector(".payment").style.display = "flex";
});

// Update the existing "Buy Now" button to simply open payment (as it did before)
// But using the class selector since we might have changed HTML
document.querySelector("#buyNowBtn").addEventListener("click", () => {
    document.querySelector(".payment").style.display = "flex";
});