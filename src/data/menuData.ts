// Static menu data - Nash Burg menu
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  isvegetarian: boolean;
  isspicy: boolean;
  category: string;
  menu_img?: string;
  sold_out: boolean;
}

export const menuItems: MenuItem[] = [
  // BURGER - CRISPY CHICKEN
  { id: 1, name: 'Classic Crispy', description: 'Crispy fried chicken fillet with fresh lettuce and creamy house sauce in a soft toasted bun.', price: '99', isvegetarian: false, isspicy: false, category: 'Burger - Crispy Chicken', menu_img: '/Menu_Images/classic-crispy.jpeg', sold_out: false },
  { id: 2, name: 'Cheese Burger', description: 'Crispy chicken fillet topped with melted cheese, lettuce and house sauce.', price: '129', isvegetarian: false, isspicy: false, category: 'Burger - Crispy Chicken', menu_img: '/Menu_Images/cheese-burger.jpeg', sold_out: false },
  { id: 3, name: 'Nash Burg Double Chin', description: 'Two crispy chicken fillets stacked with double cheese and our signature sauce. Our biggest chicken burger.', price: '149', isvegetarian: false, isspicy: false, category: 'Burger - Crispy Chicken', menu_img: '/Menu_Images/nash-burg-double-chin.jpeg', sold_out: false },
  // BURGER - SMASH BEEF
  { id: 4, name: 'Classic Smash Beef', description: 'Juicy smashed beef patty seared crisp on the edges, with cheese, pickles and house sauce.', price: '119', isvegetarian: false, isspicy: false, category: 'Burger - Smash Beef', menu_img: '/Menu_Images/classic-smash-beef.jpeg', sold_out: false },
  { id: 5, name: 'Cheese Smash', description: 'Double smashed beef patty with melted cheese, pickles and house sauce in a toasted bun.', price: '139', isvegetarian: false, isspicy: false, category: 'Burger - Smash Beef', menu_img: '/Menu_Images/cheese-smash.jpeg', sold_out: false },
  { id: 6, name: 'Nash Burg Double Chin Smash', description: 'Stacked smashed beef patties with double cheese and our signature sauce. Our biggest beef burger.', price: '159', isvegetarian: false, isspicy: false, category: 'Burger - Smash Beef', menu_img: '/Menu_Images/double-chin-smash.jpeg', sold_out: false },
  // VEG BURGER
  { id: 7, name: 'Veg Cheese Burger', description: 'Crispy veg patty with melted cheese, fresh lettuce and creamy sauce in a soft bun.', price: '99', isvegetarian: true, isspicy: false, category: 'Veg Burger', menu_img: '/Menu_Images/veg_burger.jpg', sold_out: false },
  // POPS
  { id: 8, name: 'Kung Fu Pops Cheesy', description: 'Crunchy bite-sized pops tossed in a rich, cheesy sauce.', price: '169', isvegetarian: false, isspicy: false, category: 'Pops', menu_img: '/Menu_Images/gobi-65.jpg', sold_out: false },
  { id: 9, name: 'Kung Fu Pops Spicy', description: 'Crunchy bite-sized pops tossed in a fiery, spicy sauce.', price: '169', isvegetarian: false, isspicy: true, category: 'Pops', menu_img: '/Menu_Images/gobi-65.jpg', sold_out: false },
  // FRIES
  { id: 10, name: 'Normal Fries', description: 'Classic golden fries, crisp outside and fluffy inside, lightly salted.', price: '60', isvegetarian: true, isspicy: false, category: 'Fries', menu_img: '/Menu_Images/normal-fries.jpg', sold_out: false },
  { id: 11, name: 'Periperi Fries', description: 'Crispy fries tossed in tangy, spicy peri peri seasoning.', price: '70', isvegetarian: true, isspicy: true, category: 'Fries', menu_img: '/Menu_Images/peri-fries.jpg', sold_out: false },
  { id: 12, name: 'Nuggets (5 pcs)', description: 'Five crunchy chicken nuggets, served hot with dip.', price: '80', isvegetarian: false, isspicy: false, category: 'Fries', menu_img: '/Menu_Images/nuggets.jpg', sold_out: false },
  // WRAP
  { id: 13, name: 'Tacos', description: 'Crisp taco shells filled with seasoned chicken, fresh veggies and sauce.', price: '119', isvegetarian: false, isspicy: false, category: 'Wrap', menu_img: '/Menu_Images/tacos.jpg', sold_out: false },
  { id: 14, name: 'Crispy Chicken Wraps', description: 'Soft wrap filled with crispy chicken, crunchy veggies and creamy sauce.', price: '119', isvegetarian: false, isspicy: false, category: 'Wrap', menu_img: '/Menu_Images/chicken-wrap.jpg', sold_out: false },
  // COLD BEVERAGES
  { id: 15, name: 'Virgin Mojito', description: 'Cooling mint and lime over ice with a fizzy finish. Non-alcoholic.', price: '79', isvegetarian: true, isspicy: false, category: 'Cold Beverages', menu_img: '/Menu_Images/virgin-mojito.jpg', sold_out: false },
  { id: 16, name: 'Blue Ocean', description: 'Bright blue citrus cooler with a refreshing, lightly sweet taste.', price: '79', isvegetarian: true, isspicy: false, category: 'Cold Beverages', menu_img: '/Menu_Images/blue-ocean.jpg', sold_out: false },
  { id: 17, name: 'Green Apple', description: 'Crisp, tangy green apple cooler served chilled over ice.', price: '79', isvegetarian: true, isspicy: false, category: 'Cold Beverages', menu_img: '/Menu_Images/green-apple-mojito.jpg', sold_out: false },
  { id: 18, name: 'Passion Fruit', description: 'Tropical passion fruit cooler, tart and sweet, served over ice.', price: '79', isvegetarian: true, isspicy: false, category: 'Cold Beverages', menu_img: '/Menu_Images/passion-fruit-mojito.jpg', sold_out: false },
  { id: 19, name: 'Litchi', description: 'Sweet, floral litchi cooler served chilled over ice.', price: '79', isvegetarian: true, isspicy: false, category: 'Cold Beverages', menu_img: '/Menu_Images/litchie-mojito.jpg', sold_out: false },
  // SODA
  { id: 20, name: 'Mango', description: 'Fizzy soda with sweet, ripe mango flavor.', price: '59', isvegetarian: true, isspicy: false, category: 'Soda', menu_img: '/Menu_Images/mango-soda.jpg', sold_out: false },
  { id: 21, name: 'Pineapple', description: 'Fizzy soda with tangy-sweet pineapple flavor.', price: '59', isvegetarian: true, isspicy: false, category: 'Soda', menu_img: '/Menu_Images/pineapple-soda.jpg', sold_out: false },
  { id: 22, name: 'Pacha Mango', description: 'Fizzy soda with tangy raw green mango flavor.', price: '59', isvegetarian: true, isspicy: false, category: 'Soda', menu_img: '/Menu_Images/pacha-mango.jpg', sold_out: false },
  { id: 23, name: 'Blueberry', description: 'Fizzy soda with sweet blueberry flavor.', price: '59', isvegetarian: true, isspicy: false, category: 'Soda', menu_img: '/Menu_Images/blueberry-soda.jpg', sold_out: false },
  // SHAKE IT UP
  { id: 24, name: 'Kitkat', description: 'Thick, creamy milkshake blended with KitKat chocolate pieces.', price: '79', isvegetarian: true, isspicy: false, category: 'Shake It Up', menu_img: '/Menu_Images/kitkat-shake.jpg', sold_out: false },
  { id: 25, name: 'Oreo', description: 'Creamy milkshake blended with crushed Oreo cookies.', price: '79', isvegetarian: true, isspicy: false, category: 'Shake It Up', menu_img: '/Menu_Images/oreo-shake.jpg', sold_out: false },
  { id: 26, name: 'Avocado', description: 'Thick, creamy avocado shake blended with milk.', price: '79', isvegetarian: true, isspicy: false, category: 'Shake It Up', menu_img: '/Menu_Images/avocado-shake.jpg', sold_out: false },
  { id: 27, name: 'Chikku', description: 'Creamy sapota (chikku) milkshake, naturally sweet and smooth.', price: '79', isvegetarian: true, isspicy: false, category: 'Shake It Up', menu_img: '/Menu_Images/chikku-shake.jpg', sold_out: false },
  { id: 28, name: 'Cold Coffee', description: 'Chilled blended coffee with milk, smooth and lightly sweet.', price: '79', isvegetarian: true, isspicy: false, category: 'Shake It Up', menu_img: '/Menu_Images/cold-coffee.jpg', sold_out: false },
  // HOT BEVERAGES
  { id: 29, name: 'Latte', description: 'Hot espresso with steamed milk and a light layer of foam.', price: '30', isvegetarian: true, isspicy: false, category: 'Hot Beverages', menu_img: '/Menu_Images/latte.jpg', sold_out: false },
];
