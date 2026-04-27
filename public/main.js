//main.js
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
}  

class CartItem {
  constructor(product) {
    this.product = product;
    this.quantity = 1;
  }

  getTotal() {
    return this.product.price * this.quantity;
  }
}

class ShoppingCart {
  constructor() {
    this.items = [];
  }

  addProduct(name, price) {
    const product = new Product(name, price);

    let existing = this.items.find(i => i.product.name === name);

    if (existing) {
      existing.quantity++;
    } else {
      this.items.push(new CartItem(product));
    }

    this.render();
  }

  changeQuantity(name, delta) {
    let item = this.items.find(i => i.product.name === name);
    if (!item) return;

    item.quantity += delta;

    if (item.quantity <= 0) {
      this.items = this.items.filter(i => i.product.name !== name);
    }

    this.render();
  }

  getTotal() {
    return this.items.reduce((sum, item) => sum + item.getTotal(), 0);
  }

  render() {
    const list = document.getElementById("cart-list");
    const total = document.getElementById("cart-total");

    list.innerHTML = "";

    this.items.forEach(item => {
      const li = document.createElement("li");

      li.innerHTML = `
        ${item.product.name} —
        ${item.product.price} ₸ × ${item.quantity}
        <br>
        <button class="cart-btn plus" onclick="cart.changeQuantity('${item.product.name}', 1)">+</button>
        <button class="cart-btn minus" onclick="cart.changeQuantity('${item.product.name}', -1)">-</button>
      `;

      list.appendChild(li);
    });

    total.textContent = this.getTotal();
  }
}

const cart = new ShoppingCart();

function addToCart(name, price) {
  cart.addProduct(name, price);
}

function buyItems() {
  if (cart.items.length === 0) {
    alert("Корзина пуста.");
    return;
  }

  const sum = cart.getTotal();

  if (confirm(`Подтвердить покупку на сумму ${sum} ₸?`)) {
    alert("Спасибо за покупку!");

    cart.items = [];
    cart.render();

    // Обновляем счётчик
    const cartCount = document.getElementById("cart-count");
    if (cartCount) cartCount.textContent = 0;
  }
}





 

// для tab
window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab");
  if (tab) {
    const radio = document.getElementById(`tab-${tab}`);
    if (radio) radio.checked = true;
  }
});










document.addEventListener("DOMContentLoaded", () => {
  const registerBtn = document.querySelector(".register-btn");
  if (registerBtn) {
    registerBtn.addEventListener("click", () => {
      window.location.href = "registration.html";
    });
  }
});


//превратить nodelist в массив
document.addEventListener("DOMContentLoaded", () => {
  const products = Array.from(document.querySelectorAll(".product"));
  if (products.length === 0) return;

  const STAGGER = 120; // задержка между карточками в мс

  // сначала анимация первых 4х карточек
  products.forEach((p, i) => {
    if (i < 4) {
      setTimeout(() => {
        p.classList.add("visible");
        p.dataset.revealed = "true";
      }, STAGGER * i);
    }
  });

  // создаем отдельный массив для остальных
  const remaining = products.slice(4);
  if (remaining.length === 0) return;
  //часть анимки
  const observerCallback = (entries, obs) => {
    const toReveal = entries
      .filter(en => en.isIntersecting)
      .map(en => en.target)
      .filter(el => !el.dataset.revealed);

    if (toReveal.length === 0) return;

    toReveal.sort((a, b) => products.indexOf(a) - products.indexOf(b));

    // копия первых
    toReveal.forEach((el, idx) => {
      setTimeout(() => {
        el.classList.add("visible");
        el.dataset.revealed = "true";
        // перестаём наблюдать за этим элементом
        obs.unobserve(el);
      }, STAGGER * idx);
    });
  };

  const observer = new IntersectionObserver(observerCallback, {
    root: null,
    rootMargin: "0px",
    threshold: 0.15, 
  });

  // Начинаем наблюдение за оставшимися карточками
  remaining.forEach(el => observer.observe(el));

});



document.addEventListener("DOMContentLoaded", () => {
  const cartToggleBtn = document.getElementById("cart-toggle");
  const cartSide = document.querySelector(".cart-side");
  const cartCount = document.getElementById("cart-count");

  if (!cartToggleBtn || !cartSide || !cartCount) return;

  cartToggleBtn.addEventListener("click", () => {
    cartSide.classList.toggle("active");
  });

  function updateCartCount() {
    const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
  }

  // Переопределяем методы ShoppingCart
  const oldAddProduct = cart.addProduct.bind(cart);
  cart.addProduct = (name, price) => {
    oldAddProduct(name, price);
    updateCartCount();
  };

  const oldChangeQuantity = cart.changeQuantity.bind(cart);
  cart.changeQuantity = (name, delta) => {
    oldChangeQuantity(name, delta);
    updateCartCount();
  };

  updateCartCount(); 
});







 
document.addEventListener("DOMContentLoaded", () => {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const endEl = document.getElementById("countdown-end");
// const targetDate = new Date("November 21, 2025 12:05:00").getTime();
const targetDate = new Date("December 29, 2025 00:00:00").getTime();

  const timer = setInterval(() => {
  const now = new Date().getTime();
  const distance = targetDate - now;

if (distance <= 0) {
  clearInterval(timer);

  daysEl.textContent = "00";
  hoursEl.textContent = "00";
  minutesEl.textContent = "00";
  secondsEl.textContent = "00";

  endEl.textContent = "The sale has ended.";
  endEl.classList.add("countdown-end"); 
  return;
}


const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

if (daysEl && hoursEl && minutesEl && secondsEl) {
  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

  }, 1000);
});










