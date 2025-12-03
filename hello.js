//  HERO CONTENT 
let heroTitle = "LITTLE LEAF CAFE";
let heroSubtitle = "FRESH AND TASTY.";
let heroButton = "Buy Now";
let heroButton1 = "Learn More";
// PRODUCT DATA 
let products = [
  { img: "caf6.jpg", name: "Mango Frappuccino", price: "$3.50" },
  { img: "caf7cc.jpg", name: "Blueberry Frappuccino", price: "$3.50" },
  { img: "caf8c.jpg", name: "Matcha Frappuccino", price: "$3.50" },
  { img: "sb4.jpg", name: "Chocolate Frappuccino", price: "$3.50" },

  { img: "sb5c.png", name: "Iced Americano", price: "$3.00" },
  { img: "caf.png", name: "Iced Latte", price: "$3.50" },
  { img: "caf10.png", name: "Iced Strawberry Refresher", price: "$4.00" },
  { img: "caf9c.png", name: "Iced Coffee", price: "$4.00" },

  { img: "cr-removebg-preview.png", name: "Croissant", price: "$8.99" },
  { img: "ca11.png", name: "Caesar Salad", price: "$5.99" },
  { img: "sn-removebg-preview.png", name: "Sandwich", price: "$4.50" },
  { img: "mf-removebg-preview.png", name: "Muffin", price: "$2.00" }
];

//  REVIEW DATA 
let reviews = [
  { stars: "⭐️⭐️⭐️⭐️⭐️", text: "Amazing quality and fast delivery! Loved it.😍", author: "Jungkook" },
  { stars: "⭐️⭐️⭐️⭐️⭐️", text: "Great place! Food is fresh & delicious.😁", author: "Taehyung" },
  { stars: "⭐️⭐️⭐️⭐️⭐️", text: "Croissant & Sandwich are the BEST.😋", author: "Jimin" }
];

//  FOOTER LINKS 
let footerLinks = {
  quick: ["home", "about", "product", "review", "contact"],
  extra: ["My account", "My order", "My favorite"],
  locations: ["Cambodia", "Japan", "China", "USA", "Laos"],
  contact: ["+123-456-7890", "Email: kookie@example.com", "number china -2578661"]
};

document.body.innerHTML = "";

//  NAVBAR 
document.body.innerHTML += `
<nav class="navbar">
  <div class="logo">
    <img src="starbucks (1).png" alt="logo">
    <span>Little Leaf Cafe</span>
  </div>

  <div class="menu-toggle" id="mobile-menu">☰</div>

  <ul class="nav-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#products">Menu</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#review">Review</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
`;

//  HERO SECTION 
document.body.innerHTML += `
<section class="hero" id="home">
  <div class="hero-overlay">
    <h1>${heroTitle}</h1>
    <p>${heroSubtitle}</p>
    <a href="#products" class="btn">${heroButton}</a>
  </div>
</section>
`;

//  PRODUCTS SECTION 
let productHTML = `<section class="products-section" id="products">
<h2>Our Menu</h2>`;

let count = 0;
products.forEach(item => {
  if (count % 4 === 0) {
    productHTML += `<div class="product-row">`;
  }

  productHTML += `
    <div class="product-card">
      <img src="${item.img}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">${item.price}</p>
      <a class="btn small" href="#home">Buy Now</a>

    </div>
  `;

  count++;
  if (count % 4 === 0) {
    productHTML += `</div>`;
  }
});

if (count % 4 !== 0) {
  productHTML += `</div>`;
}

productHTML += `</section>`;
document.body.innerHTML += productHTML;

// ABOUT 
document.body.innerHTML += `
<section class="about" id="about">
  <h1>About Us</h1>
  <h2>Fresh coffee and delicious food made to brighten your day.<br>
  Come in, relax, and enjoy the taste you'll keep coming back for.</h2>
<a href="#home" class="btn">${heroButton1}</a>
  <div class="about-box">
    <h1>Why Choose Us?</h1>
    <h2>We use only the freshest ingredients and premium coffee beans to make every cup perfect. Our friendly staff makes your visit memorable!</h2>
  </div>
</section>
`;


//  REVIEW 
let reviewHTML = `<section class="review" id="review">
  <h1>Customer Reviews</h1>
  <div class="review-grid">
`;

reviews.forEach(r => {
  reviewHTML += `
  <div class="review-card">
    <p>${r.stars}</p>
    <p>"${r.text}"</p>
    <span>- ${r.author}</span>
  </div>
  `;
});

reviewHTML += `</div></section>`;
document.body.innerHTML += reviewHTML;

//  FOOTER 
let footerHTML = `
<section class="footer" id="contact">
  <div class="box-container">

    <div class="box">
      <h3>quick links</h3>
`;

footerLinks.quick.forEach(link => {
  footerHTML += `<a href="#">${link}</a>`;
});

footerHTML += `
    </div>

    <div class="box">
      <h3>extra links</h3>
`;

footerLinks.extra.forEach(link => {
  footerHTML += `<a href="#">${link}</a>`;
});

footerHTML += `
    </div>

    <div class="box">
      <h3>locations</h3>
`;

footerLinks.locations.forEach(loc => {
  footerHTML += `<a href="#">${loc}</a>`;
});

footerHTML += `
    </div>

    <div class="box">
      <h3>contact info</h3>
`;

footerLinks.contact.forEach(info => {
  footerHTML += `<a href="#">${info}</a>`;
});

footerHTML += `
      <img src="mastercard - Copy.png" alt="payment">
    </div>

  </div>
  <div class="credit">
      credit by <span>© 2025 TobSomphors</span> | All Rights Reserved
  </div>
</section>
`;

document.body.innerHTML += footerHTML;

//  MOBILE MENU 
let menu = document.getElementById("mobile-menu");
let navLinks = document.querySelector(".nav-links");

if (menu && navLinks) {
  menu.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
}
