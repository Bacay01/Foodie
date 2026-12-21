# Foodie.

**Hot meals, right at your door.** A food delivery app front end: browse the menu, customise a dish, apply a promo code, check out and watch your rider come to you live on the map.

**Live demo:** [foodie-rosy-alpha.vercel.app](https://foodie-rosy-alpha.vercel.app/)
Best on a phone. On a laptop it shows inside a phone frame.

| Splash | Login | Home | Food details |
|:---:|:---:|:---:|:---:|
| ![Splash](docs/screenshots/splash.jpg) | ![Login](docs/screenshots/login.jpg) | ![Home](docs/screenshots/home.jpg) | ![Food details](docs/screenshots/details.jpg) |
| **Cart** | **Checkout** | **Order placed** | **Live tracking** |
| ![Cart](docs/screenshots/cart.jpg) | ![Checkout](docs/screenshots/checkout.jpg) | ![Order placed](docs/screenshots/order-placed.jpg) | ![Live tracking](docs/screenshots/tracking.jpg) |

## What it does

**Splash.** A delivery rider drives in, "Foodie." fades in, then he rides off and the letters blow away one by one in his wind.

**Login.** The green top drops down and a waving rider rolls in. The email and password are checked as you type (red until valid, green when good), and Log In shows a spinner before the green top folds into the home header.

**Home.**
- Delivery address, notifications and a "Fast & Free Delivery" banner.
- Categories that filter the Best Sellers grid.
- Order again, deals (FOODIE30, FREESHIP), popular restaurants, fast delivery and Best Sellers.
- Tap **+** on any card for a quick add, or tap the card to open it.

**Food details.** Big photo, rating, time, calories and a description. Pick Regular or Large, add extras (they change with the food: bacon for burgers, olives for pizza, an extra egg for ramen), set the quantity and **Add to cart**. The price updates as you go.

**Cart.**
- Each dish with its size and extras, + / − and remove.
- A free-delivery meter ("Add $11.11 more for free delivery").
- Promo codes: `FOODIE30` (30% off) and `FREESHIP` (free delivery).
- The bill: subtotal, delivery, discount and total.

**Checkout.** Delivery address (Home or Work), Standard or Priority delivery, a name and phone for the rider, a note for the kitchen, and payment by test card or cash on delivery. **Place order** gives you an order code like `FD-7K2M9Q`.

**Live tracking.**
- A map with the restaurant, your door and the route. The rider appears once he has your food and rides the route, facing the way he's going.
- "Arriving in about 13 min" and the distance count down.
- A timeline with times: Order placed → Confirmed → Preparing your food → Rider picked up → On the way → Delivered.
- A rider card with call and message buttons, your address and the order summary.
- You can cancel until the kitchen starts cooking.
- While an order is on its way, a green "Track" card sits on the home page.

## How it works

- **Front end only.** There's no server. The cart, the promo code and your orders are saved in the browser (`localStorage`), so they survive a refresh.
- **Demo speed.** A whole order goes from placed to delivered in about 2 minutes, so you can watch every step. The minutes shown count down from the real arrival time.
- **Test mode.** No real payment is taken and no card details are asked for.
- **Drawn in code.** Both riders, the banner's city scene and the tracking map are SVG written by hand. No image files, nothing AI-generated.
- **Responsive.** Full screen on phones and tablets; a phone mockup with a short intro beside it on laptops.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) for the animations
- [Lucide](https://lucide.dev) icons
- Plus Jakarta Sans font

## Run it locally

```bash
git clone https://github.com/Bacay01/foodie.git
cd foodie
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Any valid-looking email and a password of 6 or more characters will log you in.

## Project structure

```
app/
  layout.js          font and page setup
  page.js            renders the app
components/
  FoodieApp.js       phone frame and the splash → login → home flow
  Splash.js          the intro
  Rider.js           the scooter rider (SVG)
  Login.js           login with checks
  RiderWave.js       the waving rider on the login page (SVG)
  Home.js            home page, cards, bottom bar, toasts
  Banner.js          the "Fast & Free Delivery" banner (SVG city)
  Details.js         food details
  Cart.js            cart and promo codes
  Checkout.js        checkout
  Tracking.js        live order tracking
  TrackMap.js        the tracking map (SVG)
lib/
  menu.js            dishes, categories, extras, sizes
  cart.js            cart and promo code, saved in the browser
  orders.js          placed orders, saved in the browser
  track.js           order steps and timing
public/food/         food photos
```

## Author

Built by **Samuel "Bacay" Bakare**, full-stack developer in Ibadan, Nigeria.
GitHub: [Bacay01](https://github.com/Bacay01)

Need an app or website for your business? Get in touch.

## Credits

App concept inspired by a food delivery app design by DailyFlutterUI; rebuilt from scratch for the web, with its own artwork.

Food photos from [Pexels](https://www.pexels.com), free to use under the Pexels licence:

| Photo | Photographer |
|---|---|
| all-food | [José Antonio Otegui Auzmendi](https://www.pexels.com/photo/31372162/) |
| cheese-burger | [Jonathan Borba](https://www.pexels.com/photo/19247563/) |
| burger-fries | [Polina Tankilevitch](https://www.pexels.com/photo/4109233/) |
| pepperoni-pizza | [Roberto Montoya](https://www.pexels.com/photo/29829308/) |
| garlic-bread | [nikhil bali](https://www.pexels.com/photo/13062441/) |
| sushi-bento | [Anh Nguyen](https://www.pexels.com/photo/31251610/) |
| salmon-maki | [Anhelina Vasylyk](https://www.pexels.com/photo/34023595/) |
| prawn-tempura | [Nadin Sh](https://www.pexels.com/photo/14623904/) |
| fried-chicken | [Gonzalo Ruiz](https://www.pexels.com/photo/12118977/) |
| chicken-bucket | [Ruben Dao Cuentas](https://www.pexels.com/photo/28638538/) |
| chicken-wrap | [Alberta Studios](https://www.pexels.com/photo/9624298/) |
| roast-chicken | [furkanfdemir](https://www.pexels.com/photo/10821324/) |
| ribeye-steak | [Mohamed Olwy](https://www.pexels.com/photo/36691297/) |
| lamb-rack | [Szymon Shields](https://www.pexels.com/photo/36678406/) |
| hot-dog | [Alejandro Aznar](https://www.pexels.com/photo/29476591/) |
| beef-kebab | [Sergei Starostin](https://www.pexels.com/photo/29244073/) |
| ramen | [Matheus Bertelli](https://www.pexels.com/photo/31393431/) |
| spaghetti | [Ketut Subiyanto](https://www.pexels.com/photo/4349774/) |
| shortcake | [Gu Ko](https://www.pexels.com/photo/36414773/) |
| cola | [Ron Lach](https://www.pexels.com/photo/8879617/) |
| iced-latte | [Denys Gromov](https://www.pexels.com/photo/18142624/) |
| strawberry-shake | [Jana Ohajdova](https://www.pexels.com/photo/11410545/) |
| donut | [Italo Guimas](https://www.pexels.com/photo/37220991/) |
| ice-cream | [Susanne Jutzeler, suju-foto](https://www.pexels.com/photo/7634087/) |
