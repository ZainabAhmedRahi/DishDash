export const USERS = [
  { id: 1, name: "Ahmed Khan", email: "customer@demo.com", password: "demo", role: "customer", avatar: "AK", phone: "0312-3456789", address: "House 12, Block B, Gulshan-e-Iqbal, Karachi" },
  { id: 2, name: "Burger Barn", email: "restaurant@demo.com", password: "demo", role: "restaurant", restaurantId: 1, avatar: "BB" },
  { id: 3, name: "Admin", email: "admin@demo.com", password: "demo", role: "admin", avatar: "AD" },
];

export const RESTAURANTS = [
  { id: 1, name: "Burger Barn",    cuisine: "Burgers & Fast Food",  rating: 4.7, reviews: 312, deliveryTime: "20-30 min", deliveryFee: 50, minOrder: 200, status: "APPROVED", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",  tag: "Best Seller", discount: "20% OFF", ownerId: 2    },
  { id: 2, name: "Desi Dhaba",     cuisine: "Pakistani & Desi",     rating: 4.5, reviews: 198, deliveryTime: "30-45 min", deliveryFee: 40, minOrder: 150, status: "APPROVED", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&q=80",  tag: "Popular",     discount: null,      ownerId: null },
  { id: 3, name: "Pizza Palace",   cuisine: "Pizza & Italian",      rating: 4.3, reviews: 245, deliveryTime: "25-40 min", deliveryFee: 60, minOrder: 300, status: "APPROVED", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",  tag: "New",         discount: "15% OFF", ownerId: null },
  { id: 4, name: "Sushi Sakura",   cuisine: "Japanese & Sushi",     rating: 4.8, reviews: 134, deliveryTime: "35-50 min", deliveryFee: 80, minOrder: 400, status: "APPROVED", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80",  tag: "Premium",     discount: null,      ownerId: null },
  { id: 6, name: "Sweet Cravings", cuisine: "Desserts & Bakery",    rating: 4.6, reviews: 201, deliveryTime: "15-25 min", deliveryFee: 30, minOrder: 100, status: "APPROVED", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80",  tag: "Trending",    discount: "15% OFF", ownerId: null },
];

export const FOOD_ITEMS = [
  // ── Burger Barn ──
  { id: 1,  restaurantId: 1, name: "Classic Smash Burger",    description: "Double smash patty, cheddar, pickles, signature sauce",    price: 550,  originalPrice: 650,  discount: "15% OFF", dealLabel: null,            category: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",  available: true },
  { id: 2,  restaurantId: 1, name: "BBQ Bacon Burger",        description: "Crispy bacon, smoky BBQ sauce, caramelised onions",        price: 680,  originalPrice: null, discount: null,      dealLabel: "Best Seller",   category: "Burgers", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80",  available: true },
  { id: 3,  restaurantId: 1, name: "Crispy Chicken Burger",   description: "Buttermilk fried chicken, coleslaw, jalapeños",            price: 520,  originalPrice: 620,  discount: "16% OFF", dealLabel: null,            category: "Burgers", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80",  available: true },
  { id: 4,  restaurantId: 1, name: "Loaded Fries",            description: "Seasoned fries with cheese sauce, jalapeños & sour cream", price: 250,  originalPrice: null, discount: null,      dealLabel: "Combo Deal",    category: "Sides",   image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80",  available: true },
  { id: 5,  restaurantId: 1, name: "Onion Rings",             description: "Beer-battered crispy onion rings",                         price: 180,  originalPrice: null, discount: null,      dealLabel: null,            category: "Sides",   image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&q=80",  available: true },
  { id: 6,  restaurantId: 1, name: "Chocolate Shake",         description: "Thick Belgian chocolate milkshake",                        price: 220,  originalPrice: 270,  discount: "18% OFF", dealLabel: null,            category: "Drinks",  image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80",  available: true },
  // ── Desi Dhaba ──
  { id: 7,  restaurantId: 2, name: "Chicken Karahi",          description: "Slow-cooked chicken with tomatoes, ginger & spices",       price: 850,  originalPrice: null, discount: null,      dealLabel: "Chef's Special",category: "Mains",   image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80",  available: true },
  { id: 8,  restaurantId: 2, name: "Mutton Biryani",          description: "Dum-cooked basmati with tender mutton pieces",             price: 650,  originalPrice: 750,  discount: "13% OFF", dealLabel: null,            category: "Rice",    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",  available: true },
  { id: 9,  restaurantId: 2, name: "Daal Makhani",            description: "Slow-cooked black lentils, butter, cream",                 price: 320,  originalPrice: null, discount: null,      dealLabel: null,            category: "Mains",   image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80",   available: true },
  { id: 10, restaurantId: 2, name: "Seekh Kebab (4pc)",       description: "Spiced minced beef skewers grilled over charcoal",         price: 380,  originalPrice: null, discount: null,      dealLabel: "Grill Special", category: "Grills",  image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80",              available: true },
  // ── Pizza Palace ──
  { id: 11, restaurantId: 3, name: "Margherita Classic",      description: "San Marzano tomato, fresh mozzarella, basil",              price: 750,  originalPrice: 900,  discount: "17% OFF", dealLabel: null,            category: "Pizzas",  image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",  available: true },
  { id: 12, restaurantId: 3, name: "BBQ Chicken Pizza",       description: "Grilled chicken, BBQ sauce, red onion, coriander",        price: 950,  originalPrice: null, discount: null,      dealLabel: "Most Ordered",  category: "Pizzas",  image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",  available: true },
  { id: 13, restaurantId: 3, name: "Pasta Arrabbiata",        description: "Penne in spicy tomato sauce with garlic",                  price: 480,  originalPrice: 580,  discount: "17% OFF", dealLabel: null,            category: "Pasta",   image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80",  available: true },
  // ── Sushi Sakura ──
  { id: 14, restaurantId: 4, name: "Tuna Sashimi (6pc)",       description: "Fresh bluefin tuna, lightly seasoned with soy and wasabi", price: 1100, originalPrice: 1300, discount: "15% OFF", dealLabel: null,            category: "Sashimi", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&q=80",              available: true },
  { id: 15, restaurantId: 4, name: "Dragon Roll",             description: "Shrimp tempura, avocado, eel sauce",                      price: 980,  originalPrice: 1150, discount: "15% OFF", dealLabel: null,            category: "Rolls",   image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80",   available: true },
  { id: 16, restaurantId: 4, name: "Miso Soup",               description: "Traditional dashi broth with tofu, wakame & scallions",   price: 250,  originalPrice: null, discount: null,      dealLabel: null,            category: "Soups",   image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80",   available: true },
  // ── Sweet Cravings ──
  { id: 17, restaurantId: 6, name: "Nutella Lava Cake",       description: "Warm chocolate cake with molten Nutella center",          price: 280,  originalPrice: 340,  discount: "18% OFF", dealLabel: null,            category: "Cakes",   image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80",  available: true },
  { id: 18, restaurantId: 6, name: "Lotus Biscoff Cheesecake",description: "Creamy cheesecake with Biscoff crumble base",            price: 320,  originalPrice: null, discount: null,      dealLabel: "Fan Favourite", category: "Cakes",   image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80",  available: true },
  { id: 19, restaurantId: 6, name: "Creme Brulee",            description: "Classic French custard with caramelised sugar crust",     price: 260,  originalPrice: 300,  discount: "13% OFF", dealLabel: null,            category: "Classics",image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80",  available: true },
  { id: 20, restaurantId: 6, name: "Waffles & Cream",         description: "Belgian waffles with whipped cream and strawberries",     price: 290,  originalPrice: null, discount: null,      dealLabel: "Weekend Deal",  category: "Classics",image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80",   available: true },
];

export const ORDERS = [
  { id: "DD-1001", customerId: 1, restaurantId: 1, restaurantName: "Burger Barn",  items: [{ name: "Classic Smash Burger", qty: 2, price: 550 }, { name: "Loaded Fries", qty: 1, price: 250 }], total: 1350, status: "DELIVERED",        paymentMethod: "CARD", date: "2025-06-18T14:30:00", riderId: 1, rating: 5,    review: "Amazing burgers, super fast delivery!" },
  { id: "DD-1002", customerId: 1, restaurantId: 2, restaurantName: "Desi Dhaba",   items: [{ name: "Chicken Karahi", qty: 1, price: 850 }, { name: "Seekh Kebab (4pc)", qty: 2, price: 380 }],          total: 1090, status: "DELIVERED",        paymentMethod: "COD",  date: "2025-06-15T19:15:00", riderId: 2, rating: 4,    review: "Great desi food, felt like home."      },
  { id: "DD-1003", customerId: 1, restaurantId: 3, restaurantName: "Pizza Palace", items: [{ name: "BBQ Chicken Pizza", qty: 1, price: 950 }],                                                    total: 1010, status: "OUT_FOR_DELIVERY", paymentMethod: "CARD", date: "2025-06-22T12:00:00", riderId: 1, rating: null, review: null                                   },
  { id: "DD-1004", customerId: 1, restaurantId: 4, restaurantName: "Sushi Sakura", items: [{ name: "Dragon Roll", qty: 2, price: 980 }],                                                          total: 2040, status: "PREPARING",        paymentMethod: "CARD", date: "2025-06-22T13:45:00", riderId: null, rating: null, review: null                                 },
  { id: "DD-1005", customerId: 99, restaurantId: 1, restaurantName: "Burger Barn", items: [{ name: "BBQ Bacon Burger", qty: 1, price: 680 }, { name: "Onion Rings", qty: 1, price: 180 }],       total: 920,  status: "PENDING",          paymentMethod: "COD",  date: "2025-06-22T14:00:00", riderId: null, rating: null, review: null                                 },
  { id: "DD-1006", customerId: 98, restaurantId: 1, restaurantName: "Burger Barn", items: [{ name: "Classic Smash Burger", qty: 3, price: 550 }, { name: "Chocolate Shake", qty: 3, price: 220 }], total: 2310, status: "PREPARING",     paymentMethod: "CARD", date: "2025-06-22T13:10:00", riderId: null, rating: null, review: null                                 },
  { id: "DD-1007", customerId: 97, restaurantId: 1, restaurantName: "Burger Barn", items: [{ name: "Crispy Chicken Burger", qty: 2, price: 520 }],                                                total: 1100, status: "DELIVERED",        paymentMethod: "COD",  date: "2025-06-21T18:30:00", riderId: 2, rating: 5,    review: "Chicken burger was fire!"              },
];

export const RIDERS = [
  { id: 1, name: "Zain Malik",  phone: "0312-3456789", vehicle: "Honda 125",    status: "ON_DELIVERY", ordersCompleted: 147, rating: 4.8 },
  { id: 2, name: "Bilal Ahmed", phone: "0333-9876543", vehicle: "Suzuki GS150", status: "AVAILABLE",   ordersCompleted: 89,  rating: 4.6 },
  { id: 3, name: "Usman Tariq", phone: "0321-1112233", vehicle: "Honda CD70",   status: "AVAILABLE",   ordersCompleted: 203, rating: 4.9 },
  { id: 4, name: "Hamza Raza",  phone: "0345-5556677", vehicle: "Yamaha YBR",   status: "OFF_DUTY",    ordersCompleted: 61,  rating: 4.4 },
];

export const CUISINE_CATEGORIES = [
  { label: "All"      },
  { label: "Burgers"  },
  { label: "Desi"     },
  { label: "Pizza"    },
  { label: "Sushi"    },
  { label: "Desserts" },
];
