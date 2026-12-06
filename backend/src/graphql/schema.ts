export const typeDefs = `#graphql
  enum TableStatus {
    available
    occupied
    reserved
  }

  enum OrderStatus {
    open
    in_progress
    completed
    cancelled
  }

  type Category {
    id: ID!
    name: String!
    description: String
    foods: [Food!]
  }

  type Food {
    id: ID!
    categoryId: ID!
    category: Category!
    name: String!
    price: Float!
    isAvailable: Boolean!
  }

  type Table {
    id: ID!
    tableNumber: Int!
    capacity: Int!
    status: TableStatus!
    orders: [Order!]
  }

  type Guest {
    id: ID!
    name: String!
    phone: String
    orders: [Order!]
  }

  type OrderItem {
    id: ID!
    orderId: ID!
    foodId: ID!
    food: Food!
    quantity: Int!
    unitPrice: Float!
    notes: String
  }

  type Order {
    id: ID!
    tableId: ID!
    table: Table!
    guestId: ID
    guest: Guest
    status: OrderStatus!
    createdAt: String!
    totalAmount: Float!
    items: [OrderItem!]!
  }

  type DeleteFoodResult {
    message: String!
    softDeleted: Boolean!
    food: Food
  }

  input CreateFoodInput {
    name: String!
    price: Float!
    categoryId: ID!
    isAvailable: Boolean
  }

  input UpdateFoodInput {
    name: String
    price: Float
    categoryId: ID
    isAvailable: Boolean
  }

  input OrderItemInput {
    foodId: ID!
    quantity: Int!
    notes: String
  }

  input CreateOrderInput {
    tableId: ID!
    guestId: ID
    guestName: String
    guestPhone: String
    items: [OrderItemInput!]!
  }

  input UpdateOrderItemsInput {
    items: [OrderItemInput!]
    status: OrderStatus
  }

  type Query {
    foods(categoryId: ID, isAvailable: Boolean): [Food!]!
    food(id: ID!): Food
    categories: [Category!]!
    category(id: ID!): Category
    tables: [Table!]!
    table(id: ID!): Table
    orders(status: OrderStatus, tableId: ID): [Order!]!
    order(id: ID!): Order
  }

  type Mutation {
    createFood(input: CreateFoodInput!): Food!
    updateFood(id: ID!, input: UpdateFoodInput!): Food!
    deleteFood(id: ID!): DeleteFoodResult!
    createOrder(input: CreateOrderInput!): Order!
    updateOrder(id: ID!, input: UpdateOrderItemsInput!): Order!
    closeOrder(id: ID!): Order!
    createTable(tableNumber: Int!, capacity: Int!): Table!
    updateTableStatus(id: ID!, status: TableStatus!): Table!
    createCategory(name: String!, description: String): Category!
  }
`;
