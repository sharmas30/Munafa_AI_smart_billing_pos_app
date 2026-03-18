export function dealerProfitAI(salesData) {
	const dealerStats = {};

	salesData.forEach((s) => {
		const profit = (s.price - s.costPrice) * s.purchaseQuantity;
		if (!dealerStats[s.dealerName])
			dealerStats[s.dealerName] = { profit: 0, qty: 0 };
		dealerStats[s.dealerName].profit += profit;
		dealerStats[s.dealerName].qty += s.purchaseQuantity;
	});

	return Object.entries(dealerStats)
		.map(([dealer, data]) => ({
			dealer,
			avgProfit: data.profit / data.qty,
		}))
		.sort((a, b) => b.avgProfit - a.avgProfit);
}
