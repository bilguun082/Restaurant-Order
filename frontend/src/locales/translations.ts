import { Locale } from "@/types/i18n";

export interface TranslationDictionary {
  nav: {
    appSubtitle: string;
    tableDashboard: string;
    menuManagement: string;
    orderHistory: string;
    apiExplorer: string;
    connecting: string;
    apiOnline: string;
    apiOffline: string;
    colorPalette: string;
    language: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    refresh: string;
    newOrder: string;
    totalTables: string;
    available: string;
    occupied: string;
    reserved: string;
    activeRunningBills: string;
    tableLabel: string;
    seatsLabel: string;
    readyForOrder: string;
    viewBillAndSettle: string;
    startOrder: string;
    setReserved: string;
    seatFree: string;
    tableReserved: string;
    itemsOrdered: string;
    walkInGuest: string;
  };
  menu: {
    theMenu: string;
    searchMenu: string;
    addNewFood: string;
    all: string;
    allItems: string;
    availableFilter: string;
    soldOutFilter: string;
    available: string;
    soldOut: string;
    edit: string;
    delete: string;
    deleteConfirm: string;
    itemName: string;
    category: string;
    price: string;
    availability: string;
    actions: string;
    noMenuItems: string;
    uncategorized: string;
    addFoodTitle: string;
    editFoodTitle: string;
    foodFormDesc: string;
    foodNameLabel: string;
    priceLabel: string;
    categoryLabel: string;
    isAvailableLabel: string;
    cancel: string;
    saveChanges: string;
    createItem: string;
  };
  orders: {
    title: string;
    subtitle: string;
    refreshOrders: string;
    searchPlaceholder: string;
    allOrders: string;
    open: string;
    inProgress: string;
    completed: string;
    cancelled: string;
    orderIdDate: string;
    tableCol: string;
    guestCol: string;
    itemsCountCol: string;
    totalAmountCol: string;
    statusCol: string;
    receiptBillCol: string;
    viewBill: string;
    noOrdersFound: string;
    itemsUnit: string;
    billReceipt: string;
    receiptDesc: string;
    printReceipt: string;
    done: string;
    subtotal: string;
    taxIncluded: string;
    totalDue: string;
    statusPrefix: string;
    createNewOrder: string;
    createOrderDesc: string;
    diningTable: string;
    guestName: string;
    orderItems: string;
    clearAll: string;
    noItemsSelected: string;
    specialNotesPlaceholder: string;
    totalAmount: string;
    saveOrder: string;
    closeAndSettleBill: string;
    orderSummaryTitle: string;
    openedAt: string;
    tableCapacity: string;
    guests: string;
    currentBillItems: string;
    addItems: string;
    cancelAdd: string;
    chooseFood: string;
    qty: string;
    notesOptional: string;
    add: string;
    totalBill: string;
    completesOrderNote: string;
    settleConfirm: string;
    noAvailableItems: string;
    selectTableRequired: string;
    selectItemsRequired: string;
    genericError: string;
    priceEach: string;
    cannotRemoveLastItem: string;
    removeItem: string;
    closeDrawer: string;
    addItemToOrder: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    nav: {
      appSubtitle: "Restaurant Ordering System",
      tableDashboard: "Table Dashboard",
      menuManagement: "Menu Management",
      orderHistory: "Order History",
      apiExplorer: "API & GraphQL",
      connecting: "Connecting...",
      apiOnline: "API & DB Online",
      apiOffline: "API Offline (:4000)",
      colorPalette: "Color Palette",
      language: "Language",
    },
    dashboard: {
      title: "Table Floor Dashboard",
      subtitle: "Real-time table occupancy, active orders, and fast bill settlement",
      refresh: "Refresh",
      newOrder: "New Order",
      totalTables: "Total Tables",
      available: "Available",
      occupied: "Occupied",
      reserved: "Reserved",
      activeRunningBills: "Active Running Bills",
      tableLabel: "Table",
      seatsLabel: "Seats",
      readyForOrder: "Ready for walk-in or new order",
      viewBillAndSettle: "View Bill & Settle",
      startOrder: "+ Start Order",
      setReserved: "Set Reserved",
      seatFree: "Seat / Free",
      tableReserved: "Table is Reserved",
      itemsOrdered: "items ordered",
      walkInGuest: "Walk-in Guest",
    },
    menu: {
      theMenu: "The Menu",
      searchMenu: "Search menu...",
      addNewFood: "Add New Food",
      all: "ALL",
      allItems: "all items",
      availableFilter: "available",
      soldOutFilter: "sold out",
      available: "Available",
      soldOut: "Sold Out",
      edit: "Edit",
      delete: "Delete",
      deleteConfirm: "Are you sure you want to delete this item? If it has order history, it will be safely soft-deleted.",
      itemName: "Item Name",
      category: "Category",
      price: "Price",
      availability: "Availability",
      actions: "Actions",
      noMenuItems: "No menu items match the selected category or filter.",
      uncategorized: "Uncategorized",
      addFoodTitle: "Add New Food Item",
      editFoodTitle: "Edit Menu Item",
      foodFormDesc: "Configure dish name, price, category, and availability status.",
      foodNameLabel: "Food Item Name",
      priceLabel: "Price ($)",
      categoryLabel: "Category",
      isAvailableLabel: "Item is available for ordering",
      cancel: "Cancel",
      saveChanges: "Save Changes",
      createItem: "Create Item",
    },
    orders: {
      title: "Order History & Bills",
      subtitle: "Comprehensive history of all dine-in bills, receipts, and order states",
      refreshOrders: "Refresh Orders",
      searchPlaceholder: "Search by Guest, Table number, or Order ID...",
      allOrders: "All Orders",
      open: "Open",
      inProgress: "In Progress",
      completed: "Completed",
      cancelled: "Cancelled",
      orderIdDate: "Order ID & Date",
      tableCol: "Table",
      guestCol: "Guest",
      itemsCountCol: "Items Count",
      totalAmountCol: "Total Amount",
      statusCol: "Status",
      receiptBillCol: "Receipt / Bill",
      viewBill: "View Bill",
      noOrdersFound: "No orders found matching this filter criteria.",
      itemsUnit: "items",
      billReceipt: "Bill Receipt",
      receiptDesc: "Itemized bill with snapshot pricing and tax details.",
      printReceipt: "Print Receipt",
      done: "Done",
      subtotal: "Subtotal:",
      taxIncluded: "Tax (Included):",
      totalDue: "Total Due:",
      statusPrefix: "Status:",
      createNewOrder: "Create New Order",
      createOrderDesc: "Select dishes, assign table & guest, and review live order total.",
      diningTable: "Dining Table",
      guestName: "Guest Name",
      orderItems: "Order Items",
      clearAll: "Clear All",
      noItemsSelected: "No items selected yet. Click dishes on the left to add.",
      specialNotesPlaceholder: "Special instructions (e.g. No onions)",
      totalAmount: "Total Amount:",
      saveOrder: "Save Order",
      closeAndSettleBill: "Close & Settle Bill",
      orderSummaryTitle: "Order Summary",
      openedAt: "Opened At:",
      tableCapacity: "Table Capacity:",
      guests: "Guests",
      currentBillItems: "Current Bill Items",
      addItems: "Add Items",
      cancelAdd: "Cancel Add",
      chooseFood: "-- Choose Food --",
      qty: "Qty:",
      notesOptional: "Notes (optional)",
      add: "Add",
      totalBill: "Total Bill:",
      completesOrderNote: "Completes order & frees table as Available",
      settleConfirm: "Settle bill for this table and mark table as Available?",
      noAvailableItems: "No available items in this category.",
      selectTableRequired: "Please select a dining table.",
      selectItemsRequired: "Please select at least one item from the menu.",
      genericError: "Something went wrong. Please try again.",
      priceEach: "each",
      cannotRemoveLastItem: "Cannot remove last item",
      removeItem: "Remove item",
      closeDrawer: "Close summary drawer",
      addItemToOrder: "Add Item to Order:",
    },
  },

  ru: {
    nav: {
      appSubtitle: "Система заказов ресторана",
      tableDashboard: "Столы",
      menuManagement: "Меню",
      orderHistory: "История заказов",
      apiExplorer: "API и GraphQL",
      connecting: "Подключение...",
      apiOnline: "API и БД в сети",
      apiOffline: "API не в сети (:4000)",
      colorPalette: "Цветовая палитра",
      language: "Язык",
    },
    dashboard: {
      title: "Карта столов",
      subtitle: "Статус столов в реальном времени, активные заказы и расчёт",
      refresh: "Обновить",
      newOrder: "Новый заказ",
      totalTables: "Всего столов",
      available: "Свободно",
      occupied: "Занято",
      reserved: "Бронь",
      activeRunningBills: "Открытые счета",
      tableLabel: "Стол",
      seatsLabel: "Мест",
      readyForOrder: "Готов к посадке или новому заказу",
      viewBillAndSettle: "Открыть счёт и оплатить",
      startOrder: "+ Новый заказ",
      setReserved: "Забронировать",
      seatFree: "Посадить / Освободить",
      tableReserved: "Стол забронирован",
      itemsOrdered: "позиций заказано",
      walkInGuest: "Гость без записи",
    },
    menu: {
      theMenu: "Меню",
      searchMenu: "Поиск по меню...",
      addNewFood: "Добавить блюдо",
      all: "ВСЕ",
      allItems: "все блюда",
      availableFilter: "в наличии",
      soldOutFilter: "распродано",
      available: "В наличии",
      soldOut: "Нет в наличии",
      edit: "Изменить",
      delete: "Удалить",
      deleteConfirm: "Вы уверены, что хотите удалить это блюдо? Если по нему есть заказы, оно будет скрыто.",
      itemName: "Название",
      category: "Категория",
      price: "Цена",
      availability: "Наличие",
      actions: "Действия",
      noMenuItems: "Нет блюд, соответствующих выбранному фильтру.",
      uncategorized: "Без категории",
      addFoodTitle: "Новое блюдо",
      editFoodTitle: "Редактировать блюдо",
      foodFormDesc: "Укажите название, цену, категорию и наличие блюда.",
      foodNameLabel: "Название блюда",
      priceLabel: "Цена ($)",
      categoryLabel: "Категория",
      isAvailableLabel: "Блюдо доступно для заказа",
      cancel: "Отмена",
      saveChanges: "Сохранить",
      createItem: "Создать",
    },
    orders: {
      title: "История заказов и чеки",
      subtitle: "Полная история заказов, чеков и статусов оплаты",
      refreshOrders: "Обновить заказы",
      searchPlaceholder: "Поиск по гостю, номеру стола или ID...",
      allOrders: "Все заказы",
      open: "Открыт",
      inProgress: "Готовится",
      completed: "Завершён",
      cancelled: "Отменён",
      orderIdDate: "ID заказа и дата",
      tableCol: "Стол",
      guestCol: "Гость",
      itemsCountCol: "Кол-во",
      totalAmountCol: "Сумма",
      statusCol: "Статус",
      receiptBillCol: "Чек",
      viewBill: "Открыть чек",
      noOrdersFound: "Заказы по данному фильтру не найдены.",
      itemsUnit: "шт.",
      billReceipt: "Чек заказа",
      receiptDesc: "Детализация счёта с ценами на момент заказа.",
      printReceipt: "Печать чека",
      done: "Готово",
      subtotal: "Подытог:",
      taxIncluded: "Налог (включён):",
      totalDue: "Итого к оплате:",
      statusPrefix: "Статус:",
      createNewOrder: "Создать заказ",
      createOrderDesc: "Выберите блюда, стол и гостя, проверьте итоговую сумму.",
      diningTable: "Стол",
      guestName: "Имя гостя",
      orderItems: "Позиции заказа",
      clearAll: "Очистить",
      noItemsSelected: "Блюда не выбраны. Нажмите на блюдо слева.",
      specialNotesPlaceholder: "Пожелания (напр. без лука)",
      totalAmount: "Итого:",
      saveOrder: "Сохранить заказ",
      closeAndSettleBill: "Закрыть и оплатить",
      orderSummaryTitle: "Детали заказа",
      openedAt: "Открыт в:",
      tableCapacity: "Вместимость:",
      guests: "гостей",
      currentBillItems: "Текущие позиции",
      addItems: "Добавить",
      cancelAdd: "Отмена",
      chooseFood: "-- Выберите блюдо --",
      qty: "Кол-во:",
      notesOptional: "Комментарий",
      add: "Добавить",
      totalBill: "Итого по счёту:",
      completesOrderNote: "Завершит заказ и освободит стол",
      settleConfirm: "Закрыть счёт этого стола и отметить стол свободным?",
      noAvailableItems: "В этой категории нет доступных блюд.",
      selectTableRequired: "Пожалуйста, выберите стол.",
      selectItemsRequired: "Пожалуйста, выберите хотя бы одно блюдо из меню.",
      genericError: "Что-то пошло не так. Попробуйте ещё раз.",
      priceEach: "за шт.",
      cannotRemoveLastItem: "Нельзя удалить последнюю позицию",
      removeItem: "Удалить позицию",
      closeDrawer: "Закрыть панель счёта",
      addItemToOrder: "Добавить блюдо в заказ:",
    },
  },

  mn: {
    nav: {
      appSubtitle: "Рестораны захиалгын систем",
      tableDashboard: "Ширээний хяналт",
      menuManagement: "Цэс удирдлага",
      orderHistory: "Захиалгын түүх",
      apiExplorer: "API ба GraphQL",
      connecting: "Холбогдож байна...",
      apiOnline: "API ба БД хэвийн",
      apiOffline: "API салгагдсан (:4000)",
      colorPalette: "Өнгөний сонголт",
      language: "Хэл",
    },
    dashboard: {
      title: "Ширээний самбар",
      subtitle: "Ширээний төлөв, идэвхтэй захиалга болон тооцоо хаах хэсэг",
      refresh: "Шинэчлэх",
      newOrder: "Шинэ захиалга",
      totalTables: "Нийт ширээ",
      available: "Сул",
      occupied: "Эзэнтэй",
      reserved: "Захиалгатай",
      activeRunningBills: "Идэвхтэй тооцоо",
      tableLabel: "Ширээ",
      seatsLabel: "Суудал",
      readyForOrder: "Шинэ зочин болон захиалгад бэлэн",
      viewBillAndSettle: "Тооцоо харах ба хаах",
      startOrder: "+ Захиалга эхлүүлэх",
      setReserved: "Захиалах",
      seatFree: "Суулгах / Чөлөөлөх",
      tableReserved: "Ширээ захиалгатай байна",
      itemsOrdered: "ширхэг захиалсан",
      walkInGuest: "Энгийн зочин",
    },
    menu: {
      theMenu: "Цэс",
      searchMenu: "Цэснээс хайх...",
      addNewFood: "Шинэ хоол нэмэх",
      all: "БҮГД",
      allItems: "бүх хоол",
      availableFilter: "бэлэн байгаа",
      soldOutFilter: "дууссан",
      available: "Бэлэн",
      soldOut: "Дууссан",
      edit: "Засах",
      delete: "Устгах",
      deleteConfirm: "Та энэ хоолыг устгахдаа итгэлтэй байна уу? Захиалгын түүхтэй бол идэвхгүй болгоно.",
      itemName: "Хоолны нэр",
      category: "Ангилал",
      price: "Үнэ",
      availability: "Төлөв",
      actions: "Үйлдэл",
      noMenuItems: "Сонгосон шүүлтүүрт тохирох хоол олдсонгүй.",
      uncategorized: "Ангилалгүй",
      addFoodTitle: "Шинэ хоол нэмэх",
      editFoodTitle: "Хоол засах",
      foodFormDesc: "Хоолны нэр, үнэ, ангилал болон бэлэн эсэхийг тохируулна уу.",
      foodNameLabel: "Хоолны нэр",
      priceLabel: "Үнэ ($)",
      categoryLabel: "Ангилал",
      isAvailableLabel: "Захиалах боломжтой",
      cancel: "Болих",
      saveChanges: "Хадгалах",
      createItem: "Үүсгэх",
    },
    orders: {
      title: "Захиалгын түүх ба баримт",
      subtitle: "Бүх захиалга, тооцооны баримт болон төлөвийн дэлгэрэнгүй",
      refreshOrders: "Шинэчлэх",
      searchPlaceholder: "Зочин, ширээний дугаар эсвэл ID-аар хайх...",
      allOrders: "Бүх захиалга",
      open: "Нээлттэй",
      inProgress: "Бэлтгэгдэж буй",
      completed: "Дууссан",
      cancelled: "Цуцлагдсан",
      orderIdDate: "Захиалгын ID ба огноо",
      tableCol: "Ширээ",
      guestCol: "Зочин",
      itemsCountCol: "Тоо ширхэг",
      totalAmountCol: "Нийт дүн",
      statusCol: "Төлөв",
      receiptBillCol: "Баримт",
      viewBill: "Баримт харах",
      noOrdersFound: "Тохирох захиалга олдсонгүй.",
      itemsUnit: "ш",
      billReceipt: "Төлбөрийн баримт",
      receiptDesc: "Захиалгын үеийн нэгж үнэ болон нийт дүнгийн задаргаа.",
      printReceipt: "Хэвлэх",
      done: "Хаах",
      subtotal: "Дүн:",
      taxIncluded: "Татвар (багтсан):",
      totalDue: "Төлөх дүн:",
      statusPrefix: "Төлөв:",
      createNewOrder: "Шинэ захиалга үүсгэх",
      createOrderDesc: "Хоол сонгож, ширээ ба зочноо оруулан нийт дүнг хянана уу.",
      diningTable: "Ширээ",
      guestName: "Зочны нэр",
      orderItems: "Сонгосон хоол",
      clearAll: "Цэвэрлэх",
      noItemsSelected: "Хоол сонгогдоогүй байна. Зүүн талаас дарж нэмнэ үү.",
      specialNotesPlaceholder: "Тусгай тайлбар (ж.нь Сонгиногүй)",
      totalAmount: "Нийт дүн:",
      saveOrder: "Захиалга хадгалах",
      closeAndSettleBill: "Тооцоо хаах",
      orderSummaryTitle: "Захиалгын хураангуй",
      openedAt: "Нээсэн цаг:",
      tableCapacity: "Багтаамж:",
      guests: "хүн",
      currentBillItems: "Захиалсан хоолнууд",
      addItems: "Хоол нэмэх",
      cancelAdd: "Болих",
      chooseFood: "-- Хоол сонгох --",
      qty: "Тоо:",
      notesOptional: "Тэмдэглэл",
      add: "Нэмэх",
      totalBill: "Нийт тооцоо:",
      completesOrderNote: "Захиалгыг дуусгаж ширээг Сул болгоно",
      settleConfirm: "Энэ ширээний тооцоог хааж ширээг сул болгох уу?",
      noAvailableItems: "Энэ ангилалд бэлэн хоол алга.",
      selectTableRequired: "Ширээ сонгоно уу.",
      selectItemsRequired: "Цэснээс дор хаяж нэг хоол сонгоно уу.",
      genericError: "Алдаа гарлаа. Дахин оролдоно уу.",
      priceEach: "нэгж үнэ",
      cannotRemoveLastItem: "Сүүлийн хоолыг устгах боломжгүй",
      removeItem: "Хоол устгах",
      closeDrawer: "Тооцооны панелийг хаах",
      addItemToOrder: "Захиалгад хоол нэмэх:",
    },
  },

  hu: {
    nav: {
      appSubtitle: "Éttermi rendelési rendszer",
      tableDashboard: "Asztalok",
      menuManagement: "Étlap kezelése",
      orderHistory: "Rendelési előzmények",
      apiExplorer: "API és GraphQL",
      connecting: "Csatlakozás...",
      apiOnline: "API és DB elérhető",
      apiOffline: "API nem elérhető (:4000)",
      colorPalette: "Színpaletta",
      language: "Nyelv",
    },
    dashboard: {
      title: "Asztaltérkép",
      subtitle: "Valós idejű asztalfoglaltság, aktív rendelések és gyors számlazárás",
      refresh: "Frissítés",
      newOrder: "Új rendelés",
      totalTables: "Összes asztal",
      available: "Szabad",
      occupied: "Foglalt",
      reserved: "Lefoglalt",
      activeRunningBills: "Nyitott számlák",
      tableLabel: "Asztal",
      seatsLabel: "Férőhely",
      readyForOrder: "Új vendég vagy rendelés fogadására kész",
      viewBillAndSettle: "Számla megtekintése",
      startOrder: "+ Rendelés indítása",
      setReserved: "Foglalás",
      seatFree: "Ültetés / Felszabadítás",
      tableReserved: "Az asztal lefoglalva",
      itemsOrdered: "tétel rendelve",
      walkInGuest: "Betérő vendég",
    },
    menu: {
      theMenu: "Az Étlap",
      searchMenu: "Keresés az étlapon...",
      addNewFood: "Új étel hozzáadása",
      all: "ÖSSZES",
      allItems: "minden tétel",
      availableFilter: "elérhető",
      soldOutFilter: "elfogyott",
      available: "Elérhető",
      soldOut: "Elfogyott",
      edit: "Szerkesztés",
      delete: "Törlés",
      deleteConfirm: "Biztosan törli ezt az ételt? Ha van rendelési előzménye, csak inaktiválva lesz.",
      itemName: "Étel neve",
      category: "Kategória",
      price: "Ár",
      availability: "Elérhetőség",
      actions: "Műveletek",
      noMenuItems: "Nincs a szűrőnek megfelelő étel.",
      uncategorized: "Kategória nélkül",
      addFoodTitle: "Új étel felvétele",
      editFoodTitle: "Étel szerkesztése",
      foodFormDesc: "Állítsa be az étel nevét, árát, kategóriáját és elérhetőségét.",
      foodNameLabel: "Étel neve",
      priceLabel: "Ár ($)",
      categoryLabel: "Kategória",
      isAvailableLabel: "Az étel rendelhető",
      cancel: "Mégse",
      saveChanges: "Mentés",
      createItem: "Létrehozás",
    },
    orders: {
      title: "Rendelési előzmények",
      subtitle: "Korábbi és aktív rendelések, nyugták és állapotok áttekintése",
      refreshOrders: "Frissítés",
      searchPlaceholder: "Keresés vendég, asztalszám vagy ID alapján...",
      allOrders: "Összes",
      open: "Nyitott",
      inProgress: "Folyamatban",
      completed: "Lezárt",
      cancelled: "Törölt",
      orderIdDate: "Rendelés ID és dátum",
      tableCol: "Asztal",
      guestCol: "Vendég",
      itemsCountCol: "Tételek",
      totalAmountCol: "Végösszeg",
      statusCol: "Állapot",
      receiptBillCol: "Nyugta",
      viewBill: "Számla",
      noOrdersFound: "Nincs a szűrésnek megfelelő rendelés.",
      itemsUnit: "db",
      billReceipt: "Számla / Nyugta",
      receiptDesc: "Tételes elszámolás a rendeléskori egységárakkal.",
      printReceipt: "Nyomtatás",
      done: "Kész",
      subtotal: "Részösszeg:",
      taxIncluded: "Adó (tartalmazza):",
      totalDue: "Fizetendő:",
      statusPrefix: "Állapot:",
      createNewOrder: "Új rendelés létrehozása",
      createOrderDesc: "Válassza ki az ételeket, az asztalt és a vendéget.",
      diningTable: "Asztal",
      guestName: "Vendég neve",
      orderItems: "Rendelt tételek",
      clearAll: "Összes törlése",
      noItemsSelected: "Még nincs kiválasztott tétel. Kattintson bal oldalon egy ételre.",
      specialNotesPlaceholder: "Megjegyzés (pl. hagyma nélkül)",
      totalAmount: "Végösszeg:",
      saveOrder: "Rendelés mentése",
      closeAndSettleBill: "Számla lezárása",
      orderSummaryTitle: "Rendelés összegzése",
      openedAt: "Nyitva:",
      tableCapacity: "Kapacitás:",
      guests: "fő",
      currentBillItems: "Jelenlegi tételek",
      addItems: "Tétel hozzáadása",
      cancelAdd: "Mégse",
      chooseFood: "-- Válasszon ételt --",
      qty: "Db:",
      notesOptional: "Megjegyzés",
      add: "Hozzáadás",
      totalBill: "Végösszeg:",
      completesOrderNote: "Lezárja a rendelést és felszabadítja az asztalt",
      settleConfirm: "Lezárja a számlát és szabaddá teszi ezt az asztalt?",
      noAvailableItems: "Ebben a kategóriában nincs elérhető étel.",
      selectTableRequired: "Válasszon asztalt.",
      selectItemsRequired: "Válasszon legalább egy ételt az étlapról.",
      genericError: "Hiba történt. Kérjük, próbálja újra.",
      priceEach: "egységár",
      cannotRemoveLastItem: "Az utolsó tétel nem törölhető",
      removeItem: "Tétel törlése",
      closeDrawer: "Számlapanel bezárása",
      addItemToOrder: "Tétel hozzáadása a rendeléshez:",
    },
  },

  uz: {
    nav: {
      appSubtitle: "Restoran buyurtma tizimi",
      tableDashboard: "Stollar",
      menuManagement: "Menyu boshqaruvi",
      orderHistory: "Buyurtmalar tarixi",
      apiExplorer: "API va GraphQL",
      connecting: "Ulanmoqda...",
      apiOnline: "API va DB faol",
      apiOffline: "API uzilgan (:4000)",
      colorPalette: "Ranglar palitrasi",
      language: "Til",
    },
    dashboard: {
      title: "Stollar boshqaruv paneli",
      subtitle: "Stollar holati, faol buyurtmalar va tezkor hisob-kitob",
      refresh: "Yangilash",
      newOrder: "Yangi buyurtma",
      totalTables: "Jami stollar",
      available: "Boʻsh",
      occupied: "Band",
      reserved: "Bron qilingan",
      activeRunningBills: "Faol hisoblar",
      tableLabel: "Stol",
      seatsLabel: "Oʻrin",
      readyForOrder: "Yangi mehmon yoki buyurtma uchun tayyor",
      viewBillAndSettle: "Hisobni koʻrish va yopish",
      startOrder: "+ Buyurtma boshlash",
      setReserved: "Bron qilish",
      seatFree: "Oʻtqazish / Boʻshatish",
      tableReserved: "Stol bron qilingan",
      itemsOrdered: "ta taom buyurtma qilindi",
      walkInGuest: "Oddiy mehmon",
    },
    menu: {
      theMenu: "Menyu",
      searchMenu: "Menyudan qidirish...",
      addNewFood: "Yangi taom qoʻshish",
      all: "BARCHASI",
      allItems: "barchasi",
      availableFilter: "mavjud",
      soldOutFilter: "tugagan",
      available: "Mavjud",
      soldOut: "Tugagan",
      edit: "Tahrirlash",
      delete: "Oʻchirish",
      deleteConfirm: "Ushbu taomni oʻchirishga ishonchingiz komilmi? Buyurtma tarixi boʻlsa, u vaqtincha yashiriladi.",
      itemName: "Taom nomi",
      category: "Kategoriya",
      price: "Narxi",
      availability: "Holati",
      actions: "Amallar",
      noMenuItems: "Tanlangan filtrga mos taomlar topilmadi.",
      uncategorized: "Kategoriyasiz",
      addFoodTitle: "Yangi taom qoʻshish",
      editFoodTitle: "Taomni tahrirlash",
      foodFormDesc: "Taom nomi, narxi, kategoriyasi va mavjudligini kiriting.",
      foodNameLabel: "Taom nomi",
      priceLabel: "Narxi ($)",
      categoryLabel: "Kategoriya",
      isAvailableLabel: "Buyurtma berish uchun mavjud",
      cancel: "Bekor qilish",
      saveChanges: "Saqlash",
      createItem: "Yaratish",
    },
    orders: {
      title: "Buyurtmalar tarixi va cheklar",
      subtitle: "Barcha buyurtmalar, cheklar va toʻlov holatlari",
      refreshOrders: "Yangilash",
      searchPlaceholder: "Mehmon, stol raqami yoki ID boʻyicha qidirish...",
      allOrders: "Barchasi",
      open: "Ochiq",
      inProgress: "Tayyorlanmoqda",
      completed: "Yakunlangan",
      cancelled: "Bekor qilingan",
      orderIdDate: "Buyurtma ID va sana",
      tableCol: "Stol",
      guestCol: "Mehmon",
      itemsCountCol: "Soni",
      totalAmountCol: "Jami summa",
      statusCol: "Holati",
      receiptBillCol: "Chek",
      viewBill: "Chekni koʻrish",
      noOrdersFound: "Ushbu filtr boʻyicha buyurtmalar topilmadi.",
      itemsUnit: "dona",
      billReceipt: "Hisob cheki",
      receiptDesc: "Buyurtma vaqtidagi narxlar bilan batafsil hisob.",
      printReceipt: "Chop etish",
      done: "Tayyor",
      subtotal: "Oraliq summa:",
      taxIncluded: "Soliq (kiritilgan):",
      totalDue: "Jami toʻlov:",
      statusPrefix: "Holati:",
      createNewOrder: "Yangi buyurtma yaratish",
      createOrderDesc: "Taomlarni tanlang, stol va mehmonni belgilang.",
      diningTable: "Stol",
      guestName: "Mehmon ismi",
      orderItems: "Tanlangan taomlar",
      clearAll: "Tozalash",
      noItemsSelected: "Hali taom tanlanmagan. Chap tomondan tanlang.",
      specialNotesPlaceholder: "Maxsus izoh (masalan, piyozsiz)",
      totalAmount: "Jami summa:",
      saveOrder: "Buyurtmani saqlash",
      closeAndSettleBill: "Hisobni yopish",
      orderSummaryTitle: "Buyurtma tafsiloti",
      openedAt: "Ochilgan vaqt:",
      tableCapacity: "Sigʻimi:",
      guests: "mehmon",
      currentBillItems: "Joriy taomlar",
      addItems: "Taom qoʻshish",
      cancelAdd: "Bekor qilish",
      chooseFood: "-- Taom tanlang --",
      qty: "Soni:",
      notesOptional: "Izoh (ixtiyoriy)",
      add: "Qoʻshish",
      totalBill: "Jami hisob:",
      completesOrderNote: "Buyurtmani yakunlaydi va stolni Boʻsh holatga qaytaradi",
      settleConfirm: "Ushbu stol hisobini yopib, stolni boʻshatasizmi?",
      noAvailableItems: "Bu kategoriyada mavjud taomlar yoʻq.",
      selectTableRequired: "Iltimos, stolni tanlang.",
      selectItemsRequired: "Iltimos, menyudan kamida bitta taom tanlang.",
      genericError: "Xatolik yuz berdi. Qayta urinib koʻring.",
      priceEach: "dona uchun",
      cannotRemoveLastItem: "Oxirgi taomni olib tashlab boʻlmaydi",
      removeItem: "Taomni olib tashlash",
      closeDrawer: "Hisob panelini yopish",
      addItemToOrder: "Buyurtmaga taom qoʻshish:",
    },
  },
};
