// aiMessages.js

export function generateMessages(ai) {
	const messages = [];

	// ================= DEAD STOCK ALERT =================
	ai.deadStock.forEach((p) => {
		const variantText = p.variants
			.map((v) => `${v.color} ${v.size} (${v.days} din)`)
			.join(", ");

		messages.push(
			`⚠️ Dead Stock Alert: ${p.product} → ${variantText}. 👉 ${p.suggestedDiscount}% discount ya combo offer lagao.`,
		);
	});

	// ================= SALES FORECAST =================
	if (ai.forecast7Days) {
		messages.push(
			`🔮 Sales Andaza: Agle ${ai.forecast7Days.days} din mein approx ${ai.forecast7Days.comingDays} pcs bik sakte hain. Festival season demand badha sakta hai.`,
		);
	}

	if (ai.forecast30Days) {
		messages.push(
			`🔮 Sales Andaza: Agle ${ai.forecast30Days.days} din mein approx ${ai.forecast30Days.comingDays} pcs bik sakte hain. Festival season demand badha sakta hai.`,
		);
	}

	// ================= DEALER PROFIT ANALYSIS =================
	if (ai.dealerAnalysis && ai.dealerAnalysis.length > 0) {
		const best = ai.dealerAnalysis[0];
		messages.push(
			`🏆 Best Dealer: ${best.dealer}. Is dealer se aur stock lo, profit zyada mil raha hai.`,
		);
	}

	return messages;
}

// // ================= MONTHLY TARGET =================
// 	if (ai.monthlyTarget) {
// 		messages.push(
// 			`🎯 Monthly Target: Is mahine approx ₹${ai.monthlyTarget.suggestedTarget} sales ka target rakho (festival effect included).`,
// 		);
// 	}
// // ================= FESTIVAL STOCK SUGGESTION =================
// if (ai.festivalInsight?.festivals?.length) {
// 	messages.push(
// 		`🎉 Upcoming Festivals: ${ai.festivalInsight.festivals.join(", ")}`,
// 	);
// }

// if (ai.festivalInsight?.suggestions?.length) {
// 	ai.festivalInsight.suggestions.forEach((s) => {
// 		messages.push(`📦 Festival Stock Suggestion: ${s}`);
// 	});
// }

// // ================= FESTIVAL FORCAST STOCK SUGGESTION =================
// 	if (ai.festivalForcast) {
// 		messages.push(
// 			`🔮 Festival Demand Forecast: ${ai.festivalForcast.message}`,
// 		);
// 	}

// // ================= COLOR TREND =================
// if (ai.trend30Days?.colors?.length > 0) {
// 	const c = ai.trend30Days.colors[0];
// 	messages.push(
// 		`🎨 Demand Color: Pichhle 30 din me sabse zyada bikne wala color ${c.color}.`,
// 	);
// }

// // ================= PRODUCT TREND =================
// if (ai.trend30Days?.products?.length > 0) {
// 	const p = ai.trend30Days.products[0];
// 	messages.push(
// 		`👕 Hot Product: ${p.product} sabse zyada demand mein hai.`,
// 	);
// }

// ================= CATEGORY SEASON TREND =================
// if (ai.categoryTrend) {
// 	messages.push(
// 		`📊 Category Trend: Next 2 mahine Kurta demand ${ai.categoryTrend.kurta}% ↑ aur Jeans ${ai.categoryTrend.jeans}% ↓ ho sakta hai.`,
// 	);
// }

// ================= PROFIT LEAKAGE =================
// if (ai.profitLeakage && ai.profitLeakage.length > 0) {
// 	ai.profitLeakage.forEach((p) => {
// 		messages.push(
// 			`🚨 Profit Alert: ${p.product} ka margin sirf ${p.margin.toFixed(
// 				1,
// 			)}%. 👉 Price revise ya supplier change karo.`,
// 		);
// 	});
// }

// ================= SIZE-WISE REORDER =================
// if (ai.reorder && ai.reorder.length > 0) {
// 	const top = ai.reorder[0];
// 	messages.push(
// 		`📦 Next Order Suggestion: Is product mein ${top.size} size zyada chal raha hai. 👉 Agla order zyada rakho.`,
// 	);
// }
