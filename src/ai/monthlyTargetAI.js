export function monthlyTargetAI(bills) {
	const now = new Date();

	const currentMonth = now.getMonth();
	const currentYear = now.getFullYear();

	let lastMonth = currentMonth - 1;
	let lastMonthYear = currentYear;

	if (lastMonth < 0) {
		lastMonth = 11;
		lastMonthYear = currentYear - 1;
	}

	let currentRevenue = 0;
	let lastRevenue = 0;

	bills.forEach((bill) => {
		if (!bill.billDate) return;

		const d = new Date(bill.billDate);

		if (isNaN(d)) return;

		const m = d.getMonth();
		const y = d.getFullYear();

		const amount = Number(bill.grandTotal) || 0;

		if (m === currentMonth && y === currentYear) {
			currentRevenue += amount;
		}

		if (m === lastMonth && y === lastMonthYear) {
			lastRevenue += amount;
		}
	});

	const suggestedTarget = lastRevenue ? Math.round(lastRevenue * 1.15) : 0;

	const progress =
		suggestedTarget > 0
			? Math.min(
					((currentRevenue / suggestedTarget) * 100).toFixed(1),
					100,
				)
			: 0;

	return {
		lastMonthRevenue: lastRevenue,
		currentMonthRevenue: currentRevenue,
		suggestedTarget,
		progress,
	};
}
