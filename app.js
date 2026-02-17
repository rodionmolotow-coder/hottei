const menu = [
  {
    id: 1,
    name: "Филадельфия классика",
    description: "Лосось, сливочный сыр, огурец",
    price: 490,
  },
  {
    id: 2,
    name: "Калифорния с крабом",
    description: "Краб-микс, авокадо, огурец, тобико",
    price: 430,
  },
  {
    id: 3,
    name: "Запечённый хоттэй",
    description: "Лосось, угорь, сырный соус",
    price: 520,
  },
  {
    id: 4,
    name: "Темпура с креветкой",
    description: "Креветка, сливочный сыр, соус спайси",
    price: 470,
  },
  {
    id: 5,
    name: "Сет Ижевский",
    description: "24 кусочка: филадельфия, калифорния, запечённый",
    price: 1290,
  },
  {
    id: 6,
    name: "Чука ролл",
    description: "Салат чука, ореховый соус, кунжут",
    price: 350,
  },
];

const menuGrid = document.getElementById("menuGrid");
const cartItemsNode = document.getElementById("cartItems");
const cartTotalNode = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

const cart = new Map();

const currency = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

function renderMenu() {
  menuGrid.innerHTML = "";

  menu.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="card__bottom">
        <strong>${currency.format(item.price)}</strong>
        <button class="btn" data-id="${item.id}">В корзину</button>
      </div>
    `;

    menuGrid.appendChild(card);
  });
}

function addToCart(id) {
  const item = menu.find((entry) => entry.id === id);
  if (!item) return;

  const existing = cart.get(id);
  if (existing) {
    existing.count += 1;
  } else {
    cart.set(id, { ...item, count: 1 });
  }

  renderCart();
}

function renderCart() {
  cartItemsNode.innerHTML = "";
  let total = 0;

  if (!cart.size) {
    cartItemsNode.innerHTML = "<li>Корзина пуста — добавьте роллы 🍣</li>";
  }

  cart.forEach((item) => {
    total += item.price * item.count;
    const li = document.createElement("li");
    li.className = "cart__item";
    li.innerHTML = `
      <span>${item.name} × ${item.count}</span>
      <strong>${currency.format(item.price * item.count)}</strong>
    `;
    cartItemsNode.appendChild(li);
  });

  cartTotalNode.textContent = currency.format(total);
}

menuGrid.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const id = Number(target.dataset.id);
  addToCart(id);
});

checkoutBtn.addEventListener("click", () => {
  if (!cart.size) {
    alert("Добавьте хотя бы одну позицию в корзину");
    return;
  }

  alert("Спасибо за заказ в «Хоттэй»! Оператор свяжется с вами в течение 5 минут.");
  cart.clear();
  renderCart();
});

renderMenu();
renderCart();
