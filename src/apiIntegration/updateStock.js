import { dbPromise } from "./indexedDb";
import { updateValueToDatabase } from "./databaseConnection";

export const reduceStock = async (billItems = []) => {
	const db = await dbPromise;
	const updatedVariants = [];

	for (const item of billItems) {
		// 1️⃣ Get variant from IndexedDB
		const variant = await db.get("variants", item.id);

		if (!variant) continue;

		// 2️⃣ Calculate new stock
		const newStock = Math.max(
			0,
			Number(variant.stockQty) - Number(item.purchaseQuantity),
		);

		// 3️⃣ Create updated variant object
		const updatedVariant = {
			...variant,
			purchaseQuantity: item.purchaseQuantity,
			stockQty: newStock,
		};

		// 4️⃣ Update IndexedDB
		await db.put("variants", updatedVariant);

		// 5️⃣ Update Firebase
		await updateValueToDatabase(`variants/${item.id}`, {
			stockQty: newStock,
		});

		// 6️⃣ Push to return array
		updatedVariants.push(updatedVariant);
	}

	return updatedVariants; // ✅ RETURN UPDATED VARIANTS
};
