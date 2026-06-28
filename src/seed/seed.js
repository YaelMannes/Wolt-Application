db.restaurants.deleteMany({});
db.products.deleteMany({});

const restaurants = [
  { name: 'Steak House', cuisine: 'Fine Dining', address: 'Herzl 10, Tel Aviv', openingHours: '12:00 - 00:00', phone: '050-1234567', rating: 4, categories: ['Kosher'], imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800', geolocation: { lat: 32.0667, lng: 34.7733 }, createdAt: new Date() },
  { name: 'Pizza Italiano', cuisine: 'Italian', address: 'Weizmann 5, Haifa', openingHours: '11:00 - 23:00', phone: '052-9988776', rating: 4, categories: ['Gluten-Free','Kosher'], imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800', geolocation: { lat: 32.7940, lng: 34.9896 }, createdAt: new Date() },
  { name: 'Sushi Master', cuisine: 'Asian', address: 'HaNamal 2, Eilat', openingHours: '12:00 - 22:00', phone: '054-6655443', rating: 5, categories: ['Spicy'], imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800', geolocation: { lat: 29.5577, lng: 34.9519 }, createdAt: new Date() },
  { name: 'Healthy Bagel', cuisine: 'Cafe', address: 'HaShalom 8, Jerusalem', openingHours: '07:00 - 18:00', phone: '058-5554433', rating: 3, categories: ['Lactose-Free','Kosher'], imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800', geolocation: { lat: 31.7683, lng: 35.2137 }, createdAt: new Date() }
];

restaurants.forEach(r => {
  const doc = db.restaurants.insertOne(r);
  db.restaurants.updateOne({ _id: doc.insertedId }, { $set: { id: doc.insertedId.toString() } });
});

const r1 = db.restaurants.findOne({ name: 'Steak House' });
const r2 = db.restaurants.findOne({ name: 'Pizza Italiano' });
const r3 = db.restaurants.findOne({ name: 'Sushi Master' });
const r4 = db.restaurants.findOne({ name: 'Healthy Bagel' });

db.products.insertMany([
  { id: new ObjectId().toString(), restaurantId: r1.id, name: 'Ribeye Steak', description: 'Aged beef steak', price: 120, calories: 500, ingredients: ['Beef', 'Salt'], category: 'Main Course', isAvailable: false, dietaryInfo: ['Gluten-Free'], imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500' },
  { id: new ObjectId().toString(), restaurantId: r1.id, name: 'Classic Burger', description: 'Beef patty in a bun', price: 65, calories: 700, ingredients: ['Beef', 'Bun', 'Lettuce'], category: 'Main Course', isAvailable: true, dietaryInfo: ['Special'], imageUrl: 'https://img.mako.co.il/2017/08/10/HJIJIJIJJIO_i.jpg' },
  { id: new ObjectId().toString(), restaurantId: r1.id, name: 'Homemade Fries', description: 'Crispy potatoes', price: 25, calories: 300, ingredients: ['Potatoes', 'Oil'], category: 'Appetizers', isAvailable: true, dietaryInfo: ['Vegan'], imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500' },
  { id: new ObjectId().toString(), restaurantId: r1.id, name: 'Green Salad', description: 'Fresh seasonal vegetables', price: 35, calories: 150, ingredients: ['Lettuce', 'Tomato', 'Cucumber'], category: 'Salads', isAvailable: true, dietaryInfo: ['Gluten-Free'], imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500' },
  { id: new ObjectId().toString(), restaurantId: r2.id, name: 'Margherita Pizza', description: 'Pizza with mozzarella', price: 55, calories: 600, ingredients: ['Dough', 'Tomato', 'Cheese'], category: 'Main Course', isAvailable: true, dietaryInfo: ['Vegetarian'], imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500' },
  { id: new ObjectId().toString(), restaurantId: r2.id, name: 'Pasta Alfredo', description: 'Pasta in creamy sauce', price: 48, calories: 650, ingredients: ['Pasta', 'Cream', 'Cheese'], category: 'Main Course', isAvailable: true, dietaryInfo: ['Vegetarian'], imageUrl: 'https://nfarm.co.il/wp-content/uploads/2023/03/penne_white.jpg' },
  { id: new ObjectId().toString(), restaurantId: r2.id, name: 'Tiramisu', description: 'Classic Italian dessert', price: 30, calories: 400, ingredients: ['Coffee', 'Mascarpone', 'Cocoa'], category: 'Dessert', isAvailable: true, dietaryInfo: ['Vegetarian'], imageUrl: 'https://i.ytimg.com/vi/V3We5zttM04/maxresdefault.jpg' },
  { id: new ObjectId().toString(), restaurantId: r3.id, name: 'Special Tuna Roll', description: 'Sushi with red tuna', price: 45, calories: 250, ingredients: ['Rice', 'Tuna', 'Nori'], category: 'Sushi', isAvailable: true, dietaryInfo: ['Gluten-Free'], imageUrl: 'https://images.wcdn.co.il/f_auto,q_auto,w_1000,t_54/6/3/1/3/631307-46.jpg' },
  { id: new ObjectId().toString(), restaurantId: r3.id, name: 'Edamame', description: 'Steamed soybeans', price: 18, calories: 100, ingredients: ['Soybeans', 'Salt'], category: 'Appetizers', isAvailable: true, dietaryInfo: ['Vegan'] },
  { id: new ObjectId().toString(), restaurantId: r3.id, name: 'Chicken Noodles', description: 'Stir-fried noodles with chicken', price: 52, calories: 550, ingredients: ['Noodles', 'Chicken', 'Vegetables'], category: 'Main Course', isAvailable: true, dietaryInfo: ['Nut-Free'], imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500' },
  { id: new ObjectId().toString(), restaurantId: r4.id, name: 'Salmon Bagel', description: 'Cream cheese and salmon', price: 38, calories: 400, ingredients: ['Bagel', 'Salmon', 'Cream Cheese'], category: 'Breakfast', isAvailable: true, dietaryInfo: ['Lactose-Free'] },
  { id: new ObjectId().toString(), restaurantId: r4.id, name: 'Cheese Toast', description: 'Yellow cheese toast', price: 28, calories: 450, ingredients: ['Bread', 'Yellow Cheese'], category: 'Breakfast', isAvailable: true, dietaryInfo: ['Vegetarian'] },
  { id: new ObjectId().toString(), restaurantId: r4.id, name: 'Orange Juice', description: 'Freshly squeezed', price: 15, calories: 120, ingredients: ['Oranges'], category: 'Drinks', isAvailable: true, dietaryInfo: ['Vegan'], imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500' },
  { id: new ObjectId().toString(), restaurantId: r4.id, name: 'Chocolate Muffin', description: 'Sweet muffin', price: 12, calories: 350, ingredients: ['Flour', 'Chocolate', 'Sugar'], category: 'Dessert', isAvailable: false, dietaryInfo: ['Vegetarian'] }
]);

print('Done: ' + db.restaurants.countDocuments() + ' restaurants, ' + db.products.countDocuments() + ' products');
