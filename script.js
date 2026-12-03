
const continueButton = document.getElementById('continue-btn');

if (continueButton !== null) {
    const homeMessage = document.getElementById('home-message');
    const homeAddressSection = document.getElementById('address-section');
    const homeAddressInput = document.getElementById('address');
    const orderTypeOptions = document.querySelectorAll('input[name="orderType"]');

    orderTypeOptions.forEach(function (option) {
        option.addEventListener('change', function () {
            const isDelivery = option.value === 'delivery';
            homeAddressSection.hidden = !isDelivery;
            homeAddressInput.required = isDelivery;
            homeMessage.textContent = '';
        });
    });

    continueButton.addEventListener('click', function () {
        const selectedOrderType = document.querySelector('input[name="orderType"]:checked');

        if (selectedOrderType === null) {
            homeMessage.textContent = 'Please choose your order type first.';
            homeMessage.style.color = '#d0374a';
            return;
        }

        if (selectedOrderType.value === 'delivery' && homeAddressInput.value.trim() === '') {
            homeMessage.textContent = 'Please enter your delivery address.';
            homeMessage.style.color = '#d0374a';
            homeAddressInput.focus();
            return;
        }

        localStorage.setItem('orderType', selectedOrderType.value);
        if (selectedOrderType.value === 'delivery') {
            sessionStorage.setItem('deliveryAddress', homeAddressInput.value.trim());
        } else {
            sessionStorage.removeItem('deliveryAddress');
        }
        window.location.href = 'order.html#noodles';
    });
} else {
const addressSection = document.getElementById('address-section');
const addressInput = document.getElementById('address');
const orderTypeRadios = document.querySelectorAll('input[name="orderType"]');
const addToCartButton = document.getElementById('add-to-cart');
const cartMessage = document.getElementById('cart-message');

const productCatalog = {
    'buldak-original': { name: 'Buldak 2X Spicy', price: 120, category: 'Noodles', image: 'images/Buldak 2.png' },
    'buldak-carbonara': { name: 'Buldak Cheese', price: 130, category: 'Noodles', image: 'images/buldak cheese.png' },
    'chapagetti': { name: 'Buldak Original', price: 110, category: 'Noodles', image: 'images/Buldak Original.png' },
    'buldak-carbonara-original': { name: 'Buldak Carbonara', price: 130, category: 'Noodles', image: 'images/Buldak Carbonara.png' },
    'buldak-jjajang': { name: 'Buldak Jjajang', price: 135, category: 'Noodles', image: 'images/Buldak Jjajang.png' },
    'buldak-habanero-lime': { name: 'Buldak Habanero Lime', price: 140, category: 'Noodles', image: 'images/Buldak Habanero Lime.png' },
    'buldak-stew-type': { name: 'Buldak Stew Type', price: 140, category: 'Noodles', image: 'images/Buldak Stew Type.png' },
    'egg': { name: 'Egg', price: 15, category: 'Add-ons' },
    'cheese': { name: 'Cheese', price: 20, category: 'Add-ons' },
    'ham': { name: 'Ham', price: 25, category: 'Add-ons' },
    'sausage': { name: 'Sausage', price: 25, category: 'Add-ons' },
    'corn': { name: 'Corn', price: 15, category: 'Add-ons' },
    'dumplings': { name: 'Dumplings', price: 30, category: 'Add-ons' },
    'iced-tea': { name: 'Iced Tea', price: 45, category: 'Drinks' },
    'cola': { name: 'Cola', price: 40, category: 'Drinks' },
    'bottled-water': { name: 'Bottled Water', price: 20, category: 'Drinks' },
    'ice-cream': { name: 'Ice Cream', price: 50, category: 'Desserts' },
    'leche-flan': { name: 'Leche Flan', price: 55, category: 'Desserts' },
    'brownie': { name: 'Brownie', price: 45, category: 'Desserts' }
};

function addSelectionToCart() {
    const items = [];
    const selectedNoodle = document.querySelector('input[name="noodle"]:checked');
    if (selectedNoodle) {
        const product = productCatalog[selectedNoodle.value];
        items.push({ id: selectedNoodle.value, ...product, quantity: 1 });

        const selectedSpice = document.querySelector('input[name="spice"]:checked');
        if (selectedSpice) {
            items[0].spice = spiceNames[selectedSpice.value];
        }
    }

    document.querySelectorAll('input[name="addon"]:checked').forEach(function (input) {
        const product = productCatalog[input.value];
        items.push({ id: input.value, ...product, quantity: 1 });
    });
    document.querySelectorAll('input[name="drink"]:checked').forEach(function (input) {
        const product = productCatalog[input.value];
        items.push({ id: input.value, ...product, quantity: 1 });
    });
    document.querySelectorAll('input[name="dessert"]:checked').forEach(function (input) {
        const product = productCatalog[input.value];
        items.push({ id: input.value, ...product, quantity: 1 });
    });

    const selectedOrderType = document.querySelector('input[name="orderType"]:checked');
    if (!selectedOrderType) {
        cartMessage.textContent = 'Please select an order type.';
        return;
    }

    if (!selectedNoodle) {
        cartMessage.textContent = 'Please select a noodle.';
        return;
    }

    const selectedSpice = document.querySelector('input[name="spice"]:checked');
    if (spiceNoodles.includes(selectedNoodle.value) && !selectedSpice) {
        cartMessage.textContent = 'Please select a spice level.';
        return;
    }

    const address = selectedOrderType.value === 'delivery' ? addressInput.value.trim() : '';
    if (selectedOrderType.value === 'delivery' && !address) {
        cartMessage.textContent = 'Please enter your delivery address.';
        addressInput.focus();
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cartItems') || '{"items":[],"orderType":"","address":"","payment":""}');
    for (const item of items) {
        const alreadyInCart = cart.items
            .filter(function (cartItem) { return cartItem.id === item.id; })
            .reduce(function (quantity, cartItem) { return quantity + cartItem.quantity; }, 0);
        if (alreadyInCart + item.quantity > (stock[item.id] || 0)) {
            cartMessage.textContent = 'Not enough stock for ' + item.name + '.';
            return;
        }

        const existingItem = cart.items.find(function (cartItem) {
            return cartItem.id === item.id && cartItem.spice === item.spice;
        });
        if (existingItem) {
            existingItem.quantity += item.quantity;
        } else {
            cart.items.push(item);
        }
    }

    cart.orderType = orderTypeNames[selectedOrderType.value];
    cart.address = address;
    localStorage.setItem('cartItems', JSON.stringify(cart));

    document.querySelectorAll('input[name="noodle"], input[name="spice"], input[name="addon"], input[name="drink"], input[name="dessert"]').forEach(function (input) {
        input.checked = false;
    });
    updateSpiceOptions();
    cartMessage.textContent = 'Added to cart. You can choose another variety.';
    cartMessage.classList.add('success');
}

const orderTypeNames = {
    'dine-in': 'Dine-in',
    'take-out': 'Take-out',
    'delivery': 'Delivery'
};

const defaultStock = {
    'buldak-original': 10,
    'buldak-carbonara': 10,
    'chapagetti': 10,
    'buldak-carbonara-original': 10,
    'buldak-jjajang': 10,
    'buldak-habanero-lime': 10,
    'buldak-stew-type': 10,
    'egg': 10,
    'cheese': 10,
    'ham': 10,
    'sausage': 10,
    'corn': 10,
    'dumplings': 10,
    'iced-tea': 10,
    'cola': 10,
    'bottled-water': 10,
    'ice-cream': 10,
    'leche-flan': 10,
    'brownie': 10
};

const stock = Object.assign({}, defaultStock, JSON.parse(localStorage.getItem('productStock') || '{}'));
const noodleStock = stock;
const addonStock = stock;
const drinkStock = stock;
const dessertStock = stock;

const noodleNames = {
    'buldak-original': 'Buldak Original',
    'buldak-carbonara': 'Buldak Carbonara',
    'chapagetti': 'Chapagetti'
};

const spiceNames = {
    'mild': 'Mild',
    'medium': 'Medium',
    'hot': 'Hot',
    'extra-hot': 'Extra Hot',
    'extreme': 'Extreme'
};

function updateAddonStock() {
    for (const key in addonStock) {
        const checkbox = document.getElementById(key);
        const stockSpan = document.getElementById(key + '-stock');
        if (!checkbox) continue;
        const stock = addonStock[key];

        if (stock <= 0) {
            checkbox.checked = false;
            checkbox.disabled = true;
            if (stockSpan) stockSpan.textContent = '(Out of Stock)';
        } else {
            checkbox.disabled = false;
            if (stockSpan) stockSpan.textContent = '(' + stock + ' left)';
        }
    }
}

function updateDrinkStock() {
    for (const key in drinkStock) {
        const checkbox = document.getElementById(key);
        const stockSpan = document.getElementById(key + '-stock');
        if (!checkbox) continue;
        const stock = drinkStock[key];

        if (stock <= 0) {
            checkbox.checked = false;
            checkbox.disabled = true;
            if (stockSpan) stockSpan.textContent = '(Out of Stock)';
        } else {
            checkbox.disabled = false;
            if (stockSpan) stockSpan.textContent = '(' + stock + ' left)';
        }
    }
}

function updateDessertStock() {
    for (const key in dessertStock) {
        const checkbox = document.getElementById(key);
        const stockSpan = document.getElementById(key + '-stock');
        if (!checkbox) continue;
        const stock = dessertStock[key];

        if (stock <= 0) {
            checkbox.checked = false;
            checkbox.disabled = true;
            if (stockSpan) stockSpan.textContent = '(Out of Stock)';
        } else {
            checkbox.disabled = false;
            if (stockSpan) stockSpan.textContent = '(' + stock + ' left)';
        }
    }
}


// Call the function when the page loads
updateAddonStock();
updateDrinkStock();
updateDessertStock();

const spiceNoodles = ['buldak-original', 'buldak-carbonara'];

function updateSpiceOptions() {
    const selectedNoodle = document.querySelector('input[name="noodle"]:checked');
    const spiceRadios = document.querySelectorAll('input[name="spice"]');

    const allowsSpice = selectedNoodle !== null && spiceNoodles.includes(selectedNoodle.value);

    spiceRadios.forEach(function (radio) {
        if (allowsSpice) {
            radio.disabled = false;
        } else {
            radio.disabled = true;
            radio.checked = false;
        }
    });
}

function updateNoodleStock() {
    for (const key in noodleStock) {
        const radio = document.getElementById(key);
        const stockSpan = document.getElementById(key + '-stock');
        if (!radio) continue;
        const stock = noodleStock[key];

        if (stock <= 0) {
            radio.checked = false;
            radio.disabled = true;
            if (stockSpan) stockSpan.textContent = '(Out of Stock)';
        } else {
            radio.disabled = false;
            if (stockSpan) stockSpan.textContent = '(' + stock + ' left)';
        }
    }
}

// Call the functions when the page loads
updateNoodleStock();
updateSpiceOptions();




// Show or hide delivery address
orderTypeRadios.forEach(function (radio) {
    radio.addEventListener('change', function () {
        cartMessage.textContent = '';
        cartMessage.classList.remove('success');

        if (radio.value === 'delivery') {
            addressSection.hidden = false;
        } else {
            addressSection.hidden = true;
            addressInput.value = '';
        }

    });
});

addressInput.addEventListener('input', function () {
    cartMessage.textContent = '';
    cartMessage.classList.remove('success');
});


// Enable or disable spice options when the noodle changes
const noodleRadios = document.querySelectorAll('input[name="noodle"]');

noodleRadios.forEach(function (radio) {
    radio.addEventListener('change', function () {
        updateSpiceOptions();
        cartMessage.textContent = '';
        cartMessage.classList.remove('success');
    });
});

document.querySelectorAll('input[name="addon"], input[name="drink"], input[name="dessert"], input[name="spice"]').forEach(function (input) {
    input.addEventListener('change', function () {
        cartMessage.textContent = '';
        cartMessage.classList.remove('success');
    });
});


// Category navigation: scroll to the clicked section
const categoryButtons = document.querySelectorAll('#categories button');

categoryButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        const target = document.getElementById(button.dataset.target);
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

addToCartButton.addEventListener('click', addSelectionToCart);

// Restore the order type selected on the home page
const savedOrderType = localStorage.getItem('orderType');

if (savedOrderType !== null) {
    const savedOrderTypeRadio = document.getElementById(savedOrderType);

    if (savedOrderTypeRadio !== null) {
        savedOrderTypeRadio.checked = true;

        if (savedOrderType === 'delivery') {
            addressSection.hidden = false;
            addressInput.value = sessionStorage.getItem('deliveryAddress') || '';
        }
    }
}


// Highlight the category whose section is currently visible
const sections = document.querySelectorAll('#noodles, #drinks, #desserts');

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            categoryButtons.forEach(function (button) {
                button.classList.toggle('active', button.dataset.target === entry.target.id);
            });
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(function (section) {
    observer.observe(section);
});
}
