import { PrismaClient, TableStatus, OrderStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding restaurant database...");

  // Clean existing collections in reverse dependency order
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.food.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.table.deleteMany({});
  await prisma.guest.deleteMany({});

  // 1. Create Categories
  const appetizers = await prisma.category.create({
    data: {
      name: "Appetizers",
      description: "Crispy bites, fresh salads, and starter plates",
    },
  });

  const mainCourse = await prisma.category.create({
    data: {
      name: "Main Course",
      description: "Handcrafted pasta, wood-fired pizzas, and prime grilled meats",
    },
  });

  const dessert = await prisma.category.create({
    data: {
      name: "Dessert",
      description: "Sweet endings, artisanal gelato, and pastries",
    },
  });

  const beverages = await prisma.category.create({
    data: {
      name: "Beverages",
      description: "Signature cocktails, craft mocktails, wines, and coffee",
    },
  });

  console.log("✓ Categories seeded");

  // 2. Create Foods
  const foodData = [
    { name: "Bruschetta al Pomodoro", price: 8.5, categoryId: appetizers.id, isAvailable: true },
    { name: "Crispy Calamari", price: 12.0, categoryId: appetizers.id, isAvailable: true },
    { name: "Truffle Arancini", price: 10.5, categoryId: appetizers.id, isAvailable: true },
    { name: "Margherita Pizza", price: 14.5, categoryId: mainCourse.id, isAvailable: true },
    { name: "Grilled Atlantic Salmon", price: 24.0, categoryId: mainCourse.id, isAvailable: true },
    { name: "Prime Ribeye Steak (300g)", price: 32.0, categoryId: mainCourse.id, isAvailable: true },
    { name: "Penne alla Vodka", price: 16.5, categoryId: mainCourse.id, isAvailable: true },
    { name: "Tiramisu Classico", price: 8.0, categoryId: dessert.id, isAvailable: true },
    { name: "Warm Chocolate Lava Cake", price: 9.5, categoryId: dessert.id, isAvailable: true },
    { name: "Single Origin Espresso", price: 3.5, categoryId: beverages.id, isAvailable: true },
    { name: "San Pellegrino Sparkling Water (750ml)", price: 4.5, categoryId: beverages.id, isAvailable: true },
    { name: "Passionfruit Mint Mocktail", price: 7.5, categoryId: beverages.id, isAvailable: true },
    { name: "Classic Italian Negroni", price: 12.5, categoryId: beverages.id, isAvailable: true },
  ];

  const foods: any[] = [];
  for (const item of foodData) {
    const f = await prisma.food.create({ data: item });
    foods.push(f);
  }

  console.log(`✓ ${foods.length} Foods seeded`);

  // 3. Create Tables
  const tableConfigs = [
    { tableNumber: 1, capacity: 2, status: TableStatus.available },
    { tableNumber: 2, capacity: 4, status: TableStatus.occupied },
    { tableNumber: 3, capacity: 4, status: TableStatus.available },
    { tableNumber: 4, capacity: 6, status: TableStatus.available },
    { tableNumber: 5, capacity: 2, status: TableStatus.reserved },
    { tableNumber: 6, capacity: 8, status: TableStatus.available },
  ];

  const tables: any[] = [];
  for (const t of tableConfigs) {
    const createdTable = await prisma.table.create({ data: t });
    tables.push(createdTable);
  }

  console.log(`✓ ${tables.length} Tables seeded`);

  // 4. Create an active demo Order for Table 2
  const table2 = tables.find((t) => t.tableNumber === 2);
  if (table2) {
    const guest = await prisma.guest.create({
      data: {
        name: "Sophia Martinez",
        phone: "+1 (555) 234-5678",
      },
    });

    const pizza = foods.find((f) => f.name === "Margherita Pizza")!;
    const calamari = foods.find((f) => f.name === "Crispy Calamari")!;
    const mocktail = foods.find((f) => f.name === "Passionfruit Mint Mocktail")!;

    const totalAmount = pizza.price * 1 + calamari.price * 1 + mocktail.price * 2;

    await prisma.order.create({
      data: {
        tableId: table2.id,
        guestId: guest.id,
        status: OrderStatus.open,
        totalAmount,
        items: {
          create: [
            {
              foodId: calamari.id,
              quantity: 1,
              unitPrice: calamari.price,
              notes: "Serve with extra lemon wedges",
            },
            {
              foodId: pizza.id,
              quantity: 1,
              unitPrice: pizza.price,
              notes: "Crispy crust please",
            },
            {
              foodId: mocktail.id,
              quantity: 2,
              unitPrice: mocktail.price,
              notes: "Less ice",
            },
          ],
        },
      },
    });

    console.log("✓ Sample active order seeded for Table 2");
  }

  console.log("Database seeded successfully! 🎉");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
