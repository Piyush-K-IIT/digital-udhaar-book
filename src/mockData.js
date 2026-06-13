export const mockCustomers = [
  { _id: "1", name: "Rahul Sharma", phone: "9876543210", totalBalance: 1250 },
  { _id: "2", name: "Anjali Verma", phone: "8765432109", totalBalance: -450 },
  { _id: "3", name: "Amit Patel", phone: "7654321098", totalBalance: 0 }
];

export const mockTransactions = {
  "1": [
    { _id: "t1", customerId: "1", type: "CREDIT", amount: 1000, description: "Groceries & Rice", createdAt: "2026-06-01T10:00:00.000Z" },
    { _id: "t2", customerId: "1", type: "CREDIT", amount: 250, description: "Milk packet", createdAt: "2026-06-02T11:30:00.000Z" }
  ],
  "2": [
    { _id: "t3", customerId: "2", type: "PAYMENT", amount: 450, description: "GPay Advance settled", createdAt: "2026-05-30T14:20:00.000Z" }
  ],
  "3": []
};