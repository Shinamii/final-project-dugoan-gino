const cartItemsElement = document.getElementById('cart-items');
const subtotalElement = document.getElementById('cart-subtotal');
const totalElement = document.getElementById('cart-total');
const orderTypeElement = document.getElementById('cart-order-type');
const paymentElement = document.getElementById('cart-payment');
const addressRow = document.getElementById('cart-address-row');
const addressElement = document.getElementById('cart-address');
const checkoutButton = document.getElementById('checkout-button');
const checkoutMessage = document.getElementById('checkout-message');
const codOption = document.getElementById('cod-option');
const cashOption = document.getElementById('cash-option');
const paymentRadios = document.querySelectorAll('input[name="cart-payment"]');
const cartLayout = document.querySelector('.cart-layout');
const cartTitle = document.getElementById('cart-title');
const continueShopping = document.getElementById('continue-shopping');
const confirmation = document.getElementById('order-confirmation');
const confirmationItems = document.getElementById('confirmation-items');
const confirmationOrderType = document.getElementById('confirmation-order-type');
const confirmationPayment = document.getElementById('confirmation-payment');
const confirmationAddressRow = document.getElementById('confirmation-address-row');
const confirmationAddress = document.getElementById('confirmation-address');
const confirmationTotal = document.getElementById('confirmation-total');

const defaultStock = {
    'buldak-original': 10, 'buldak-carbonara': 10, 'chapagetti': 10,
    'buldak-carbonara-original': 10, 'buldak-jjajang': 10,
    'buldak-habanero-lime': 10, 'buldak-stew-type': 10,
    'egg': 10, 'cheese': 10, 'ham': 10, 'sausage': 10, 'corn': 10, 'dumplings': 10,
    'iced-tea': 10, 'cola': 10, 'bottled-water': 10,
    'ice-cream': 10, 'leche-flan': 10, 'brownie': 10
};

let stock = Object.assign({}, defaultStock, JSON.parse(localStorage.getItem('productStock') || '{}'));

const paymentNames = {
    cod: 'Cash on Delivery',
    cash: 'Cash',
    online: 'Online Payment'
};

let cart = JSON.parse(localStorage.getItem('cartItems') || '{"items":[],"orderType":"","address":"","payment":""}');

function formatPrice(price) {
    return '₱' + price.toLocaleString();
}

function saveCart() {
    localStorage.setItem('cartItems', JSON.stringify(cart));
}

function showOrderConfirmation(order) {
    confirmationItems.replaceChildren();

    order.items.forEach(function (item) {
        const row = document.createElement('div');
        row.className = 'confirmation-item';

        const itemName = document.createElement('span');
        itemName.textContent = item.name + ' × ' + item.quantity;

        const itemTotal = document.createElement('strong');
        itemTotal.textContent = formatPrice(item.price * item.quantity);

        row.append(itemName, itemTotal);
        confirmationItems.appendChild(row);
    });

    confirmationOrderType.textContent = order.orderType || 'Not selected';
    confirmationPayment.textContent = paymentNames[order.payment] || order.payment;
    confirmationAddressRow.hidden = !order.address;
    confirmationAddress.textContent = order.address || '';
    confirmationTotal.textContent = formatPrice(order.items.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
    }, 0));

    cartTitle.textContent = 'Order Confirmation';
    document.querySelector('.cart-eyebrow').textContent = 'ORDER COMPLETE';
    continueShopping.hidden = true;
    cartLayout.hidden = true;
    confirmation.hidden = false;
}

function renderCart() {
    cartItemsElement.innerHTML = '';
    const isDelivery = cart.orderType === 'Delivery';
    codOption.hidden = !isDelivery;
    cashOption.hidden = isDelivery;

    paymentRadios.forEach(function (radio) {
        radio.checked = radio.value === cart.payment;
    });

    if (!cart.items || cart.items.length === 0) {
        cartItemsElement.innerHTML =
            '<div class="cart-empty">' +
            '<h2>Your cart is empty</h2>' +
            '<p>Choose your noodle, add-ons, drink, and dessert.</p>' +
            '<a href="order.html">Browse the menu</a>' +
            '</div>';
        subtotalElement.textContent = '₱0';
        totalElement.textContent = '₱0';
        checkoutButton.disabled = true;
    } else {
        checkoutButton.disabled = false;
        cart.items.forEach(function (item, index) {
            const row = document.createElement('article');
            row.className = 'cart-item';

            const imageMarkup = item.image
                ? '<img src="' + item.image + '" alt="' + item.name + '">'
                : '<div class="cart-item-placeholder" aria-hidden="true">' + item.category.charAt(0) + '</div>';

            row.innerHTML =
                '<div class="cart-item-main">' +
                    imageMarkup +
                    '<div class="cart-item-info">' +
                        '<p class="cart-item-category">' + item.category + '</p>' +
                        '<h2>' + item.name + '</h2>' +
                        (item.spice ? '<p class="cart-item-detail">Spice: ' + item.spice + '</p>' : '') +
                        '<strong class="cart-item-price">' + formatPrice(item.price) + '</strong>' +
                    '</div>' +
                '</div>' +
                '<div class="cart-item-actions">' +
                    '<div class="quantity-control" aria-label="Quantity for ' + item.name + '">' +
                        '<button type="button" data-action="decrease" data-index="' + index + '" aria-label="Decrease quantity">-</button>' +
                        '<span>' + item.quantity + '</span>' +
                        '<button type="button" data-action="increase" data-index="' + index + '" aria-label="Increase quantity">+</button>' +
                    '</div>' +
                    '<strong class="cart-line-total">' + formatPrice(item.price * item.quantity) + '</strong>' +
                    '<button type="button" class="remove-item" data-action="remove" data-index="' + index + '">Remove</button>' +
                '</div>';

            cartItemsElement.appendChild(row);
        });

        const subtotal = cart.items.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);
        subtotalElement.textContent = formatPrice(subtotal);
        totalElement.textContent = formatPrice(subtotal);
    }

    orderTypeElement.textContent = cart.orderType || 'Not selected';
    paymentElement.textContent = cart.payment ? (paymentNames[cart.payment] || cart.payment) : 'Not selected';
    addressRow.hidden = !cart.address;
    addressElement.textContent = cart.address || '';
}

cartItemsElement.addEventListener('click', function (event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const index = Number(button.dataset.index);
    const action = button.dataset.action;

    if (action === 'increase') {
        const item = cart.items[index];
        if (item.quantity < (stock[item.id] || 0)) {
            item.quantity += 1;
            checkoutMessage.textContent = '';
        } else {
            checkoutMessage.textContent = 'Only ' + (stock[item.id] || 0) + ' left in stock.';
        }
    } else if (action === 'decrease') {
        cart.items[index].quantity -= 1;
        if (cart.items[index].quantity < 1) cart.items[index].quantity = 1;
        checkoutMessage.textContent = '';
    } else if (action === 'remove') {
        cart.items.splice(index, 1);
        checkoutMessage.textContent = '';
    }

    saveCart();
    renderCart();
});

paymentRadios.forEach(function (radio) {
    radio.addEventListener('change', function () {
        cart.payment = radio.value;
        checkoutMessage.textContent = '';
        saveCart();
        renderCart();
    });
});

checkoutButton.addEventListener('click', function () {
    if (!cart.items || cart.items.length === 0) return;

    const selectedPayment = document.querySelector('input[name="cart-payment"]:checked');
    if (!selectedPayment) {
        checkoutMessage.textContent = 'Please select a payment method.';
        return;
    }

    if (cart.orderType === 'Delivery' && !cart.address) {
        checkoutMessage.textContent = 'Please enter a delivery address.';
        return;
    }

    for (let i = 0; i < cart.items.length; i++) {
        const item = cart.items[i];
        if ((stock[item.id] || 0) < item.quantity) {
            checkoutMessage.textContent = 'Not enough stock for ' + item.name + '.';
            return;
        }
    }

    cart.items.forEach(function (item) {
        stock[item.id] = (stock[item.id] || 0) - item.quantity;
    });
    localStorage.setItem('productStock', JSON.stringify(stock));

    cart.payment = selectedPayment.value;
    saveCart();
    checkoutMessage.textContent = '';
    showOrderConfirmation(cart);
    localStorage.removeItem('cartItems');
    cart = { items: [], orderType: '', address: '', payment: '' };
    renderCart();
});

renderCart();
