// Automated end-to-end verification of REST & GraphQL endpoints
const BASE_URL = "http://localhost:4000";

async function runTests() {
  console.log("==================================================");
  console.log("   RESTAURANT ORDERING SYSTEM E2E VERIFICATION    ");
  console.log("==================================================\n");

  // 1. Health check
  console.log("1. Checking Server Health...");
  const healthRes = await fetch(`${BASE_URL}/api/health`);
  const health = await healthRes.json();
  console.log("   Health Status:", health.status, "| DB Connected:", health.database);
  if (health.status !== "ok") throw new Error("Health check failed");

  // 2. Fetch categories
  console.log("\n2. Fetching Categories...");
  const catRes = await fetch(`${BASE_URL}/api/categories`);
  const categories = await catRes.json();
  console.log(`   Fetched ${categories.length} categories. First: ${categories[0]?.name}`);
  const mainCourse = categories.find((c) => c.name === "Main Course") || categories[0];

  // 3. Create a Food item (POST /api/foods)
  console.log("\n3. Testing POST /api/foods (Create Food)...");
  const createFoodRes = await fetch(`${BASE_URL}/api/foods`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Truffle Tagliatelle",
      price: 19.5,
      categoryId: mainCourse.id,
      isAvailable: true,
    }),
  });
  const createdFood = await createFoodRes.json();
  console.log(`   ✓ Created Food: ${createdFood.name} ($${createdFood.price}) [ID: ${createdFood.id}]`);

  // 4. Update Food item (PATCH /api/foods/:id)
  console.log("\n4. Testing PATCH /api/foods/:id (Update Food)...");
  const updateFoodRes = await fetch(`${BASE_URL}/api/foods/${createdFood.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      price: 21.0,
    }),
  });
  const updatedFood = await updateFoodRes.json();
  console.log(`   ✓ Updated Food Price: $${updatedFood.price}`);

  // 5. Check Table 1 status before order
  console.log("\n5. Checking Table 1 status...");
  const tablesRes = await fetch(`${BASE_URL}/api/tables`);
  const tables = await tablesRes.json();
  const table1 = tables.find((t) => t.tableNumber === 1);
  console.log(`   Table 1 initial status: ${table1.status}`);

  // 6. Create Order for Table 1 (POST /api/orders)
  console.log("\n6. Testing POST /api/orders (Create Order & Mark Table Occupied)...");
  const createOrderRes = await fetch(`${BASE_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      tableId: table1.id,
      guestName: "Alessandro Rossi",
      guestPhone: "+1 555-987-6543",
      items: [
        { foodId: updatedFood.id, quantity: 2, notes: "Extra parmesan please" },
      ],
    }),
  });
  const createdOrder = await createOrderRes.json();
  console.log(`   ✓ Order created: ID ${createdOrder.id}, Status: ${createdOrder.status}, Total: $${createdOrder.totalAmount}`);

  // Verify Table 1 is now marked "occupied"
  const table1AfterOrderRes = await fetch(`${BASE_URL}/api/tables/${table1.id}`);
  const table1AfterOrder = await table1AfterOrderRes.json();
  console.log(`   ✓ Table 1 status after order: ${table1AfterOrder.status} (Expected: occupied)`);
  if (table1AfterOrder.status !== "occupied") throw new Error("Table status should be occupied");

  // 7. Update Order items (PUT /api/orders/:id)
  console.log("\n7. Testing PUT /api/orders/:id (Modify Order Items)...");
  const updateOrderRes = await fetch(`${BASE_URL}/api/orders/${createdOrder.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: [
        { foodId: updatedFood.id, quantity: 3, notes: "Changed to 3 portions" },
      ],
    }),
  });
  const updatedOrder = await updateOrderRes.json();
  console.log(`   ✓ Order items updated. New Total: $${updatedOrder.totalAmount} (Expected: 3 * 21.0 = $63.0)`);
  if (updatedOrder.totalAmount !== 63.0) throw new Error("Total amount calculation mismatch");

  // 8. Close & Settle Bill (POST /api/orders/:id/close)
  console.log("\n8. Testing POST /api/orders/:id/close (Finalize Bill & Free Table)...");
  const closeRes = await fetch(`${BASE_URL}/api/orders/${createdOrder.id}/close`, {
    method: "POST",
  });
  const closeData = await closeRes.json();
  console.log(`   ✓ ${closeData.message}`);
  console.log(`   Order final status: ${closeData.order.status}`);

  // Verify Table 1 is now freed to "available"
  const table1AfterCloseRes = await fetch(`${BASE_URL}/api/tables/${table1.id}`);
  const table1AfterClose = await table1AfterCloseRes.json();
  console.log(`   ✓ Table 1 status after settlement: ${table1AfterClose.status} (Expected: available)`);
  if (table1AfterClose.status !== "available") throw new Error("Table status should be available");

  // 9. Soft-delete test for food with order history (DELETE /api/foods/:id)
  console.log("\n9. Testing DELETE /api/foods/:id on item with order history (Soft-Delete)...");
  const softDeleteRes = await fetch(`${BASE_URL}/api/foods/${updatedFood.id}`, {
    method: "DELETE",
  });
  const softDeleteData = await softDeleteRes.json();
  console.log(`   ✓ Soft delete result: ${softDeleteData.message}`);
  console.log(`   isAvailable set to: ${softDeleteData.food.isAvailable}`);

  // 10. GraphQL verification (POST /graphql)
  console.log("\n10. Testing GraphQL Endpoint (/graphql)...");
  const gqlQuery = `
    query TestDashboard {
      tables {
        tableNumber
        status
      }
      foods(isAvailable: true) {
        name
        price
      }
    }
  `;
  const gqlRes = await fetch(`${BASE_URL}/graphql`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: gqlQuery }),
  });
  const gqlData = await gqlRes.json();
  console.log(`   ✓ GraphQL Query executed successfully:`);
  console.log(`     - Tables returned: ${gqlData.data.tables.length}`);
  console.log(`     - Available Foods returned: ${gqlData.data.foods.length}`);

  console.log("\n🎉 ALL E2E TESTS PASSED SUCCESSFULLY! 🎉\n");
}

runTests().catch((err) => {
  console.error("❌ Test failed:", err);
  process.exit(1);
});
