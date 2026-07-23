/**
 * ECHO Store - Database
 * Содержит все 28 товаров с вариантами цветов, размеров и дифференцированными ценами.
 */

const PRODUCTS = [
  {
    id: 1,
    name: "Футболка Jordan Retro Oversized",
    brand: "Jordan",
    category: "Футболки",
    gender: "Унисекс",
    images: ["images/products/product1.jpg", "images/products/product1.2.jpg"],
    variants: [
      { color: "Белый", size: "M", price: 4000 },
      { color: "Белый", size: "L", price: 3900 },
      { color: "Белый", size: "XL", price: 3100 },
      { color: "Белый", size: "2XL", price: 3500 },
      { color: "Белый", size: "3XL", price: 4700 }
    ]
  },
  {
    id: 2,
    name: "Футболка BAPE SS26",
    brand: "BAPE",
    category: "Футболки",
    gender: "Унисекс",
    images: ["images/products/product2.jpg", "images/products/product2.2.jpg", "images/products/product2.3.jpg", "images/products/product2.4.jpg"],
    variants: [
      { color: "Белый", size: "S", price: 13400 },
      { color: "Белый", size: "M", price: 10500 },
      { color: "Белый", size: "L", price: 13400 },
      { color: "Белый", size: "XL", price: 11800 },
      { color: "Белый", size: "2XL", price: 12400 },
      { color: "Черный", size: "S", price: 11800 },
      { color: "Черный", size: "M", price: 9500 },
      { color: "Черный", size: "L", price: 13000 },
      { color: "Черный", size: "XL", price: 12400 },
      { color: "Черный", size: "2XL", price: 13200 }
    ]
  },
  {
    id: 3,
    name: "Футболка New York NE x MLB",
    brand: "New Era",
    category: "Футболки",
    gender: "Унисекс",
    images: ["images/products/product3.jpg", "images/products/product3.2.jpg", "images/products/product3.3.jpg", "images/products/product3.4.jpg"],
    variants: [
      { color: "Белый", size: "S", price: 3400 },
      { color: "Белый", size: "M", price: 3300 },
      { color: "Белый", size: "L", price: 3100 },
      { color: "Белый", size: "XL", price: 3000 },
      { color: "Белый", size: "2XL", price: 2700 },
      { color: "Темно-синий", size: "S", price: 2800 },
      { color: "Темно-синий", size: "M", price: 2800 },
      { color: "Темно-синий", size: "L", price: 2900 },
      { color: "Темно-синий", size: "XL", price: 3300 },
      { color: "Темно-синий", size: "2XL", price: 3000 }
    ]
  },
  {
    id: 4,
    name: "Jordan Brand AS WJ jRSY",
    brand: "Jordan",
    category: "Футболки",
    gender: "Унисекс",
    images: ["images/products/product4.jpg", "images/products/product4.2.jpg", "images/products/product4.3.jpg", "images/products/product4.4.jpg", "images/products/product4.5.jpg", "images/products/product4.6.jpg"],
    variants: [
      { color: "Белый", size: "S", price: 5100 },
      { color: "Белый", size: "M", price: 4400 },
      { color: "Белый", size: "L", price: 4500 },
      { color: "Белый", size: "XL", price: 6800 },
      { color: "Черный", size: "S", price: 4800 },
      { color: "Черный", size: "M", price: 4600 },
      { color: "Черный", size: "L", price: 4500 },
      { color: "Черный", size: "XL", price: 4800 }
    ]
  },
  {
    id: 5,
    name: "Лонгслив Burberry FW22",
    brand: "Burberry",
    category: "Лонгсливы",
    gender: "Унисекс",
    images: ["images/products/product5.jpg", "images/products/product5.2.jpg", "images/products/product5.3.jpg", "images/products/product5.4.jpg"],
    variants: [
      { color: "Черный", size: "XS", price: 20700 },
      { color: "Черный", size: "S", price: 22800 },
      { color: "Черный", size: "M", price: 24700 },
      { color: "Черный", size: "L", price: 23000 },
      { color: "Черный", size: "XL", price: 23500 },
      { color: "Черный", size: "XXL", price: 30600 },
      { color: "Белый", size: "S", price: 29700 },
      { color: "Белый", size: "M", price: 23200 },
      { color: "Белый", size: "L", price: 23700 },
      { color: "Белый", size: "XL", price: 20100 },
      { color: "Белый", size: "XXL", price: 19300 }
    ]
  },
  {
    id: 6,
    name: "Auldey Комплект Шорты + Футболка",
    brand: "Auldey",
    category: "Футболки",
    gender: "Унисекс",
    images: ["images/products/product6.jpg", "images/products/product6.2.jpg", "images/products/product6.3.jpg", "images/products/product6.4.jpg", "images/products/product.6.5.jpg"],
    variants: [
      { color: "Черная футболка / Стразы / Серые шорты (Вариант 1)", size: "M", price: 3400 },
      { color: "Черная футболка / Стразы / Серые шорты (Вариант 1)", size: "L", price: 3500 },
      { color: "Черная футболка / Стразы / Серые шорты (Вариант 1)", size: "XL", price: 3500 },
      { color: "Черная футболка / Стразы / Серые шорты (Вариант 1)", size: "2XL", price: 3500 },
      { color: "Черная футболка / Стразы / Серые шорты (Вариант 1)", size: "3XL", price: 3500 },
      { color: "Серая футболка / Черные шорты", size: "M", price: 3200 },
      { color: "Серая футболка / Черные шорты", size: "L", price: 3400 },
      { color: "Серая футболка / Черные шорты", size: "XL", price: 3400 },
      { color: "Серая футболка / Черные шорты", size: "2XL", price: 3400 },
      { color: "Серая футболка / Черные шорты", size: "3XL", price: 3400 },
      { color: "Черная футболка / Серые шорты (Вариант 2)", size: "M", price: 3200 },
      { color: "Черная футболка / Серые шорты (Вариант 2)", size: "L", price: 3400 },
      { color: "Черная футболка / Серые шорты (Вариант 2)", size: "XL", price: 3400 },
      { color: "Черная футболка / Серые шорты (Вариант 2)", size: "2XL", price: 3400 },
      { color: "Черная футболка / Серые шорты (Вариант 2)", size: "3XL", price: 3400 }
    ]
  },
  {
    id: 7,
    name: "Шорты USPA Assn",
    brand: "USPA",
    category: "Шорты",
    gender: "Мужское",
    images: ["images/products/product7.jpg", "images/products/product7.2.jpg", "images/products/product7.3.jpg", "images/products/product7.4.jpg", "images/products/product7.5.jpg", "images/products/product7.6.jpg"],
    variants: [
      { color: "Черный", size: "M-4XL", price: 4400 },
      { color: "Синий", size: "M-4XL", price: 4400 },
      { color: "Серый", size: "M-4XL", price: 4400 }
    ]
  },
  {
    id: 8,
    name: "Штаны широкие Armor Hero Oversized",
    brand: "Armor Hero",
    category: "Штаны",
    gender: "Унисекс",
    images: ["images/products/product8.jpg", "images/products/product8.2.jpg", "images/products/product8.3.jpg", "images/products/product8.4.jpg"],
    variants: [
      { color: "Белый", size: "M", price: 1400 },
      { color: "Белый", size: "L", price: 1600 },
      { color: "Белый", size: "XL", price: 1600 },
      { color: "Белый", size: "2XL", price: 1600 },
      { color: "Белый", size: "3XL", price: 1600 },
      { color: "Белый", size: "4XL", price: 1600 },
      { color: "Белый", size: "5XL", price: 1600 },
      { color: "Серый", size: "M", price: 1400 },
      { color: "Серый", size: "L", price: 1600 },
      { color: "Серый", size: "XL", price: 1600 },
      { color: "Серый", size: "2XL", price: 1600 },
      { color: "Серый", size: "3XL", price: 1600 },
      { color: "Серый", size: "4XL", price: 1600 },
      { color: "Серый", size: "5XL", price: 1600 },
      { color: "Черный", size: "M", price: 1400 },
      { color: "Черный", size: "L", price: 1600 },
      { color: "Черный", size: "XL", price: 1600 },
      { color: "Черный", size: "2XL", price: 1600 },
      { color: "Черный", size: "3XL", price: 1600 },
      { color: "Черный", size: "4XL", price: 1600 },
      { color: "Черный", size: "5XL", price: 1600 }
    ]
  },
  {
    id: 9,
    name: "Джинсы Широкие Zara",
    brand: "Zara",
    category: "Джинсы",
    gender: "Унисекс",
    images: ["images/products/product9.jpg", "images/products/product9.2.jpg"],
    variants: [
      { color: "Темно-серый", size: "Рост 165 (3XS)", price: 7200 },
      { color: "Темно-серый", size: "Рост 175 (2XS)", price: 8500 },
      { color: "Темно-серый", size: "Рост 180 (S)", price: 8000 },
      { color: "Темно-серый", size: "Рост 185 (M)", price: 7500 }
    ]
  },
  {
    id: 10,
    name: "Штаны Широкие Dickies",
    brand: "Dickies",
    category: "Штаны",
    gender: "Унисекс",
    images: ["images/products/product10.jpg", "images/products/product10.2.jpg", "images/products/product10.3.jpg", "images/products/product10.4.jpg", "images/products/product10.5.jpg", "images/products/product10.6.jpg"],
    variants: [
      { color: "Черный", size: "XS-3XL", price: 5200 },
      { color: "Светло-серый", size: "XS-3XL", price: 5200 },
      { color: "Розовый", size: "XS-3XL", price: 5200 }
    ]
  },
  {
    id: 11,
    name: "Широкие джинсы Off-White American Street",
    brand: "Off-White",
    category: "Джинсы",
    gender: "Унисекс",
    images: ["images/products/product11.jpg", "images/products/product11.2.jpg"],
    variants: [
      { color: "Синий Denim", size: "XS-XL", price: 35400 }
    ]
  },
  {
    id: 12,
    name: "Джинсы Широкие Quiksilver Paris",
    brand: "Quiksilver",
    category: "Джинсы",
    gender: "Мужское",
    images: ["images/products/product12.jpg", "images/products/product12.2.jpg"],
    variants: [
      { color: "Серый", size: "S", price: 4900 },
      { color: "Серый", size: "L", price: 4900 },
      { color: "Серый", size: "XL", price: 4900 }
    ]
  },
  {
    id: 13,
    name: "Джинсы Широкие YK&YB",
    brand: "YK&YB",
    category: "Джинсы",
    gender: "Унисекс",
    images: ["images/products/product13.jpg", "images/products/product13.2.jpg", "images/products/product13.3.jpg", "images/products/product13.4.jpg"],
    variants: [
      { color: "Светло-голубой", size: "M", price: 4000 },
      { color: "Светло-голубой", size: "L-3XL", price: 4200 },
      { color: "Черный", size: "M", price: 4000 },
      { color: "Черный", size: "L-3XL", price: 4200 }
    ]
  },
  {
    id: 14,
    name: "Зип Худи Оверсайз Y-3 Logo",
    brand: "Y-3",
    category: "Худи",
    gender: "Унисекс",
    images: ["images/products/product14.jpg", "images/products/product14.2.jpg"],
    variants: [
      { color: "Черный", size: "XS", price: 24000 },
      { color: "Черный", size: "S", price: 36300 },
      { color: "Черный", size: "L", price: 30400 }
    ]
  },
  {
    id: 15,
    name: "Зип Худи Оверсайз Supreme X MM6 Co-Branded 26",
    brand: "Supreme",
    category: "Худи",
    gender: "Унисекс",
    images: ["images/products/product15.jpg", "images/products/product15.2.jpg"],
    variants: [
      { color: "Черный", size: "S", price: 68300 }
    ]
  },
  {
    id: 16,
    name: "Зип Худи Оверсайз Zara",
    brand: "Zara",
    category: "Худи",
    gender: "Унисекс",
    images: ["images/products/product16.jpg", "images/products/product16.2.jpg"],
    variants: [
      { color: "Серый", size: "S-XL", price: 9100 }
    ]
  },
  {
    id: 17,
    name: "Худи Оверсайз Gucci",
    brand: "Gucci",
    category: "Худи",
    gender: "Унисекс",
    images: ["images/products/product17.jpg", "images/products/product17.2.jpg"],
    variants: [
      { color: "Молочный", size: "S", price: 46400 },
      { color: "Молочный", size: "M", price: 59100 },
      { color: "Молочный", size: "L", price: 57500 },
      { color: "Черный", size: "XS", price: 50000 },
      { color: "Черный", size: "S", price: 69600 },
      { color: "Черный", size: "M", price: 72200 }
    ]
  },
  {
    id: 18,
    name: "Зип Худи Оверсайз ECHO Basic",
    brand: "ECHO",
    category: "Худи",
    gender: "Унисекс",
    images: ["images/products/product18.jpg", "images/products/product18.2.jpg", "images/products/product18.3.jpg", "images/products/product18.4.jpg"],
    variants: [
      { color: "Черный", size: "S-2XL", price: 7900 },
      { color: "Белый", size: "S", price: 7800 },
      { color: "Белый", size: "M-XL", price: 7900 },
      { color: "Белый", size: "2XL", price: 7800 }
    ]
  },
  {
    id: 19,
    name: "Кроссовки Jordan Luka 77 PF",
    brand: "Jordan",
    category: "Кроссовки",
    gender: "Мужское",
    images: ["images/products/product19.jpg", "images/products/product19.2.jpg", "images/products/product19.3.jpg", "images/products/product19.4.jpg", "images/products/product19.5.jpg"],
    variants: [
      { color: "Серый", size: "40", price: 11400 },
      { color: "Серый", size: "40.5", price: 10200 },
      { color: "Серый", size: "41", price: 10000 },
      { color: "Серый", size: "42", price: 10400 },
      { color: "Серый", size: "42.5", price: 11100 },
      { color: "Серый", size: "43", price: 11100 },
      { color: "Серый", size: "44", price: 9500 },
      { color: "Серый", size: "45", price: 9600 },
      { color: "Серый", size: "46", price: 9800 }
    ]
  },
  {
    id: 20,
    name: "Кроссовки New Balance 530",
    brand: "New Balance",
    category: "Кроссовки",
    gender: "Унисекс",
    images: ["images/products/product20.jpg", "images/products/product20.2.jpg", "images/products/product20.3.jpg", "images/products/product20.4.jpg", "images/products/product20.5.jpg", "images/products/product20.6.jpg"],
    variants: [
      { color: "Белый", size: "36-37.5", price: 10700 },
      { color: "Белый", size: "38-39.5", price: 10900 },
      { color: "Белый", size: "40-41.5", price: 11100 },
      { color: "Белый", size: "42", price: 11300 },
      { color: "Белый", size: "42.5", price: 11200 },
      { color: "Белый", size: "43", price: 11500 },
      { color: "Белый", size: "44", price: 11300 },
      { color: "Белый", size: "44.5", price: 11800 },
      { color: "Белый", size: "45", price: 12100 },
      { color: "Белый", size: "46.5", price: 14100 }
    ]
  },
  {
    id: 21,
    name: "Puma Suede XL",
    brand: "Puma",
    category: "Кроссовки",
    gender: "Унисекс",
    images: ["images/products/product21.jpg", "images/products/product21.2.jpg", "images/products/product21.3.jpg", "images/products/product21.4.jpg", "images/products/product21.5.jpg", "images/products/product21.6.jpg", "images/products/product21.7.jpg", "images/products/product21.8.jpg", "images/products/product21.9.jpg", "images/products/product21.10.jpg"],
    variants: [
      { color: "Черный", size: "36", price: 10400 },
      { color: "Черный", size: "37", price: 11000 },
      { color: "Черный", size: "37.5", price: 11000 },
      { color: "Черный", size: "38", price: 10700 },
      { color: "Черный", size: "38.5", price: 11500 },
      { color: "Черный", size: "39", price: 10000 },
      { color: "Черный", size: "40", price: 10400 },
      { color: "Черный", size: "40.5", price: 10600 },
      { color: "Черный", size: "41", price: 11500 },
      { color: "Черный", size: "42", price: 11300 },
      { color: "Черный", size: "42.5", price: 10400 },
      { color: "Черный", size: "43", price: 9700 },
      { color: "Черный", size: "44", price: 10100 },
      { color: "Черный", size: "45", price: 13700 },
      { color: "Розовый", size: "36", price: 12900 },
      { color: "Розовый", size: "37", price: 12100 },
      { color: "Розовый", size: "37.5", price: 12800 },
      { color: "Розовый", size: "38", price: 11900 },
      { color: "Розовый", size: "38.5", price: 12100 }
    ]
  },
  {
    id: 22,
    name: "Парфюм Burberry Hero Wood",
    brand: "Burberry",
    category: "Парфюм",
    gender: "Мужское",
    images: ["images/products/product22.jpg"],
    variants: [
      { color: "Стандарт", size: "50 ml", price: 5900 },
      { color: "Стандарт", size: "100 ml", price: 7500 },
      { color: "Стандарт", size: "150 ml", price: 10200 }
    ]
  },
  {
    id: 23,
    name: "Парфюм Maison Margiela By the Fireplace",
    brand: "Maison Margiela",
    category: "Парфюм",
    gender: "Унисекс",
    images: ["images/products/product23.jpg"],
    variants: [
      { color: "Стандарт", size: "30 ml", price: 6100 },
      { color: "Стандарт", size: "100 ml", price: 8100 }
    ]
  },
  {
    id: 24,
    name: "Парфюм Versace Bright Crystal / Eros Femme",
    brand: "Versace",
    category: "Парфюм",
    gender: "Женское",
    images: ["images/products/product24.jpg"],
    variants: [
      { color: "Стандарт", size: "30 ml", price: 4300 },
      { color: "Стандарт", size: "50 ml", price: 5700 },
      { color: "Стандарт", size: "90 ml", price: 6900 }
    ]
  },
  {
    id: 25,
    name: "Сумка Vivienne Westwood Dowager Western Empress",
    brand: "Vivienne Westwood",
    category: "Сумки",
    gender: "Женское",
    images: ["images/products/product25.jpg", "images/products/product25.2.jpg", "images/products/product25.3.jpg"],
    variants: [
      { color: "Черный", size: "One Size", price: 35800 }
    ]
  },
  {
    id: 26,
    name: "Сумка Armani Exchange",
    brand: "Armani Exchange",
    category: "Сумки",
    gender: "Мужское",
    images: ["images/products/product26.jpg", "images/products/product26.2.jpg", "images/products/product26.3.jpg", "images/products/product26.4.jpg", "images/products/product26.5.jpg"],
    variants: [
      { color: "Черный", size: "One Size", price: 15900 }
    ]
  },
  {
    id: 27,
    name: "Часы Emporio Armani World Explorer Series",
    brand: "Emporio Armani",
    category: "Часы",
    gender: "Мужское",
    images: ["images/products/product27.jpg"],
    variants: [
      { color: "Серебро / Черный", size: "One Size", price: 50600 }
    ]
  },
  {
    id: 28,
    name: "Браслет Pandora Moments DIY Snake",
    brand: "Pandora",
    category: "Украшения",
    gender: "Женское",
    images: ["images/products/product28.jpg", "images/products/product28.2.jpg"],
    variants: [
      { color: "Серебро", size: "16-20", price: 7800 }
    ]
  }
];
