const fallbackMenu = [
  {
    id: "portuguesa",
    name: "Pizza Portuguesa",
    category: "tradicional",
    description: "Presunto, ovos, cebola, azeitona e pimentão com bastante mussarela.",
    price: 49.9,
  },
  {
    id: "frango-catupiry",
    name: "Frango com Catupiry",
    category: "especial",
    description: "Frango desfiado temperado, Catupiry cremoso e orégano da casa.",
    price: 54.9,
  },
  {
    id: "calabresa",
    name: "Calabresa Especial",
    category: "tradicional",
    description: "Calabresa fatiada, cebola, mussarela e toque de pimenta biquinho.",
    price: 47.9,
  },
  {
    id: "quatro-queijos",
    name: "Quatro Queijos",
    category: "especial",
    description: "Mussarela, parmesão, gorgonzola e Catupiry em massa artesanal.",
    price: 58.9,
  },
  {
    id: "marguerita",
    name: "Marguerita da Pedra",
    category: "tradicional",
    description: "Tomate fresco, mussarela, manjericão e molho artesanal.",
    price: 45.9,
  },
  {
    id: "chocolate",
    name: "Chocolate com Morango",
    category: "doce",
    description: "Chocolate cremoso, morangos frescos e finalização com leite em pó.",
    price: 51.9,
  },
];

const statuses = [
  { id: "received", label: "Recebido" },
  { id: "preparing", label: "Em preparo" },
  { id: "delivery", label: "Saiu para entrega" },
  { id: "done", label: "Entregue" },
];

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const state = {
  currentView: new URLSearchParams(window.location.search).get("view") || "home",
  category: "todas",
  menu: fallbackMenu,
  apiOnline: false,
  cart: load("pizza-cart", []),
  customer: load("pizza-customer", null),
  orders: load("pizza-orders", []),
  activeOrderId: localStorage.getItem("pizza-active-order"),
};

function setupDemoFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("demo") !== "1") {
    return;
  }

  state.customer = {
    name: "Ana Souza",
    phone: "(11) 99999-9999",
    address: "Rua das Oliveiras, 120",
  };
  state.cart = [
    { ...state.menu[1], quantity: 1 },
    { ...state.menu[2], quantity: 1 },
  ];
  const demoOrder = {
    id: "#10245",
    createdAt: new Date().toISOString(),
    status: "preparing",
    eta: 35,
    items: structuredClone(state.cart),
    total: cartTotal(),
    customer: { ...state.customer, notes: "Sem cebola e entregar na portaria." },
    payment: { method: "Pix", changeFor: "" },
  };
  state.orders = [demoOrder];
  state.activeOrderId = demoOrder.id;
}

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save() {
  localStorage.setItem("pizza-cart", JSON.stringify(state.cart));
  localStorage.setItem("pizza-customer", JSON.stringify(state.customer));
  localStorage.setItem("pizza-orders", JSON.stringify(state.orders));
  if (state.activeOrderId) {
    localStorage.setItem("pizza-active-order", state.activeOrderId);
  }
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    throw new Error("Falha na API");
  }

  return response.json();
}

async function syncFromApi() {
  try {
    const [menuResponse, orderResponse] = await Promise.all([api("/api/menu"), api("/api/orders")]);
    state.menu = menuResponse.menu;
    state.orders = orderResponse.orders;
    state.apiOnline = true;
    save();
  } catch {
    state.apiOnline = false;
  }
}

function formatMoney(value) {
  return money.format(value);
}

function cartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function deliveryFee() {
  return state.cart.length > 0 ? 7.9 : 0;
}

function cartTotal() {
  return cartSubtotal() + deliveryFee();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function setView(viewName) {
  state.currentView = viewName;
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelector(`#${viewName}View`)?.classList.add("active");
  document.querySelectorAll(".nav-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewName);
  });

  if (viewName === "checkout") {
    fillCheckout();
  }

  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderMenu() {
  const grid = document.querySelector("#menuGrid");
  const items = state.category === "todas" ? state.menu : state.menu.filter((item) => item.category === state.category);

  grid.innerHTML = items
    .map(
      (item) => `
        <article class="menu-card">
          <div class="pizza-art" aria-hidden="true"></div>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <div class="price-row">
            <strong>${formatMoney(item.price)}</strong>
            <button class="primary-button" type="button" data-add="${item.id}">Adicionar</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderCart() {
  const list = document.querySelector("#cartList");
  const subtotal = cartSubtotal();
  const delivery = deliveryFee();
  const total = cartTotal();

  document.querySelector("#cartCount").textContent = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#subtotalValue").textContent = formatMoney(subtotal);
  document.querySelector("#deliveryValue").textContent = formatMoney(delivery);
  document.querySelector("#totalValue").textContent = formatMoney(total);
  document.querySelector("#checkoutTotal").textContent = formatMoney(total);

  if (state.cart.length === 0) {
    list.innerHTML = `<div class="empty-state">Seu carrinho está vazio. Escolha uma pizza no cardápio.</div>`;
    return;
  }

  list.innerHTML = state.cart
    .map(
      (item) => `
        <article class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <small>${formatMoney(item.price)} cada</small>
          </div>
          <div class="quantity-actions">
            <button class="icon-button" type="button" data-decrease="${item.id}" aria-label="Diminuir">-</button>
            <strong>${item.quantity}</strong>
            <button class="icon-button" type="button" data-increase="${item.id}" aria-label="Aumentar">+</button>
          </div>
          <strong>${formatMoney(item.price * item.quantity)}</strong>
        </article>
      `,
    )
    .join("");
}

function renderTrack() {
  const panel = document.querySelector("#trackPanel");
  const order = state.orders.find((item) => item.id === state.activeOrderId) ?? state.orders.at(-1);

  if (!order) {
    panel.innerHTML = `<div class="empty-state">Nenhum pedido encontrado. Faça um pedido para acompanhar o status.</div>`;
    return;
  }

  const activeIndex = statuses.findIndex((status) => status.id === order.status);
  panel.innerHTML = `
    <span class="eyebrow">Pedido ${order.id}</span>
    <h3>${order.customer.name}</h3>
    <p>Previsão de entrega: ${order.eta} minutos. Pagamento: ${order.payment.method}.</p>
    <div class="track-steps">
      ${statuses
        .map(
          (status, index) => `
            <div class="track-step ${index <= activeIndex ? "done" : ""}">
              <strong>${status.label}</strong>
              <p>${index <= activeIndex ? "Concluído ou em andamento" : "Próxima etapa"}</p>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderAdmin() {
  const board = document.querySelector("#kanbanBoard");
  board.innerHTML = statuses
    .map((status) => {
      const orders = state.orders.filter((order) => order.status === status.id);
      return `
        <section class="kanban-column">
          <h3>${status.label}<span>${orders.length}</span></h3>
          <div class="order-list">
            ${
              orders.length
                ? orders.map(renderOrderCard).join("")
                : `<div class="empty-state">Sem pedidos</div>`
            }
          </div>
        </section>
      `;
    })
    .join("");

  const revenue = state.orders.reduce((sum, order) => sum + order.total, 0);
  document.querySelector("#metricOrders").textContent = state.orders.length;
  document.querySelector("#metricRevenue").textContent = formatMoney(revenue);
}

function renderOrderCard(order) {
  const currentIndex = statuses.findIndex((status) => status.id === order.status);
  const canBack = currentIndex > 0;
  const canNext = currentIndex < statuses.length - 1;

  return `
    <article class="order-card">
      <strong>${order.id}</strong>
      <div class="order-meta">${order.customer.name} • ${order.customer.phone}</div>
      <ul>
        ${order.items.map((item) => `<li>${item.quantity}x ${item.name}</li>`).join("")}
      </ul>
      <div class="summary-row">
        <span>${order.payment.method}</span>
        <strong>${formatMoney(order.total)}</strong>
      </div>
      <div class="order-actions">
        <button class="small-button" type="button" data-back="${order.id}" ${canBack ? "" : "disabled"}>Voltar</button>
        <button class="small-button alt" type="button" data-next="${order.id}" ${canNext ? "" : "disabled"}>Avançar</button>
      </div>
    </article>
  `;
}

function fillCheckout() {
  if (!state.customer) {
    return;
  }

  document.querySelector("#checkoutName").value = state.customer.name;
  document.querySelector("#checkoutPhone").value = state.customer.phone;
  document.querySelector("#checkoutAddress").value = state.customer.address;
}

function renderAccount() {
  const button = document.querySelector("#accountButton");
  button.textContent = state.customer ? state.customer.name.split(" ")[0] : "Entrar";
}

function render() {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelector(`#${state.currentView}View`)?.classList.add("active");
  document.querySelectorAll(".nav-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === state.currentView);
  });
  renderMenu();
  renderCart();
  renderTrack();
  renderAdmin();
  renderAccount();
}

function addToCart(id) {
  const pizza = state.menu.find((item) => item.id === id);
  if (!pizza) {
    return;
  }

  const cartItem = state.cart.find((item) => item.id === id);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    state.cart.push({ ...pizza, quantity: 1 });
  }

  save();
  render();
  showToast(`${pizza.name} adicionada ao carrinho.`);
}

function updateQuantity(id, change) {
  const cartItem = state.cart.find((item) => item.id === id);
  if (!cartItem) {
    return;
  }

  cartItem.quantity += change;
  if (cartItem.quantity <= 0) {
    state.cart = state.cart.filter((item) => item.id !== id);
  }

  save();
  render();
}

async function createOrder(form) {
  if (state.cart.length === 0) {
    showToast("Adicione pelo menos uma pizza ao carrinho.");
    setView("menu");
    return;
  }

  const data = new FormData(form);
  const order = {
    id: `#${String(Date.now()).slice(-5)}`,
    createdAt: new Date().toISOString(),
    status: "received",
    eta: 35,
    items: structuredClone(state.cart),
    total: cartTotal(),
    customer: {
      name: document.querySelector("#checkoutName").value,
      phone: document.querySelector("#checkoutPhone").value,
      address: document.querySelector("#checkoutAddress").value,
      notes: document.querySelector("#checkoutNotes").value,
    },
    payment: {
      method: data.get("payment"),
      changeFor: document.querySelector("#changeFor").value,
    },
  };

  state.customer = {
    name: order.customer.name,
    phone: order.customer.phone,
    address: order.customer.address,
  };
  if (state.apiOnline) {
    try {
      const response = await api("/api/orders", {
        method: "POST",
        body: JSON.stringify(order),
      });
      state.orders.unshift(response.order);
      state.activeOrderId = response.order.id;
    } catch {
      state.orders.unshift(order);
      state.activeOrderId = order.id;
      state.apiOnline = false;
    }
  } else {
    state.orders.unshift(order);
    state.activeOrderId = order.id;
  }

  state.cart = [];
  save();
  showToast("Pedido confirmado e enviado para a pizzaria.");
  setView("track");
}

async function moveOrder(id, direction) {
  const order = state.orders.find((item) => item.id === id);
  const currentIndex = statuses.findIndex((status) => status.id === order.status);
  const nextIndex = currentIndex + direction;

  if (statuses[nextIndex]) {
    order.status = statuses[nextIndex].id;
    if (state.apiOnline) {
      try {
        await api(`/api/orders/${encodeURIComponent(id)}/status`, {
          method: "PATCH",
          body: JSON.stringify({ status: order.status }),
        });
      } catch {
        state.apiOnline = false;
      }
    }
    save();
    render();
  }
}

function seedOrder() {
  state.cart = [
    { ...state.menu[1], quantity: 1 },
    { ...state.menu[4], quantity: 1 },
  ];

  state.customer = {
    name: "Cliente Exemplo",
    phone: "(11) 98888-0000",
    address: "Rua das Pizzas, 120",
  };

  const order = {
    id: `#${String(Date.now()).slice(-5)}`,
    createdAt: new Date().toISOString(),
    status: "received",
    eta: 35,
    items: structuredClone(state.cart),
    total: cartTotal(),
    customer: { ...state.customer, notes: "Entregar na portaria." },
    payment: { method: "Pix", changeFor: "" },
  };

  state.orders.unshift(order);
  state.cart = [];
  state.activeOrderId = order.id;
  save();
  render();
  showToast("Pedido exemplo criado no painel.");
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) {
    return;
  }

  if (target.dataset.view) {
    setView(target.dataset.view);
  }

  if (target.dataset.add) {
    addToCart(target.dataset.add);
  }

  if (target.dataset.increase) {
    updateQuantity(target.dataset.increase, 1);
  }

  if (target.dataset.decrease) {
    updateQuantity(target.dataset.decrease, -1);
  }

  if (target.dataset.next) {
    moveOrder(target.dataset.next, 1);
  }

  if (target.dataset.back) {
    moveOrder(target.dataset.back, -1);
  }
});

document.querySelector("#authForm").addEventListener("submit", (event) => {
  event.preventDefault();
  state.customer = {
    name: document.querySelector("#customerName").value,
    phone: document.querySelector("#customerPhone").value,
    address: document.querySelector("#customerAddress").value,
  };
  if (state.apiOnline) {
    api("/api/customers", {
      method: "POST",
      body: JSON.stringify(state.customer),
    }).catch(() => {
      state.apiOnline = false;
    });
  }
  save();
  render();
  showToast("Cadastro salvo com sucesso.");
  setView("menu");
});

document.querySelector("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  createOrder(event.currentTarget);
});

document.querySelector("#seedOrderButton").addEventListener("click", seedOrder);

document.querySelectorAll(".segment").forEach((segment) => {
  segment.addEventListener("click", () => {
    state.category = segment.dataset.category;
    document.querySelectorAll(".segment").forEach((item) => item.classList.remove("active"));
    segment.classList.add("active");
    renderMenu();
  });
});

syncFromApi().then(() => {
  setupDemoFromUrl();
  if (state.currentView === "checkout") {
    fillCheckout();
  }
  render();
});
