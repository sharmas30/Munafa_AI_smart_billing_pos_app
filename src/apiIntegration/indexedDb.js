import { openDB } from "idb";

export const dbPromise = openDB("inventoryDB", 5, {
	upgrade(db) {
		if (!db.objectStoreNames.contains("variants")) {
			db.createObjectStore("variants", { keyPath: "id" });
		}
		if (!db.objectStoreNames.contains("products")) {
			db.createObjectStore("products", { keyPath: "id" });
		}
		if (!db.objectStoreNames.contains("barcodeIndex")) {
			db.createObjectStore("barcodeIndex", { keyPath: "barcode" });
		}
		if (!db.objectStoreNames.contains("bills")) {
			db.createObjectStore("bills", { keyPath: "id" });
		}
		if (!db.objectStoreNames.contains("expenses")) {
			db.createObjectStore("expenses", { keyPath: "id" });
		}
		if (!db.objectStoreNames.contains("parties")) {
			db.createObjectStore("parties", { keyPath: "id" });
		}
		if (!db.objectStoreNames.contains("shopSettings")) {
			db.createObjectStore("shopSettings", { keyPath: "id" });
		}
	},
});

// SAVE
export const saveToIndexedDB = async (store, data) => {
	const db = await dbPromise;
	console.log("IDB", db.objectStoreNames);
	if (!db.objectStoreNames.contains(store)) {
		console.error("Store not found:", store);
		return;
	}
	const tx = db.transaction(store, "readwrite");
	const storeObj = tx.objectStore(store);

	if (!data) return;
	if (Array.isArray(data)) {
		data.forEach((item) => storeObj.put(item));
	} else {
		storeObj.put(data);
	}
	await tx.done;
};

// GET ALL
export const getAllFromIndexedDB = async (store) => {
	const db = await dbPromise;
	return db.getAll(store);
};

export const getFromIndexedDB = async (store, key) => {
	const db = await dbPromise;
	return db.get(store, key);
};

// DELETE
export const deleteFromIndexedDB = async (store, key) => {
	const db = await dbPromise;
	return db.delete(store, key);
};
