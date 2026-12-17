'use strict';

const MIN = 1;
const MAX = 10000;

const TARIFFS = {
  black: { name: 'Ч/б печать A4', price: 5 },
  color: { name: 'Цветная печать A4', price: 15 },
  pack100: { name: 'Пакет «100 страниц ч/б»', price: 350 }
};

const form = document.getElementById('calculator-form');
const quantityInput = document.getElementById('quantity');
const errorElement = document.getElementById('quantity-error');
const serviceErrorElement = document.getElementById('service-error');
const resultElement = document.getElementById('result');
const formulaElement = document.getElementById('formula');
const totalElement = document.getElementById('total');
const serviceInputs = document.querySelectorAll('input[name="service"]');

function calculatePrice(serviceCode, quantity) {
  const tariff = TARIFFS[serviceCode];

  if (!tariff) {
    return null;
  }

  const total = tariff.price * quantity;

  return {
    price: tariff.price,
    quantity: quantity,
    total: total,
    formula: tariff.price + ' ₽ × ' + quantity + ' = ' + total + ' ₽'
  };
}

function validateQuantity(rawValue) {
  const value = rawValue.trim();

  if (value === '') {
    return { valid: false, message: 'Введите количество' };
  }

  if (!/^-?\d+$/.test(value)) {
    return { valid: false, message: 'Количество должно быть целым числом' };
  }

  const quantity = Number(value);

  if (quantity < MIN) {
    return { valid: false, message: 'Минимум 1' };
  }

  if (quantity > MAX) {
    return { valid: false, message: 'Максимум 10 000' };
  }

  return { valid: true, quantity: quantity };
}

function showError(message, target) {
  const element = target || errorElement;
  element.textContent = 'Ошибка: ' + message;
  element.hidden = false;
}

function clearError() {
  errorElement.textContent = '';
  errorElement.hidden = true;
  serviceErrorElement.textContent = '';
  serviceErrorElement.hidden = true;
}

function clearResult() {
  resultElement.hidden = true;
  formulaElement.textContent = '';
  totalElement.textContent = '';
}

function clearFeedback() {
  clearError();
  clearResult();
}

function calculate() {
  clearResult();

  const selectedService = document.querySelector('input[name="service"]:checked');

  if (!selectedService) {
    showError('Выберите услугу', serviceErrorElement);
    return;
  }

  const validation = validateQuantity(quantityInput.value);

  if (!validation.valid) {
    showError(validation.message);
    return;
  }

  const result = calculatePrice(selectedService.value, validation.quantity);

  if (!result) {
    showError('Выберите услугу', serviceErrorElement);
    return;
  }

  clearError();
  formulaElement.textContent = result.formula;
  totalElement.textContent = 'Итого: ' + result.total + ' ₽';
  resultElement.hidden = false;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  calculate();
});

quantityInput.addEventListener('input', clearFeedback);

serviceInputs.forEach(function (input) {
  input.addEventListener('change', clearFeedback);
});

quantityInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    calculate();
  }
});
