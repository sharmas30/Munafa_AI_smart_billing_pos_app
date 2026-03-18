export function colorProductTrend(bills, days) {
	const cutoff = new Date();
	cutoff.setDate(cutoff.getDate() - days);

	const productMap = {};
	const colorMap = {};

	bills.forEach((bill) => {
		const date = new Date(bill.billDate);
		if (date < cutoff) return;

		bill.billingItems?.forEach((item) => {
			productMap[item.categoryId] =
				(productMap[item.categoryId] || 0) + (item.quantity || 1);

			colorMap[item.color] =
				(colorMap[item.color] || 0) + (item.quantity || 1);
		});
	});

	return {
		products: Object.entries(productMap).map(([product, qty]) => ({
			product,
			qty,
		})),
		colors: Object.entries(colorMap).map(([color, qty]) => ({
			color,
			qty,
		})),
	};
}
