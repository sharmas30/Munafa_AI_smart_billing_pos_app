// deadStockAI.js

export function detectDeadStock(variants, bills, daysLimit = 60) {
	const cutoff = new Date();
	cutoff.setDate(cutoff.getDate() - daysLimit);
	const salesMap = {};

	/* ================= BUILD SALES MAP ================= */

	bills.forEach((bill) => {
		const date = new Date(bill.billDate);

		bill.billingItems?.forEach((item) => {
			const key = `${item.productName}|${item.color}|${item.size}`;

			if (!salesMap[key]) {
				salesMap[key] = {
					count: 0,
					lastSold: null,
				};
			}

			salesMap[key].count += item.quantity || 1;

			if (!salesMap[key].lastSold || date > salesMap[key].lastSold) {
				salesMap[key].lastSold = date;
			}
		});
	});

	/* ================= FIND DEAD STOCK ================= */

	const deadStock = {};

	Object.values(variants)
		.filter((v) => Number(v.stockQty) > 0)
		.forEach((v) => {
			const key = `${v.productName}|${v.color}|${v.size}`;
			const sale = salesMap[key];

			let status = null;
			let days = null;

			/* ---------- NEVER SOLD ---------- */

			if (!sale) {
				status = "never_sold";
			} else {

			/* ---------- SOLD BUT OLD ---------- */
				days = Math.floor(
					(new Date() - sale.lastSold) / (1000 * 60 * 60 * 24),
				);

				if (days >= daysLimit) {
					status = "dead_stock";
				} else if (sale.count <= 2) {
					status = "low_rotation";
				}
			}

			/* ---------- IGNORE FAST MOVING ---------- */

			if (!status) return;

			const product = v.productName;

			if (!deadStock[product]) {
				deadStock[product] = {
					product,
					items: [],
				};
			}

			deadStock[product].items.push({
				color: v.color,
				size: v.size,
				status,
				days,
			});
		});

	return Object.values(deadStock);
}

// export function detectDeadStock(billingData, days = 30) {
// 	const cutoff = new Date();
// 	cutoff.setDate(cutoff.getDate() - days);

// 	const lastSold = {};

// 	billingData.forEach((bill) => {
// 		const date = new Date(bill.date || bill.billingDate);

// 		bill.billItems.forEach((item) => {
// 			const key = `${item.productName}-${item.color}-${item.size}`;

// 			if (!lastSold[key] || date > lastSold[key].date) {
// 				lastSold[key] = {
// 					product: item.productName,
// 					color: item.color,
// 					size: item.size,
// 					date,
// 				};
// 			}
// 		});
// 	});

// 	// group by product
// 	const grouped = {};

// 	Object.values(lastSold)
// 		.filter((v) => v.date < cutoff)
// 		.forEach((v) => {
// 			if (!grouped[v.product]) {
// 				grouped[v.product] = {
// 					product: v.product,
// 					variants: [],
// 				};
// 			}

// 			grouped[v.product].variants.push({
// 				color: v.color,
// 				size: v.size,
// 				days: Math.floor((new Date() - v.date) / (1000 * 60 * 60 * 24)),
// 			});
// 		});

// 	return Object.values(grouped).map((p) => ({
// 		product: p.product,
// 		variants: p.variants,
// 		suggestedDiscount: 20,
// 	}));
// }
