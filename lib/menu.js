// Everything on the home page. Photos: real food photos from Pexels and Unsplash, saved in /public/food.
// Until a photo is downloaded, its spot shows a soft placeholder.
const img = (n) => `/food/${n}.jpg`;

export const CATEGORIES = [
  { id: "all", label: "All", pic: img("all-food") },
  { id: "burger", label: "Burger", pic: img("cheese-burger") },
  { id: "pizza", label: "Pizza", pic: img("pepperoni-pizza") },
  { id: "sushi", label: "Sushi", pic: img("salmon-maki") },
  { id: "chicken", label: "Chicken", pic: img("fried-chicken") },
  { id: "meat", label: "Meat", pic: img("ribeye-steak") },
  { id: "noodles", label: "Noodles", pic: img("ramen") },
  { id: "pasta", label: "Pasta", pic: img("spaghetti") },
  { id: "dessert", label: "Dessert", pic: img("shortcake") },
  { id: "drinks", label: "Drinks", pic: img("cola") },
];

export const ORDER_AGAIN = [
  { id: "oa1", item: "b1", name: "Cheese Burger", when: "Yesterday", price: 4.99, pic: img("cheese-burger") },
  { id: "oa2", item: "b16", name: "Tonkotsu Ramen", when: "3 days ago", price: 12.5, pic: img("ramen") },
  { id: "oa3", item: "b3", name: "Pepperoni Feast", when: "Last week", price: 11.99, pic: img("pepperoni-pizza") },
];

export const DEALS = [
  { id: "d1", over: "Your whole order", big: "30% OFF", code: "FOODIE30", pic: img("pepperoni-pizza") },
  { id: "d2", over: "Delivery fee", big: "FREE", code: "FREESHIP", pic: img("burger-fries") },
];

export const RESTAURANTS = [
  { id: "r1", name: "Burger Hunt", tag: "Free delivery", rating: 4.8, kind: "Burgers · American", time: "15–20 min", far: "1.2 km", pic: img("burger-fries") },
  { id: "r2", name: "Pizza Italiano", tag: "$2.50 delivery", rating: 4.6, kind: "Pizza · Italian", time: "20–30 min", far: "2.4 km", pic: img("pepperoni-pizza") },
  { id: "r3", name: "Tokyo Bento", tag: "Free delivery", rating: 4.7, kind: "Japanese · Sushi", time: "25–35 min", far: "3.1 km", pic: img("sushi-bento") },
];

export const FAST = [
  { id: "f1", name: "Classic Cola", price: 1.9, cal: 140, mins: 5, pic: img("cola"), cat: "drinks", desc: "Ice-cold cola poured over crushed ice. Sweet, fizzy and perfect with anything fried." },
  { id: "f2", name: "Iced Caramel Latte", price: 4.9, cal: 190, mins: 6, pic: img("iced-latte"), cat: "drinks", desc: "Double espresso over ice with milk and a swirl of caramel. Smooth, cold and not too sweet." },
  { id: "f3", name: "Strawberry Shake", price: 3.5, cal: 260, mins: 8, pic: img("strawberry-shake"), cat: "drinks", desc: "Fresh strawberries blended with vanilla ice cream and milk, topped with a little whipped cream." },
  { id: "f4", name: "Glazed Donut", price: 2.2, cal: 240, mins: 5, pic: img("donut"), cat: "dessert", desc: "A soft, fluffy ring of dough with a shiny sugar glaze. Best eaten the same day." },
  { id: "f5", name: "Soft Serve Cone", price: 1.8, cal: 210, mins: 4, pic: img("ice-cream"), cat: "dessert", desc: "Creamy vanilla soft serve swirled high in a crunchy wafer cone." },
];

export const BEST = [
  { id: "b1", name: "Cheese Burger", price: 4.99, cal: 540, mins: 15, pic: img("cheese-burger"), cat: "burger", desc: "Juicy beef patty, melted cheddar, lettuce, tomato and our house sauce in a toasted brioche bun." },
  { id: "b2", name: "Burger & Fries Combo", price: 7.99, cal: 920, mins: 15, pic: img("burger-fries"), cat: "burger", desc: "Our cheese burger with a large portion of golden fries and your choice of dip." },
  { id: "b3", name: "Pepperoni Feast", price: 11.99, cal: 310, mins: 20, pic: img("pepperoni-pizza"), cat: "pizza", desc: "Stone-baked pizza loaded with spicy pepperoni, mozzarella and a rich tomato base." },
  { id: "b4", name: "Cheesy Garlic Bread", price: 3.9, cal: 280, mins: 12, pic: img("garlic-bread"), cat: "pizza", desc: "Toasted bread with garlic butter, herbs and a layer of melted cheese." },
  { id: "b5", name: "Sushi Bento Box", price: 14.9, cal: 610, mins: 25, pic: img("sushi-bento"), cat: "sushi", desc: "Salmon and tuna sushi, rice, salad, gyoza and pickles, packed in one tidy box." },
  { id: "b6", name: "Salmon Avocado Maki", price: 13.9, cal: 420, mins: 20, pic: img("salmon-maki"), cat: "sushi", desc: "Rolls of fresh salmon and creamy avocado wrapped in rice and nori." },
  { id: "b7", name: "Prawn Tempura", price: 11.9, cal: 380, mins: 18, pic: img("prawn-tempura"), cat: "sushi", desc: "Big prawns in a light, crispy batter with a sweet chili dipping sauce." },
  { id: "b8", name: "Crispy Fried Chicken", price: 8.49, cal: 480, mins: 15, pic: img("fried-chicken"), cat: "chicken", desc: "Chicken pieces marinated overnight, coated and fried until crunchy outside and juicy inside." },
  { id: "b9", name: "Hot & Spicy Bucket", price: 18.9, cal: 1240, mins: 20, pic: img("chicken-bucket"), cat: "chicken", desc: "Eight pieces of hot and spicy fried chicken for sharing, with a side of fries." },
  { id: "b10", name: "Crispy Chicken Wrap", price: 6.49, cal: 520, mins: 12, pic: img("chicken-wrap"), cat: "chicken", desc: "Crispy chicken strips, lettuce, tomato and garlic mayo rolled in a warm tortilla." },
  { id: "b11", name: "Herb Roast Chicken", price: 13.9, cal: 640, mins: 30, pic: img("roast-chicken"), cat: "chicken", desc: "Whole chicken roasted with rosemary, garlic and lemon, served with green beans." },
  { id: "b12", name: "Grilled Ribeye Steak", price: 24.9, cal: 690, mins: 35, pic: img("ribeye-steak"), cat: "meat", desc: "A thick ribeye grilled to your liking, rested and finished with herb butter." },
  { id: "b13", name: "Roasted Lamb Rack", price: 32.9, cal: 980, mins: 35, pic: img("lamb-rack"), cat: "meat", desc: "Rack of lamb with a herb crust, roasted pink and served with greens." },
  { id: "b14", name: "Classic Hot Dog", price: 3.99, cal: 380, mins: 10, pic: img("hot-dog"), cat: "meat", desc: "Grilled beef sausage in a soft bun with ketchup, mustard and crispy onions." },
  { id: "b15", name: "Beef Kebab Skewers", price: 10.9, cal: 450, mins: 20, pic: img("beef-kebab"), cat: "meat", desc: "Marinated beef cubes grilled on skewers over charcoal, with a garlic dip." },
  { id: "b16", name: "Tonkotsu Ramen", price: 12.5, cal: 560, mins: 18, pic: img("ramen"), cat: "noodles", desc: "Rich pork bone broth, springy noodles, soft egg, chashu pork and spring onion." },
  { id: "b17", name: "Spaghetti Bolognese", price: 11.5, cal: 640, mins: 20, pic: img("spaghetti"), cat: "pasta", desc: "Spaghetti in a slow-cooked beef and tomato sauce, finished with parmesan." },
  { id: "b18", name: "Strawberry Shortcake", price: 5.9, cal: 430, mins: 10, pic: img("shortcake"), cat: "dessert", desc: "Light sponge, fresh cream and juicy strawberries in every bite." },
];

// every dish you can open, by id
export const ITEMS = Object.fromEntries([...FAST, ...BEST].map((i) => [i.id, i]));

// add-ons shown on the food details page, by category
export const EXTRAS = {
  burger: [{ name: "Extra cheese", price: 0.8 }, { name: "Crispy bacon", price: 1.5 }, { name: "Jalapeños", price: 0.6 }],
  pizza: [{ name: "Extra mozzarella", price: 1.2 }, { name: "Black olives", price: 0.8 }, { name: "Chili flakes", price: 0 }],
  sushi: [{ name: "Extra soy sauce", price: 0 }, { name: "Wasabi", price: 0 }, { name: "Miso soup", price: 2 }],
  chicken: [{ name: "Garlic dip", price: 0.5 }, { name: "Hot sauce", price: 0.5 }, { name: "Coleslaw", price: 1.5 }],
  meat: [{ name: "Pepper sauce", price: 1 }, { name: "Grilled veggies", price: 2 }, { name: "Fries", price: 2.5 }],
  noodles: [{ name: "Extra egg", price: 1 }, { name: "Extra pork", price: 2.5 }, { name: "Chili oil", price: 0 }],
  pasta: [{ name: "Extra parmesan", price: 0.8 }, { name: "Garlic bread", price: 2 }],
  dessert: [{ name: "Chocolate drizzle", price: 0.6 }, { name: "Extra strawberries", price: 1 }],
  drinks: [{ name: "Extra ice", price: 0 }, { name: "Less sugar", price: 0 }, { name: "Extra shot", price: 0.9 }],
};

export const SIZES = [
  { name: "Regular", add: 0 },
  { name: "Large", add: 2 },
];

export const money = (n) => `$${n.toFixed(2)}`;
