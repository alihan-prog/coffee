'use strict';

const menuItems = [
  {
    id: 'espresso',
    name: 'Эспрессо',
    category: 'coffee',
    categoryLabel: 'Кофе',
    description: 'Насыщенный шот из свежеобжаренной арабики с плотной крема и нотами тёмного шоколада.',
    portion: '40 мл',
    price: 900,
    icon: 'bi-cup-hot',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Cup_of_espresso_02.jpg/960px-Cup_of_espresso_02.jpg',
    calcValue: '900'
  },
  {
    id: 'cappuccino',
    name: 'Капучино',
    category: 'coffee',
    categoryLabel: 'Кофе',
    description: 'Сбалансированный эспрессо с бархатистой молочной пеной и мягким сливочным послевкусием.',
    portion: '250 мл',
    price: 1300,
    icon: 'bi-cup-hot-fill',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/A_cup_of_cappuccino_at_Indooroopilly_Shopping_Centre.JPG/960px-A_cup_of_cappuccino_at_Indooroopilly_Shopping_Centre.JPG',
    calcValue: '1300'
  },
  {
    id: 'latte-alatau',
    name: 'Латте «Алатау»',
    category: 'coffee',
    categoryLabel: 'Кофе',
    description: 'Наш фирменный напиток с нежным молоком, горным мёдом и лёгким ароматом кедрового ореха.',
    portion: '350 мл',
    price: 1400,
    icon: 'bi-stars',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Caffe_Latte_cup.jpg/960px-Caffe_Latte_cup.jpg',
    calcValue: '1400'
  },
  {
    id: 'raf-vanilla',
    name: 'Раф Ванильный',
    category: 'coffee',
    categoryLabel: 'Кофе',
    description: 'Сливочный десертный кофе, взбитый со сливками и натуральной бурбонской ванилью.',
    portion: '350 мл',
    price: 1600,
    icon: 'bi-cloud-fill',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Latte_macchiato_with_coffee_beans.jpg/960px-Latte_macchiato_with_coffee_beans.jpg',
    calcValue: '1600'
  },
  {
    id: 'flat-white',
    name: 'Флэт Уайт',
    category: 'coffee',
    categoryLabel: 'Кофе',
    description: 'Двойная порция эспрессо и тонкий слой глянцевого молока для яркого кофейного вкуса.',
    portion: '220 мл',
    price: 1350,
    icon: 'bi-cup-straw',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Chai_latte%2C_flat_white%2C_and_lemon_cake_-_Pelicano_2024-10-19.jpg/960px-Chai_latte%2C_flat_white%2C_and_lemon_cake_-_Pelicano_2024-10-19.jpg',
    calcValue: '1350'
  },
  {
    id: 'almond-croissant',
    name: 'Миндальный круассан',
    category: 'dessert',
    categoryLabel: 'Десерты',
    description: 'Хрустящее слоёное тесто на сливочном масле с нежным миндальным кремом и лепестками.',
    portion: '110 г',
    price: 1200,
    icon: 'bi-brightness-alt-high',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Almond_croissant_-_Bread_%26_Milk_2024-06-27.jpg/960px-Almond_croissant_-_Bread_%26_Milk_2024-06-27.jpg'
  },
  {
    id: 'san-sebastian',
    name: 'Чизкейк Сан-Себастьян',
    category: 'dessert',
    categoryLabel: 'Десерты',
    description: 'Карамелизированная корочка и кремовая сердцевина из сливочного сыра.',
    portion: '150 г',
    price: 1750,
    icon: 'bi-cake2',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Chestnut_Basque_Cheesecake_-_MOGUMOGU_2024-11-02.jpg/960px-Chestnut_Basque_Cheesecake_-_MOGUMOGU_2024-11-02.jpg'
  },
  {
    id: 'honey-cake',
    name: 'Медовик домашний',
    category: 'dessert',
    categoryLabel: 'Десерты',
    description: 'Тонкие медовые коржи с лёгким сметанно-сливочным кремом по семейному рецепту.',
    portion: '140 г',
    price: 1450,
    icon: 'bi-heart',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Honey_cake_Medovik.jpg'
  }
];

function formatPrice(value) {
  return `${value.toLocaleString('ru-RU')} ₸`;
}

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('mainNavbar');
  const menuGrid = document.getElementById('menuGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Калькулятор
  const calcDrink = document.getElementById('calcDrink');
  const calcDrinkQty = document.getElementById('calcDrinkQty');
  const calcSizeRadios = document.querySelectorAll('input[name="calcSize"]');
  const calcSyrup = document.getElementById('calcSyrup');
  const calcDessert = document.getElementById('calcDessert');
  const calcDessertQty = document.getElementById('calcDessertQty');
  const calcCombo = document.getElementById('calcCombo');
  const applyComboBtn = document.getElementById('applyComboBtn');
  const qtyButtons = document.querySelectorAll('.qty-btn');

  const summaryDrink = document.getElementById('summaryDrink');
  const summarySize = document.getElementById('summarySize');
  const summarySyrup = document.getElementById('summarySyrup');
  const summaryCoffeeSubtotal = document.getElementById('summaryCoffeeSubtotal');
  const summaryDessert = document.getElementById('summaryDessert');
  const summaryDessertSubtotal = document.getElementById('summaryDessertSubtotal');
  const calcTotal = document.getElementById('calcTotal');

  // 1. Тень у фиксированной шапки при прокрутке и закрытие мобильного меню
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  const navbarCollapse = document.getElementById('navbarContent');
  document.querySelectorAll('#navbarContent .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 2. Рендер и фильтрация каталога меню
  function renderMenu(filterCategory = 'all') {
    const filtered = filterCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.category === filterCategory);

    menuGrid.innerHTML = filtered.map((item) => `
      <div class="col-sm-6 col-lg-3">
        <article class="menu-card overflow-hidden">
          <div class="menu-card-img-wrap">
            <img src="${item.image}" alt="${item.name}" class="menu-card-img" loading="lazy">
            <span class="menu-category-badge menu-card-badge">${item.categoryLabel}</span>
          </div>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <h3 class="h5 mb-2">${item.name}</h3>
            <p class="text-muted small mb-3 flex-grow-1">${item.description}</p>
            <div class="d-flex justify-content-between align-items-center pt-2 border-top">
              <span class="small text-muted">${item.portion}</span>
              <span class="menu-price">${formatPrice(item.price)}</span>
            </div>
            <button type="button" class="btn btn-coffee-outline btn-sm mt-3 w-100 select-in-calc" data-item-name="${item.name}" data-item-category="${item.category}">
              Выбрать в калькуляторе
            </button>
          </div>
        </article>
      </div>
    `).join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.filter);
    });
  });

  function selectOptionByName(selectEl, targetName) {
    const matchingOption = Array.from(selectEl.options).find(
      (opt) => opt.dataset.name === targetName
    );
    if (matchingOption) {
      selectEl.value = matchingOption.value;
    }
  }

  menuGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('.select-in-calc');
    if (!btn) return;

    const { itemName, itemCategory } = btn.dataset;
    if (itemCategory === 'coffee') {
      selectOptionByName(calcDrink, itemName);
      if (Number(calcDrinkQty.value) < 1) {
        calcDrinkQty.value = '1';
      }
    } else if (itemCategory === 'dessert') {
      selectOptionByName(calcDessert, itemName);
      if (Number(calcDessertQty.value) < 1) {
        calcDessertQty.value = '1';
      }
    }

    updateCalculator();
    document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
  });

  // 3. Интерактивный калькулятор заказа (кофе + десерты)
  function clampQty(inputEl) {
    const parsed = parseInt(inputEl.value, 10);
    const clamped = Number.isNaN(parsed) ? 0 : Math.min(20, Math.max(0, parsed));
    inputEl.value = String(clamped);
    return clamped;
  }

  function updateCalculator() {
    const selectedDrinkOption = calcDrink.options[calcDrink.selectedIndex];
    const drinkPrice = Number(calcDrink.value);
    const drinkName = selectedDrinkOption.dataset.name;
    const drinkQty = clampQty(calcDrinkQty);

    const selectedSize = document.querySelector('input[name="calcSize"]:checked');
    const sizePrice = Number(selectedSize.value);
    const sizeLabel = selectedSize.dataset.label;

    const selectedSyrupOption = calcSyrup.options[calcSyrup.selectedIndex];
    const syrupPrice = Number(calcSyrup.value);
    const syrupName = selectedSyrupOption.dataset.name;

    const hasCoffee = drinkPrice > 0 && drinkQty > 0;
    const coffeeSubtotal = hasCoffee ? (drinkPrice + sizePrice + syrupPrice) * drinkQty : 0;

    const selectedDessertOption = calcDessert.options[calcDessert.selectedIndex];
    const dessertPrice = Number(calcDessert.value);
    const dessertName = selectedDessertOption.dataset.name;
    const dessertQty = clampQty(calcDessertQty);

    const hasDessert = dessertPrice > 0 && dessertQty > 0;
    const dessertSubtotal = hasDessert ? dessertPrice * dessertQty : 0;

    const subtotal = coffeeSubtotal + dessertSubtotal;
    const total = calcCombo.checked ? Math.round(subtotal * 0.85) : subtotal;

    summaryDrink.textContent = hasCoffee ? `${drinkName} × ${drinkQty}` : 'Не выбран';
    summarySize.textContent = hasCoffee ? sizeLabel : '—';
    summarySyrup.textContent = hasCoffee ? syrupName : '—';
    summaryCoffeeSubtotal.textContent = formatPrice(coffeeSubtotal);

    summaryDessert.textContent = hasDessert ? `${dessertName} × ${dessertQty}` : 'Без десерта';
    summaryDessertSubtotal.textContent = formatPrice(dessertSubtotal);

    calcTotal.textContent = formatPrice(total);
  }

  calcDrink.addEventListener('change', () => {
    if (Number(calcDrink.value) > 0 && Number(calcDrinkQty.value) === 0) {
      calcDrinkQty.value = '1';
    }
    updateCalculator();
  });

  calcDessert.addEventListener('change', () => {
    if (Number(calcDessert.value) > 0 && Number(calcDessertQty.value) === 0) {
      calcDessertQty.value = '1';
    }
    updateCalculator();
  });

  calcSyrup.addEventListener('change', updateCalculator);
  calcCombo.addEventListener('change', updateCalculator);
  calcDrinkQty.addEventListener('input', updateCalculator);
  calcDessertQty.addEventListener('input', updateCalculator);
  calcSizeRadios.forEach((radio) => radio.addEventListener('change', updateCalculator));

  if (applyComboBtn) {
    applyComboBtn.addEventListener('click', () => {
      selectOptionByName(calcDrink, 'Капучино');
      calcDrinkQty.value = '1';
      document.getElementById('sizeM').checked = true;
      selectOptionByName(calcSyrup, 'Без сиропа');
      selectOptionByName(calcDessert, 'Миндальный круассан');
      calcDessertQty.value = '1';
      calcCombo.checked = true;
      updateCalculator();
      document.getElementById('orderCalculatorForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  qtyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetInput = document.getElementById(btn.dataset.target);
      const step = Number(btn.dataset.step);
      const current = clampQty(targetInput);
      targetInput.value = String(Math.min(20, Math.max(0, current + step)));
      updateCalculator();
    });
  });

  // 4. Валидация форм (обратная связь и заказ звонка)
  function setupFormValidation(formId, successAlertId, onValidSubmit) {
    const form = document.getElementById(formId);
    const successAlert = document.getElementById(successAlertId);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        successAlert.classList.add('d-none');
        successAlert.classList.remove('d-flex');
        return;
      }

      form.classList.remove('was-validated');
      form.reset();
      successAlert.classList.remove('d-none');
      successAlert.classList.add('d-flex');

      if (typeof onValidSubmit === 'function') {
        onValidSubmit();
      }
    });
  }

  setupFormValidation('contactForm', 'contactSuccess');
  setupFormValidation('callbackForm', 'callbackSuccess');

  // Сброс уведомления при повторном открытии модального окна
  const callbackModal = document.getElementById('callbackModal');
  callbackModal.addEventListener('hidden.bs.modal', () => {
    const callbackSuccess = document.getElementById('callbackSuccess');
    const callbackForm = document.getElementById('callbackForm');
    callbackSuccess.classList.add('d-none');
    callbackSuccess.classList.remove('d-flex');
    callbackForm.classList.remove('was-validated');
  });

  // 5. Плавное появление блоков при прокрутке
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Инициализация
  renderMenu('all');
  updateCalculator();
});
