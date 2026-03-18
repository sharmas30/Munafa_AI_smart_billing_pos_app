export const categoryDemandAI = (bills) => {
	if (!bills || bills.length === 0) {
		return { growth: [] };
	}

	const dailyCategorySales = {};

	bills.forEach((bill) => {
		if (!bill.billDate) return;

		const date = new Date(bill.billDate);
		const day = date.toLocaleDateString("en-IN");

		if (!dailyCategorySales[day]) {
			dailyCategorySales[day] = {};
		}

		bill.billingItems.forEach((item) => {
			const category = item.categoryId;
			const qty = Number(item.purchaseQuantity || 1);

			if (!dailyCategorySales[day][category]) {
				dailyCategorySales[day][category] = 0;
			}

			dailyCategorySales[day][category] += qty;
		});
	});

	const sortedDays = Object.keys(dailyCategorySales).sort(
		(a, b) => new Date(a) - new Date(b),
	);

	const last30Days = sortedDays.slice(-30);

	const result = last30Days.map((day) => ({
		month: day,
		...dailyCategorySales[day],
	}));

	return { growth: result };
};
