export function reorderSuggestion(variants, bills) {
	const sizeDemand = {};

	bills.forEach((bill) => {
		bill.billingItems?.forEach((item) => {
			if (!sizeDemand[item.size]) sizeDemand[item.size] = 0;
			sizeDemand[item.size] += item.quantity || 1;
		});
	});

	return Object.entries(sizeDemand).map(([size, qty]) => ({
		size,
		qty,
	}));
}
