export function salesForecast(bills, days) {
	const dailyMap = {};

	bills.forEach((bill) => {
		const date = new Date(bill.billDate).toDateString();
		dailyMap[date] = (dailyMap[date] || 0) + (bill.grandTotal || 0);
	});

	const avg =
		Object.values(dailyMap).reduce((a, b) => a + b, 0) /
		Object.keys(dailyMap).length;

	return {
		predictedRevenue: Math.round(avg * days),
	};
}
