export function festivalDemandAI(month, bills) {
	const FESTIVAL_AI = {
		1: {
			festivals: ["Makar Sankranti", "Republic Day"],
			categories: ["Ethnic Kurtas", "Nehru Jackets", "Casual Shirts"],
			trendingColors: ["White", "Saffron", "Sky Blue"],
			fabrics: ["Cotton", "Khadi"],
			retailStrategy: [
				"Republic Day Theme Display",
				"Tri-color outfit combinations",
				"Combo offers on kurtas",
			],
		},

		2: {
			festivals: ["Valentine's Season"],
			categories: [
				"Red Dresses",
				"Slim Fit Shirts",
				"Date Night Outfits",
			],
			trendingColors: ["Red", "Maroon", "Black"],
			fabrics: ["Satin", "Silk", "Premium Cotton"],
			retailStrategy: [
				"Couple outfit discounts",
				"Premium shirt display",
				"Gift packaging offers",
			],
		},

		3: {
			festivals: ["Holi"],
			categories: ["White T-Shirts", "Casual Shirts", "Cotton Kurtas"],
			trendingColors: ["White", "Yellow", "Pink"],
			fabrics: ["Cotton", "Linen"],
			retailStrategy: [
				"White outfit display",
				"Holi color theme section",
				"Buy 2 get 1 free casual wear",
			],
		},

		4: {
			festivals: ["Wedding Season"],
			categories: ["Sherwani", "Kurta Pajama", "Designer Saree"],
			trendingColors: ["Gold", "Maroon", "Royal Blue"],
			fabrics: ["Silk", "Jacquard"],
			retailStrategy: [
				"Wedding collection display",
				"Premium ethnic combos",
				"Bundle deals",
			],
		},

		5: {
			festivals: ["Summer Season"],
			categories: ["Cotton Shirts", "Linen Shirts", "Light T-shirts"],
			trendingColors: ["Pastel Blue", "Beige", "Mint Green"],
			fabrics: ["Cotton", "Linen"],
			retailStrategy: [
				"Summer cool collection",
				"Light color display",
				"Discount on cotton wear",
			],
		},

		6: {
			festivals: ["Eid"],
			categories: ["Pathani Suits", "Kurtas", "Embroidered Ethnic Wear"],
			trendingColors: ["White", "Green", "Black"],
			fabrics: ["Silk Blend", "Cotton"],
			retailStrategy: [
				"Eid ethnic display",
				"Premium kurta section",
				"Festive gift packaging",
			],
		},

		7: {
			festivals: ["Monsoon Fashion"],
			categories: ["Dark Shirts", "Quick Dry T-shirts"],
			trendingColors: ["Navy", "Dark Green"],
			fabrics: ["Poly Cotton"],
			retailStrategy: ["Monsoon wear display", "Rain-friendly clothing"],
		},

		8: {
			festivals: ["Raksha Bandhan", "Independence Day"],
			categories: ["Kurtas", "Ethnic Dresses", "Family Combo Sets"],
			trendingColors: ["Saffron", "White", "Green"],
			fabrics: ["Cotton", "Silk"],
			retailStrategy: [
				"Sibling combo offers",
				"Family festive outfits",
				"Ethnic display section",
			],
		},

		9: {
			festivals: ["Navratri"],
			categories: ["Garba Dresses", "Chaniya Choli", "Colorful Kurtas"],
			trendingColors: ["Red", "Yellow", "Pink"],
			fabrics: ["Cotton", "Mirror Work"],
			retailStrategy: [
				"Garba outfit display",
				"Traditional dress combos",
				"Festival music in store",
			],
		},

		10: {
			festivals: ["Diwali"],
			categories: [
				"Sherwani",
				"Kurta Pajama",
				"Designer Saree",
				"Party Wear Shirts",
			],
			trendingColors: ["Gold", "Maroon", "Royal Blue", "Black"],
			fabrics: ["Silk", "Velvet", "Jacquard"],
			retailStrategy: [
				"Premium festive collection",
				"Gift packaging",
				"Festive combo offers",
				"VIP customer discounts",
			],
		},

		11: {
			festivals: ["Wedding Season"],
			categories: ["Sherwani", "Designer Saree", "Party Wear"],
			trendingColors: ["Wine", "Gold", "Navy"],
			fabrics: ["Silk", "Velvet"],
			retailStrategy: [
				"Wedding theme display",
				"Luxury ethnic collection",
				"High margin premium wear",
			],
		},

		12: {
			festivals: ["Christmas", "New Year"],
			categories: ["Blazers", "Party Wear Shirts", "Winter Jackets"],
			trendingColors: ["Red", "Black", "White"],
			fabrics: ["Wool", "Velvet"],
			retailStrategy: [
				"Party outfit display",
				"Winter fashion corner",
				"New year sale offers",
			],
		},
	};

	const festivalData = FESTIVAL_AI[month] || {
		festivals: [],
		categories: [],
		trendingColors: [],
		fabrics: [],
		retailStrategy: [],
	};

	/* ================= SHOP CATEGORY DEMAND ================= */

	const categorySales = {};

	bills.forEach((bill) => {
		bill.billingItems?.forEach((item) => {
			const category = item.categoryName || item.productName;

			if (!categorySales[category]) categorySales[category] = 0;

			categorySales[category] += item.quantity || 1;
		});
	});

	const topShopCategories = Object.entries(categorySales)
		.sort((a, b) => b[1] - a[1])
		.slice(0, 5)
		.map((x) => x[0]);

	/* ================= GAP ANALYSIS ================= */

	const demandGap = festivalData.categories.filter(
		(cat) => !topShopCategories.includes(cat),
	);

	let aiSuggestion = "Your shop inventory aligns with festival demand.";

	if (demandGap.length > 0) {
		aiSuggestion =
			"High demand expected for: " +
			demandGap.join(", ") +
			". Consider increasing stock.";
	}

	return {
		festivals: festivalData.festivals,
		marketCategories: festivalData.categories,
		trendingColors: festivalData.trendingColors,
		fabrics: festivalData.fabrics,
		retailStrategy: festivalData.retailStrategy,
		yourShopTopCategories: topShopCategories,
		demandGap,
		aiSuggestion,
	};
}
