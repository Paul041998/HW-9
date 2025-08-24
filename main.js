const orderCounts = orders.reduce((acc, orders) => {
  acc[orders.user] = (acc[orders.user] || 0) + 1;
  return acc;
});
console.log(orderCounts);

const totalSpent = orders.reduce((acc, order) => {
  const total = order.items.reduce((sum, item) => sum + item.price, 0);
  acc[order.user] = (acc[order.user] || 0) + total;
  return acc;
}, {});

console.log(totalSpent);

const itemNames = orders
  .map((order) => order.items.map((item) => item.name))
  .reduce((acc, names) => acc.concat(names), []);

const uniqueItems = [...new Set(itemNames)];

console.log(uniqueItems);

const topSpender = orders.reduce(
  (maxSpender, order) => {
    const total = order.items.reduce((sum, item) => sum + item.price, 0);
    const currentTotal = (maxSpender.totals[order.user] || 0) + total;
    maxSpender.totals[order.user] = currentTotal;

    if (currentTotal > maxSpender.maxAmount) {
      maxSpender.maxAmount = currentTotal;
      maxSpender.user = order.user;
    }
    return maxSpender;
  },
  { user: null, maxAmount: 0, totals: {} }
);

console.log(
  `Top spender is ${topSpender.user}. He spent: $${topSpender.maxAmount}`
);
