(() => {
  const translations = {
    ru: {
      documentTitle: "Предпросмотр панели | AMBER COFFEE",
      documentDescription: "Предпросмотр панели управления AMBER COFFEE.",
      sidebarLabel: "Боковая панель администратора",
      brandLabel: "Публичный сайт AMBER COFFEE",
      workspace: "РАБОЧАЯ ОБЛАСТЬ",
      dashboard: "Главная панель",
      menu: "Меню",
      orders: "Заказы",
      customers: "Клиенты",
      promotions: "Акции",
      websiteContent: "Контент сайта",
      preferences: "Настройки",
      settings: "Настройки",
      teamAccess: "Команда и доступ",
      adminSectionsLabel: "Разделы панели",
      preferencesLabel: "Настройки",
      backToWebsite: "На сайт",
      brandTagline: "С заботой о каждом дне.",
      closeNavigation: "Закрыть меню",
      openNavigation: "Открыть меню",
      adminPreview: "Предпросмотр",
      languageLabel: "Язык интерфейса",
      russian: "Русский",
      english: "Английский",
      viewWebsite: "Сайт",
      ownerProfile: "Предпросмотр профиля владельца",
      signedInProfile: "Профиль администратора",
      owner: "Владелец",
      previewOnly: "Только предпросмотр.",
      previewNotice: "Вход защищён Supabase. Меню подключено; остальные разделы пока остаются предпросмотром.",
      authGateLabel: "Вход в админ-панель AMBER COFFEE",
      authCheckingSession: "Проверяем сессию...",
      authLoginTitle: "Вход в панель управления",
      authLoginDescription: "Войдите с административной почтой и паролем.",
      authEmail: "Электронная почта",
      authPassword: "Пароль",
      authSignIn: "Войти",
      authSignOut: "Выйти",
      authBackToLogin: "Вернуться ко входу",
      authRetry: "Повторить",
      authAccessDeniedEyebrow: "ДОСТУП ОГРАНИЧЕН",
      authAccessDeniedTitle: "Нет доступа к панели",
      authAccessDeniedMessage: "Для этой учётной записи нет активных административных прав. Сессия завершена.",
      authErrorEyebrow: "НЕ УДАЛОСЬ ПРОВЕРИТЬ ДОСТУП",
      authErrorTitle: "Панель временно недоступна",
      authSetupMissing: "Supabase не настроен. Укажите публичный publishable/anon key в конфигурации страницы.",
      authClientUnavailable: "Не удалось загрузить клиент Supabase. Проверьте подключение к сети и повторите попытку.",
      authInvalidConfig: "URL Supabase или публичный ключ настроены некорректно.",
      authSessionCheckFailed: "Не удалось восстановить сессию. Проверьте настройки Supabase и повторите попытку.",
      authAccessCheckFailed: "Не удалось проверить административную роль. Проверьте Supabase Auth и RLS, затем повторите попытку.",
      authSignInFailed: "Не удалось выполнить вход. Проверьте подключение и попробуйте ещё раз.",
      authInvalidCredentials: "Неверная почта или пароль.",
      authEmailNotConfirmed: "Подтвердите адрес электронной почты перед входом.",
      authSignOutFailed: "Не удалось завершить сессию. Попробуйте ещё раз.",
      dashboardEyebrow: "ВАША КОФЕЙНЯ СЕГОДНЯ",
      greeting: "Доброе утро!",
      greetingWithName: "Доброе утро, {name}!",
      dashboardDescription: "Коротко о том, что сегодня происходит в AMBER.",
      dashboardDataNotice: "Supabase не подключён: заказы, клиенты и акции пока недоступны. Показаны пустые состояния, без демонстрационных показателей.",
      requiresSupabase: "Требуется подключение Supabase",
      menuProducts: "Товары меню",
      menuPreviewCount: "Позиции из текущего меню сайта",
      viewAll: "Все заказы",
      noRecentOrders: "Нет данных о заказах. Подключите Supabase, чтобы увидеть реальные записи.",
      viewDetails: "Подробнее",
      popularProducts: "Популярные товары",
      noPopularProducts: "Популярность можно определить после появления реальных заказов.",
      activePromotions: "Активные акции",
      viewPromotions: "К акциям",
      noActivePromotions: "Активные акции не загружены.",
      notifications: "УВЕДОМЛЕНИЯ",
      systemStatus: "Состояние системы",
      supabaseNotConnected: "Заказы, клиенты и акции пока не подключены к Supabase. Раздел меню уже использует реальные данные.",
      totalOrders: "Всего заказов",
      popularProduct: "Популярный напиток",
      noteForToday: "МЫСЛЬ НА СЕГОДНЯ",
      slowerMoment: "Найдите время для спокойной паузы.",
      welcomeCopy: "Хороший кофе, тёплая компания и время насладиться и тем, и другим. Ради этого мы здесь.",
      visitPublicWebsite: "Открыть публичный сайт",
      makeYourselfAtHome: "Добро пожаловать.",
      workspaceCopy: "Здесь появятся инструменты управления. Пока можно посмотреть, что будет в каждом разделе.",
      exploreMenu: "Перейти к разделу меню",
      theGoodThings: "ВСЁ САМОЕ ВКУСНОЕ",
      menuDescription: "Просматривайте и редактируйте позиции меню.",
      menuPreviewTag: "ЛОКАЛЬНЫЙ ПРЕДПРОСМОТР",
      liveMenuTag: "МЕНЮ ИЗ SUPABASE",
      menuSearch: "Поиск по названию",
      menuSearchPlaceholder: "Например, Amber Latte",
      menuCategory: "Категория",
      allCategories: "Все категории",
      categoryCoffee: "Кофе",
      categoryColdBrew: "Колд брю",
      addProduct: "Добавить товар",
      menuProductList: "Товары меню",
      menuDemoNotice: "Изменения доступны только в этом просмотре. Они не сохраняются и не меняют публичный сайт; после обновления исходное меню восстановится.",
      menuLiveNotice: "Меню загружается из Supabase. Сохранённые товары и публикация будут видны на публичном сайте при следующей загрузке.",
      menuLoading: "Загружаем меню из Supabase…",
      menuLoadFailed: "Не удалось загрузить меню. Проверьте подключение и права доступа, затем обновите страницу.",
      menuLoadSucceeded: "Меню загружено из Supabase.",
      menuNoProducts: "В меню пока нет товаров",
      menuNoProductsHelp: "Добавьте товар, чтобы он появился в панели и публичном меню.",
      showingProducts: "Показано",
      productSingular: "товар",
      productFew: "товара",
      productPlural: "товаров",
      noProductsFound: "Ничего не найдено",
      adjustMenuFilters: "Измените запрос или выберите другую категорию.",
      clearFilters: "Сбросить фильтры",
      productPriceLabel: "Цена",
      productAvailable: "Доступен",
      productUnavailable: "Временно недоступен",
      editProduct: "Изменить",
      deleteProduct: "Удалить",
      productSlug: "Slug товара",
      productSlugHelp: "Создаётся из английского названия. При редактировании не меняется, чтобы не нарушить ссылки в корзине.",
      productNameEnglish: "Название на английском",
      productNameRussian: "Название на русском",
      productDescriptionRu: "Описание на русском",
      productDescriptionEn: "Описание на английском",
      productPrice: "Цена, USD",
      productPhotoUpload: "Загрузить фотографию",
      productPhotoUploadHelp: "JPEG, PNG или WebP, не более 5 МБ. Файл будет загружен в amber-public-media.",
      productPhotoUrl: "Или HTTPS-ссылка на фотографию",
      productPhotoHelp: "Оставьте пустым, чтобы сохранить текущее изображение. Для загрузки выберите файл выше.",
      productAvailabilityHelp: "Отметьте, если товар можно заказать.",
      newProductDialogTitle: "Добавить товар",
      editProductDialogTitle: "Изменить товар",
      addToPreview: "Добавить в меню",
      applyToPreview: "Сохранить изменения",
      productAdded: "Товар добавлен в Supabase.",
      productUpdated: "Изменения товара сохранены в Supabase.",
      productDeleted: "Товар удалён из Supabase.",
      productDeleteFailed: "Не удалось удалить товар. Проверьте права доступа и попробуйте ещё раз.",
      productSlugTaken: "Такой slug уже используется. Укажите другой slug.",
      productSavedReloadFailed: "Изменение сохранено, но список не удалось обновить. Перезагрузите страницу.",
      productDeletedReloadFailed: "Товар удалён, но список не удалось обновить. Перезагрузите страницу.",
      productSavedImageCleanupFailed: "Товар сохранён, но старое изображение не удалось удалить из Storage.",
      productDeletedImageCleanupFailed: "Товар удалён, но изображение не удалось удалить из Storage.",
      productSaveFailed: "Не удалось сохранить товар. Проверьте уникальность slug и права доступа.",
      productImageUploadFailed: "Не удалось загрузить изображение в Storage.",
      productImageCleanupFailed: "Сохранение не удалось, а загруженное изображение не получилось удалить. Обратитесь к администратору.",
      closeDialog: "Закрыть окно",
      cancel: "Отмена",
      confirmDeleteProduct: "Удалить «{name}» из текущего предпросмотра? Изменение не затронет публичный сайт.",
      productAddedPreview: "Товар добавлен только в этот предпросмотр. Изменения не сохранены.",
      productUpdatedPreview: "Изменения применены только в этом предпросмотре. Они не сохранены.",
      productDeletedPreview: "Товар удалён только из этого предпросмотра. Изменения не сохранены.",
      productDescriptionMissing: "Описание для этого языка не добавлено.",
      productPhotoUnavailable: "Фотография недоступна",
      productNameRequired: "Введите название товара на английском и русском языках.",
      productNameEnglishRequired: "Введите английское название товара.",
      productNameRussianRequired: "Введите русское название товара.",
      productSlugInvalid: "Slug должен содержать строчные латинские буквы, цифры и дефисы.",
      productCategoryInvalid: "Укажите непустую категорию строчными буквами.",
      productDescriptionRequired: "Добавьте описание хотя бы на одном языке.",
      productImageRequired: "Укажите HTTPS-ссылку или загрузите изображение.",
      productImageChoiceRequired: "Выберите загрузку файла или HTTPS-ссылку, но не оба варианта.",
      invalidProductPhoto: "Укажите корректную HTTPS-ссылку на изображение.",
      invalidProductImageFile: "Выберите JPEG, PNG или WebP размером не более 5 МБ.",
      comingLater: "СКОРО",
      menuManagement: "УПРАВЛЕНИЕ МЕНЮ",
      menuInOnePlace: "Всё меню — в одном месте.",
      menuPlaceholder: "В будущем здесь можно будет управлять товарами, ценами и наличием.",
      freshFromCounter: "СВЕЖЕЕ У КАССЫ",
      ordersDescription: "Просматривайте заказы и их историю.",
      ordersDataNotice: "Список пуст: реальные заказы появятся после подключения базы. Демонстрационные заказы не создаются.",
      searchOrders: "Поиск по номеру или покупателю",
      searchOrdersPlaceholder: "Номер заказа, имя или email",
      filterByStatus: "Статус",
      allStatuses: "Все статусы",
      statusNew: "Новый",
      statusConfirmed: "Подтверждён",
      statusPreparing: "Готовится",
      statusReady: "Готов",
      statusCompleted: "Завершён",
      statusCancelled: "Отменён",
      dateFrom: "С даты",
      dateTo: "По дату",
      orderNumber: "Заказ",
      customer: "Покупатель",
      createdAt: "Дата",
      orderTotal: "Сумма, USD",
      actions: "Действия",
      noOrders: "Заказов пока нет",
      noOrdersHelp: "Нет подключённых данных заказов. Фильтры готовы к работе после подключения Supabase.",
      noMatchingOrders: "Заказы не найдены",
      noMatchingOrdersHelp: "Измените фильтры. Данные не подключены.",
      orderDetails: "ДЕТАЛИ ЗАКАЗА",
      phone: "Телефон",
      orderItems: "Состав заказа",
      noOrderItems: "Позиции заказа появятся вместе с данными.",
      changeStatus: "Изменить статус",
      statusUpdateNeedsBackend: "Обновление статуса требует подключения",
      statusHistory: "История статусов",
      noStatusHistory: "История появится после подключения данных заказов.",
      orderOverview: "Обзор заказов",
      orderOverviewCopy: "Здесь будут статусы заказов и сводка за день.",
      recentOrders: "Последние заказы",
      recentOrdersCopy: "Здесь будет удобно смотреть новые и прошлые заказы.",
      peopleBehindRituals: "ЛЮДИ, КОТОРЫЕ ВЫБИРАЮТ AMBER",
      customersDescription: "Знакомьтесь с людьми, благодаря которым живёт ваша кофейня.",
      customersDataNotice: "Здесь будут только реальные покупатели, оформившие заказ. Сейчас база не подключена.",
      searchCustomers: "Поиск по имени или email",
      searchCustomersPlaceholder: "Имя или email покупателя",
      noCustomerRecords: "Покупателей пока нет",
      noCustomerRecordsHelp: "Список, профили и история заказов появятся после подключения Supabase.",
      noMatchingCustomers: "Покупатели не найдены",
      noMatchingCustomersHelp: "Измените поисковый запрос. Данные не подключены.",
      customerCountLoaded: "Загружено покупателей: {count}",
      viewProfile: "Профиль",
      emailAddress: "Email",
      orderCount: "Заказы",
      customerTotal: "Всего, USD",
      customerProfile: "ПРОФИЛЬ ПОКУПАТЕЛЯ",
      customerOrderHistory: "История заказов",
      noCustomerOrders: "История заказов появится после подключения данных.",
      customerDirectory: "СПИСОК КЛИЕНТОВ",
      regularsRemembered: "Ваших постоянных гостей будут помнить.",
      customerDirectoryCopy: "Профили клиентов и история визитов появятся после подключения данных кофейни.",
      somethingExtra: "НЕБОЛЬШОЙ ПОВОД ПОРАДОВАТЬСЯ",
      promotionsDescription: "В будущем здесь будут сезонные предложения и особые поводы.",
      previewOnlyTag: "ТОЛЬКО ПРЕДПРОСМОТР",
      promotionDraftNotice: "Формы создают только временный предпросмотр в этой вкладке. Промокоды не активируются и не сохраняются без Supabase.",
      promotionTabs: "Тип акции",
      codePromotions: "Скидки по коду",
      createPromotion: "Создать промокод",
      noPromotions: "Промокодов пока нет",
      noPromotionsHelp: "Создайте черновик для предпросмотра. Он не будет применяться к заказам и исчезнет после обновления.",
      seasonalOfferHeading: "Контентные предложения",
      createSeasonalOffer: "Создать предложение",
      seasonalSchemaNote: "В текущей SQL-схеме нет отдельной таблицы сезонных предложений. Черновики ниже существуют только в предпросмотре.",
      noSeasonalOffers: "Сезонных предложений пока нет",
      noSeasonalOffersHelp: "Добавьте временный черновик, чтобы проверить его внешний вид.",
      promotionCode: "Код",
      discountType: "Тип скидки",
      percentDiscount: "Процентная",
      fixedDiscount: "Фиксированная, USD",
      discountValue: "Размер скидки",
      startsAt: "Начало действия",
      expiresAt: "Окончание действия",
      usageLimit: "Лимит использований",
      unlimited: "Без лимита",
      promotionEnabled: "Акция включена в черновике",
      previewToggleOnly: "Переключатель меняет только этот предпросмотр.",
      previewDraft: "Предпросмотр черновика",
      offerTitle: "Заголовок",
      offerDescription: "Описание",
      bannerImageUrl: "Ссылка на изображение",
      promotionInvalidRange: "Дата окончания должна быть позже даты начала.",
      promotionInvalidValue: "Проверьте размер скидки и лимит использований.",
      promotionInvalidCode: "Используйте 2–40 латинских букв, цифр, дефисов или подчёркиваний.",
      invalidImageUrl: "Укажите корректную ссылку на изображение (HTTP или HTTPS).",
      invalidWebsiteUrl: "Укажите корректную ссылку сайта (HTTP или HTTPS).",
      draftAddedNotice: "Черновик добавлен только в предпросмотр. Ничего не сохранено.",
      draftUpdatedNotice: "Черновик обновлён только в предпросмотре. Ничего не сохранено.",
      draftDeletedNotice: "Черновик удалён из предпросмотра. Ничего не сохранено.",
      editDraft: "Изменить черновик",
      deleteDraft: "Удалить черновик",
      activateDraft: "Включить в предпросмотр",
      deactivateDraft: "Отключить в предпросмотр",
      activeLabel: "Активна в предпросмотре",
      inactiveLabel: "Отключена в предпросмотре",
      confirmDeleteDraft: "Удалить этот черновик из текущего предпросмотра?",
      seasonalOffers: "Сезонные предложения",
      seasonalOffersCopy: "Планируйте акции кофейни с ограниченным сроком действия.",
      discountCodes: "Промокоды",
      discountCodesCopy: "Здесь будут собраны промокоды и условия их действия.",
      yourCafeYourStory: "ВАША КОФЕЙНЯ — ВАША ИСТОРИЯ",
      websiteContentDescription: "Редактируйте тексты на русском и английском независимо.",
      contentDraftNotice: "Предпросмотр не публикует и не сохраняет изменения. Для публикации потребуется Supabase.",
      contentLanguages: "Язык контента",
      heroContent: "Главный экран",
      heroHeadline: "Главный заголовок",
      enterHeadline: "Введите заголовок",
      heroSubtitle: "Подзаголовок",
      heroDescriptionLabel: "Описание",
      buttonText: "Текст кнопки",
      clearDraft: "Очистить черновик",
      previewContent: "Предпросмотр",
      contentPreviewEmpty: "Заполните поля и нажмите «Предпросмотр».",
      contentPreviewReady: "Черновик показан только в предпросмотре. Публичный сайт не изменён.",
      contentImageAlt: "Изображение предпросмотра",
      contentTitleRequired: "Добавьте главный заголовок перед предпросмотром.",
      publicWebsite: "ПУБЛИЧНЫЙ САЙТ",
      tellYourStory: "Расскажите свою историю.",
      websiteContentPlaceholder: "В будущем здесь можно будет управлять текстами, изображениями и данными кофейни.",
      viewCurrentWebsite: "Открыть текущую версию сайта",
      theDetails: "ДЕТАЛИ",
      settingsDescription: "Контактные данные и часы работы кофейни.",
      settingsDraftNotice: "Настройки не загружены из базы. Предпросмотр остаётся в этой вкладке и не меняет публичный сайт.",
      cafeDetails: "Данные кофейни",
      cafeName: "Название кофейни",
      addressRussian: "Адрес (RU)",
      addressEnglish: "Адрес (EN)",
      currency: "Валюта",
      currencyUsd: "USD · Доллар США",
      opens: "Открытие",
      closes: "Закрытие",
      monday: "Понедельник",
      tuesday: "Вторник",
      wednesday: "Среда",
      thursday: "Четверг",
      friday: "Пятница",
      saturday: "Суббота",
      sunday: "Воскресенье",
      previewSettings: "Предпросмотр настроек",
      settingsPreviewEmpty: "Заполните данные и выберите предпросмотр.",
      settingsPreviewReady: "Показан черновик настроек. Он не сохранён и не опубликован.",
      previewHours: "Часы работы",
      openingHours: "Часы работы",
      closedLabel: "Закрыто",
      noHoursSet: "Не указано",
      noAddressSet: "Адрес не указан",
      noContactSet: "Не указано",
      invalidHoursRange: "Для каждого рабочего дня время закрытия должно быть позже времени открытия.",
      cafeDetailsCopy: "Адрес, часы работы и контактная информация.",
      preferencesCopy: "Параметры рабочего пространства и уведомлений.",
      yourPeople: "ВАША КОМАНДА",
      teamDescription: "Общее пространство для людей, которые создают AMBER.",
      teamAuthNotice: "Вход выполняется по почте и паролю. Доступ к панели выдаётся отдельно и проверяется через Supabase.",
      teamRole: "Роль приглашённого",
      administratorRole: "Администратор",
      inviteRequiresSupabase: "Пригласить · требуется Supabase",
      role: "Роль",
      accessStatus: "Доступ",
      rolePermissions: "РОЛИ И ПРАВА",
      accessRoles: "Уровни доступа",
      ownerRole: "Владелец",
      ownerPermissions: "Полный доступ, приглашения, роли и настройки.",
      adminPermissions: "Работа с меню, заказами, покупателями, акциями и контентом.",
      emailPasswordAuth: "Вход по почте и паролю",
      emailPasswordAuthHelp: "Вход выполняется через Supabase Auth. Административные права предоставляются отдельно и проверяются серверными политиками.",
      plannedWithSupabase: "ЗАПЛАНИРОВАНО С SUPABASE",
      growYourTeam: "РАСШИРЯЙТЕ КОМАНДУ",
      inviteAdministrator: "Пригласить администратора",
      inviteDescription: "После выдачи доступа администратор сможет войти по электронной почте и паролю.",
      emailPlaceholder: "имя@example.com",
      invitationsComingLater: "Приглашения появятся позже",
      inviteNote: "Приглашения станут доступны после настройки Supabase Auth.",
      authorizedUsers: "ПОЛЬЗОВАТЕЛИ С ДОСТУПОМ",
      whoHasAccess: "У кого есть доступ",
      authorizedCount: "Число пользователей не загружено",
      revokeAccess: "Отозвать доступ",
      inviteEmail: "Электронная почта",
      noAuthorizedUsers: "Пользователи не загружены.",
      previewNoAccess: "Предпросмотр не предоставляет доступ и не проверяет его.",
      securityNote: "Вход и роль проверяются через Supabase. Приглашения и управление доступом пока не подключены."
    },
    en: {
      documentTitle: "Admin preview | AMBER COFFEE",
      documentDescription: "AMBER COFFEE admin dashboard preview.",
      sidebarLabel: "Admin sidebar",
      brandLabel: "AMBER COFFEE public website",
      workspace: "WORKSPACE",
      dashboard: "Dashboard",
      menu: "Menu",
      orders: "Orders",
      customers: "Customers",
      promotions: "Promotions",
      websiteContent: "Website Content",
      preferences: "Preferences",
      settings: "Settings",
      teamAccess: "Team & Access",
      adminSectionsLabel: "Admin sections",
      preferencesLabel: "Preferences",
      backToWebsite: "Back to website",
      brandTagline: "Thoughtfully made, every day.",
      closeNavigation: "Close navigation",
      openNavigation: "Open navigation",
      adminPreview: "Admin preview",
      languageLabel: "Interface language",
      russian: "Russian",
      english: "English",
      viewWebsite: "View website",
      ownerProfile: "Owner profile preview",
      signedInProfile: "Administrator profile",
      owner: "Owner",
      previewOnly: "Preview only.",
      previewNotice: "Admin sign-in is protected by Supabase. The menu is connected; other sections remain preview-only.",
      authGateLabel: "AMBER COFFEE admin sign-in",
      authCheckingSession: "Checking your session...",
      authLoginTitle: "Sign in to the admin panel",
      authLoginDescription: "Sign in with your administrator email and password.",
      authEmail: "Email address",
      authPassword: "Password",
      authSignIn: "Sign in",
      authSignOut: "Sign out",
      authBackToLogin: "Back to sign in",
      authRetry: "Try again",
      authAccessDeniedEyebrow: "ACCESS RESTRICTED",
      authAccessDeniedTitle: "You don't have admin access",
      authAccessDeniedMessage: "This account does not have active administrator privileges. The session has been ended.",
      authErrorEyebrow: "ACCESS COULD NOT BE VERIFIED",
      authErrorTitle: "The admin panel is temporarily unavailable",
      authSetupMissing: "Supabase is not configured. Add the public publishable/anon key to the page configuration.",
      authClientUnavailable: "The Supabase client could not be loaded. Check your connection and try again.",
      authInvalidConfig: "The Supabase URL or public key is invalid.",
      authSessionCheckFailed: "The session could not be restored. Check Supabase configuration and try again.",
      authAccessCheckFailed: "The administrator role could not be verified. Check Supabase Auth and RLS, then try again.",
      authSignInFailed: "Sign-in failed. Check your connection and try again.",
      authInvalidCredentials: "Email or password is incorrect.",
      authEmailNotConfirmed: "Confirm your email address before signing in.",
      authSignOutFailed: "The session could not be ended. Please try again.",
      dashboardEyebrow: "YOUR CAFE AT A GLANCE",
      greeting: "Good morning!",
      greetingWithName: "Good morning, {name}!",
      dashboardDescription: "A little overview of what’s happening at AMBER today.",
      dashboardDataNotice: "Supabase is not connected: orders, customers, and promotions are unavailable. Empty states are shown instead of demo metrics.",
      requiresSupabase: "Supabase connection required",
      menuProducts: "Menu products",
      menuPreviewCount: "Items from the current public menu",
      viewAll: "All orders",
      noRecentOrders: "No order data is available. Connect Supabase to see real records.",
      viewDetails: "Details",
      popularProducts: "Popular products",
      noPopularProducts: "Popularity can be measured once real orders are available.",
      activePromotions: "Active promotions",
      viewPromotions: "View promotions",
      noActivePromotions: "No active promotions are loaded.",
      notifications: "NOTIFICATIONS",
      systemStatus: "System status",
      supabaseNotConnected: "Orders, customers, and promotions are not connected to Supabase yet. The menu uses live data.",
      totalOrders: "Total orders",
      popularProduct: "Popular product",
      noteForToday: "A NOTE FOR TODAY",
      slowerMoment: "Make room for a slower moment.",
      welcomeCopy: "Good coffee, warm company, and a little time to enjoy both. That’s what we’re here for.",
      visitPublicWebsite: "Visit the public website",
      makeYourselfAtHome: "Make yourself at home.",
      workspaceCopy: "Your management tools will live here. For now, explore the sections to see what’s planned.",
      exploreMenu: "Explore the menu section",
      theGoodThings: "THE GOOD THINGS",
      menuDescription: "Browse and manage the products on your cafe menu.",
      menuPreviewTag: "LOCAL PREVIEW",
      liveMenuTag: "MENU FROM SUPABASE",
      menuSearch: "Search by name",
      menuSearchPlaceholder: "For example, Amber Latte",
      menuCategory: "Category",
      allCategories: "All categories",
      categoryCoffee: "Coffee",
      categoryColdBrew: "Cold brew",
      addProduct: "Add product",
      menuProductList: "Menu products",
      menuDemoNotice: "Changes are only shown in this preview. They are not saved or synced to the public website; refreshing restores the original menu.",
      menuLiveNotice: "The menu loads from Supabase. Saved products and publication changes will appear on the public website the next time it loads.",
      menuLoading: "Loading menu from Supabase…",
      menuLoadFailed: "The menu could not be loaded. Check the connection and permissions, then refresh the page.",
      menuLoadSucceeded: "Menu loaded from Supabase.",
      menuNoProducts: "There are no menu products yet",
      menuNoProductsHelp: "Add a product to show it in the admin panel and public menu.",
      showingProducts: "Showing",
      productSingular: "product",
      productFew: "products",
      productPlural: "products",
      noProductsFound: "No products found",
      adjustMenuFilters: "Try a different search or category.",
      clearFilters: "Clear filters",
      productPriceLabel: "Price",
      productAvailable: "Available",
      productUnavailable: "Temporarily unavailable",
      editProduct: "Edit",
      deleteProduct: "Delete",
      productSlug: "Product slug",
      productSlugHelp: "Generated from the English name. It stays fixed when editing to avoid breaking cart links.",
      productNameEnglish: "Name in English",
      productNameRussian: "Name in Russian",
      productDescriptionRu: "Description in Russian",
      productDescriptionEn: "Description in English",
      productPrice: "Price, USD",
      productPhotoUpload: "Upload photo",
      productPhotoUploadHelp: "JPEG, PNG, or WebP up to 5 MB. The file will be uploaded to amber-public-media.",
      productPhotoUrl: "Or HTTPS photo URL",
      productPhotoHelp: "Leave empty to keep the current image. Choose a file above to upload a new one.",
      productAvailabilityHelp: "Select if customers can order this product.",
      newProductDialogTitle: "Add product",
      editProductDialogTitle: "Edit product",
      addToPreview: "Add to menu",
      applyToPreview: "Save changes",
      productAdded: "Product added to Supabase.",
      productUpdated: "Product changes saved to Supabase.",
      productDeleted: "Product deleted from Supabase.",
      productDeleteFailed: "The product could not be deleted. Check access permissions and try again.",
      productSlugTaken: "That slug is already in use. Choose a different slug.",
      productSavedReloadFailed: "The change was saved, but the list could not be refreshed. Reload the page.",
      productDeletedReloadFailed: "The product was deleted, but the list could not be refreshed. Reload the page.",
      productSavedImageCleanupFailed: "The product was saved, but the old Storage image could not be removed.",
      productDeletedImageCleanupFailed: "The product was deleted, but its Storage image could not be removed.",
      productSaveFailed: "The product could not be saved. Check slug uniqueness and access permissions.",
      productImageUploadFailed: "The image could not be uploaded to Storage.",
      productImageCleanupFailed: "Saving failed and the uploaded image could not be removed. Contact an administrator.",
      closeDialog: "Close dialog",
      cancel: "Cancel",
      confirmDeleteProduct: "Remove “{name}” from this preview? This will not affect the public website.",
      productAddedPreview: "Product added to this preview only. Changes have not been saved.",
      productUpdatedPreview: "Changes applied to this preview only. They have not been saved.",
      productDeletedPreview: "Product removed from this preview only. Changes have not been saved.",
      productDescriptionMissing: "No description has been added in this language.",
      productPhotoUnavailable: "Photo unavailable",
      productNameRequired: "Enter the product name in English and Russian.",
      productNameEnglishRequired: "Enter the product name in English.",
      productNameRussianRequired: "Enter the product name in Russian.",
      productSlugInvalid: "The slug must use lowercase Latin letters, numbers, and hyphens.",
      productCategoryInvalid: "Enter a non-empty category using lowercase letters.",
      productDescriptionRequired: "Add a description in at least one language.",
      productImageRequired: "Enter an HTTPS image URL or upload an image.",
      productImageChoiceRequired: "Choose either a file upload or an HTTPS URL, not both.",
      invalidProductPhoto: "Enter a valid HTTPS image URL.",
      invalidProductImageFile: "Choose a JPEG, PNG, or WebP image no larger than 5 MB.",
      comingLater: "COMING LATER",
      menuManagement: "MENU MANAGEMENT",
      menuInOnePlace: "Your menu, all in one place.",
      menuPlaceholder: "Product details, prices, and availability will be managed here in a future version.",
      freshFromCounter: "FRESH FROM THE COUNTER",
      ordersDescription: "Review orders and their status history.",
      ordersDataNotice: "No order records are loaded. Real orders will appear after the database is connected; none are fabricated.",
      searchOrders: "Search by order number or customer",
      searchOrdersPlaceholder: "Order number, name, or email",
      filterByStatus: "Status",
      allStatuses: "All statuses",
      statusNew: "New",
      statusConfirmed: "Confirmed",
      statusPreparing: "Preparing",
      statusReady: "Ready",
      statusCompleted: "Completed",
      statusCancelled: "Cancelled",
      dateFrom: "From date",
      dateTo: "To date",
      orderNumber: "Order",
      customer: "Customer",
      createdAt: "Date",
      orderTotal: "Total, USD",
      actions: "Actions",
      noOrders: "No orders yet",
      noOrdersHelp: "Order data is not connected. Search and filters will work when Supabase is configured.",
      noMatchingOrders: "No matching orders",
      noMatchingOrdersHelp: "Adjust the filters. Order data is not connected.",
      orderDetails: "ORDER DETAILS",
      phone: "Phone",
      orderItems: "Order items",
      noOrderItems: "Order items will appear with connected data.",
      changeStatus: "Change status",
      statusUpdateNeedsBackend: "Status updates require a backend",
      statusHistory: "Status history",
      noStatusHistory: "Status history will appear when order data is connected.",
      orderOverview: "Order overview",
      orderOverviewCopy: "Order status and daily summaries will appear here.",
      recentOrders: "Recent orders",
      recentOrdersCopy: "New and past orders will be easy to find here.",
      peopleBehindRituals: "THE PEOPLE BEHIND THE RITUALS",
      customersDescription: "A thoughtful way to get to know your cafe community.",
      customersDataNotice: "This list will contain only real customers who placed an order. The database is not connected yet.",
      searchCustomers: "Search by name or email",
      searchCustomersPlaceholder: "Customer name or email",
      noCustomerRecords: "No customers yet",
      noCustomerRecordsHelp: "Customer profiles and order history will appear after Supabase is connected.",
      noMatchingCustomers: "No matching customers",
      noMatchingCustomersHelp: "Adjust the search. Customer data is not connected.",
      customerCountLoaded: "Customers loaded: {count}",
      viewProfile: "Profile",
      emailAddress: "Email",
      orderCount: "Orders",
      customerTotal: "Total, USD",
      customerProfile: "CUSTOMER PROFILE",
      customerOrderHistory: "Order history",
      noCustomerOrders: "Order history will appear when connected data is available.",
      customerDirectory: "CUSTOMER DIRECTORY",
      regularsRemembered: "Your regulars, remembered.",
      customerDirectoryCopy: "Customer profiles and visit history will appear here when connected to your cafe data.",
      somethingExtra: "A LITTLE SOMETHING EXTRA",
      promotionsDescription: "A future home for seasonal offers and special moments.",
      previewOnlyTag: "PREVIEW ONLY",
      promotionDraftNotice: "Forms create temporary previews in this tab only. Promo codes are not activated or saved without Supabase.",
      promotionTabs: "Promotion type",
      codePromotions: "Discount codes",
      createPromotion: "Create promo code",
      noPromotions: "No promo codes yet",
      noPromotionsHelp: "Create a preview draft. It will not apply to orders and will disappear after refresh.",
      seasonalOfferHeading: "Seasonal content offers",
      createSeasonalOffer: "Create offer",
      seasonalSchemaNote: "The current SQL schema has no separate seasonal-offers table. Drafts below exist in this preview only.",
      noSeasonalOffers: "No seasonal offers yet",
      noSeasonalOffersHelp: "Add a temporary draft to check its appearance.",
      promotionCode: "Code",
      discountType: "Discount type",
      percentDiscount: "Percentage",
      fixedDiscount: "Fixed amount, USD",
      discountValue: "Discount amount",
      startsAt: "Starts",
      expiresAt: "Expires",
      usageLimit: "Usage limit",
      unlimited: "No limit",
      promotionEnabled: "Enabled in this draft",
      previewToggleOnly: "This toggle affects this preview only.",
      previewDraft: "Preview draft",
      offerTitle: "Title",
      offerDescription: "Description",
      bannerImageUrl: "Image URL",
      promotionInvalidRange: "The end date must be after the start date.",
      promotionInvalidValue: "Check the discount amount and usage limit.",
      promotionInvalidCode: "Use 2–40 letters, numbers, hyphens, or underscores.",
      invalidImageUrl: "Enter a valid image URL using HTTP or HTTPS.",
      invalidWebsiteUrl: "Enter a valid website URL using HTTP or HTTPS.",
      draftAddedNotice: "Draft added to this preview only. Nothing was saved.",
      draftUpdatedNotice: "Draft updated in this preview only. Nothing was saved.",
      draftDeletedNotice: "Draft removed from this preview. Nothing was saved.",
      editDraft: "Edit draft",
      deleteDraft: "Delete draft",
      activateDraft: "Enable in preview",
      deactivateDraft: "Disable in preview",
      activeLabel: "Enabled in preview",
      inactiveLabel: "Disabled in preview",
      confirmDeleteDraft: "Remove this draft from the current preview?",
      seasonalOffers: "Seasonal offers",
      seasonalOffersCopy: "Plan and keep track of limited-time cafe promotions.",
      discountCodes: "Discount codes",
      discountCodesCopy: "Promotion codes and their details will live here.",
      yourCafeYourStory: "YOUR CAFE, YOUR STORY",
      websiteContentDescription: "Edit Russian and English copy independently.",
      contentDraftNotice: "Previewing does not publish or save changes. Supabase is required to publish content.",
      contentLanguages: "Content language",
      heroContent: "Homepage hero",
      heroHeadline: "Main headline",
      enterHeadline: "Enter a headline",
      heroSubtitle: "Subtitle",
      heroDescriptionLabel: "Description",
      buttonText: "Button text",
      clearDraft: "Clear draft",
      previewContent: "Preview",
      contentPreviewEmpty: "Fill in the fields and choose Preview.",
      contentPreviewReady: "Draft shown in preview only. The public website has not changed.",
      contentImageAlt: "Preview image",
      contentTitleRequired: "Enter a main headline before previewing.",
      publicWebsite: "PUBLIC WEBSITE",
      tellYourStory: "Tell your story, beautifully.",
      websiteContentPlaceholder: "Website copy, imagery, and cafe details may be managed here in a future version.",
      viewCurrentWebsite: "View the current website",
      theDetails: "THE DETAILS",
      settingsDescription: "Cafe contact details and opening hours.",
      settingsDraftNotice: "Settings have not been loaded from a database. This preview stays in the current tab and does not change the public website.",
      cafeDetails: "Cafe details",
      cafeName: "Cafe name",
      addressRussian: "Address (RU)",
      addressEnglish: "Address (EN)",
      currency: "Currency",
      currencyUsd: "USD · US dollars",
      opens: "Opens",
      closes: "Closes",
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday",
      previewSettings: "Preview settings",
      settingsPreviewEmpty: "Enter details and choose Preview.",
      settingsPreviewReady: "Settings draft previewed. It has not been saved or published.",
      previewHours: "Opening hours",
      openingHours: "Opening hours",
      closedLabel: "Closed",
      noHoursSet: "Not specified",
      noAddressSet: "No address provided",
      noContactSet: "Not provided",
      invalidHoursRange: "For each open day, closing time must be after opening time.",
      cafeDetailsCopy: "Location, opening hours, and contact details.",
      preferencesCopy: "Workspace and notification preferences.",
      yourPeople: "YOUR PEOPLE, YOUR SPACE",
      teamDescription: "A shared workspace for the people who make AMBER.",
      teamAuthNotice: "Sign in with email and password. Admin access is granted separately and verified through Supabase.",
      teamRole: "Invitee role",
      administratorRole: "Administrator",
      inviteRequiresSupabase: "Invite · Supabase required",
      role: "Role",
      accessStatus: "Access",
      rolePermissions: "ROLES & PERMISSIONS",
      accessRoles: "Access levels",
      ownerRole: "Owner",
      ownerPermissions: "Full access, invitations, roles, and settings.",
      adminPermissions: "Manage menu, orders, customers, promotions, and content.",
      emailPasswordAuth: "Email and password sign-in",
      emailPasswordAuthHelp: "Sign-in uses Supabase Auth. Administrator privileges are granted separately and enforced by server policies.",
      plannedWithSupabase: "PLANNED WITH SUPABASE",
      growYourTeam: "GROW YOUR TEAM",
      inviteAdministrator: "Invite an administrator",
      inviteDescription: "Once access is granted, administrators can sign in with their email and password.",
      emailPlaceholder: "name@example.com",
      invitationsComingLater: "Invitations coming later",
      inviteNote: "Invitations will be available after Supabase authentication is configured.",
      authorizedUsers: "AUTHORIZED USERS",
      whoHasAccess: "Who has access",
      authorizedCount: "User count not loaded",
      revokeAccess: "Revoke access",
      inviteEmail: "Email address",
      noAuthorizedUsers: "Users have not been loaded.",
      previewNoAccess: "This preview does not grant or verify access.",
      securityNote: "Sign-in and role are verified through Supabase. Invitations and access management are not connected yet."
    }
  };

  const shell = document.querySelector(".admin-shell");
  const authGate = document.querySelector("#auth-gate");
  const authLoading = document.querySelector("#auth-state-loading");
  const authLoginPanel = document.querySelector("#auth-state-login");
  const authDeniedPanel = document.querySelector("#auth-state-denied");
  const authErrorPanel = document.querySelector("#auth-state-error");
  const authLoginError = document.querySelector("#auth-login-error");
  const authLoginForm = document.querySelector("#admin-login-form");
  const authLoginEmailInput = document.querySelector("#admin-login-email");
  const authLoginPasswordInput = document.querySelector("#admin-login-password");
  const authLoginSubmitButton = document.querySelector("#admin-login-submit");
  const authErrorMessage = document.querySelector("#auth-error-message");
  const authDeniedBackButton = document.querySelector("#auth-denied-back");
  const authRetryButton = document.querySelector("#auth-retry");
  const authSignOutButtons = [
    document.querySelector("#auth-error-sign-out"),
    document.querySelector("#admin-sign-out")
  ];
  const adminUserName = document.querySelector("#admin-user-name");
  const adminUserRole = document.querySelector("#admin-user-role");
  const adminUserAvatar = document.querySelector("#admin-user-avatar");
  const adminUserProfile = document.querySelector(".profile-chip");
  const supabaseUrl = document.querySelector('meta[name="supabase-url"]')?.content.trim() ?? "";
  const supabasePublishableKey = document.querySelector('meta[name="supabase-publishable-key"]')?.content.trim() ?? "";
  let supabaseClient = null;
  let authSetupErrorKey = null;
  if (typeof window.supabase?.createClient !== "function") {
    authSetupErrorKey = "authClientUnavailable";
  } else if (
    !supabaseUrl
    || !supabasePublishableKey
    || supabasePublishableKey === "REPLACE_WITH_SUPABASE_PUBLISHABLE_OR_ANON_KEY"
  ) {
    authSetupErrorKey = "authSetupMissing";
  } else {
    try {
      if (new URL(supabaseUrl).protocol !== "https:") {
        throw new Error("Supabase URL must use HTTPS.");
      }
      supabaseClient = window.supabase.createClient(supabaseUrl, supabasePublishableKey, {
        auth: {
          autoRefreshToken: true,
          detectSessionInUrl: true,
          persistSession: true
        }
      });
    } catch {
      authSetupErrorKey = "authInvalidConfig";
    }
  }
  const menuToggle = document.querySelector(".menu-toggle");
  const scrim = document.querySelector(".sidebar-scrim");
  const navigation = document.querySelectorAll(".nav-link[data-section]");
  const views = document.querySelectorAll(".view[data-view]");
  const languageButtons = document.querySelectorAll("[data-language]");
  const descriptionMeta = document.querySelector("#page-description");
  const greetingElement = document.querySelector("#dashboard-greeting");
  const dashboardDate = document.querySelector("#dashboard-current-date");
  const dashboardProductCount = document.querySelector("#dashboard-products-count");
  const productList = document.querySelector("#menu-product-list");
  const productSearch = document.querySelector("#menu-search");
  const productCategoryFilter = document.querySelector("#menu-category");
  const productCategoryOptions = document.querySelector("#product-category-options");
  const productResults = document.querySelector("#menu-results");
  const productFeedback = document.querySelector("#menu-feedback");
  const productEmptyState = document.querySelector("#menu-empty-state");
  const productEmptyHeading = document.querySelector("#menu-empty-heading");
  const productEmptyCopy = document.querySelector("#menu-empty-copy");
  const clearProductFilters = document.querySelector("#clear-menu-filters");
  const addProductButton = document.querySelector("#add-product");
  const productDialog = document.querySelector("#product-dialog");
  const productForm = document.querySelector("#product-form");
  const closeProductDialog = document.querySelector("#close-product-dialog");
  const cancelProductDialog = document.querySelector("#cancel-product-dialog");
  const productDialogTitle = document.querySelector("#product-dialog-title");
  const productFormError = document.querySelector("#product-form-error");
  const productSlugInput = document.querySelector("#product-slug");
  const productNameEnInput = document.querySelector("#product-name-en");
  const productNameRuInput = document.querySelector("#product-name-ru");
  const productDescriptionRuInput = document.querySelector("#product-description-ru");
  const productDescriptionEnInput = document.querySelector("#product-description-en");
  const productPriceInput = document.querySelector("#product-price");
  const productFormCategory = document.querySelector("#product-form-category");
  const productImageInput = document.querySelector("#product-image");
  const productImageFileInput = document.querySelector("#product-image-file");
  const productAvailableInput = document.querySelector("#product-available");
  const applyProductButton = document.querySelector("#apply-product");
  const ordersSearch = document.querySelector("#orders-search");
  const ordersStatusFilter = document.querySelector("#orders-status-filter");
  const ordersDateFrom = document.querySelector("#orders-date-from");
  const ordersDateTo = document.querySelector("#orders-date-to");
  const ordersTableBody = document.querySelector("#orders-table-body");
  const ordersEmptyHeading = document.querySelector("#orders-empty-heading");
  const ordersEmptyCopy = document.querySelector("#orders-empty-copy");
  const customersSearch = document.querySelector("#customers-search");
  const customersTableBody = document.querySelector("#customers-table-body");
  const customersCount = document.querySelector("#customers-count");
  const customersEmptyHeading = document.querySelector("#customers-empty-heading");
  const customersEmptyCopy = document.querySelector("#customers-empty-copy");
  const promotionCodesPanel = document.querySelector("#promotion-codes-panel");
  const seasonalOffersPanel = document.querySelector("#seasonal-offers-panel");
  const promotionDraftList = document.querySelector("#promotion-draft-list");
  const promotionEmptyState = document.querySelector("#promotion-empty-state");
  const seasonalDraftList = document.querySelector("#seasonal-draft-list");
  const seasonalEmptyState = document.querySelector("#seasonal-empty-state");
  const promotionFeedback = document.querySelector("#promotion-feedback");
  const promotionDialog = document.querySelector("#promotion-dialog");
  const promotionForm = document.querySelector("#promotion-form");
  const seasonalDialog = document.querySelector("#seasonal-dialog");
  const seasonalForm = document.querySelector("#seasonal-form");
  const websiteContentForm = document.querySelector("#website-content-form");
  const contentTitleInput = document.querySelector("#content-title");
  const contentSubtitleInput = document.querySelector("#content-subtitle");
  const contentDescriptionInput = document.querySelector("#content-description");
  const contentButtonInput = document.querySelector("#content-button");
  const contentBannerInput = document.querySelector("#content-banner");
  const contentPreviewEmpty = document.querySelector("#content-preview-empty");
  const contentPreviewResult = document.querySelector("#content-preview-result");
  const contentPreviewTitle = document.querySelector("#content-preview-title");
  const contentPreviewSubtitle = document.querySelector("#content-preview-subtitle");
  const contentPreviewDescription = document.querySelector("#content-preview-description");
  const contentPreviewButton = document.querySelector("#content-preview-button");
  const contentPreviewImage = document.querySelector("#content-preview-image");
  const contentFeedback = document.querySelector("#content-feedback");
  const contentFormError = document.querySelector("#content-form-error");
  const settingsForm = document.querySelector("#settings-form");
  const teamInviteForm = document.querySelector("#team-invite-form");
  const settingsPreviewEmpty = document.querySelector("#settings-preview-empty");
  const settingsPreviewContent = document.querySelector("#settings-preview-content");
  const settingsPreviewName = document.querySelector("#settings-preview-name");
  const settingsPreviewAddress = document.querySelector("#settings-preview-address");
  const settingsPreviewHours = document.querySelector("#settings-preview-hours");
  const settingsPreviewPhone = document.querySelector("#settings-preview-phone");
  const settingsPreviewEmail = document.querySelector("#settings-preview-email");
  const settingsPreviewSocial = document.querySelector("#settings-preview-social");
  const settingsFeedback = document.querySelector("#settings-feedback");
  const promotionCodeInput = document.querySelector("#promotion-code");
  const promotionTypeInput = document.querySelector("#promotion-type");
  const promotionValueInput = document.querySelector("#promotion-value");
  const promotionStartsInput = document.querySelector("#promotion-starts");
  const promotionExpiresInput = document.querySelector("#promotion-expires");
  const promotionLimitInput = document.querySelector("#promotion-limit");
  const promotionActiveInput = document.querySelector("#promotion-active");
  const promotionDialogTitle = document.querySelector("#promotion-dialog-title");
  const promotionSubmitButton = document.querySelector("#promotion-submit");
  const promotionFormError = document.querySelector("#promotion-form-error");
  const seasonalTitleInput = document.querySelector("#seasonal-title");
  const seasonalDescriptionInput = document.querySelector("#seasonal-description");
  const seasonalStartsInput = document.querySelector("#seasonal-starts");
  const seasonalExpiresInput = document.querySelector("#seasonal-expires");
  const seasonalImageInput = document.querySelector("#seasonal-image");
  const seasonalActiveInput = document.querySelector("#seasonal-active");
  const seasonalDialogTitle = document.querySelector("#seasonal-dialog-title");
  const seasonalSubmitButton = document.querySelector("#seasonal-submit");
  const seasonalFormError = document.querySelector("#seasonal-form-error");
  const contentPreviewLocale = document.querySelector("#content-preview-locale");
  const clearContentDraftButton = document.querySelector("#clear-content-draft");
  const productImageBucket = "amber-public-media";
  const storageKey = "amberCoffeeAdminLanguage";
  const supportedLanguages = Object.keys(translations);

  if (!shell || !authGate || !authLoading || !authLoginPanel || !authDeniedPanel || !authErrorPanel || !authLoginError
    || !authLoginForm || !authLoginEmailInput || !authLoginPasswordInput || !authLoginSubmitButton
    || !authErrorMessage || !authDeniedBackButton || !authRetryButton || authSignOutButtons.some((button) => !button)
    || !adminUserName || !adminUserRole || !adminUserAvatar || !adminUserProfile
    || !menuToggle || !scrim || !navigation.length || !views.length || !languageButtons.length || !descriptionMeta || !greetingElement
    || !dashboardDate || !dashboardProductCount
    || !productList || !productSearch || !productCategoryFilter || !productCategoryOptions
    || !productResults || !productFeedback || !productEmptyState
    || !productEmptyHeading || !productEmptyCopy
    || !clearProductFilters || !addProductButton || !productDialog || !productForm || !closeProductDialog || !cancelProductDialog || !productDialogTitle
    || !productFormError || !productSlugInput || !productNameEnInput || !productNameRuInput
    || !productDescriptionRuInput || !productDescriptionEnInput
    || !productPriceInput || !productFormCategory || !productImageInput || !productImageFileInput
    || !productAvailableInput || !applyProductButton
    || !ordersSearch || !ordersStatusFilter || !ordersDateFrom || !ordersDateTo || !ordersTableBody || !ordersEmptyHeading || !ordersEmptyCopy
    || !customersSearch || !customersTableBody || !customersCount || !customersEmptyHeading || !customersEmptyCopy
    || !promotionCodesPanel || !seasonalOffersPanel || !promotionDraftList || !promotionEmptyState || !seasonalDraftList || !seasonalEmptyState
    || !promotionFeedback || !promotionDialog || !promotionForm || !seasonalDialog || !seasonalForm
    || !websiteContentForm || !contentTitleInput || !contentSubtitleInput || !contentDescriptionInput || !contentButtonInput || !contentBannerInput
    || !contentPreviewEmpty || !contentPreviewResult || !contentPreviewTitle || !contentPreviewSubtitle || !contentPreviewDescription
    || !contentPreviewButton || !contentPreviewImage || !contentPreviewLocale || !contentFeedback || !contentFormError || !clearContentDraftButton
    || !settingsForm || !teamInviteForm || !settingsPreviewEmpty || !settingsPreviewContent || !settingsPreviewName || !settingsPreviewAddress
    || !settingsPreviewHours || !settingsPreviewPhone || !settingsPreviewEmail || !settingsPreviewSocial || !settingsFeedback
    || !promotionCodeInput || !promotionTypeInput || !promotionValueInput || !promotionStartsInput || !promotionExpiresInput
    || !promotionLimitInput || !promotionActiveInput || !promotionDialogTitle || !promotionSubmitButton || !promotionFormError
    || !seasonalTitleInput || !seasonalDescriptionInput || !seasonalStartsInput || !seasonalExpiresInput || !seasonalImageInput
    || !seasonalActiveInput || !seasonalDialogTitle || !seasonalSubmitButton || !seasonalFormError) {
    throw new Error("Admin dashboard could not be initialized.");
  }

  let products = [];
  let productsLoaded = false;
  let productsLoading = false;
  const orderRecords = [];
  const customerRecords = [];
  let promotionDrafts = [];
  let seasonalDrafts = [];
  let nextPreviewId = 1;
  let editingProductId = null;
  let editingPromotionId = null;
  let editingSeasonalId = null;
  let productSlugManuallyEdited = false;
  let currentLanguage = "ru";
  let contentLocale = "ru";
  let authenticatedUser = null;
  let authenticatedRole = null;
  let currentSession = null;
  let authRevision = 0;
  let authListenerRegistered = false;
  let autoSigningOutDeniedUser = false;
  let currentAuthErrorKey = null;
  let currentLoginErrorKey = null;
  let productFeedbackKey = null;
  let productFormErrorKey = null;
  let promotionFeedbackKey = null;
  let promotionFormErrorKey = null;
  let seasonalFormErrorKey = null;
  let contentFeedbackKey = null;
  let contentFormErrorKey = null;
  let settingsFeedbackKey = null;
  let settingsPreviewData = null;
  const contentDrafts = {
    ru: { title: "", subtitle: "", description: "", button: "", image: "" },
    en: { title: "", subtitle: "", description: "", button: "", image: "" }
  };

  const getAuthenticatedUserName = (user) => {
    const metadata = user && user.user_metadata;
    if (!metadata) {
      return "";
    }

    const fullName = typeof metadata.full_name === "string" ? metadata.full_name.trim() : "";
    const name = fullName || (typeof metadata.name === "string" ? metadata.name.trim() : "");
    return name;
  };

  const renderGreeting = () => {
    const dictionary = translations[currentLanguage];
    const name = getAuthenticatedUserName(authenticatedUser);
    greetingElement.textContent = name
      ? dictionary.greetingWithName.replace("{name}", name)
      : dictionary.greeting;
  };

  const renderAdminIdentity = () => {
    if (!authenticatedUser) {
      adminUserName.textContent = "";
      adminUserRole.textContent = "";
      adminUserAvatar.textContent = "A";
      adminUserProfile.setAttribute("aria-label", translations[currentLanguage].signedInProfile);
      return;
    }

    const name = getAuthenticatedUserName(authenticatedUser)
      || authenticatedUser.email
      || translations[currentLanguage].administratorRole;
    const roleLabel = translations[currentLanguage][authenticatedRole === "owner" ? "ownerRole" : "administratorRole"];
    adminUserName.textContent = name;
    adminUserRole.textContent = roleLabel;
    adminUserAvatar.textContent = Array.from(name.trim())[0]?.toLocaleUpperCase(currentLanguage) || "A";
    adminUserProfile.setAttribute(
      "aria-label",
      `${translations[currentLanguage].signedInProfile}: ${name}, ${roleLabel}`,
    );
  };

  const clearAdminSession = () => {
    currentSession = null;
    authenticatedUser = null;
    authenticatedRole = null;
    authLoginForm.reset();
    products = [];
    productsLoaded = false;
    productsLoading = false;
    productFeedbackKey = null;
    productFeedback.hidden = true;
    productList.replaceChildren();
    shell.hidden = true;
    renderProducts();
    renderGreeting();
    renderAdminIdentity();
  };

  const showAuthState = (state, messageKey = null, hasSession = Boolean(currentSession)) => {
    authGate.hidden = false;
    shell.hidden = true;
    authLoading.hidden = state !== "checking";
    authLoginPanel.hidden = state !== "login";
    authDeniedPanel.hidden = state !== "denied";
    authErrorPanel.hidden = state !== "error";
    authLoginError.hidden = true;
    currentLoginErrorKey = null;
    authRetryButton.hidden = state !== "error" || !supabaseClient;
    authDeniedBackButton.hidden = state !== "denied";
    authSignOutButtons[0].hidden = state !== "error" || !hasSession;
    currentAuthErrorKey = messageKey;
    authErrorMessage.textContent = messageKey ? translations[currentLanguage][messageKey] : "";
    if (state === "login") {
      authLoginSubmitButton.disabled = false;
    }
  };

  const verifyAdminAccess = async (session, revision) => {
    if (revision !== authRevision) {
      return;
    }
    if (!session?.user) {
      clearAdminSession();
      showAuthState("login");
      return;
    }

    currentSession = session;
    showAuthState("checking");
    try {
      const [adminResult, ownerResult] = await Promise.all([
        supabaseClient.rpc("is_admin"),
        supabaseClient.rpc("is_owner")
      ]);
      if (revision !== authRevision) {
        return;
      }
      if (
        adminResult.error
        || ownerResult.error
        || typeof adminResult.data !== "boolean"
        || typeof ownerResult.data !== "boolean"
      ) {
        clearAdminSession();
        showAuthState("error", "authAccessCheckFailed", true);
        return;
      }
      if (!adminResult.data) {
        clearAdminSession();
        autoSigningOutDeniedUser = true;
        try {
          const { error } = await supabaseClient.auth.signOut({ scope: "local" });
          if (error) {
            autoSigningOutDeniedUser = false;
            showAuthState("error", "authSignOutFailed", true);
            return;
          }
          showAuthState("denied", null, false);
        } catch {
          autoSigningOutDeniedUser = false;
          showAuthState("error", "authSignOutFailed", true);
        }
        return;
      }

      authenticatedUser = session.user;
      authenticatedRole = ownerResult.data ? "owner" : "admin";
      authGate.hidden = true;
      shell.hidden = false;
      applyLanguage(currentLanguage);
      void loadProducts();
    } catch {
      if (revision === authRevision) {
        clearAdminSession();
        showAuthState("error", "authAccessCheckFailed", true);
      }
    }
  };

  const startAuth = async () => {
    if (authSetupErrorKey || !supabaseClient) {
      showAuthState("error", authSetupErrorKey || "authClientUnavailable", false);
      return;
    }

    if (!authListenerRegistered) {
      authListenerRegistered = true;
      supabaseClient.auth.onAuthStateChange((_event, session) => {
        const revision = ++authRevision;
        currentSession = session;
        if (!session) {
          const wasDenied = autoSigningOutDeniedUser;
          autoSigningOutDeniedUser = false;
          clearAdminSession();
          showAuthState(wasDenied ? "denied" : "login", null, false);
          return;
        }
        autoSigningOutDeniedUser = false;
        showAuthState("checking");
        queueMicrotask(() => {
          void verifyAdminAccess(session, revision);
        });
      });
    }

    showAuthState("checking");
    try {
      const { data, error } = await supabaseClient.auth.getSession();
      if (error) {
        showAuthState("error", "authSessionCheckFailed");
        return;
      }
      const revision = ++authRevision;
      currentSession = data.session;
      await verifyAdminAccess(data.session, revision);
    } catch {
      showAuthState("error", "authSessionCheckFailed");
    }
  };

  const signInWithPassword = async (event) => {
    event.preventDefault();
    if (!supabaseClient) {
      showAuthState("error", authSetupErrorKey || "authClientUnavailable", false);
      return;
    }
    if (!authLoginForm.reportValidity()) {
      return;
    }

    authLoginSubmitButton.disabled = true;
    authLoginError.hidden = true;
    currentLoginErrorKey = null;
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: authLoginEmailInput.value.trim(),
        password: authLoginPasswordInput.value
      });
      if (error) {
        currentLoginErrorKey = error.code === "invalid_credentials"
          ? "authInvalidCredentials"
          : error.code === "email_not_confirmed"
            ? "authEmailNotConfirmed"
            : "authSignInFailed";
        authLoginError.textContent = translations[currentLanguage][currentLoginErrorKey];
        authLoginError.hidden = false;
        return;
      }
      if (!data.session) {
        currentLoginErrorKey = "authSignInFailed";
        authLoginError.textContent = translations[currentLanguage].authSignInFailed;
        authLoginError.hidden = false;
        return;
      }
      authLoginForm.reset();
      showAuthState("checking");
    } catch {
      currentLoginErrorKey = "authSignInFailed";
      authLoginError.textContent = translations[currentLanguage].authSignInFailed;
      authLoginError.hidden = false;
    } finally {
      authLoginSubmitButton.disabled = false;
    }
  };

  const signOut = async () => {
    if (!supabaseClient) {
      showAuthState("error", authSetupErrorKey || "authClientUnavailable", Boolean(currentSession));
      return;
    }
    authSignOutButtons.forEach((button) => {
      button.disabled = true;
    });
    try {
      const { error } = await supabaseClient.auth.signOut({ scope: "local" });
      if (error) {
        showAuthState("error", "authSignOutFailed", Boolean(currentSession));
        return;
      }
      clearAdminSession();
      showAuthState("login", null, false);
    } catch {
      showAuthState("error", "authSignOutFailed", Boolean(currentSession));
    } finally {
      authSignOutButtons.forEach((button) => {
        button.disabled = false;
      });
    }
  };

  const getProductCount = (count, dictionary) => {
    let word = dictionary.productPlural;
    if (currentLanguage === "en") {
      word = count === 1 ? dictionary.productSingular : dictionary.productPlural;
    } else {
      const lastTwoDigits = count % 100;
      const lastDigit = count % 10;
      if (lastTwoDigits < 11 || lastTwoDigits > 14) {
        if (lastDigit === 1) {
          word = dictionary.productSingular;
        } else if (lastDigit >= 2 && lastDigit <= 4) {
          word = dictionary.productFew;
        }
      }
    }
    return `${dictionary.showingProducts} ${count} ${word}`;
  };

  const getProductName = (product) => product.name[currentLanguage] || product.name.en || product.name.ru;

  const mapProductRow = (row) => {
    const imagePath = row.image_path || null;
    const image = imagePath
      ? supabaseClient.storage.from(productImageBucket).getPublicUrl(imagePath).data.publicUrl
      : row.image_url || "";
    return {
      id: row.id,
      slug: row.slug,
      name: { en: row.name.en, ru: row.name.ru },
      description: { en: row.description.en, ru: row.description.ru },
      price: row.price_cents / 100,
      category: row.category,
      image,
      imagePath,
      imageUrl: row.image_url || "",
      imageAlt: { en: row.image_alt.en, ru: row.image_alt.ru },
      badge: row.badge,
      sortOrder: row.sort_order,
      available: row.available
    };
  };

  const syncProductCategoryFilterOptions = () => {
    const selectedCategory = productCategoryFilter.value;
    productCategoryFilter.querySelectorAll("option[data-dynamic-category]").forEach((option) => option.remove());
    const availableOptions = new Set(Array.from(productCategoryFilter.options, (option) => option.value));
    const categories = [...new Set(products.map((product) => product.category))];
    categories.forEach((category) => {
      if (availableOptions.has(category)) return;
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      option.dataset.dynamicCategory = "true";
      productCategoryFilter.append(option);
      availableOptions.add(category);
    });
    productCategoryOptions.replaceChildren();
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      productCategoryOptions.append(option);
    });
    productCategoryFilter.value = availableOptions.has(selectedCategory) ? selectedCategory : "all";
  };

  const setProductFeedback = (key, tone = "success") => {
    productFeedbackKey = key;
    productFeedback.textContent = translations[currentLanguage][key];
    productFeedback.dataset.tone = tone;
    productFeedback.hidden = false;
  };

  const loadProducts = async (revision = authRevision) => {
    if (!supabaseClient || !authenticatedUser || revision !== authRevision) {
      return false;
    }
    productsLoading = true;
    setProductFeedback("menuLoading", "info");
    renderProducts();
    try {
      const { data, error } = await supabaseClient
        .from("products")
        .select("id, slug, name, description, category, price_cents, image_path, image_url, image_alt, badge, available, sort_order")
        .order("sort_order", { ascending: true })
        .order("slug", { ascending: true });

      if (revision !== authRevision || !authenticatedUser) {
        return false;
      }
      if (error) {
        console.error("Admin menu load failed.", error.code ?? "unknown");
        productsLoading = false;
        if (!productsLoaded) products = [];
        renderProducts();
        setProductFeedback("menuLoadFailed", "error");
        return false;
      }

      products = data.map(mapProductRow);
      productsLoaded = true;
      productsLoading = false;
      syncProductCategoryFilterOptions();
      renderProducts();
      productFeedbackKey = null;
      productFeedback.hidden = true;
      return true;
    } catch (error) {
      if (revision !== authRevision || !authenticatedUser) {
        return false;
      }
      console.error("Admin menu load failed.", error?.name ?? "unknown");
      productsLoading = false;
      if (!productsLoaded) products = [];
      renderProducts();
      setProductFeedback("menuLoadFailed", "error");
      return false;
    }
  };

  function renderProducts() {
    const dictionary = translations[currentLanguage];
    dashboardProductCount.textContent = String(products.length);
    const query = productSearch.value.trim().toLocaleLowerCase(currentLanguage);
    const selectedCategory = productCategoryFilter.value;
    const visibleProducts = products.filter((product) => {
      const searchableName = `${product.name.en} ${product.name.ru}`.toLocaleLowerCase(currentLanguage);
      const matchesName = searchableName.includes(query);
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      return matchesName && matchesCategory;
    });

    productResults.textContent = getProductCount(visibleProducts.length, dictionary);
    productList.replaceChildren();
    const hasFilters = Boolean(query) || selectedCategory !== "all";
    const hasNoProducts = productsLoaded && products.length === 0 && !hasFilters;
    productEmptyHeading.textContent = dictionary[hasNoProducts ? "menuNoProducts" : "noProductsFound"];
    productEmptyCopy.textContent = dictionary[hasNoProducts ? "menuNoProductsHelp" : "adjustMenuFilters"];

    visibleProducts.forEach((product) => {
      const productName = getProductName(product);
      const card = document.createElement("article");
      card.className = "panel product-card";

      const photoFrame = document.createElement("div");
      photoFrame.className = "product-photo-frame";
      const photo = document.createElement("img");
      photo.className = "product-photo";
      photo.alt = product.imageAlt[currentLanguage] || productName;
      photo.loading = "lazy";
      const photoFallback = document.createElement("span");
      photoFallback.className = "product-photo-fallback";
      photoFallback.textContent = dictionary.productPhotoUnavailable;
      photoFallback.hidden = Boolean(product.image);
      if (product.image) {
        photo.src = product.image;
        photo.addEventListener("error", () => {
          photo.hidden = true;
          photoFallback.hidden = false;
        });
      } else {
        photo.hidden = true;
      }
      photoFrame.append(photo, photoFallback);

      const cardContent = document.createElement("div");
      cardContent.className = "product-card-content";
      const badges = document.createElement("div");
      badges.className = "product-card-badges";

      const categoryBadge = document.createElement("span");
      categoryBadge.className = "product-category";
      const categoryKey = product.category === "cold-brew"
        ? "categoryColdBrew"
        : product.category === "coffee"
          ? "categoryCoffee"
          : null;
      categoryBadge.textContent = categoryKey ? dictionary[categoryKey] : product.category;

      const availability = document.createElement("span");
      availability.className = `product-status ${product.available ? "is-available" : "is-unavailable"}`;
      availability.textContent = dictionary[product.available ? "productAvailable" : "productUnavailable"];
      badges.append(categoryBadge, availability);

      const name = document.createElement("h2");
      name.className = "product-card-name";
      name.textContent = productName;

      const description = document.createElement("p");
      description.className = "product-card-description";
      description.textContent = product.description[currentLanguage] || dictionary.productDescriptionMissing;

      const price = document.createElement("div");
      price.className = "product-card-price";
      const priceLabel = document.createElement("span");
      priceLabel.textContent = dictionary.productPriceLabel;
      const priceValue = document.createElement("strong");
      priceValue.textContent = `$${product.price.toFixed(2)}`;
      price.append(priceLabel, priceValue);

      const actions = document.createElement("div");
      actions.className = "product-card-actions";
      const editButton = document.createElement("button");
      editButton.className = "quiet-button";
      editButton.type = "button";
      editButton.dataset.productAction = "edit";
      editButton.dataset.productId = product.id;
      editButton.textContent = dictionary.editProduct;
      editButton.setAttribute("aria-label", `${dictionary.editProduct}: ${productName}`);

      const deleteButton = document.createElement("button");
      deleteButton.className = "product-delete-button";
      deleteButton.type = "button";
      deleteButton.dataset.productAction = "delete";
      deleteButton.dataset.productId = product.id;
      deleteButton.textContent = dictionary.deleteProduct;
      deleteButton.setAttribute("aria-label", `${dictionary.deleteProduct}: ${productName}`);
      actions.append(editButton, deleteButton);

      cardContent.append(badges, name, description, price, actions);
      card.append(photoFrame, cardContent);
      productList.append(card);
    });

    productEmptyState.hidden = productsLoading || !productsLoaded || visibleProducts.length > 0;
  }

  const openProductDialog = (product) => {
    productForm.reset();
    productFormError.hidden = true;
    productFormError.textContent = "";
    editingProductId = product ? product.id : null;
    productDialogTitle.textContent = translations[currentLanguage][product ? "editProductDialogTitle" : "newProductDialogTitle"];
    applyProductButton.textContent = translations[currentLanguage][product ? "applyToPreview" : "addToPreview"];
    productFormErrorKey = null;
    productSlugManuallyEdited = Boolean(product);
    productSlugInput.disabled = Boolean(product);
    productSlugInput.value = product ? product.slug : "";
    productNameEnInput.value = product ? product.name.en : "";
    productNameRuInput.value = product ? product.name.ru : "";
    productDescriptionRuInput.value = product ? product.description.ru : "";
    productDescriptionEnInput.value = product ? product.description.en : "";
    productPriceInput.value = product ? product.price.toFixed(2) : "";
    productFormCategory.value = product ? product.category : "coffee";
    productImageInput.value = product ? product.imageUrl : "";
    productImageFileInput.value = "";
    productAvailableInput.checked = product ? product.available : true;
    productDialog.showModal();
    (product ? productNameEnInput : productSlugInput).focus();
  };

  const showProductFormError = (key) => {
    productFormErrorKey = key;
    productFormError.textContent = translations[currentLanguage][key];
    productFormError.hidden = false;
  };

  const setMenuOpen = (isOpen) => {
    shell.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", translations[currentLanguage][isOpen ? "closeNavigation" : "openNavigation"]);
  };

  const applyLanguage = (language) => {
    const dictionary = translations[language];
    if (!dictionary) {
      throw new Error(`Unsupported admin language: "${language}".`);
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (!Object.prototype.hasOwnProperty.call(dictionary, key)) {
        throw new Error(`Missing "${language}" translation for "${key}".`);
      }
      element.textContent = dictionary[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const key = element.dataset.i18nAria;
      if (!Object.prototype.hasOwnProperty.call(dictionary, key)) {
        throw new Error(`Missing "${language}" accessibility translation for "${key}".`);
      }
      element.setAttribute("aria-label", dictionary[key]);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (!Object.prototype.hasOwnProperty.call(dictionary, key)) {
        throw new Error(`Missing "${language}" placeholder translation for "${key}".`);
      }
      element.setAttribute("placeholder", dictionary[key]);
    });

    document.title = dictionary.documentTitle;
    descriptionMeta.setAttribute("content", dictionary.documentDescription);
    document.documentElement.lang = language;
    currentLanguage = language;
    authErrorMessage.textContent = currentAuthErrorKey ? dictionary[currentAuthErrorKey] : "";
    authLoginError.textContent = currentLoginErrorKey ? dictionary[currentLoginErrorKey] : "";
    renderGreeting();
    renderAdminIdentity();
    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });
    setMenuOpen(shell.classList.contains("menu-open"));
    productDialogTitle.textContent = dictionary[editingProductId ? "editProductDialogTitle" : "newProductDialogTitle"];
    applyProductButton.textContent = dictionary[editingProductId ? "applyToPreview" : "addToPreview"];
    promotionDialogTitle.textContent = dictionary[editingPromotionId ? "editDraft" : "createPromotion"];
    promotionSubmitButton.textContent = dictionary.previewDraft;
    seasonalDialogTitle.textContent = dictionary[editingSeasonalId ? "editDraft" : "createSeasonalOffer"];
    seasonalSubmitButton.textContent = dictionary.previewDraft;
    if (productFeedbackKey) {
      productFeedback.textContent = dictionary[productFeedbackKey];
    }
    if (productFormErrorKey) {
      productFormError.textContent = dictionary[productFormErrorKey];
    }
    if (promotionFeedbackKey) {
      promotionFeedback.textContent = dictionary[promotionFeedbackKey];
    }
    if (promotionFormErrorKey) {
      promotionFormError.textContent = dictionary[promotionFormErrorKey];
    }
    if (seasonalFormErrorKey) {
      seasonalFormError.textContent = dictionary[seasonalFormErrorKey];
    }
    if (contentFeedbackKey) {
      contentFeedback.textContent = dictionary[contentFeedbackKey];
    }
    if (contentFormErrorKey) {
      contentFormError.textContent = dictionary[contentFormErrorKey];
    }
    if (settingsFeedbackKey) {
      settingsFeedback.textContent = dictionary[settingsFeedbackKey];
    }
    renderProducts();
    renderDashboardDate();
    renderOrders();
    renderCustomers();
    renderPromotionDrafts();
    renderSeasonalDrafts();
    renderSettingsPreview();
  };

  const showSection = (sectionName) => {
    const targetView = Array.from(views).find((view) => view.dataset.view === sectionName);
    const targetLink = Array.from(navigation).find((link) => link.dataset.section === sectionName);

    if (!targetView || !targetLink) {
      throw new Error(`Admin section "${sectionName}" could not be found.`);
    }

    views.forEach((view) => {
      const isActive = view === targetView;
      view.hidden = !isActive;
      view.classList.toggle("is-visible", isActive);
    });

    navigation.forEach((link) => {
      const isActive = link === targetLink;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getText = (key) => translations[currentLanguage][key];
  const formatUsdCents = (value) => `$${(Number(value || 0) / 100).toFixed(2)}`;
  const formatRecordDate = (value) => {
    if (!value) {
      return getText("noContactSet");
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }
    return new Intl.DateTimeFormat(currentLanguage === "ru" ? "ru-RU" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(date);
  };

  const renderDashboardDate = () => {
    dashboardDate.textContent = new Intl.DateTimeFormat(
      currentLanguage === "ru" ? "ru-RU" : "en-US",
      { dateStyle: "long" }
    ).format(new Date());
  };

  const renderOrders = () => {
    const query = ordersSearch.value.trim().toLocaleLowerCase(currentLanguage);
    const selectedStatus = ordersStatusFilter.value;
    const from = ordersDateFrom.value;
    const to = ordersDateTo.value;
    const visibleOrders = orderRecords.filter((order) => {
      const customer = order.customer_snapshot || {};
      const searchable = `${order.order_number || ""} ${customer.full_name || ""} ${customer.email || ""}`.toLocaleLowerCase(currentLanguage);
      const date = (order.created_at || "").slice(0, 10);
      return searchable.includes(query)
        && (selectedStatus === "all" || order.status === selectedStatus)
        && (!from || date >= from)
        && (!to || date <= to);
    });

    ordersTableBody.replaceChildren();
    visibleOrders.forEach((order) => {
      const row = document.createElement("tr");
      const customer = order.customer_snapshot || {};
      const statusKey = `status${order.status.charAt(0).toUpperCase()}${order.status.slice(1)}`;
      const values = [
        order.order_number,
        customer.full_name,
        formatRecordDate(order.created_at),
        getText(statusKey),
        formatUsdCents(order.total_cents)
      ];
      values.forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value || getText("noContactSet");
        row.append(cell);
      });
      const actionCell = document.createElement("td");
      const detailsButton = document.createElement("button");
      detailsButton.className = "text-button";
      detailsButton.type = "button";
      detailsButton.dataset.orderDetails = order.id;
      detailsButton.textContent = getText("viewDetails");
      actionCell.append(detailsButton);
      row.append(actionCell);
      ordersTableBody.append(row);
    });

    const hasFilters = Boolean(query || from || to || selectedStatus !== "all");
    const hasNoRecords = orderRecords.length === 0;
    ordersEmptyHeading.textContent = getText(hasNoRecords ? "noOrders" : "noMatchingOrders");
    ordersEmptyCopy.textContent = getText(hasNoRecords
      ? "noOrdersHelp"
      : (hasFilters ? "noMatchingOrdersHelp" : "noOrdersHelp"));
    document.querySelector("#orders-empty-state").hidden = visibleOrders.length > 0;
  };

  const openOrderDetails = (order) => {
    const customer = order.customer_snapshot || {};
    document.querySelector("#order-details-heading").textContent = order.order_number || "";
    document.querySelector("#order-detail-customer").textContent = customer.full_name || getText("noContactSet");
    document.querySelector("#order-detail-email").textContent = customer.email || getText("noContactSet");
    document.querySelector("#order-detail-phone").textContent = customer.phone || getText("noContactSet");
    document.querySelector("#order-detail-total").textContent = formatUsdCents(order.total_cents);
    document.querySelector("#order-detail-status").value = order.status || "new";

    const itemsList = document.createElement("ul");
    itemsList.className = "detail-list";
    (order.items || []).forEach((item) => {
      const itemName = item.product_name_snapshot && item.product_name_snapshot[currentLanguage];
      const itemRow = document.createElement("li");
      itemRow.textContent = `${itemName || getText("noContactSet")} × ${item.quantity} · ${formatUsdCents(item.line_total_cents)}`;
      itemsList.append(itemRow);
    });
    const itemsContainer = document.querySelector("#order-detail-items");
    itemsContainer.replaceChildren(itemsList);

    const historyList = document.createElement("ul");
    historyList.className = "history-list";
    (order.status_history || []).forEach((entry) => {
      const historyItem = document.createElement("li");
      const statusKey = `status${entry.new_status.charAt(0).toUpperCase()}${entry.new_status.slice(1)}`;
      historyItem.textContent = `${getText(statusKey)} · ${formatRecordDate(entry.changed_at || entry.created_at)}`;
      historyList.append(historyItem);
    });
    const historyContainer = document.querySelector("#order-details-dialog .history-list");
    if (historyContainer) {
      historyContainer.replaceWith(historyList);
    } else {
      document.querySelector("#order-details-dialog .detail-empty:last-of-type").replaceWith(historyList);
    }
    document.querySelector("#order-details-dialog").showModal();
  };

  const renderCustomers = () => {
    const query = customersSearch.value.trim().toLocaleLowerCase(currentLanguage);
    const visibleCustomers = customerRecords.filter((customer) => {
      return `${customer.full_name || ""} ${customer.email || ""}`.toLocaleLowerCase(currentLanguage).includes(query);
    });

    customersTableBody.replaceChildren();
    visibleCustomers.forEach((customer) => {
      const row = document.createElement("tr");
      [customer.full_name, customer.email, String(customer.order_count || 0), formatUsdCents(customer.total_spent_cents)].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value || getText("noContactSet");
        row.append(cell);
      });
      const actionCell = document.createElement("td");
      const profileButton = document.createElement("button");
      profileButton.className = "text-button";
      profileButton.type = "button";
      profileButton.dataset.customerProfile = customer.id;
      profileButton.textContent = getText("viewProfile");
      actionCell.append(profileButton);
      row.append(actionCell);
      customersTableBody.append(row);
    });

    customersCount.textContent = customerRecords.length
      ? getText("customerCountLoaded").replace("{count}", String(visibleCustomers.length))
      : getText("requiresSupabase");
    const hasNoRecords = customerRecords.length === 0;
    customersEmptyHeading.textContent = getText(hasNoRecords ? "noCustomerRecords" : "noMatchingCustomers");
    customersEmptyCopy.textContent = getText(hasNoRecords ? "noCustomerRecordsHelp" : "noMatchingCustomersHelp");
    document.querySelector("#customers-empty-state").hidden = visibleCustomers.length > 0;
  };

  const openCustomerProfile = (customer) => {
    document.querySelector("#customer-profile-heading").textContent = customer.full_name || getText("customerProfile");
    document.querySelector("#customer-detail-email").textContent = customer.email || getText("noContactSet");
    document.querySelector("#customer-detail-phone").textContent = customer.phone || getText("noContactSet");
    document.querySelector("#customer-detail-orders").textContent = String(customer.order_count || 0);
    document.querySelector("#customer-detail-total").textContent = formatUsdCents(customer.total_spent_cents);
    document.querySelector("#customer-profile-dialog").showModal();
  };

  document.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });
  document.querySelector("#orders-clear-filters").addEventListener("click", () => {
    ordersSearch.value = "";
    ordersStatusFilter.value = "all";
    ordersDateFrom.value = "";
    ordersDateTo.value = "";
    renderOrders();
  });
  [ordersSearch, ordersStatusFilter, ordersDateFrom, ordersDateTo].forEach((control) => {
    control.addEventListener(control === ordersSearch ? "input" : "change", renderOrders);
  });
  ordersTableBody.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-order-details]") : null;
    const order = button && orderRecords.find((record) => record.id === button.dataset.orderDetails);
    if (order) {
      openOrderDetails(order);
    }
  });
  customersSearch.addEventListener("input", renderCustomers);
  customersTableBody.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-customer-profile]") : null;
    const customer = button && customerRecords.find((record) => record.id === button.dataset.customerProfile);
    if (customer) {
      openCustomerProfile(customer);
    }
  });

  const setPromotionFeedback = (key) => {
    promotionFeedbackKey = key;
    promotionFeedback.textContent = getText(key);
    promotionFeedback.hidden = false;
  };

  const createDraftActionButton = (key, action, id, className) => {
    const button = document.createElement("button");
    button.className = className || "quiet-button";
    button.type = "button";
    button.dataset.draftAction = action;
    button.dataset.draftId = id;
    button.textContent = getText(key);
    return button;
  };

  const displayLocalDate = (value) => {
    if (!value) {
      return getText("noContactSet");
    }
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? value
      : new Intl.DateTimeFormat(currentLanguage === "ru" ? "ru-RU" : "en-US", { dateStyle: "medium", timeStyle: "short" }).format(date);
  };

  const renderPromotionDrafts = () => {
    promotionDraftList.replaceChildren();
    promotionDrafts.forEach((draft) => {
      const card = document.createElement("article");
      card.className = "panel promotion-draft-card";
      const header = document.createElement("div");
      header.className = "draft-card-header";
      const code = document.createElement("h3");
      code.textContent = draft.code;
      const previewBadge = document.createElement("span");
      previewBadge.className = "draft-preview-badge";
      previewBadge.textContent = getText("previewOnlyTag");
      header.append(code, previewBadge);

      const amount = document.createElement("p");
      amount.className = "draft-discount";
      amount.textContent = draft.type === "percent" ? `${draft.value}%` : `$${Number(draft.value).toFixed(2)}`;

      const details = document.createElement("dl");
      details.className = "draft-details";
      [
        [getText("startsAt"), displayLocalDate(draft.starts)],
        [getText("expiresAt"), displayLocalDate(draft.expires)],
        [getText("usageLimit"), draft.limit ? String(draft.limit) : getText("unlimited")]
      ].forEach(([label, value]) => {
        const row = document.createElement("div");
        const term = document.createElement("dt");
        const description = document.createElement("dd");
        term.textContent = label;
        description.textContent = value;
        row.append(term, description);
        details.append(row);
      });

      const status = document.createElement("p");
      status.className = `draft-status ${draft.active ? "is-active" : "is-inactive"}`;
      status.textContent = getText(draft.active ? "activeLabel" : "inactiveLabel");
      const actions = document.createElement("div");
      actions.className = "draft-actions";
      actions.append(
        createDraftActionButton("editDraft", "edit-promotion", draft.id),
        createDraftActionButton(draft.active ? "deactivateDraft" : "activateDraft", "toggle-promotion", draft.id),
        createDraftActionButton("deleteDraft", "delete-promotion", draft.id, "draft-delete-button")
      );
      card.append(header, amount, details, status, actions);
      promotionDraftList.append(card);
    });
    promotionEmptyState.hidden = promotionDrafts.length > 0;
  };

  const renderSeasonalDrafts = () => {
    seasonalDraftList.replaceChildren();
    seasonalDrafts.forEach((draft) => {
      const card = document.createElement("article");
      card.className = "panel seasonal-draft-card";
      if (draft.image) {
        const image = document.createElement("img");
        image.className = "seasonal-draft-image";
        image.src = draft.image;
        image.alt = draft.title;
        image.loading = "lazy";
        image.addEventListener("error", () => image.remove());
        card.append(image);
      }

      const content = document.createElement("div");
      content.className = "seasonal-draft-content";
      const badge = document.createElement("span");
      badge.className = "draft-preview-badge";
      badge.textContent = getText("previewOnlyTag");
      const title = document.createElement("h3");
      title.textContent = draft.title;
      const description = document.createElement("p");
      description.textContent = draft.description;
      const dates = document.createElement("p");
      dates.className = "draft-date-range";
      dates.textContent = `${displayLocalDate(draft.starts)} — ${displayLocalDate(draft.expires)}`;
      const status = document.createElement("p");
      status.className = `draft-status ${draft.active ? "is-active" : "is-inactive"}`;
      status.textContent = getText(draft.active ? "activeLabel" : "inactiveLabel");
      const actions = document.createElement("div");
      actions.className = "draft-actions";
      actions.append(
        createDraftActionButton("editDraft", "edit-seasonal", draft.id),
        createDraftActionButton(draft.active ? "deactivateDraft" : "activateDraft", "toggle-seasonal", draft.id),
        createDraftActionButton("deleteDraft", "delete-seasonal", draft.id, "draft-delete-button")
      );
      content.append(badge, title, description, dates, status, actions);
      card.append(content);
      seasonalDraftList.append(card);
    });
    seasonalEmptyState.hidden = seasonalDrafts.length > 0;
  };

  const openPromotionDialog = (draft) => {
    promotionForm.reset();
    promotionFormErrorKey = null;
    promotionFormError.hidden = true;
    promotionFormError.textContent = "";
    editingPromotionId = draft ? draft.id : null;
    promotionDialogTitle.textContent = getText(draft ? "editDraft" : "createPromotion");
    promotionSubmitButton.textContent = getText("previewDraft");
    if (draft) {
      promotionCodeInput.value = draft.code;
      promotionTypeInput.value = draft.type;
      promotionValueInput.value = String(draft.value);
      promotionStartsInput.value = draft.starts;
      promotionExpiresInput.value = draft.expires;
      promotionLimitInput.value = draft.limit ? String(draft.limit) : "";
      promotionActiveInput.checked = draft.active;
    }
    updatePromotionValueConstraints();
    promotionDialog.showModal();
    promotionCodeInput.focus();
  };

  const updatePromotionValueConstraints = () => {
    const isPercent = promotionTypeInput.value === "percent";
    promotionValueInput.min = isPercent ? "1" : "0.01";
    promotionValueInput.max = isPercent ? "100" : "9999.99";
    promotionValueInput.step = isPercent ? "1" : "0.01";
  };

  const openSeasonalDialog = (draft) => {
    seasonalForm.reset();
    seasonalFormErrorKey = null;
    seasonalFormError.hidden = true;
    seasonalFormError.textContent = "";
    editingSeasonalId = draft ? draft.id : null;
    seasonalDialogTitle.textContent = getText(draft ? "editDraft" : "createSeasonalOffer");
    seasonalSubmitButton.textContent = getText("previewDraft");
    if (draft) {
      seasonalTitleInput.value = draft.title;
      seasonalDescriptionInput.value = draft.description;
      seasonalStartsInput.value = draft.starts;
      seasonalExpiresInput.value = draft.expires;
      seasonalImageInput.value = draft.image;
      seasonalActiveInput.checked = draft.active;
    }
    seasonalDialog.showModal();
    seasonalTitleInput.focus();
  };

  document.querySelectorAll("[data-promotion-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const showCodes = tab.dataset.promotionTab === "codes";
      document.querySelectorAll("[data-promotion-tab]").forEach((button) => {
        const selected = button === tab;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-selected", String(selected));
      });
      promotionCodesPanel.hidden = !showCodes;
      seasonalOffersPanel.hidden = showCodes;
    });
  });
  document.querySelector("#add-promotion").addEventListener("click", () => openPromotionDialog(null));
  document.querySelector("#add-seasonal-offer").addEventListener("click", () => openSeasonalDialog(null));
  promotionTypeInput.addEventListener("change", updatePromotionValueConstraints);

  promotionDraftList.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-draft-action]") : null;
    if (!button) {
      return;
    }
    const draft = promotionDrafts.find((item) => item.id === button.dataset.draftId);
    if (!draft) {
      return;
    }
    switch (button.dataset.draftAction) {
      case "edit-promotion":
        openPromotionDialog(draft);
        break;
      case "toggle-promotion":
        draft.active = !draft.active;
        renderPromotionDrafts();
        setPromotionFeedback("draftUpdatedNotice");
        break;
      case "delete-promotion":
        if (window.confirm(getText("confirmDeleteDraft"))) {
          promotionDrafts = promotionDrafts.filter((item) => item.id !== draft.id);
          renderPromotionDrafts();
          setPromotionFeedback("draftDeletedNotice");
        }
        break;
      default:
        throw new Error(`Unknown promotion draft action "${button.dataset.draftAction}".`);
    }
  });

  seasonalDraftList.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("[data-draft-action]") : null;
    if (!button) {
      return;
    }
    const draft = seasonalDrafts.find((item) => item.id === button.dataset.draftId);
    if (!draft) {
      return;
    }
    switch (button.dataset.draftAction) {
      case "edit-seasonal":
        openSeasonalDialog(draft);
        break;
      case "toggle-seasonal":
        draft.active = !draft.active;
        renderSeasonalDrafts();
        setPromotionFeedback("draftUpdatedNotice");
        break;
      case "delete-seasonal":
        if (window.confirm(getText("confirmDeleteDraft"))) {
          seasonalDrafts = seasonalDrafts.filter((item) => item.id !== draft.id);
          renderSeasonalDrafts();
          setPromotionFeedback("draftDeletedNotice");
        }
        break;
      default:
        throw new Error(`Unknown seasonal draft action "${button.dataset.draftAction}".`);
    }
  });

  promotionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    promotionCodeInput.value = promotionCodeInput.value.trim().toUpperCase();
    if (!promotionForm.reportValidity()) {
      return;
    }

    const code = promotionCodeInput.value;
    const value = Number(promotionValueInput.value);
    const limit = promotionLimitInput.value ? Number(promotionLimitInput.value) : null;
    if (!/^[A-Z0-9][A-Z0-9_-]{1,39}$/.test(code)) {
      promotionFormErrorKey = "promotionInvalidCode";
      promotionFormError.textContent = getText(promotionFormErrorKey);
      promotionFormError.hidden = false;
      promotionCodeInput.focus();
      return;
    }
    if ((promotionTypeInput.value === "percent" && (value < 1 || value > 100 || !Number.isInteger(value)))
      || (promotionTypeInput.value === "fixed" && value <= 0)
      || (limit !== null && (!Number.isInteger(limit) || limit < 1))) {
      promotionFormErrorKey = "promotionInvalidValue";
      promotionFormError.textContent = getText(promotionFormErrorKey);
      promotionFormError.hidden = false;
      promotionValueInput.focus();
      return;
    }
    if (promotionExpiresInput.value && promotionExpiresInput.value <= promotionStartsInput.value) {
      promotionFormErrorKey = "promotionInvalidRange";
      promotionFormError.textContent = getText(promotionFormErrorKey);
      promotionFormError.hidden = false;
      promotionExpiresInput.focus();
      return;
    }

    const draft = {
      id: editingPromotionId || `promotion-preview-${nextPreviewId++}`,
      code,
      type: promotionTypeInput.value,
      value,
      starts: promotionStartsInput.value,
      expires: promotionExpiresInput.value,
      limit,
      active: promotionActiveInput.checked
    };
    if (editingPromotionId) {
      const index = promotionDrafts.findIndex((item) => item.id === editingPromotionId);
      if (index === -1) {
        throw new Error(`Promotion draft "${editingPromotionId}" could not be found.`);
      }
      promotionDrafts[index] = draft;
      setPromotionFeedback("draftUpdatedNotice");
    } else {
      promotionDrafts.push(draft);
      setPromotionFeedback("draftAddedNotice");
    }
    renderPromotionDrafts();
    promotionFormErrorKey = null;
    promotionDialog.close();
  });

  seasonalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!seasonalForm.reportValidity()) {
      return;
    }
    if (seasonalExpiresInput.value && seasonalStartsInput.value && seasonalExpiresInput.value <= seasonalStartsInput.value) {
      seasonalFormErrorKey = "promotionInvalidRange";
      seasonalFormError.textContent = getText(seasonalFormErrorKey);
      seasonalFormError.hidden = false;
      seasonalExpiresInput.focus();
      return;
    }

    let imageUrl = seasonalImageInput.value.trim();
    if (imageUrl) {
      try {
        const parsed = new URL(imageUrl);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          throw new Error("Unsupported image URL protocol.");
        }
        imageUrl = parsed.href;
      } catch (error) {
        seasonalFormErrorKey = "invalidImageUrl";
        seasonalFormError.textContent = getText(seasonalFormErrorKey);
        seasonalFormError.hidden = false;
        seasonalImageInput.focus();
        return;
      }
    }

    const draft = {
      id: editingSeasonalId || `seasonal-preview-${nextPreviewId++}`,
      title: seasonalTitleInput.value.trim(),
      description: seasonalDescriptionInput.value.trim(),
      starts: seasonalStartsInput.value,
      expires: seasonalExpiresInput.value,
      image: imageUrl,
      active: seasonalActiveInput.checked
    };
    if (editingSeasonalId) {
      const index = seasonalDrafts.findIndex((item) => item.id === editingSeasonalId);
      if (index === -1) {
        throw new Error(`Seasonal draft "${editingSeasonalId}" could not be found.`);
      }
      seasonalDrafts[index] = draft;
      setPromotionFeedback("draftUpdatedNotice");
    } else {
      seasonalDrafts.push(draft);
      setPromotionFeedback("draftAddedNotice");
    }
    renderSeasonalDrafts();
    seasonalFormErrorKey = null;
    seasonalDialog.close();
  });

  const contentLocaleButtons = Array.from(document.querySelectorAll("[data-content-locale]"));
  const getContentFormValues = () => ({
    title: contentTitleInput.value.trim(),
    subtitle: contentSubtitleInput.value.trim(),
    description: contentDescriptionInput.value.trim(),
    button: contentButtonInput.value.trim(),
    image: contentBannerInput.value.trim()
  });
  const fillContentForm = (locale) => {
    const draft = contentDrafts[locale];
    contentTitleInput.value = draft.title;
    contentSubtitleInput.value = draft.subtitle;
    contentDescriptionInput.value = draft.description;
    contentButtonInput.value = draft.button;
    contentBannerInput.value = draft.image;
  };
  const saveContentForm = () => {
    contentDrafts[contentLocale] = getContentFormValues();
  };
  const clearContentPreview = () => {
    contentPreviewResult.hidden = true;
    contentPreviewEmpty.hidden = false;
    contentPreviewImage.hidden = true;
    contentPreviewImage.removeAttribute("src");
  };

  contentLocaleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      saveContentForm();
      contentLocale = button.dataset.contentLocale;
      contentLocaleButtons.forEach((localeButton) => {
        const selected = localeButton === button;
        localeButton.classList.toggle("is-active", selected);
        localeButton.setAttribute("aria-selected", String(selected));
      });
      fillContentForm(contentLocale);
      contentFormErrorKey = null;
      contentFormError.hidden = true;
    });
  });
  websiteContentForm.addEventListener("input", saveContentForm);
  websiteContentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveContentForm();
    const draft = contentDrafts[contentLocale];
    if (!draft.title) {
      contentFormErrorKey = "contentTitleRequired";
      contentFormError.textContent = getText(contentFormErrorKey);
      contentFormError.hidden = false;
      contentTitleInput.focus();
      return;
    }

    let imageUrl = draft.image;
    if (imageUrl) {
      try {
        const parsed = new URL(imageUrl);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          throw new Error("Unsupported image URL protocol.");
        }
        imageUrl = parsed.href;
      } catch (error) {
        contentFormErrorKey = "invalidImageUrl";
        contentFormError.textContent = getText(contentFormErrorKey);
        contentFormError.hidden = false;
        contentBannerInput.focus();
        return;
      }
    }

    contentPreviewLocale.textContent = contentLocale.toUpperCase();
    contentPreviewTitle.textContent = draft.title;
    contentPreviewSubtitle.textContent = draft.subtitle;
    contentPreviewSubtitle.hidden = !draft.subtitle;
    contentPreviewDescription.textContent = draft.description;
    contentPreviewDescription.hidden = !draft.description;
    contentPreviewButton.textContent = draft.button;
    contentPreviewButton.hidden = !draft.button;
    contentPreviewImage.alt = getText("contentImageAlt");
    contentPreviewImage.hidden = !imageUrl;
    if (imageUrl) {
      contentPreviewImage.src = imageUrl;
      contentPreviewImage.onerror = () => {
        contentPreviewImage.hidden = true;
      };
    } else {
      contentPreviewImage.removeAttribute("src");
    }
    contentPreviewEmpty.hidden = true;
    contentPreviewResult.hidden = false;
    contentFormErrorKey = null;
    contentFormError.hidden = true;
    contentFeedbackKey = "contentPreviewReady";
    contentFeedback.textContent = getText(contentFeedbackKey);
    contentFeedback.hidden = false;
  });
  clearContentDraftButton.addEventListener("click", () => {
    contentDrafts[contentLocale] = { title: "", subtitle: "", description: "", button: "", image: "" };
    fillContentForm(contentLocale);
    clearContentPreview();
    contentFormErrorKey = null;
    contentFeedbackKey = null;
    contentFormError.hidden = true;
    contentFeedback.hidden = true;
  });

  const settingsDayKeys = [
    ["monday", "mondayOpen", "mondayClose", "mondayClosed"],
    ["tuesday", "tuesdayOpen", "tuesdayClose", "tuesdayClosed"],
    ["wednesday", "wednesdayOpen", "wednesdayClose", "wednesdayClosed"],
    ["thursday", "thursdayOpen", "thursdayClose", "thursdayClosed"],
    ["friday", "fridayOpen", "fridayClose", "fridayClosed"],
    ["saturday", "saturdayOpen", "saturdayClose", "saturdayClosed"],
    ["sunday", "sundayOpen", "sundayClose", "sundayClosed"]
  ];
  const toggleClosedHours = (checkbox) => {
    const row = checkbox.closest(".hours-row");
    const timeInputs = row.querySelectorAll('input[type="time"]');
    timeInputs.forEach((input) => {
      input.disabled = checkbox.checked;
      if (checkbox.checked) {
        input.value = "";
      }
    });
  };
  document.querySelectorAll(".hours-closed input").forEach((checkbox) => {
    checkbox.addEventListener("change", () => toggleClosedHours(checkbox));
  });

  const renderSettingsPreview = () => {
    if (!settingsPreviewData) {
      return;
    }
    const data = settingsPreviewData;
    settingsPreviewName.textContent = data.name;
    const address = currentLanguage === "ru" ? data.addressRu : data.addressEn;
    settingsPreviewAddress.textContent = `${getText(currentLanguage === "ru" ? "addressRussian" : "addressEnglish")}: ${address || getText("noAddressSet")}`;
    settingsPreviewPhone.textContent = `${getText("phone")}: ${data.phone || getText("noContactSet")}`;
    settingsPreviewEmail.textContent = `${getText("emailAddress")}: ${data.email || getText("noContactSet")}`;
    settingsPreviewHours.textContent = `${getText("previewHours")}:\n${settingsDayKeys.map(([day, openName, closeName, closedName]) => {
      let hours = getText("noHoursSet");
      if (data[closedName]) {
        hours = getText("closedLabel");
      } else if (data[openName] && data[closeName]) {
        hours = `${data[openName]}–${data[closeName]}`;
      }
      return `${getText(day)}: ${hours}`;
    }).join("\n")}`;

    settingsPreviewSocial.replaceChildren();
    [
      ["Pinterest", data.pinterest],
      ["RUTUBE", data.rutube],
      ["VK", data.vk]
    ].filter(([, url]) => url).forEach(([label, url]) => {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = label;
      settingsPreviewSocial.append(link);
    });
    settingsPreviewEmpty.hidden = true;
    settingsPreviewContent.hidden = false;
  };

  settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!settingsForm.reportValidity()) {
      return;
    }

    const formData = new FormData(settingsForm);
    const data = Object.fromEntries(formData.entries());
    const socialNames = ["pinterest", "rutube", "vk"];
    for (const name of socialNames) {
      const value = String(data[name] || "").trim();
      if (!value) {
        data[name] = "";
        continue;
      }
      try {
        const url = new URL(value);
        if (url.protocol !== "https:" && url.protocol !== "http:") {
          throw new Error("Unsupported URL protocol.");
        }
        data[name] = url.href;
      } catch (error) {
        const input = settingsForm.elements.namedItem(name);
        input.focus();
        settingsFeedbackKey = "invalidWebsiteUrl";
        settingsFeedback.textContent = getText(settingsFeedbackKey);
        settingsFeedback.hidden = false;
        return;
      }
    }

    for (const [, openName, closeName, closedName] of settingsDayKeys) {
      if (!data[closedName] && data[openName] && data[closeName] && data[closeName] <= data[openName]) {
        settingsFeedbackKey = "invalidHoursRange";
        settingsFeedback.textContent = getText(settingsFeedbackKey);
        settingsFeedback.hidden = false;
        settingsForm.elements.namedItem(closeName).focus();
        return;
      }
    }

    settingsPreviewData = data;
    renderSettingsPreview();
    settingsFeedbackKey = "settingsPreviewReady";
    settingsFeedback.textContent = getText(settingsFeedbackKey);
    settingsFeedback.hidden = false;
  });
  teamInviteForm.addEventListener("submit", (event) => event.preventDefault());

  productSearch.addEventListener("input", renderProducts);
  productCategoryFilter.addEventListener("change", renderProducts);
  clearProductFilters.addEventListener("click", () => {
    productSearch.value = "";
    productCategoryFilter.value = "all";
    renderProducts();
    productSearch.focus();
  });
  addProductButton.addEventListener("click", () => openProductDialog(null));
  closeProductDialog.addEventListener("click", () => productDialog.close());
  cancelProductDialog.addEventListener("click", () => productDialog.close());

  const slugifyProductName = (name) => name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  productNameEnInput.addEventListener("input", () => {
    if (!editingProductId && !productSlugManuallyEdited) {
      productSlugInput.value = slugifyProductName(productNameEnInput.value);
    }
  });
  productSlugInput.addEventListener("input", () => {
    if (!editingProductId) productSlugManuallyEdited = true;
  });

  const removeProductImage = async (path) => {
    try {
      const { error } = await supabaseClient.storage.from(productImageBucket).remove([path]);
      if (error) {
        console.error("Product image cleanup failed.", error.code ?? "unknown");
        return false;
      }
      return true;
    } catch (error) {
      console.error("Product image cleanup failed.", error?.name ?? "unknown");
      return false;
    }
  };

  const removeProductImageIfUnused = async (path) => {
    try {
      const { data, error } = await supabaseClient
        .from("products")
        .select("id")
        .eq("image_path", path)
        .limit(1);
      if (error) {
        console.error("Product image reference check failed.", error.code ?? "unknown");
        return false;
      }
      return data.length ? true : await removeProductImage(path);
    } catch (error) {
      console.error("Product image reference check failed.", error?.name ?? "unknown");
      return false;
    }
  };

  const deleteProduct = async (product, actionButton) => {
    actionButton.disabled = true;
    try {
      const { data, error } = await supabaseClient
        .from("products")
        .delete()
        .eq("id", product.id)
        .select("id")
        .maybeSingle();

      if (error || !data) {
        console.error("Product delete failed.", error?.code ?? "not-found");
        setProductFeedback("productDeleteFailed", "error");
        return;
      }

      const imageRemoved = product.imagePath ? await removeProductImageIfUnused(product.imagePath) : true;
      const refreshed = await loadProducts();
      if (!refreshed) {
        setProductFeedback("productDeletedReloadFailed", "error");
      } else if (!imageRemoved) {
        setProductFeedback("productDeletedImageCleanupFailed", "error");
      } else {
        setProductFeedback("productDeleted");
      }
      addProductButton.focus();
    } catch (error) {
      console.error("Product delete failed.", error?.name ?? "unknown");
      setProductFeedback("productDeleteFailed", "error");
    } finally {
      actionButton.disabled = false;
    }
  };

  productList.addEventListener("click", (event) => {
    const clickedElement = event.target instanceof Element ? event.target : null;
    const actionButton = clickedElement && clickedElement.closest("button[data-product-action]");
    if (!actionButton) {
      return;
    }

    const product = products.find((item) => item.id === actionButton.dataset.productId);
    if (!product) {
      return;
    }

    if (actionButton.dataset.productAction === "edit") {
      openProductDialog(product);
      return;
    }

    if (actionButton.dataset.productAction === "delete") {
      const dictionary = translations[currentLanguage];
      const confirmation = dictionary.confirmDeleteProduct.replace("{name}", getProductName(product));
      if (!window.confirm(confirmation)) {
        return;
      }
      void deleteProduct(product, actionButton);
    }
  });

  productForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!productForm.reportValidity()) {
      return;
    }

    const name = {
      en: productNameEnInput.value.trim(),
      ru: productNameRuInput.value.trim()
    };
    const description = {
      ru: productDescriptionRuInput.value.trim(),
      en: productDescriptionEnInput.value.trim()
    };
    const category = productFormCategory.value.trim();
    const existingProduct = editingProductId
      ? products.find((product) => product.id === editingProductId)
      : null;
    const slug = existingProduct ? existingProduct.slug : productSlugInput.value.trim();
    if (!name.en) {
      showProductFormError("productNameEnglishRequired");
      productNameEnInput.focus();
      return;
    }
    if (!name.ru) {
      showProductFormError("productNameRussianRequired");
      productNameRuInput.focus();
      return;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      showProductFormError("productSlugInvalid");
      productSlugInput.focus();
      return;
    }
    if (!category || category !== category.toLowerCase()) {
      showProductFormError("productCategoryInvalid");
      productFormCategory.focus();
      return;
    }

    if (!description.ru && !description.en) {
      showProductFormError("productDescriptionRequired");
      productDescriptionRuInput.focus();
      return;
    }

    const imageUrlInput = productImageInput.value.trim();
    const imageFile = productImageFileInput.files?.[0] ?? null;
    if (imageFile && imageUrlInput) {
      showProductFormError("productImageChoiceRequired");
      productImageFileInput.focus();
      return;
    }

    const allowedImageTypes = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp"
    };
    if (imageFile && (
      !Object.prototype.hasOwnProperty.call(allowedImageTypes, imageFile.type)
      || imageFile.size > 5 * 1024 * 1024
    )) {
      showProductFormError("invalidProductImageFile");
      productImageFileInput.focus();
      return;
    }

    let imageUrl = existingProduct?.imageUrl || null;
    if (imageUrlInput) {
      try {
        const parsedImageUrl = new URL(imageUrlInput);
        if (parsedImageUrl.protocol !== "https:") {
          throw new Error("Image URL must use HTTPS.");
        }
        imageUrl = parsedImageUrl.href;
      } catch {
        showProductFormError("invalidProductPhoto");
        productImageInput.focus();
        return;
      }
    } else if (!imageFile && !existingProduct?.imagePath && !imageUrl) {
      showProductFormError("productImageRequired");
      productImageInput.focus();
      return;
    }

    const price = Number(productPriceInput.value);
    const priceCents = Math.round(price * 100);
    if (!Number.isFinite(price) || priceCents < 0 || priceCents > 999999) {
      showProductFormError("productSaveFailed");
      productPriceInput.focus();
      return;
    }

    const imagePath = existingProduct?.imagePath || null;
    let uploadedImagePath = null;
    let nextImagePath = imagePath;
    if (imageFile) {
      const extension = allowedImageTypes[imageFile.type];
      nextImagePath = `${slug}/${Date.now()}-${crypto.randomUUID()}.${extension}`;
    } else if (imageUrlInput) {
      nextImagePath = null;
    }

    const payload = {
      slug,
      name,
      description,
      category,
      price_cents: priceCents,
      image_path: nextImagePath,
      image_url: imageFile ? null : imageUrl,
      image_alt: { en: name.en, ru: name.ru },
      badge: existingProduct?.badge ?? null,
      available: productAvailableInput.checked,
      sort_order: existingProduct?.sortOrder
        ?? products.reduce((highest, product) => Math.max(highest, product.sortOrder), -1) + 1
    };

    applyProductButton.disabled = true;
    productFormError.hidden = true;
    productFormErrorKey = null;
    try {
      if (imageFile) {
        const { error: uploadError } = await supabaseClient.storage
          .from(productImageBucket)
          .upload(nextImagePath, imageFile, {
            cacheControl: "3600",
            contentType: imageFile.type,
            upsert: false
          });
        if (uploadError) {
          console.error("Product image upload failed.", uploadError.code ?? "unknown");
          showProductFormError("productImageUploadFailed");
          return;
        }
        uploadedImagePath = nextImagePath;
      }

      const result = existingProduct
        ? await supabaseClient
          .from("products")
          .update(payload)
          .eq("id", existingProduct.id)
          .select("id")
          .maybeSingle()
        : await supabaseClient
          .from("products")
          .insert(payload)
          .select("id")
          .single();

      if (result.error || !result.data) {
        console.error("Product save failed.", result.error?.code ?? "not-found");
        const cleaned = uploadedImagePath ? await removeProductImage(uploadedImagePath) : true;
        showProductFormError(!cleaned
          ? "productImageCleanupFailed"
          : result.error?.code === "23505"
            ? "productSlugTaken"
            : "productSaveFailed");
        return;
      }

      const previousImageRemoved = existingProduct?.imagePath
        && existingProduct.imagePath !== nextImagePath
        ? await removeProductImageIfUnused(existingProduct.imagePath)
        : true;
      productDialog.close();
      if (existingProduct) {
        productSearch.value = "";
        productCategoryFilter.value = "all";
      }
      const refreshed = await loadProducts();
      if (!refreshed) {
        setProductFeedback("productSavedReloadFailed", "error");
      } else if (!previousImageRemoved) {
        setProductFeedback("productSavedImageCleanupFailed", "error");
      } else {
        setProductFeedback(existingProduct ? "productUpdated" : "productAdded");
      }
    } catch (error) {
      console.error("Product save failed.", error?.name ?? "unknown");
      const cleaned = uploadedImagePath ? await removeProductImage(uploadedImagePath) : true;
      showProductFormError(cleaned ? "productSaveFailed" : "productImageCleanupFailed");
    } finally {
      applyProductButton.disabled = false;
    }
  });

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.language;
      if (!translations[language]) {
        throw new Error(`Unsupported admin language: "${language}".`);
      }
      window.localStorage.setItem(storageKey, language);
      applyLanguage(language);
    });
  });

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  scrim.addEventListener("click", () => setMenuOpen(false));

  navigation.forEach((link) => {
    link.addEventListener("click", () => showSection(link.dataset.section));
  });

  document.querySelectorAll("[data-go-to]").forEach((link) => {
    link.addEventListener("click", () => showSection(link.dataset.goTo));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && shell.classList.contains("menu-open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  authLoginForm.addEventListener("submit", (event) => {
    void signInWithPassword(event);
  });
  authDeniedBackButton.addEventListener("click", () => {
    showAuthState("login", null, false);
  });
  authRetryButton.addEventListener("click", () => {
    void startAuth();
  });
  authSignOutButtons.forEach((button) => {
    button.addEventListener("click", () => {
      void signOut();
    });
  });

  const savedLanguage = window.localStorage.getItem(storageKey);
  applyLanguage(supportedLanguages.includes(savedLanguage) ? savedLanguage : "ru");
  void startAuth();
})();
