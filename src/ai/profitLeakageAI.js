export function profitLeakage(bills) {
	let totalRevenue = 0;
	let totalDiscount = 0;

	bills.forEach((bill) => {
		totalRevenue += bill.grandTotal || 0;
		totalDiscount += bill.totalDiscountAmount || 0;
	});

	return {
		totalRevenue,
		totalDiscount,
		leakagePercent:
			totalRevenue > 0
				? ((totalDiscount / totalRevenue) * 100).toFixed(2)
				: 0,
	};
}
