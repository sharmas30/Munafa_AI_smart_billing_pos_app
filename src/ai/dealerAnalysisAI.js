export function dealerAnalysis(variants, bills) {
	const dealerProfit = {};

	bills.forEach((bill) => {
		bill.billingItems?.forEach((item) => {
			const variant = Object.values(variants).find(
				(v) =>
					v.productName === item.productName &&
					v.color === item.color &&
					v.size === item.size,
			);

			if (!variant) return;

			const dealer = variant.supplier || "Unknown";
			const profit =
				(item.price - variant.costPrice) * (item.quantity || 1);

			if (!dealerProfit[dealer]) dealerProfit[dealer] = 0;
			dealerProfit[dealer] += profit;
		});
	});

	return Object.entries(dealerProfit)
		.map(([dealer, profit]) => ({ dealer, profit }))
		.sort((a, b) => b.profit - a.profit);
}
