// Prototype data. Later this can be replaced with data from a backend/API.

export const CATEGORIES = [
  { id: 'sukneles', label: 'Suknelės', shape: 'dress' },
  { id: 'svarkai', label: 'Švarkai', shape: 'jacket' },
  { id: 'kostiumai', label: 'Kostiumai', shape: 'jacket' },
  { id: 'marskiniai', label: 'Marškiniai ir palaidinės', shape: 'top' },
  { id: 'kelnes', label: 'Kelnės', shape: 'pants' },
  { id: 'paltai', label: 'Paltai', shape: 'coat' },
];

export const OCCASIONS = ['Vestuvės', 'Vakarėlis', 'Darbas'];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

// Rental periods in days and their discount
export const RENTAL_PERIODS = [
  { days: 3,  discount: 0 },
  { days: 4,  discount: 0.1 },
  { days: 5,  discount: 0.2 },
  { days: 7,  discount: 0.25 },
  { days: 14, discount: 0.3 },
];

export const RENTAL_PERIODS_M = [
  { months: 1, discount: 0 },
  { months: 2, discount: 10 },
  { months: 3, discount: 20 },
  { months: 4, discount: 25 },
  { months: 5, discount: 30 },
  { months: 6, discount: 35 },
];

export const products = [
  {
    id: 'smaragdo-suknele',
    name: 'Smaragdo atlaso suknelė',
    category: 'sukneles',
    occasion: 'Vestuvės',
    sizes: ['XS', 'S', 'M'],
    color: 'Smaragdo žalia',
    hex: '#1F7A5C',
    price3d: 35,
    pricemonth: 40,
    value: 400,
    material: '100 % viskozė',
    description: 'Ilga atlaso suknelė su plonomis petnešėlėmis. Tinka vestuvėms ir vakaro renginiams.',
    measurements: {
      sizes: ['XS', 'S', 'M'],
      rows: [
        { label: 'Krūtinė', values: [86, 90, 94] },
        { label: 'Juosmuo', values: [70, 74, 78] },
        { label: 'Klubai', values: [92, 96, 100] },
        { label: 'Ilgis', values: [136, 137, 138] },
      ],
    },
  },
  {
    id: 'juoda-kokteiline',
    name: 'Juoda kokteilinė suknelė',
    category: 'sukneles',
    occasion: 'Vakarėlis',
    sizes: ['S', 'M', 'L'],
    color: 'Juoda',
    hex: '#2B2B2E',
    price3d: 35,
    pricemonth: 40,
    value: 360,
    material: 'Poliesteris ir elastanas',
    description: 'Klasikinė kelių ilgio suknelė, kurią lengva derinti su bet kokiais aksesuarais.',
    measurements: {
      sizes: ['S', 'M', 'L'],
      rows: [
        { label: 'Krūtinė', values: [90, 94, 98] },
        { label: 'Juosmuo', values: [74, 78, 82] },
        { label: 'Klubai', values: [96, 100, 104] },
        { label: 'Ilgis', values: [90, 91, 92] },
      ],
    },
  },
  {
    id: 'gelyneta-vasarine',
    name: 'Gėlėta vasarinė suknelė',
    category: 'sukneles',
    occasion: 'Vakarėlis',
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Šviesiai mėlyna',
    hex: '#8FB3DE',
    price3d: 30,
    pricemonth: 35,
    value: 300,
    material: '100 % medvilnė',
    description: 'Lengva medvilninė suknelė šiltoms dienoms ir savaitgalio išvykoms.',
    measurements: {
      sizes: ['XS', 'S', 'M', 'L'],
      rows: [
        { label: 'Krūtinė', values: [90, 94, 98, 102] },
        { label: 'Juosmuo', values: [76, 80, 84, 88] },
        { label: 'Klubai', values: [94, 98, 102, 106] },
        { label: 'Ilgis', values: [102, 103, 104, 105] },
      ],
    },
  },
  {
    id: 'bordo-vakarine',
    name: 'Bordo aksominė suknelė',
    category: 'sukneles',
    occasion: 'Vakarėlis',
    sizes: ['M', 'L', 'XL'],
    color: 'Bordo',
    hex: '#7A1E36',
    price3d: 40,
    pricemonth: 46,
    value: 490,
    material: 'Aksomas',
    description: 'Aksominė suknelė ilgomis rankovėmis žiemos šventėms.',
    measurements: {
      sizes: ['M', 'L', 'XL'],
      rows: [
        { label: 'Krūtinė', values: [94, 98, 102] },
        { label: 'Juosmuo', values: [78, 82, 86] },
        { label: 'Klubai', values: [100, 104, 108] },
        { label: 'Rankovė', values: [61, 62, 63] },
        { label: 'Ilgis', values: [95, 96, 97] },
      ],
    },
  },
  {
    id: 'smelio-svarkas',
    name: 'Smėlio spalvos švarkas',
    category: 'svarkai',
    occasion: 'Darbas',
    sizes: ['S', 'M', 'L'],
    color: 'Smėlio',
    hex: '#C9AE8C',
    price3d: 30,
    pricemonth: 35,
    value: 380,
    material: 'Vilnos mišinys',
    description: 'Laisvo kirpimo švarkas, tinkantis tiek darbui, tiek susitikimams.',
    measurements: {
      sizes: ['S', 'M', 'L'],
      rows: [
        { label: 'Krūtinė', values: [96, 100, 104] },
        { label: 'Pečiai', values: [39, 40, 41] },
        { label: 'Ilgis', values: [70, 72, 74] },
        { label: 'Rankovė', values: [60, 61, 62] },
      ],
    },
  },
  {
    id: 'languotas-svarkas',
    name: 'Languotas vilnonis švarkas',
    category: 'svarkai',
    occasion: 'Vakarėlis',
    sizes: ['M', 'L', 'XL'],
    color: 'Pilka',
    hex: '#7D8088',
    price3d: 35,
    pricemonth: 40,
    value: 520,
    material: '80 % vilna',
    description: 'Šiltas languotas švarkas rudens dienoms.',
    measurements: {
      sizes: ['M', 'L', 'XL'],
      rows: [
        { label: 'Krūtinė', values: [96, 100, 104] },
        { label: 'Pečiai', values: [40, 41, 42] },
        { label: 'Ilgis', values: [72, 74, 76] },
        { label: 'Rankovė', values: [61, 62, 63] },
      ],
    },
  },
  {
    id: 'tamsiai-melynas-kostiumas',
    name: 'Tamsiai mėlynas kostiumas',
    category: 'kostiumai',
    occasion: 'Vestuvės',
    sizes: ['M', 'L', 'XL'],
    color: 'Tamsiai mėlyna',
    hex: '#22305A',
    price3d: 50,
    pricemonth: 60,
    value: 650,
    material: 'Vilna',
    description: 'Dviejų dalių kostiumas: švarkas ir kelnės. Tinka vestuvėms, išleistuvėms ir oficialiems renginiams.',
    measurements: {
      sizes: ['M', 'L', 'XL'],
      rows: [
        { label: 'Švarko krūtinė', values: [96, 100, 104] },
        { label: 'Pečiai', values: [40, 41, 42] },
        { label: 'Švarko ilgis', values: [72, 74, 76] },
        { label: 'Kelnių juosmuo', values: [76, 80, 84] },
        { label: 'Klubai', values: [100, 104, 108] },
        { label: 'Tarpkojis', values: [78, 79, 80] },
      ],
    },
  },
  {
    id: 'pilkas-kostiumas',
    name: 'Šviesiai pilkas kostiumas',
    category: 'kostiumai',
    occasion: 'Darbas',
    sizes: ['S', 'M', 'L'],
    color: 'Šviesiai pilka',
    hex: '#A9ADB5',
    price3d: 50,
    pricemonth: 60,
    value: 720,
    material: 'Vilnos ir lino mišinys',
    description: 'Lengvas kostiumas pokalbiams dėl darbo ir vasaros renginiams.',
    measurements: {
      sizes: ['S', 'M', 'L'],
      rows: [
        { label: 'Švarko krūtinė', values: [92, 96, 100] },
        { label: 'Pečiai', values: [39, 40, 41] },
        { label: 'Švarko ilgis', values: [70, 72, 74] },
        { label: 'Kelnių juosmuo', values: [72, 76, 80] },
        { label: 'Klubai', values: [96, 100, 104] },
        { label: 'Tarpkojis', values: [78, 79, 80] },
      ],
    },
  },
  {
    id: 'balti-marskiniai',
    name: 'Balti lininiai marškiniai',
    category: 'marskiniai',
    occasion: 'Vakarėlis',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    color: 'Balta',
    hex: '#ECEAE4',
    price3d: 30,
    pricemonth: 35,
    value: 310,
    material: '100 % linas',
    description: 'Lietuviško lino marškiniai, tinkantys kasdien ir prie kostiumo.',
    measurements: {
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      rows: [
        { label: 'Krūtinė', values: [90, 94, 98, 102, 106] },
        { label: 'Pečiai', values: [38, 39, 40, 41, 42] },
        { label: 'Ilgis', values: [72, 74, 76, 78, 80] },
        { label: 'Rankovė', values: [58, 59, 60, 61, 62] },
      ],
    },
  },
  {
    id: 'silkine-palaidine',
    name: 'Šilkinė palaidinė',
    category: 'marskiniai',
    occasion: 'Darbas',
    sizes: ['XS', 'S', 'M'],
    color: 'Pudros rožinė',
    hex: '#E3B5B0',
    price3d: 35,
    pricemonth: 40,
    value: 370,
    material: '100 % šilkas',
    description: 'Švelni šilkinė palaidinė biuro ir vakaro deriniams.',
    measurements: {
      sizes: ['XS', 'S', 'M'],
      rows: [
        { label: 'Krūtinė', values: [88, 92, 96] },
        { label: 'Pečiai', values: [37, 38, 39] },
        { label: 'Ilgis', values: [60, 62, 64] },
        { label: 'Rankovė', values: [57, 58, 59] },
      ],
    },
  },
  {
    id: 'dryzuoti-marskiniai',
    name: 'Dryžuoti marškiniai',
    category: 'marskiniai',
    occasion: 'Darbas',
    sizes: ['M', 'L', 'XL'],
    color: 'Mėlyna ir balta',
    hex: '#6F8FC4',
    price3d: 30,
    pricemonth: 35,
    value: 300,
    material: 'Medvilnė',
    description: 'Klasikiniai dryžuoti marškiniai su sagų apykakle.',
    measurements: {
      sizes: ['M', 'L', 'XL'],
      rows: [
        { label: 'Krūtinė', values: [98, 102, 106] },
        { label: 'Pečiai', values: [40, 41, 42] },
        { label: 'Ilgis', values: [76, 78, 80] },
        { label: 'Rankovė', values: [60, 61, 62] },
      ],
    },
  },
  {
    id: 'placios-kelnes',
    name: 'Plačios klostuotos kelnės',
    category: 'kelnes',
    occasion: 'Darbas',
    sizes: ['XS', 'S', 'M', 'L'],
    color: 'Kreminė',
    hex: '#E2D7C1',
    price3d: 30,
    pricemonth: 35,
    value: 290,
    material: 'Viskozė',
    description: 'Aukšto liemens plačios kelnės su klostėmis.',
    measurements: {
      sizes: ['XS', 'S', 'M', 'L'],
      rows: [
        { label: 'Juosmuo', values: [68, 72, 76, 80] },
        { label: 'Klubai', values: [94, 98, 102, 106] },
        { label: 'Ilgis', values: [100, 102, 104, 106] },
        { label: 'Tarpkojis', values: [76, 77, 78, 79] },
      ],
    },
  },
  {
    id: 'velvetines-kelnes',
    name: 'Velvetinės kelnės',
    category: 'kelnes',
    occasion: 'Vakarėlis',
    sizes: ['S', 'M', 'L', 'XL'],
    color: 'Ruda',
    hex: '#7B5136',
    price3d: 25,
    pricemonth: 30,
    value: 220,
    material: 'Medvilnės velvetas',
    description: 'Tiesaus kirpimo velvetinės kelnės rudeniui.',
    measurements: {
      sizes: ['S', 'M', 'L', 'XL'],
      rows: [
        { label: 'Juosmuo', values: [72, 76, 80, 84] },
        { label: 'Klubai', values: [98, 102, 106, 110] },
        { label: 'Ilgis', values: [100, 102, 104, 106] },
        { label: 'Tarpkojis', values: [77, 78, 79, 80] },
      ],
    },
  },
  {
    id: 'kupranugario-paltas',
    name: 'Kupranugario spalvos paltas',
    category: 'paltai',
    occasion: 'Darbas',
    sizes: ['S', 'M', 'L'],
    color: 'Kupranugario',
    hex: '#B08654',
    price3d: 60,
    pricemonth: 70,
    value: 780,
    material: '70 % vilna',
    description: 'Ilgas klasikinis paltas, kuris tarnaus daug sezonų.',
    measurements: {
      sizes: ['S', 'M', 'L'],
      rows: [
        { label: 'Krūtinė', values: [100, 104, 108] },
        { label: 'Pečiai', values: [40, 41, 42] },
        { label: 'Ilgis', values: [108, 110, 112] },
        { label: 'Rankovė', values: [62, 63, 64] },
      ],
    },
  },
  {
    id: 'juodas-paltas',
    name: 'Juodas vilnonis paltas',
    category: 'paltai',
    occasion: 'Vestuvės',
    sizes: ['M', 'L', 'XL'],
    color: 'Juoda',
    hex: '#2B2B2E',
    price3d: 55,
    pricemonth: 65,
    value: 680,
    material: 'Vilna ir kašmyras',
    description: 'Elegantiškas paltas žiemos renginiams ir šventėms.',
    measurements: {
      sizes: ['M', 'L', 'XL'],
      rows: [
        { label: 'Krūtinė', values: [102, 106, 110] },
        { label: 'Pečiai', values: [41, 42, 43] },
        { label: 'Ilgis', values: [105, 107, 109] },
        { label: 'Rankovė', values: [63, 64, 65] },
      ],
    },
  },
  {
    id: 'zalias-tvido-svarkas',
    name: 'Žalias tvido švarkas',
    category: 'svarkai',
    occasion: 'Vakarėlis',
    sizes: ['XS', 'S', 'M'],
    color: 'Samanų žalia',
    hex: '#5C6B3C',
    price3d: 45,
    pricemonth: 70,
    value: 550,
    material: 'Tvidas',
    description: 'Trumpas tvido švarkas su auksinėmis sagomis.',
    measurements: {
      sizes: ['XS', 'S', 'M'],
      rows: [
        { label: 'Krūtinė', values: [88, 92, 96] },
        { label: 'Pečiai', values: [37, 38, 39] },
        { label: 'Ilgis', values: [56, 58, 60] },
        { label: 'Rankovė', values: [58, 59, 60] },
      ],
    },
  },
];

export function getProduct(id) {
  return products.find((p) => p.id === id);
}

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id);
}

export function rentalPrice(product, days) {
  return Math.round(product.price3d + (days - 3) * 5);
}

// RENTAL_PERIODS_M.discount yra procentai (0, 10, 20)
export function rentalPriceM(product, months) {
  const period = RENTAL_PERIODS_M.find((p) => p.months === months) ?? RENTAL_PERIODS_M[0];
  return Math.round(product.pricemonth * months * (1 - period.discount / 100));
}

export function formatPrice(value) {
  return new Intl.NumberFormat('lt-LT', { style: 'currency', currency: 'EUR' }).format(value);
}
