
function setInlineFieldError(input, errorElement, showError) {
    errorElement.hidden = !showError;
    if (showError) {
        input.setAttribute('aria-invalid', 'true');
    } else {
        input.removeAttribute('aria-invalid');
    }
}

function updateTableNumberError(input, errorElement, validateOnBlur) {
    const showError = input.required && !input.checkValidity() &&
        (validateOnBlur || input.value !== '');
    setInlineFieldError(input, errorElement, showError);
}

function updateRecipientPhoneError(input, errorElement, validateCompleteNumber) {
    const phone = input.value;
    const invalidPrefix = phone.length > 0 &&
        (phone[0] !== '0' || (phone.length > 1 && phone[1] !== '9'));
    const invalidCharacters = /[^0-9]/.test(phone);
    const invalidLength = phone.length > 11;
    const incompleteOrInvalid = validateCompleteNumber && !/^09[0-9]{9}$/.test(phone);
    const showError = input.required &&
        (invalidCharacters || invalidPrefix || invalidLength || incompleteOrInvalid);
    setInlineFieldError(input, errorElement, showError);
}

const continueButton = document.getElementById('continue-btn');

if (continueButton !== null) {
    const homeMessage = document.getElementById('home-message');
    const homeAddressSection = document.getElementById('address-section');
    const homeAddressInput = document.getElementById('address');
    const homeRecipientNameInput = document.getElementById('recipient-name');
    const homeRecipientPhoneInput = document.getElementById('recipient-phone');
    const homeRecipientPhoneError = document.getElementById('recipient-phone-error');
    const homeTableSection = document.getElementById('table-section');
    const homeTableInput = document.getElementById('table-number');
    const homeTableError = document.getElementById('table-number-error');
    const orderTypeOptions = document.querySelectorAll('input[name="orderType"]');

    orderTypeOptions.forEach(function (option) {
        option.addEventListener('change', function () {
            const isDelivery = option.value === 'delivery';
            const isDineIn = option.value === 'dine-in';
            homeAddressSection.hidden = !isDelivery;
            homeAddressInput.required = isDelivery;
            homeRecipientNameInput.required = isDelivery;
            homeRecipientPhoneInput.required = isDelivery;
            homeTableSection.hidden = !isDineIn;
            homeTableInput.required = isDineIn;
            setInlineFieldError(homeRecipientPhoneInput, homeRecipientPhoneError, false);
            setInlineFieldError(homeTableInput, homeTableError, false);
            homeMessage.textContent = '';
        });
    });

    homeRecipientPhoneInput.addEventListener('input', function () {
        updateRecipientPhoneError(homeRecipientPhoneInput, homeRecipientPhoneError, false);
    });
    homeRecipientPhoneInput.addEventListener('blur', function () {
        updateRecipientPhoneError(homeRecipientPhoneInput, homeRecipientPhoneError, true);
    });
    homeTableInput.addEventListener('input', function () {
        updateTableNumberError(homeTableInput, homeTableError, false);
    });
    homeTableInput.addEventListener('blur', function () {
        updateTableNumberError(homeTableInput, homeTableError, true);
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

        if (selectedOrderType.value === 'delivery' && homeRecipientNameInput.value.trim() === '') {
            homeMessage.textContent = 'Please enter the recipient name.';
            homeMessage.style.color = '#d0374a';
            homeRecipientNameInput.focus();
            return;
        }

        if (selectedOrderType.value === 'delivery' && !homeRecipientPhoneInput.checkValidity()) {
            updateRecipientPhoneError(homeRecipientPhoneInput, homeRecipientPhoneError, true);
            homeMessage.textContent = '';
            homeRecipientPhoneInput.focus();
            return;
        }

        if (selectedOrderType.value === 'dine-in' &&
            !homeTableInput.checkValidity()) {
            updateTableNumberError(homeTableInput, homeTableError, true);
            homeMessage.textContent = '';
            homeTableInput.focus();
            return;
        }

        localStorage.setItem('orderType', selectedOrderType.value);
        if (selectedOrderType.value === 'delivery') {
            sessionStorage.setItem('deliveryAddress', homeAddressInput.value.trim());
            sessionStorage.setItem('deliveryRecipientName', homeRecipientNameInput.value.trim());
            sessionStorage.setItem('deliveryRecipientPhone', homeRecipientPhoneInput.value.trim());
        } else {
            sessionStorage.removeItem('deliveryAddress');
            sessionStorage.removeItem('deliveryRecipientName');
            sessionStorage.removeItem('deliveryRecipientPhone');
        }
        if (selectedOrderType.value === 'dine-in') {
            sessionStorage.setItem('dineInTableNumber', homeTableInput.value);
        } else {
            sessionStorage.removeItem('dineInTableNumber');
        }
        window.location.href = 'order.html#noodles';
    });
} else {
const addressSection = document.getElementById('address-section');
const addressInput = document.getElementById('address');
const recipientNameInput = document.getElementById('recipient-name');
const recipientPhoneInput = document.getElementById('recipient-phone');
const recipientPhoneError = document.getElementById('recipient-phone-error');
const tableSection = document.getElementById('table-section');
const tableInput = document.getElementById('table-number');
const tableError = document.getElementById('table-number-error');
const orderTypeRadios = document.querySelectorAll('input[name="orderType"]');
const addToCartButton = document.getElementById('add-to-cart');
const cartMessage = document.getElementById('cart-message');

const productCatalog = {
    'buldak-original': { name: 'Buldak 2X Spicy', price: 120, category: 'Noodles', image: 'images/Buldak 2.png' },
    'buldak-carbonara': { name: 'Buldak Cheese', price: 130, category: 'Noodles', image: 'images/buldak cheese.png' },
    'chapagetti': { name: 'Buldak Original', price: 110, category: 'Noodles', image: 'images/Buldak Original.png' },
    'buldak-carbonara-original': { name: 'Buldak Carbonara', price: 130, category: 'Noodles', image: 'images/carbonara.png' },
    'creamy-carbonara': { name: 'Creamy Carbonara', price: 130, category: 'Noodles', image: 'images/creamy carbonara.png' },
    'chapaghetti': { name: 'Chapagetti', price: 110, category: 'Noodles', image: 'images/chapaghetti.png' },
    'buldak-jjajang': { name: 'Buldak Jjajang', price: 135, category: 'Noodles', image: 'images/green.png' },
    'buldak-habanero-lime': { name: 'Buldak Habanero Lime', price: 140, category: 'Noodles', image: 'images/habanero.png' },
    'buldak-stew-type': { name: 'Buldak Stew Type', price: 140, category: 'Noodles', image: 'images/stew.png' },
    'egg': { name: 'Egg', price: 15, category: 'Add-ons', image: 'images/egg.png' },
    'cheese': { name: 'Cheese', price: 20, category: 'Add-ons', image: 'images/cheese.avif' },
    'ham': { name: 'Ham', price: 25, category: 'Add-ons', image: 'images/ham.png' },
    'sausage': { name: 'Sausage', price: 25, category: 'Add-ons', image: 'images/sausage.webp' },
    'corn': { name: 'Corn', price: 15, category: 'Add-ons', image: 'images/corn.png' },
    'dumplings': { name: 'Dumplings', price: 30, category: 'Add-ons', image: 'images/dumplings.avif' },
    'iced-tea': { name: 'Iced Tea', price: 45, category: 'Drinks' },
    'cola': { name: 'Cola', price: 40, category: 'Drinks' },
    'bottled-water': { name: 'Bottled Water', price: 20, category: 'Drinks' },
    'ice-cream': { name: 'Ice Cream', price: 50, category: 'Desserts' },
    'leche-flan': { name: 'Leche Flan', price: 55, category: 'Desserts' },
    'brownie': { name: 'Brownie', price: 45, category: 'Desserts' }
};

const spiceLevels = ['mild', 'medium', 'hot', 'extra-hot', 'extreme'];
const spiceLevelLimits = {
    'buldak-original': 'extreme',
    'buldak-carbonara': 'medium',
    'chapagetti': 'extra-hot',
    'buldak-carbonara-original': 'medium',
    'creamy-carbonara': 'mild',
    'buldak-jjajang': 'mild',
    'buldak-habanero-lime': 'extra-hot',
    'buldak-stew-type': 'extra-hot'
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
    if (Object.prototype.hasOwnProperty.call(spiceLevelLimits, selectedNoodle.value) && !selectedSpice) {
        cartMessage.textContent = 'Please select a spice level.';
        return;
    }

    const address = selectedOrderType.value === 'delivery' ? addressInput.value.trim() : '';
    if (selectedOrderType.value === 'delivery' && !address) {
        cartMessage.textContent = 'Please enter your delivery address.';
        addressInput.focus();
        return;
    }

    const recipientName = selectedOrderType.value === 'delivery' ? recipientNameInput.value.trim() : '';
    if (selectedOrderType.value === 'delivery' && !recipientName) {
        cartMessage.textContent = 'Please enter the recipient name.';
        recipientNameInput.focus();
        return;
    }

    const recipientPhone = selectedOrderType.value === 'delivery' ? recipientPhoneInput.value.trim() : '';
    if (selectedOrderType.value === 'delivery' && !recipientPhoneInput.checkValidity()) {
        updateRecipientPhoneError(recipientPhoneInput, recipientPhoneError, true);
        cartMessage.textContent = '';
        recipientPhoneInput.focus();
        return;
    }

    const tableNumber = selectedOrderType.value === 'dine-in' ? tableInput.value.trim() : '';
    if (selectedOrderType.value === 'dine-in' &&
        !tableInput.checkValidity()) {
        updateTableNumberError(tableInput, tableError, true);
        cartMessage.textContent = '';
        tableInput.focus();
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cartItems') || '{"items":[],"orderType":"","address":"","recipientName":"","recipientPhone":"","tableNumber":"","payment":""}');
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
    cart.recipientName = recipientName;
    cart.recipientPhone = recipientPhone;
    cart.tableNumber = tableNumber;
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
    'creamy-carbonara': 10,
    'chapaghetti': 10,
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
    'buldak-original': 'Buldak 2X Spicy',
    'buldak-carbonara': 'Buldak Cheese',
    'chapagetti': 'Buldak Original',
    'buldak-carbonara-original': 'Buldak Carbonara',
    'creamy-carbonara': 'Creamy Carbonara',
    'chapaghetti': 'Chapagetti'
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

function updateSpiceOptions() {
    const selectedNoodle = document.querySelector('input[name="noodle"]:checked');
    const spiceRadios = document.querySelectorAll('input[name="spice"]');
    const spiceFieldset = document.getElementById('spice-level-options');
    const maximumLevel = selectedNoodle === null ? undefined : spiceLevelLimits[selectedNoodle.value];
    const maximumIndex = maximumLevel === undefined ? -1 : spiceLevels.indexOf(maximumLevel);
    spiceFieldset.hidden = maximumIndex < 0;

    spiceRadios.forEach(function (radio, index) {
        const isAvailable = index <= maximumIndex;
        radio.disabled = !isAvailable;
        radio.parentElement.hidden = !isAvailable;
        if (!isAvailable) {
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




// Show the detail field required for the selected order type.
orderTypeRadios.forEach(function (radio) {
    radio.addEventListener('change', function () {
        cartMessage.textContent = '';
        cartMessage.classList.remove('success');

        const isDelivery = radio.value === 'delivery';
        const isDineIn = radio.value === 'dine-in';
        addressSection.hidden = !isDelivery;
        addressInput.required = isDelivery;
        recipientNameInput.required = isDelivery;
        recipientPhoneInput.required = isDelivery;
        tableSection.hidden = !isDineIn;
        tableInput.required = isDineIn;
        setInlineFieldError(recipientPhoneInput, recipientPhoneError, false);
        setInlineFieldError(tableInput, tableError, false);

        if (!isDelivery) {
            addressInput.value = '';
            recipientNameInput.value = '';
            recipientPhoneInput.value = '';
        }
        if (!isDineIn) {
            tableInput.value = '';
        }
    });
});

addressInput.addEventListener('input', function () {
    cartMessage.textContent = '';
    cartMessage.classList.remove('success');
});

[recipientNameInput, recipientPhoneInput].forEach(function (input) {
    input.addEventListener('input', function () {
        cartMessage.textContent = '';
        cartMessage.classList.remove('success');
    });
});

recipientPhoneInput.addEventListener('input', function () {
    updateRecipientPhoneError(recipientPhoneInput, recipientPhoneError, false);
});
recipientPhoneInput.addEventListener('blur', function () {
    updateRecipientPhoneError(recipientPhoneInput, recipientPhoneError, true);
});
tableInput.addEventListener('input', function () {
    updateTableNumberError(tableInput, tableError, false);
});
tableInput.addEventListener('blur', function () {
    updateTableNumberError(tableInput, tableError, true);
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
            addressInput.required = true;
            recipientNameInput.required = true;
            recipientPhoneInput.required = true;
            addressInput.value = sessionStorage.getItem('deliveryAddress') || '';
            recipientNameInput.value = sessionStorage.getItem('deliveryRecipientName') || '';
            recipientPhoneInput.value = sessionStorage.getItem('deliveryRecipientPhone') || '';
        } else if (savedOrderType === 'dine-in') {
            tableSection.hidden = false;
            tableInput.required = true;
            tableInput.value = sessionStorage.getItem('dineInTableNumber') || '';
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
