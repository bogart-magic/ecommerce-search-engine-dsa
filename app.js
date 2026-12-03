// ==========================================
// 1. TRIE DATA STRUCTURE (Prefix Search & Auto-complete)
// ==========================================
class TrieNode {
  constructor() {
    this.children = new Map();
    this.productIds = new Set();
    this.isEndOfWord = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insertWordPrefixes(word, productId) {
    let curr = this.root;
    for (const ch of word) {
      if (!curr.children.has(ch)) {
        curr.children.set(ch, new TrieNode());
      }
      curr = curr.children.get(ch);
      curr.productIds.add(productId);
    }
    curr.isEndOfWord = true;
  }

  insert(text, productId) {
    const lowerText = text.toLowerCase().trim();
    if (!lowerText) return;

    const words = lowerText.split(/\s+/);
    for (const word of words) {
      if (word.length > 0) {
        this.insertWordPrefixes(word, productId);
      }
    }

    this.insertWordPrefixes(lowerText, productId);
  }

  searchPrefix(prefix) {
    const lowerPrefix = prefix.toLowerCase().trim();
    if (!lowerPrefix) return new Set();

    let curr = this.root;
    for (const ch of lowerPrefix) {
      if (!curr.children.has(ch)) {
        return new Set();
      }
      curr = curr.children.get(ch);
    }
    return curr.productIds;
  }
}

// ==========================================
// 3. MERGE SORT ALGORITHM (Product Rankings)
// ==========================================
class Sorter {
  static merge(arr, left, mid, right, comp) {
    const L = arr.slice(left, mid + 1);
    const R = arr.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;
    while (i < L.length && j < R.length) {
      if (comp(L[i], R[j])) {
        arr[k++] = L[i++];
      } else {
        arr[k++] = R[j++];
      }
    }
    while (i < L.length) arr[k++] = L[i++];
    while (j < R.length) arr[k++] = R[j++];
  }

  static mergeSortHelper(arr, left, right, comp) {
    if (left >= right) return;
    const mid = left + Math.floor((right - left) / 2);
    this.mergeSortHelper(arr, left, mid, comp);
    this.mergeSortHelper(arr, mid + 1, right, comp);
    this.merge(arr, left, mid, right, comp);
  }

  static sortProducts(arr, comp) {
    const copy = [...arr];
    if (copy.length === 0) return copy;
    this.mergeSortHelper(copy, 0, copy.length - 1, comp);
    return copy;
  }
}

const comparators = {
  id: (a, b) => a.id < b.id,
  priceAsc: (a, b) => a.price < b.price,
  priceDesc: (a, b) => a.price > b.price,
  popularity: (a, b) => a.sold > b.sold,
  newest: (a, b) => a.dateAdded < b.dateAdded
};

// ==========================================
// E-COMMERCE ENGINE SYSTEM
// ==========================================
class ECommerceEngine {
  constructor() {
    this.productTable = new Map();
    this.nameTrie = new Trie();
    this.cart = new Map();

    const initialProducts = [
      { id: 1, name: "Wireless Noise-Canceling Headphones", category: "Electronics", price: 2499.00, sold: 1250, dateAdded: 1 },
      { id: 2, name: "Smart Fitness Watch Tracker", category: "Electronics", price: 1299.00, sold: 3400, dateAdded: 4 },
      { id: 3, name: "Bluetooth Waterproof Portable Speaker", category: "Electronics", price: 999.00, sold: 2300, dateAdded: 9 },
      { id: 4, name: "Mechanical Gaming Keyboard RGB", category: "Electronics", price: 1850.00, sold: 1540, dateAdded: 10 },
      { id: 5, name: "Minimalist Casual Canvas Backpack", category: "Fashion", price: 799.00, sold: 890, dateAdded: 5 },
      { id: 6, name: "Classic Oversized Cotton Hoodie", category: "Fashion", price: 899.00, sold: 2100, dateAdded: 3 },
      { id: 7, name: "Vintage Wash Denim Jacket", category: "Fashion", price: 1299.00, sold: 740, dateAdded: 15 },
      { id: 8, name: "Breathable Running Sneakers", category: "Fashion", price: 1499.00, sold: 2890, dateAdded: 19 },
      { id: 9, name: "Ergonomic Desk LED Lamp with USB", category: "Home", price: 550.00, sold: 540, dateAdded: 2 },
      { id: 10, name: "Stainless Steel Insulated Tumbler 32oz", category: "Home", price: 450.00, sold: 4120, dateAdded: 6 },
      { id: 11, name: "Aromatherapy Essential Oil Diffuser", category: "Home", price: 699.00, sold: 1450, dateAdded: 21 },
      { id: 12, name: "Hydrating Facial Skincare Serum", category: "Beauty", price: 399.00, sold: 1890, dateAdded: 7 },
      { id: 13, name: "Matte Liquid Lipstick Makeup Kit", category: "Beauty", price: 299.00, sold: 4890, dateAdded: 27 },
      { id: 14, name: "Non-Slip Yoga Exercise Mat 10mm", category: "Sports", price: 650.00, sold: 2150, dateAdded: 33 },
      { id: 15, name: "Resistance Workout Bands Set 5pcs", category: "Sports", price: 399.00, sold: 4500, dateAdded: 35 }
    ];

    for (const p of initialProducts) {
      this.productTable.set(p.id, p);
      this.nameTrie.insert(p.name, p.id);
      this.nameTrie.insert(p.category, p.id);
    }
  }

  getAllProducts() {
    return Array.from(this.productTable.values());
  }

  searchByPrefix(prefix) {
    const matchingIds = this.nameTrie.searchPrefix(prefix);
    const results = [];
    for (const id of matchingIds) {
      if (this.productTable.has(id)) {
        results.push(this.productTable.get(id));
      }
    }
    return results;
  }

  lookupById(id) {
    return this.productTable.get(Number(id)) || null;
  }

  sortProducts(list, sortKey) {
    const comp = comparators[sortKey] || comparators.id;
    return Sorter.sortProducts(list, comp);
  }

  addToCart(productId) {
    const product = this.lookupById(productId);
    if (!product) return;
    const existing = this.cart.get(productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.set(productId, { product, quantity: 1 });
    }
  }

  clearCart() {
    this.cart.clear();
  }
}

// ==========================================
// UI CONTROLLER
// ==========================================
const engine = new ECommerceEngine();

const trieInput = document.getElementById("trieInput");
const autocompleteList = document.getElementById("autocompleteList");
const hashIdInput = document.getElementById("hashIdInput");
const lookupIdBtn = document.getElementById("lookupIdBtn");
const lookupBox = document.getElementById("lookupBox");
const sortSelect = document.getElementById("sortSelect");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const showAllBtn = document.getElementById("showAllBtn");
const productTableBody = document.getElementById("productTableBody");
const statusText = document.getElementById("statusText");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const clearCartBtn = document.getElementById("clearCartBtn");

function formatPeso(amount) {
  return "₱" + Number(amount).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function getFilteredAndSortedProducts() {
  const query = trieInput.value.trim();
  const baseList = query ? engine.searchByPrefix(query) : engine.getAllProducts();
  return engine.sortProducts(baseList, sortSelect.value);
}

function renderTable() {
  const list = getFilteredAndSortedProducts();
  const query = trieInput.value.trim();

  statusText.innerHTML = query
    ? `Trie prefix match for "<strong>${escapeHtml(query)}</strong>" — <strong>${list.length}</strong> result(s)`
    : `Showing all <strong>${list.length}</strong> products`;

  if (list.length === 0) {
    productTableBody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-msg">No products found matching your search prefix.</td>
      </tr>
    `;
    return;
  }

  productTableBody.innerHTML = list.map(p => `
    <tr>
      <td>${p.id}</td>
      <td><strong>${escapeHtml(p.name)}</strong></td>
      <td><span class="cat-pill">${escapeHtml(p.category)}</span></td>
      <td>${formatPeso(p.price)}</td>
      <td>${p.sold.toLocaleString()}</td>
      <td><button type="button" data-add-id="${p.id}">Add to Cart</button></td>
    </tr>
  `).join("");
}

function renderAutocomplete() {
  const query = trieInput.value.trim();
  if (!query) {
    autocompleteList.style.display = "none";
    return;
  }

  const matches = engine.searchByPrefix(query);
  if (matches.length === 0) {
    autocompleteList.innerHTML = `<div class="autocomplete-item">No prefix matches</div>`;
    autocompleteList.style.display = "block";
    return;
  }

  autocompleteList.innerHTML = matches.slice(0, 6).map(item => `
    <div class="autocomplete-item" data-name="${escapeHtml(item.name)}">
      <span>${escapeHtml(item.name)}</span>
      <span style="color: var(--muted); font-size: 0.78rem;">${escapeHtml(item.category)}</span>
    </div>
  `).join("");
  autocompleteList.style.display = "block";
}

function handleLookupById() {
  const id = Number(hashIdInput.value);
  if (!id) {
    lookupBox.style.display = "block";
    lookupBox.innerHTML = `Please enter a valid Product ID (1 to 15).`;
    return;
  }

  const found = engine.lookupById(id);
  lookupBox.style.display = "block";
  if (found) {
    lookupBox.innerHTML = `
      <strong>[Found via Hash Table O(1)]</strong><br />
      ID: <strong>${found.id}</strong> | Name: <strong>${escapeHtml(found.name)}</strong> |
      Category: <strong>${escapeHtml(found.category)}</strong> |
      Price: <strong>${formatPeso(found.price)}</strong> |
      Sold: <strong>${found.sold.toLocaleString()}</strong>
    `;
  } else {
    lookupBox.innerHTML = `Product with ID <strong>${id}</strong> not found in Hash Table.`;
  }
}

function renderCart() {
  const entries = Array.from(engine.cart.values());
  const totalItems = entries.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = entries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  cartCountEl.textContent = totalItems;
  cartTotalEl.textContent = `Total: ${formatPeso(totalPrice)}`;

  if (entries.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = entries.map(({ product, quantity }) => `
    <div class="cart-item">
      <div>
        <strong>${escapeHtml(product.name)}</strong>
        <span style="color: var(--muted);"> × ${quantity}</span>
      </div>
      <div>${formatPeso(product.price * quantity)}</div>
    </div>
  `).join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Event Listeners
trieInput.addEventListener("input", () => {
  renderAutocomplete();
  renderTable();
});

autocompleteList.addEventListener("click", (e) => {
  const item = e.target.closest(".autocomplete-item");
  if (item && item.dataset.name) {
    trieInput.value = item.dataset.name;
    autocompleteList.style.display = "none";
    renderTable();
  }
});

productTableBody.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-add-id]");
  if (!btn) return;
  engine.addToCart(Number(btn.dataset.addId));
  renderCart();
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".input-group")) {
    autocompleteList.style.display = "none";
  }
});

lookupIdBtn.addEventListener("click", handleLookupById);
hashIdInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleLookupById();
});

sortSelect.addEventListener("change", renderTable);

clearSearchBtn.addEventListener("click", () => {
  trieInput.value = "";
  lookupBox.style.display = "none";
  autocompleteList.style.display = "none";
  renderTable();
});

showAllBtn.addEventListener("click", () => {
  trieInput.value = "";
  sortSelect.value = "id";
  lookupBox.style.display = "none";
  renderTable();
});

clearCartBtn.addEventListener("click", () => {
  engine.clearCart();
  renderCart();
});

// Initial Render
renderTable();
renderCart();
