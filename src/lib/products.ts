export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
};

export const products: Product[] = [
  {
    id: 'spoon-white-plastic',
    name: 'Spoon white plastic',
    description: 'High-quality, durable white plastic spoons, perfect for parties and events.',
    price: 20,
  },
  {
    id: 'plastic-carry-bag',
    name: 'Plastic carry bag (all sizes)',
    description: 'Versatile and strong plastic carry bags available in a variety of sizes to suit your needs.',
    price: 115,
  },
  {
    id: 'paper-dish-silver',
    name: 'Paper dish & silver dish',
    description: 'Disposable paper and elegant silver-coated dishes for any occasion.',
    price: 12,
  },
  {
    id: 'silver-insulated-bag',
    name: 'Silver insulated bag for food parcel',
    description: 'Keep your food warm with these silver insulated bags, ideal for food delivery and parcels.',
    price: 65,
  },
  {
    id: 'paper-glass-55',
    name: 'Paper glass size 55 pack',
    description: 'A bulk pack of 55ml paper glasses, suitable for serving water or other beverages.',
    price: 1100,
  },
  {
    id: 'water-glass-diamond',
    name: 'Water glass diamond shatkoni jumbo',
    description: 'Stylish diamond-patterned plastic water glasses available in 250ml, 300ml, and 350ml sizes.',
    price: 35,
  },
  {
    id: 'plastic-dron-blow',
    name: 'Plastic dron / plastic blow / silver dron',
    description: 'A wide range of plastic and silver-coated bowls (drons) in all sizes.',
    price: 25,
  },
];
