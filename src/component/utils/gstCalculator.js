// utils/gstCalculator.js
// Detect GST slab based on per unit price

export const getGstRateByPrice = (price) => {
	return Number(price) <= 2500 ? 5 : 18;
};

export const calculateBillItemsWithGST = (
	items = [],
	discountRate = 0,
	applyGST = true,
) => {
	let subtotal = 0;

	// STEP 1: Calculate subtotal (without GST)
	items.forEach((item) => {
		const price = Number(item.price);
		const qty = Number(item.purchaseQuantity);
		subtotal += price * qty;
	});

	// STEP 2: Calculate total discount
	const totalDiscountAmount = (subtotal * discountRate) / 100;

	let totalGST = 0;

	let slab5Taxable = 0;
	let slab5GST = 0;

	let slab18Taxable = 0;
	let slab18GST = 0;

	const billingItems = items.map((item) => {
		const price = Number(item.price);
		const qty = Number(item.purchaseQuantity);

		const originalLineValue = price * qty;

		const itemDiscount =
			subtotal > 0
				? (originalLineValue / subtotal) * totalDiscountAmount
				: 0;

		const discountedTaxableValue = originalLineValue - itemDiscount;

		const gstRate = applyGST ? getGstRateByPrice(price) : 0;

		const lineGST = applyGST ? (discountedTaxableValue * gstRate) / 100 : 0;

		const cgstRate = applyGST ? gstRate / 2 : 0;
		const sgstRate = applyGST ? gstRate / 2 : 0;

		const cgstAmount = applyGST ? lineGST / 2 : 0;
		const sgstAmount = applyGST ? lineGST / 2 : 0;

		if (applyGST) {
			totalGST += lineGST;

			if (gstRate === 5) {
				slab5Taxable += discountedTaxableValue;
				slab5GST += lineGST;
			} else if (gstRate === 18) {
				slab18Taxable += discountedTaxableValue;
				slab18GST += lineGST;
			}
		}

		return {
			...item,
			gstRate,
			cgstRate,
			sgstRate,

			originalLineValue,
			itemDiscount,
			discountedTaxableValue,

			lineGST,
			cgstAmount,
			sgstAmount,

			lineTotal: applyGST
				? discountedTaxableValue + lineGST
				: discountedTaxableValue,
		};
	});

	const finalSubtotal = subtotal - totalDiscountAmount;

	const grandTotal = applyGST ? finalSubtotal + totalGST : finalSubtotal;

	return {
		billingItems,
		summary: {
			subtotal,
			totalDiscountAmount,
			finalSubtotal,
			totalGST: applyGST ? totalGST : 0,
			grandTotal,

			totalCGST: applyGST ? totalGST / 2 : 0,
			totalSGST: applyGST ? totalGST / 2 : 0,

			slab5: applyGST
				? { taxable: slab5Taxable, gst: slab5GST }
				: { taxable: 0, gst: 0 },

			slab18: applyGST
				? { taxable: slab18Taxable, gst: slab18GST }
				: { taxable: 0, gst: 0 },
		},
	};
};
