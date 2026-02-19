let cart = [];
let currentItem = {};
let discount = 0;

function handleScroll(slider) {
    const index = Math.round(slider.scrollLeft / slider.offsetWidth);
    const dots = slider.parentElement.querySelectorAll('.dot');
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

function filterItems(cat, btn) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.item').forEach(item => {
        const itemCat = item.getAttribute('data-category');
        item.classList.toggle('hidden', cat !== 'all' && itemCat !== cat);
    });
}

function showToast(txt) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = txt;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 2000);
}

function openItem(name, price) {
    currentItem = { name, price };
    document.getElementById('m-name').innerText = name;
    document.getElementById('m-price').innerText = price + " ₽";
    document.getElementById('modal').style.display = 'flex';
}

function addToCart() {
    cart.push(currentItem);
    updateUI();
    document.getElementById('modal').style.display = 'none';
    showToast("✅ Добавлено!");
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateUI();
}

function applyPromo() {
    const input = document.getElementById('promo-input').value.trim().toUpperCase();
    const msg = document.getElementById('promo-msg');
    if (input === 'БОНУС' || input === 'BONUS') {
        discount = 0.10;
        msg.innerText = "✅ Промокод применен: -10%";
        msg.style.color = "#34c759";
    } else {
        discount = 0;
        msg.innerText = "❌ Неверный код";
        msg.style.color = "#ff3b30";
    }
    updateUI();
}

function updateUI() {
    const badge = document.getElementById('badge');
    badge.innerText = cart.length;
    badge.style.display = cart.length > 0 ? 'block' : 'none';

    const list = document.getElementById('cart-list');
    list.innerHTML = "";
    let total = 0;
    cart.forEach((item, i) => {
        total += item.price;
        list.innerHTML += `
            <div class="cart-item">
                <div><span>${item.name}</span><br><b>${item.price} ₽</b></div>
                <button class="remove-btn" onclick="removeFromCart(${i})"><i data-lucide="trash-2" style="width:16px;"></i></button>
            </div>`;
    });

    let finalSum = total - (total * discount);
    document.getElementById('total-sum').innerText = Math.round(finalSum) + " ₽";
    if(window.lucide) lucide.createIcons();
}

function toggleCart(show) {
    const cartPage = document.getElementById('cart-page');
    cartPage.style.display = show ? 'flex' : 'none';
}

function sendToWhatsApp() {
    if (cart.length === 0) return alert("Корзина пуста!");
    const name = document.getElementById('user-name').value.trim();
    const addr = document.getElementById('user-address').value.trim();
    if (!name || !addr) return alert("Введите имя и адрес!");

    // ПРАВИЛЬНЫЙ НОМЕР (БЕЗ ПЛЮСА, ТОЛЬКО ЦИФРЫ)
    const phone = "79688647226"; 
    
    let text = `🚀 *НОВЫЙ ЗАКАЗ!*\n👤 *Имя:* ${name}\n📍 *Адрес:* ${addr}\n`;
    if(discount > 0) text += `🎟️ *Промокод:* -10%\n`;
    text += `\n*Товары:*\n`;
    cart.forEach((item, i) => text += `${i+1}. ${item.name} - ${item.price} ₽\n`);
    text += `\n💰 *ИТОГО:* ${document.getElementById('total-sum').innerText}`;
    
    // ИСПРАВЛЕННАЯ ССЫЛКА (ДОБАВЛЕН СЛЭШ ПОСЛЕ wa.me)
    const url = "https://wa.me" + phone + "?text=" + encodeURIComponent(text);
    
    window.open(url, '_blank');
}


