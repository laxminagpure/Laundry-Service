let cart = [];

const addButtons = document.querySelectorAll('.add-btn');
const cartTableBody = document.getElementById('cart-items');
const emptyCartDiv = document.getElementById('empty-cart');
const totalAmountDisplay = document.getElementById('total-amount');

const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email-id');
const phoneInput = document.getElementById('phone-no');
const bookBtn = document.getElementById('book-now-btn');
const errorMessage = document.getElementById('error-message');
const successMessage = document.getElementById('message');

bookBtn.style.opacity = '0.5';
bookBtn.style.cursor = 'not-allowed';

function updateCart() {
    cartTableBody.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        emptyCartDiv.style.display = 'block';
    } else {
        emptyCartDiv.style.display = 'none';
    }

    cart.forEach((item, index) => {
        total += item.price;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
        `;
        cartTableBody.appendChild(row);
    });

    totalAmountDisplay.innerText = `₹${total}`;
}

addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const row = e.target.closest('.service-row');
        const name = row.querySelector('.service-name').innerText.trim();
        const priceText = row.querySelector('.price').innerText.replace(/[^\d]/g, '');
        const price = parseInt(priceText);

        const itemIndex = cart.findIndex(item => item.name === name);

        if (itemIndex === -1) {
            cart.push({ name: name, price: price });
            button.innerHTML = `<ion-icon name="remove-circle-outline" id="circleicon"></ion-icon>Remove`;
            button.style.backgroundColor = '#ff4d4d';
            button.style.color = 'white';
        } else {
            cart.splice(itemIndex, 1);
            button.innerHTML = `<ion-icon name="add-circle-outline" id="circleicon"></ion-icon>Add Item`;
            button.style.backgroundColor = 'rgba(238, 232, 232, 0.953)';
            button.style.color = 'rgba(86, 84, 84, 0.953)';
        }

        updateCart();
    });
});

function validateForm() {
    if (fullNameInput.value.trim() !== '' && emailInput.value.trim() !== '' && phoneInput.value.trim() !== '') {
        bookBtn.style.opacity = '1';
        bookBtn.style.cursor = 'pointer';
        return true;
    } else {
        bookBtn.style.opacity = '0.5';
        bookBtn.style.cursor = 'not-allowed';
        return false;
    }
}

fullNameInput.addEventListener('input', validateForm);
emailInput.addEventListener('input', validateForm);
phoneInput.addEventListener('input', validateForm);

bookBtn.addEventListener('click', () => {
    errorMessage.innerText = '';
    successMessage.innerText = '';

    if (!validateForm()) {
        errorMessage.innerText = '⚠️ Fill the information!';
        errorMessage.style.color = 'red';
        return;
    }

    successMessage.innerText = '🎉 Thank you for booking!';
    successMessage.style.color = 'green';

    fullNameInput.value = '';
    emailInput.value = '';
    phoneInput.value = '';
    validateForm();
});
const subscribeBtn = document.getElementById('subscibe-button');
const subscriberName = document.getElementById('text1');
const subscriberEmail = document.getElementById('text2');

subscribeBtn.addEventListener('click', () => {
    if (subscriberName.value.trim() === '' || subscriberEmail.value.trim() === '') {
        alert('⚠️ Please fill in your name and email to join the club!');
        return;
    }

    alert(`✨ Awesome! Thank you for subscribing, ${subscriberName.value.trim()}! Welcome to the fresh clothes inner circle. 🧺🚀`);
    
    subscriberName.value = '';
    subscriberEmail.value = '';
});
