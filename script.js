const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const translations = {
  en: {
    siteTitle: "AMBER COFFEE",
    metaDescription: "AMBER COFFEE — thoughtfully sourced coffee, baked daily, and served in a warm Copenhagen-inspired cafe.",
    brandHome: "AMBER COFFEE home",
    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    mainNavigation: "Main navigation",
    navMenu: "Menu",
    navRewards: "Rewards",
    navStory: "Our story",
    navGallery: "Gallery",
    navVisit: "Visit",
    cartLabel: "Cart",
    headerCta: "Find a table",
    languageSwitcher: "Language",
    demoNotice: "DEMO WEBSITE — Test order submission only; no payment is processed.",
    heroEyebrow: "Specialty coffee · Copenhagen inspired",
    heroTitleFirst: "Coffee for slow",
    heroTitleLast: "mornings.",
    heroDescription: "Thoughtfully sourced beans, warm pastries, and a quiet place to begin your day.",
    exploreMenu: "Explore our menu",
    heroImageAlt: "Coffee being prepared beside a sunlit window",
    openDaily: "Open daily",
    menuEyebrow: "From the bar",
    menuTitleFirst: "The daily",
    menuTitleLast: "favorites.",
    menuDescription: "Seasonal ingredients, precise brewing, and a little room for indulgence.",
    amberLatteAlt: "Amber latte in a ceramic cup",
    houseFavorite: "House favorite",
    amberLatteDescription: "Espresso, caramel, sea salt",
    addToCart: "Add to Cart",
    flatWhiteAlt: "Flat white with latte art",
    flatWhiteDescription: "Double ristretto, silky milk",
    coldBrewAlt: "Cold brew coffee with ice in a glass",
    seasonal: "Seasonal",
    coldBrewDescription: "Cold brew, orange, tonic",
    rewardsEyebrow: "Coffee Rewards",
    rewardsTitleFirst: "Good coffee.",
    rewardsTitleLast: "Better rewards.",
    rewardsDescription: "Earn 10 points for every €1 spent. Reach 500 points and enjoy a free Flat White.",
    pointsBalance: "YOUR POINTS BALANCE",
    rewardProgress: "Progress to free Flat White",
    redeemReward: "Redeem Free Flat White · 500 POINTS",
    pointsUnit: "POINTS",
    rewardReady: "Free Flat White reward is ready in your cart.",
    rewardRedeemed: "Reward redeemed — 500 POINTS deducted. Your free Flat White is in the cart.",
    rewardRefunded: "Free Flat White removed. 500 POINTS returned to your balance.",
    rewardUsed: "Your free Flat White reward was used in this order.",
    storyImageAlt: "Warm and welcoming interior of a neighborhood coffee shop",
    storyEyebrow: "Our story",
    storyTitleFirst: "Made with care,",
    storyTitleLast: "shared with warmth.",
    storyParagraphFirst: "AMBER began with a simple belief: daily rituals deserve more care. We roast in small batches, bake before sunrise, and know our regulars by name.",
    storyParagraphSecond: "Our beans come from independent growers, and our room is designed for unhurried conversations, good work, and another cup.",
    meetCafe: "Meet our café",
    galleryEyebrow: "A look inside",
    galleryTitleFirst: "Life at",
    galleryImageOneAlt: "Coffee shop table by a window",
    galleryImageTwoAlt: "Barista preparing coffee",
    galleryImageThreeAlt: "Friends enjoying coffee together",
    visitEyebrow: "Come by",
    visitTitleFirst: "Your corner",
    visitTitleLast: "is waiting.",
    findUs: "Find us",
    getDirections: "Get directions",
    directionsEyebrow: "Plan your visit",
    directionsTitle: "Choose a map",
    directionsDescription: "Select a navigation service for directions to AMBER COFFEE.",
    openDirections: "Open directions",
    closeDirections: "Close directions",
    directionsFindingLocation: "Finding your location…",
    directionsLocationReady: "Location found. Tap the map option again to open directions.",
    directionsLocationDenied: "Location permission was denied. Open the map without your location and enter your starting point manually.",
    directionsInsecureContext: "Location access requires HTTPS or localhost. Open the map without your location and enter your starting point manually.",
    directionsLocationUnavailable: "We couldn't access your location. Open the map without it and enter your starting point manually.",
    directionsDestinationOnly: "Open map without current location",
    shoppingCenterAddress: "Kosino Park Shopping Center",
    streetAddress: "1A Svyatoozerskaya Street, Moscow, Russia, 111675",
    openingHours: "Opening hours",
    weekdays: "Mon–Fri",
    weekends: "Sat–Sun",
    sayHello: "Say hello",
    cartTitle: "Your cart",
    closeCart: "Close cart",
    total: "Total",
    checkout: "Checkout",
    emptyCart: "Your cart is waiting for coffee.",
    quantityFor: "Quantity for {{name}}",
    removeItem: "Remove",
    decreaseQuantity: "Decrease {{name}} quantity",
    increaseQuantity: "Increase {{name}} quantity",
    removeFreeFlatWhite: "Remove free Flat White",
    quantityFreeFlatWhite: "Quantity for free Flat White",
    cartCountOne: "{{count}} item",
    cartCountMany: "{{count}} items",
    closeCheckout: "Close checkout",
    completeOrder: "Complete your order",
    orderTitleFirst: "Order",
    orderTitleLast: "details.",
    fullName: "Full Name",
    fullNameError: "Please enter your full name.",
    phoneNumber: "Phone Number",
    phoneError: "Please enter your phone number.",
    email: "Email",
    optional: "(optional)",
    emailError: "Please enter a valid email.",
    checkoutSending: "Submitting your order…",
    checkoutUnavailable: "We couldn't submit your order. Please try again.",
    checkoutRateLimited: "Too many attempts. Please wait a few minutes and try again.",
    checkoutRejected: "Please check your details and cart, then try again.",
    checkoutRewardUnsupported: "Remove the local reward from your cart before placing this order.",
    pickup: "Pickup",
    pickupAtCafe: "Pickup at AMBER COFFEE",
    pickupTime: "Kosino Park Shopping Center · 1A Svyatoozerskaya Street, Moscow, Russia, 111675 · Ready in 15–20 min",
    placeOrder: "Place Order",
    orderSummary: "Order summary",
    yourOrder: "Your order",
    quantitySummary: "Quantity: {{quantity}}",
    orderConfirmed: "Order confirmed",
    thankYou: "Thank you.",
    pickupConfirmation: "Your coffee will be ready for pickup at AMBER COFFEE.",
    orderNumber: "Order {{number}}",
    pointsEarned: "POINTS EARNED: +{{points}} POINTS",
    done: "Done",
    socialMedia: "Social media",
    freeFlatWhiteReward: "FLAT WHITE — FREE REWARD"
  },
  ru: {
    siteTitle: "AMBER COFFEE",
    metaDescription: "AMBER COFFEE — спешелти-кофе из отборных зёрен, свежая выпечка и уютная атмосфера с вдохновением из Копенгагена.",
    brandHome: "На главную AMBER COFFEE",
    openNavigation: "Открыть меню навигации",
    closeNavigation: "Закрыть меню навигации",
    mainNavigation: "Основная навигация",
    navMenu: "Меню",
    navRewards: "Бонусы",
    navStory: "О нас",
    navGallery: "Галерея",
    navVisit: "Как нас найти",
    cartLabel: "Корзина",
    headerCta: "Найти столик",
    languageSwitcher: "Выбор языка",
    demoNotice: "ДЕМО-ВЕРСИЯ — отправка тестового заказа; оплата не производится.",
    heroEyebrow: "Спешелти-кофе · вдохновлено Копенгагеном",
    heroTitleFirst: "Кофе для неспешного",
    heroTitleLast: "утра.",
    heroDescription: "Отборные зёрна, свежая выпечка и уютное место, где приятно начать день.",
    exploreMenu: "Смотреть меню",
    heroImageAlt: "Приготовление кофе у залитого солнцем окна",
    openDaily: "Открыты ежедневно",
    menuEyebrow: "Из нашей кофейни",
    menuTitleFirst: "Любимое на каждый",
    menuTitleLast: "день.",
    menuDescription: "Сезонные ингредиенты, точность приготовления и немного места для удовольствия.",
    amberLatteAlt: "Латте Amber в керамической чашке",
    houseFavorite: "Любимый напиток",
    amberLatteDescription: "Эспрессо, карамель, морская соль",
    addToCart: "В корзину",
    flatWhiteAlt: "Флэт уайт с латте-артом",
    flatWhiteDescription: "Двойной ристретто, нежная молочная пена",
    coldBrewAlt: "Колд брю со льдом в стакане",
    seasonal: "Сезонное",
    coldBrewDescription: "Колд брю, апельсин, тоник",
    rewardsEyebrow: "Бонусная программа",
    rewardsTitleFirst: "Хороший кофе.",
    rewardsTitleLast: "Больше бонусов.",
    rewardsDescription: "Получайте 10 баллов за каждый потраченный 1 €. Накопите 500 баллов и получите Flat White за наш счёт.",
    pointsBalance: "ВАШ БАЛАНС БАЛЛОВ",
    rewardProgress: "До бесплатного Flat White",
    redeemReward: "Получить бесплатный Flat White · 500 БАЛЛОВ",
    pointsUnit: "БАЛЛОВ",
    rewardReady: "Бесплатный Flat White уже ждёт вас в корзине.",
    rewardRedeemed: "Награда получена: списано 500 баллов. Бесплатный Flat White добавлен в корзину.",
    rewardRefunded: "Flat White удалён. 500 баллов возвращены на ваш бонусный счёт.",
    rewardUsed: "Бесплатный Flat White использован в этом заказе.",
    storyImageAlt: "Тёплый и уютный интерьер кофейни по соседству",
    storyEyebrow: "Наша история",
    storyTitleFirst: "С заботой",
    storyTitleLast: "и теплом.",
    storyParagraphFirst: "AMBER появилась из простой идеи: ежедневные ритуалы заслуживают особого внимания. Мы обжариваем кофе небольшими партиями, печём до рассвета и знаем постоянных гостей по именам.",
    storyParagraphSecond: "Мы закупаем зёрна у независимых производителей, а в кофейне создали пространство для неспешных разговоров, работы и ещё одной чашки.",
    meetCafe: "Загляните к нам",
    galleryEyebrow: "Загляните внутрь",
    galleryTitleFirst: "Жизнь в",
    galleryImageOneAlt: "Столик у окна в кофейне",
    galleryImageTwoAlt: "Бариста готовит кофе",
    galleryImageThreeAlt: "Друзья вместе пьют кофе",
    visitEyebrow: "Ждём вас",
    visitTitleFirst: "Ваше место",
    visitTitleLast: "уже ждёт.",
    findUs: "Адрес",
    getDirections: "Построить маршрут",
    directionsEyebrow: "Как добраться",
    directionsTitle: "Выберите карту",
    directionsDescription: "Выберите сервис навигации, чтобы построить маршрут до AMBER COFFEE.",
    openDirections: "Построить маршрут",
    closeDirections: "Закрыть окно маршрута",
    directionsFindingLocation: "Определяем ваше местоположение…",
    directionsLocationReady: "Местоположение определено. Нажмите на выбранную карту ещё раз, чтобы открыть маршрут.",
    directionsLocationDenied: "Доступ к геолокации запрещён. Откройте карту без моего местоположения и укажите начальную точку вручную.",
    directionsInsecureContext: "Для доступа к геолокации нужен HTTPS или localhost. Откройте карту без моего местоположения и укажите начальную точку вручную.",
    directionsLocationUnavailable: "Не удалось определить ваше местоположение. Откройте карту без него и укажите начальную точку вручную.",
    directionsDestinationOnly: "Открыть карту без моего местоположения",
    shoppingCenterAddress: "ТЦ «Косино Парк»",
    streetAddress: "Россия, Москва, улица Святоозёрская, 1А, 111675",
    openingHours: "Часы работы",
    weekdays: "Пн–Пт",
    weekends: "Сб–Вс",
    sayHello: "Свяжитесь с нами",
    cartTitle: "Ваша корзина",
    closeCart: "Закрыть корзину",
    total: "Итого",
    checkout: "Оформить заказ",
    emptyCart: "В корзине пока нет кофе.",
    quantityFor: "Количество: {{name}}",
    removeItem: "Удалить",
    decreaseQuantity: "Уменьшить количество: {{name}}",
    increaseQuantity: "Увеличить количество: {{name}}",
    removeFreeFlatWhite: "Удалить бесплатный Flat White",
    quantityFreeFlatWhite: "Количество бесплатных Flat White",
    cartCountOne: "{{count}} товар",
    cartCountFew: "{{count}} товара",
    cartCountMany: "{{count}} товаров",
    closeCheckout: "Закрыть оформление заказа",
    completeOrder: "Оформление заказа",
    orderTitleFirst: "Детали",
    orderTitleLast: "заказа.",
    fullName: "Имя и фамилия",
    fullNameError: "Укажите имя и фамилию.",
    phoneNumber: "Номер телефона",
    phoneError: "Укажите номер телефона.",
    email: "Электронная почта",
    optional: "(необязательно)",
    emailError: "Укажите корректный адрес электронной почты.",
    checkoutSending: "Отправляем заказ…",
    checkoutUnavailable: "Не удалось отправить заказ. Попробуйте ещё раз.",
    checkoutRateLimited: "Слишком много попыток. Подождите несколько минут и попробуйте снова.",
    checkoutRejected: "Проверьте данные и состав корзины, затем попробуйте ещё раз.",
    checkoutRewardUnsupported: "Удалите локальную награду из корзины перед оформлением заказа.",
    pickup: "Самовывоз",
    pickupAtCafe: "Самовывоз из AMBER COFFEE",
    pickupTime: "ТЦ «Косино Парк», Россия, Москва, улица Святоозёрская, 1А, 111675 · Будет готово через 15–20 минут",
    placeOrder: "Подтвердить заказ",
    orderSummary: "Состав заказа",
    yourOrder: "Ваш заказ",
    quantitySummary: "Количество: {{quantity}}",
    orderConfirmed: "Заказ подтверждён",
    thankYou: "Спасибо!",
    pickupConfirmation: "Ваш кофе будет ждать вас в AMBER COFFEE.",
    orderNumber: "Заказ {{number}}",
    pointsEarned: "НАЧИСЛЕНО БАЛЛОВ: +{{points}}",
    done: "Готово",
    socialMedia: "Социальные сети",
    freeFlatWhiteReward: "FLAT WHITE — БЕСПЛАТНАЯ НАГРАДА"
  }
};

let language = "en";
try {
  language = localStorage.getItem("amberLanguage") === "ru" ? "ru" : "en";
} catch {
  language = "en";
}

function t(key, values) {
  let text = translations[language][key] || translations.en[key] || key;
  if (values) {
    Object.keys(values).forEach((name) => {
      text = text.replaceAll(`{{${name}}}`, values[name]);
    });
  }
  return text;
}

function pointsWord(count) {
  if (language === "en") return t("pointsUnit");

  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;
  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return "БАЛЛОВ";
  if (lastDigit === 1) return "БАЛЛ";
  if (lastDigit >= 2 && lastDigit <= 4) return "БАЛЛА";
  return "БАЛЛОВ";
}

function applyStaticTranslations() {
  document.documentElement.lang = language;
  document.title = t("siteTitle");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.content = t(element.dataset.i18nContent);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = t(element.dataset.i18nAlt);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

applyStaticTranslations();

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    language = button.dataset.language;
    try {
      localStorage.setItem("amberLanguage", language);
    } catch {
      // The selected language still applies for this page view if storage is unavailable.
    }
    applyStaticTranslations();
    renderCart();
    renderRewards();
    renderOrderSummary();
    renderOrderConfirmation();
  });
});

const directionsTrigger = document.querySelector(".get-directions");
const directionsModal = document.querySelector(".directions-modal");
const directionsBackdrop = document.querySelector(".directions-backdrop");
const directionsClose = document.querySelector(".directions-close");
const directionsStatus = document.querySelector("#directions-status");
const directionsFallback = document.querySelector("#directions-fallback");
const directionsOptions = document.querySelectorAll(".directions-option[data-map-provider]");
const directionsDestinationAddress = "Kosino Park Shopping Center, 1A Svyatoozerskaya Street, Moscow, Russia, 111675";
const directionsDestination = {
  latitude: 55.715179,
  longitude: 37.883839,
  twoGisId: "70000001024116303"
};
const directionsFallbackUrls = {
  google: "https://www.google.com/maps/dir/?api=1&destination=Kosino%20Park%20Shopping%20Center%2C%201A%20Svyatoozerskaya%20Street%2C%20Moscow%2C%20Russia%2C%20111675&travelmode=driving",
  yandex: "https://yandex.ru/maps/?pt=37.883839%2C55.715179&z=17",
  "two-gis": "https://2gis.ru/moscow/directions/tab/car/points/%7C37.883839%2C55.715179%3B70000001024116303"
};
let directionsAttempt = 0;
let previousPageOverflow = "";

function clearDirectionsFeedback() {
  directionsStatus.removeAttribute("data-i18n");
  directionsStatus.textContent = "";
  directionsFallback.hidden = true;
  directionsFallback.removeAttribute("href");
  resetDirectionsOptions();
}

function resetDirectionsOptions() {
  directionsOptions.forEach((option) => {
    option.href = directionsFallbackUrls[option.dataset.mapProvider];
    option.removeAttribute("data-route-ready");
    option.classList.remove("selected");
  });
}

function showDirectionsFailure(provider, attempt, messageKey = "directionsLocationUnavailable") {
  if (attempt !== directionsAttempt) return;

  directionsStatus.dataset.i18n = messageKey;
  directionsStatus.textContent = t(messageKey);
  directionsFallback.href = directionsFallbackUrls[provider];
  directionsFallback.hidden = false;
}

function buildDirectionsUrl(provider, coordinates) {
  const { latitude, longitude } = coordinates;

  if (provider === "google") {
    const params = new URLSearchParams({
      api: "1",
      origin: `${latitude},${longitude}`,
      destination: directionsDestinationAddress,
      travelmode: "driving"
    });
    return `https://www.google.com/maps/dir/?${params.toString()}`;
  }

  if (provider === "yandex") {
    const params = new URLSearchParams({
      rtext: `${latitude},${longitude}~${directionsDestination.latitude},${directionsDestination.longitude}`,
      rtt: "auto"
    });
    return `https://yandex.ru/maps/?${params.toString()}`;
  }

  const origin = `${longitude},${latitude}`;
  const destination = `${directionsDestination.longitude},${directionsDestination.latitude};${directionsDestination.twoGisId}`;
  const points = encodeURIComponent(`${origin}|${destination}`);
  return `https://2gis.ru/moscow/directions/tab/car/points/${points}`;
}

function openDirectionsModal() {
  clearDirectionsFeedback();
  previousPageOverflow = document.body.style.overflow;
  directionsModal.classList.add("open");
  directionsBackdrop.classList.add("open");
  directionsModal.setAttribute("aria-hidden", "false");
  directionsBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  directionsClose.focus({ preventScroll: true });
}

function closeDirectionsModal() {
  directionsAttempt += 1;
  directionsModal.classList.remove("open");
  directionsBackdrop.classList.remove("open");
  directionsModal.setAttribute("aria-hidden", "true");
  directionsBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = previousPageOverflow;
  resetDirectionsOptions();
  directionsTrigger.focus();
}

directionsTrigger.addEventListener("click", openDirectionsModal);
directionsClose.addEventListener("click", closeDirectionsModal);
directionsBackdrop.addEventListener("click", closeDirectionsModal);

directionsOptions.forEach((option) => {
  option.addEventListener("click", (event) => {
    if (option.dataset.routeReady === "true") {
      option.removeAttribute("data-route-ready");
      return;
    }

    event.preventDefault();
    const provider = option.dataset.mapProvider;
    const attempt = ++directionsAttempt;

    resetDirectionsOptions();
    option.classList.add("selected");
    directionsFallback.hidden = true;
    directionsFallback.removeAttribute("href");
    directionsStatus.dataset.i18n = "directionsFindingLocation";
    directionsStatus.textContent = t("directionsFindingLocation");

    if (window.isSecureContext === false || !navigator.geolocation) {
      showDirectionsFailure(
        provider,
        attempt,
        window.isSecureContext === false ? "directionsInsecureContext" : "directionsLocationUnavailable"
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (attempt === directionsAttempt) {
          const routeUrl = buildDirectionsUrl(provider, position.coords);
          if (window.matchMedia("(pointer: coarse)").matches) {
            option.href = routeUrl;
            option.dataset.routeReady = "true";
            directionsStatus.dataset.i18n = "directionsLocationReady";
            directionsStatus.textContent = t("directionsLocationReady");
          } else {
            window.location.assign(routeUrl);
          }
        }
      },
      (error) => showDirectionsFailure(
        provider,
        attempt,
        error.code === 1 ? "directionsLocationDenied" : "directionsLocationUnavailable"
      ),
      { enableHighAccuracy: false, maximumAge: 0, timeout: 10000 }
    );
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", t(isOpen ? "closeNavigation" : "openNavigation"));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", t("openNavigation"));
  });
});

const cartToggle = document.querySelector(".cart-toggle");
const cartPanel = document.querySelector(".cart-panel");
const cartBackdrop = document.querySelector(".cart-backdrop");
const cartClose = document.querySelector(".cart-close");
const cartItemsContainer = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total strong");

let cart = {};

try {
  cart = JSON.parse(localStorage.getItem("amberCoffeeCart")) || {};
} catch {
  cart = {};
}

function saveCart() {
  localStorage.setItem("amberCoffeeCart", JSON.stringify(cart));
}

function openCart() {
  cartPanel.classList.add("open");
  cartBackdrop.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  cartBackdrop.setAttribute("aria-hidden", "false");
  cartToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  cartClose.focus();
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  cartBackdrop.setAttribute("aria-hidden", "true");
  cartToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  cartToggle.focus();
}

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function getRussianCountKey(count) {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return "cartCountMany";
  if (lastDigit === 1) return "cartCountOne";
  if (lastDigit >= 2 && lastDigit <= 4) return "cartCountFew";
  return "cartCountMany";
}

const rewardsBalanceElement = document.querySelector(".rewards-balance");
const rewardsProgressElement = document.querySelector(".rewards-progress");
const rewardsProgressBar = document.querySelector(".rewards-progress span");
const rewardsProgressValue = document.querySelector(".rewards-progress-value");
const redeemRewardButton = document.querySelector(".redeem-reward");
const rewardsMessage = document.querySelector(".rewards-message");

let rewardsBalance = 0;
let creditedOrders = [];
let pendingFlatWhiteReward = false;
let rewardsMessageKey = "";

try {
  rewardsBalance = Number(localStorage.getItem("amberRewardsBalance")) || 0;
  creditedOrders = JSON.parse(localStorage.getItem("amberCreditedOrders")) || [];
  pendingFlatWhiteReward = localStorage.getItem("amberPendingFlatWhiteReward") === "true";
} catch {
  rewardsBalance = 0;
  creditedOrders = [];
  pendingFlatWhiteReward = false;
}

function saveRewards() {
  localStorage.setItem("amberRewardsBalance", String(rewardsBalance));
  localStorage.setItem("amberCreditedOrders", JSON.stringify(creditedOrders));
  localStorage.setItem("amberPendingFlatWhiteReward", String(pendingFlatWhiteReward));
}

function renderRewards() {
  const progress = Math.min(rewardsBalance, 500);
  rewardsBalanceElement.textContent = `${rewardsBalance} ${pointsWord(rewardsBalance)}`;
  rewardsProgressValue.textContent = progress;
  rewardsProgressBar.style.width = `${(progress / 500) * 100}%`;
  rewardsProgressElement.setAttribute("aria-valuenow", String(progress));
  redeemRewardButton.disabled = rewardsBalance < 500 || pendingFlatWhiteReward;
  rewardsMessage.textContent = rewardsMessageKey ? t(rewardsMessageKey) : "";
}

function restorePendingReward() {
  if (pendingFlatWhiteReward) {
    if (!cart["flat-white-free-reward"]) {
      cart["flat-white-free-reward"] = {
        id: "flat-white-free-reward",
        name: "FLAT WHITE — FREE REWARD",
        price: 0,
        quantity: 1,
        isReward: true
      };
      saveCart();
    }
  } else if (cart["flat-white-free-reward"]) {
    delete cart["flat-white-free-reward"];
    saveCart();
  }
}

redeemRewardButton.addEventListener("click", () => {
  if (rewardsBalance < 500 || pendingFlatWhiteReward) return;

  rewardsBalance -= 500;
  pendingFlatWhiteReward = true;
  cart["flat-white-free-reward"] = {
    id: "flat-white-free-reward",
    name: "FLAT WHITE — FREE REWARD",
    price: 0,
    quantity: 1,
    isReward: true
  };
  saveRewards();
  saveCart();
  rewardsMessageKey = "rewardRedeemed";
  renderRewards();
  renderCart();
});

function renderCart() {
  const items = Object.values(cart);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCountKey = language === "ru" ? getRussianCountKey(itemCount) : (itemCount === 1 ? "cartCountOne" : "cartCountMany");

  cartCount.textContent = itemCount;
  cartCount.setAttribute("aria-label", t(cartCountKey, { count: itemCount }));
  cartTotal.textContent = formatPrice(total);

  if (!items.length) {
    cartItemsContainer.innerHTML = `<div class="cart-empty"><p>${t("emptyCart")}</p></div>`;
    return;
  }

  cartItemsContainer.innerHTML = items.map((item) => {
    const isReward = item.isReward || item.id === "flat-white-free-reward";
    const name = isReward ? t("freeFlatWhiteReward") : item.name;
    const quantityControl = isReward
      ? `<div class="quantity-control reward-quantity" aria-label="${t("quantityFreeFlatWhite")}">
          <button type="button" data-action="decrease" aria-label="${t("removeFreeFlatWhite")}">−</button>
          <span>1</span>
        </div>`
      : `<div class="quantity-control" aria-label="${t("quantityFor", { name })}">
          <button type="button" data-action="decrease" aria-label="${t("decreaseQuantity", { name })}">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="increase" aria-label="${t("increaseQuantity", { name })}">+</button>
        </div>`;
    const removeButton = `<button class="remove-item" type="button" data-action="remove">${t("removeItem")}</button>`;

    return `
      <article class="cart-item" data-cart-id="${item.id}">
        <div>
          <h3>${name}</h3>
          <p class="cart-item-price">${formatPrice(item.price)}</p>
        </div>
        <div class="cart-item-actions">
          ${quantityControl}
          ${removeButton}
        </div>
      </article>
    `;
  }).join("");
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".coffee-card");
    const id = card.dataset.id;

    if (cart[id]) {
      cart[id].quantity += 1;
    } else {
      cart[id] = {
        id,
        name: card.dataset.name,
        price: Number(card.dataset.price),
        quantity: 1
      };
    }

    saveCart();
    renderCart();
    openCart();
  });
});

cartItemsContainer.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const cartItem = actionButton.closest("[data-cart-id]");
  const id = cartItem.dataset.cartId;
  const action = actionButton.dataset.action;
  const item = cart[id];

  if (!item) return;

  if (item.isReward) {
    if (action !== "decrease" && action !== "remove") return;

    delete cart[id];
    if (pendingFlatWhiteReward) {
      rewardsBalance += 500;
      pendingFlatWhiteReward = false;
      rewardsMessageKey = "rewardRefunded";
      saveRewards();
      renderRewards();
    }
    saveCart();
    renderCart();
    return;
  }

  if (action === "increase") {
    item.quantity += 1;
  } else if (action === "decrease") {
    item.quantity -= 1;
    if (item.quantity <= 0) delete cart[id];
  } else if (action === "remove") {
    delete cart[id];
  }

  saveCart();
  renderCart();
});

cartToggle.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.querySelector(".checkout-button").addEventListener("click", () => {
  if (!Object.keys(cart).length) return;

  closeCart();
  openCheckout();
});

const checkoutModal = document.querySelector(".checkout-modal");
const checkoutBackdrop = document.querySelector(".checkout-backdrop");
const checkoutClose = document.querySelector(".checkout-close");
const checkoutForm = document.querySelector(".checkout-form");
const orderItems = document.querySelector(".order-items");
const orderTotal = document.querySelector(".order-total strong");
const confirmation = document.querySelector(".order-confirmation");
const checkoutLayout = document.querySelector(".checkout-layout");
const checkoutStatus = document.querySelector(".checkout-status");
const placeOrderButton = checkoutForm.querySelector(".place-order-button");
const CHECKOUT_ENDPOINT = "https://zubsmsuqrpjajfoknigv.supabase.co/functions/v1/guest-checkout";
let latestOrderNumber = "";
let latestPointsEarned = 0;
let isSubmittingOrder = false;

function showCheckoutStatus(messageKey) {
  checkoutStatus.dataset.i18n = messageKey;
  checkoutStatus.textContent = t(messageKey);
  checkoutStatus.hidden = false;
}

function clearCheckoutStatus() {
  checkoutStatus.hidden = true;
  checkoutStatus.textContent = "";
  checkoutStatus.removeAttribute("data-i18n");
}

function renderOrderSummary() {
  const items = Object.values(cart);
  orderItems.innerHTML = items.map((item) => {
    const name = item.isReward || item.id === "flat-white-free-reward"
      ? t("freeFlatWhiteReward")
      : item.name;

    return `
      <div class="order-item">
        <div>
          ${name}
          <small>${t("quantitySummary", { quantity: item.quantity })}</small>
        </div>
        <strong>${formatPrice(item.price * item.quantity)}</strong>
      </div>
    `;
  }).join("");
  orderTotal.textContent = formatPrice(items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  ));
}

function renderOrderConfirmation() {
  if (!latestOrderNumber) return;

  document.querySelector(".order-number").textContent =
    t("orderNumber", { number: latestOrderNumber });
  document.querySelector(".rewards-earned").textContent =
    t("pointsEarned", { points: latestPointsEarned });
}

function openCheckout() {
  const items = Object.values(cart);
  if (!items.length) return;

  clearCheckoutStatus();
  renderOrderSummary();

  checkoutLayout.hidden = false;
  confirmation.hidden = true;
  checkoutModal.classList.add("open");
  checkoutBackdrop.classList.add("open");
  checkoutModal.setAttribute("aria-hidden", "false");
  checkoutBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  checkoutClose.focus();
}

function closeCheckout() {
  checkoutModal.classList.remove("open");
  checkoutBackdrop.classList.remove("open");
  checkoutModal.setAttribute("aria-hidden", "true");
  checkoutBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  cartToggle.focus();
}

checkoutClose.addEventListener("click", closeCheckout);
checkoutBackdrop.addEventListener("click", closeCheckout);
document.querySelector(".confirmation-close").addEventListener("click", closeCheckout);

checkoutForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!Object.keys(cart).length || isSubmittingOrder) return;

  let isValid = true;
  const fullName = checkoutForm.elements.fullName;
  const phone = checkoutForm.elements.phone;
  const email = checkoutForm.elements.email;

  [fullName, phone].forEach((input) => {
    const label = input.closest("label");
    const invalid = !input.value.trim();
    label.classList.toggle("invalid", invalid);
    if (invalid) isValid = false;
  });

  const emailLabel = email.closest("label");
  const emailInvalid = !email.value.trim() || !email.validity.valid;
  emailLabel.classList.toggle("invalid", Boolean(emailInvalid));
  if (emailInvalid) isValid = false;

  if (!isValid) {
    checkoutForm.querySelector(".invalid input")?.focus();
    return;
  }

  if (Object.values(cart).some((item) => item.isReward || item.id === "flat-white-free-reward")) {
    showCheckoutStatus("checkoutRewardUnsupported");
    return;
  }

  isSubmittingOrder = true;
  placeOrderButton.disabled = true;
  showCheckoutStatus("checkoutSending");

  try {
    let response;
    try {
      response = await fetch(CHECKOUT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.value.trim(),
          email: email.value.trim(),
          phone: phone.value.trim() || null,
          items: Object.values(cart).map((item) => ({
            product_slug: item.id,
            quantity: item.quantity
          })),
          promotion_code: null
        })
      });
    } catch (error) {
      console.error("Guest checkout request failed.", error);
      showCheckoutStatus("checkoutUnavailable");
      return;
    }

    let result;
    try {
      result = await response.json();
    } catch (error) {
      console.error("Guest checkout returned invalid JSON.", error);
      showCheckoutStatus("checkoutUnavailable");
      return;
    }

    if (!response.ok) {
      showCheckoutStatus(response.status === 429
        ? "checkoutRateLimited"
        : [400, 415, 422].includes(response.status)
          ? "checkoutRejected"
          : "checkoutUnavailable");
      return;
    }

    const order = result && typeof result === "object" && !Array.isArray(result)
      ? result.order
      : null;
    if (
      !order
      || typeof order !== "object"
      || typeof order.order_number !== "string"
      || !Number.isSafeInteger(order.total_cents)
      || order.total_cents < 0
    ) {
      console.error("Guest checkout returned an unexpected order response.");
      showCheckoutStatus("checkoutUnavailable");
      return;
    }

    const earnedPoints = Math.floor(order.total_cents / 10);
    if (!creditedOrders.includes(order.order_number)) {
      rewardsBalance += earnedPoints;
      creditedOrders.push(order.order_number);
      saveRewards();
      renderRewards();
    }

    latestOrderNumber = order.order_number;
    latestPointsEarned = earnedPoints;
    renderOrderConfirmation();
    clearCheckoutStatus();
    checkoutLayout.hidden = true;
    confirmation.hidden = false;

    cart = {};
    saveCart();
    renderCart();
    checkoutForm.reset();
    checkoutForm.querySelectorAll(".invalid").forEach((label) => label.classList.remove("invalid"));
    document.querySelector(".confirmation-close").focus();
  } finally {
    isSubmittingOrder = false;
    placeOrderButton.disabled = false;
  }
});

checkoutForm.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", () => {
    input.closest("label")?.classList.remove("invalid");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && directionsModal.classList.contains("open")) {
    closeDirectionsModal();
  }
  if (event.key === "Escape" && cartPanel.classList.contains("open")) {
    closeCart();
  }
  if (event.key === "Escape" && checkoutModal.classList.contains("open")) {
    closeCheckout();
  }
});

restorePendingReward();
if (pendingFlatWhiteReward) {
  rewardsMessageKey = "rewardReady";
}
renderCart();
renderRewards();

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((element) => revealObserver.observe(element));

document.querySelector("#year").textContent = new Date().getFullYear();
