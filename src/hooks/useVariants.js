import { useEffect, useState } from "react";
import {
	getAllFromIndexedDB,
	saveToIndexedDB,
} from "../apiIntegration/indexedDb";
import { listenToFirebase } from "../apiIntegration/databaseConnection";

export const useVariants = (indexDBName) => {
	const [variants, setVariants] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		let unsubscribe = null;
		const loadData = async () => {
			// 1️⃣ Load from IndexedDB first
			const cached = (await getAllFromIndexedDB("variants")).reverse();

			if (cached && cached.length > 0) {
				console.log("Loaded from IndexedDB");
				setVariants(cached);
				setLoading(false);
			} else {
				console.log("No cache, loading from Firebase...");
				unsubscribe = listenToFirebase(
					"variants",
					async (snapshotData) => {
						const arr = snapshotData
							? Object.entries(snapshotData).map(([id, v]) => ({
									id,
									...v,
								}))
							: [];

						console.log("Synced from Firebase");

						setVariants(arr);
						await saveToIndexedDB("variants", arr); // update cache
						setLoading(false);
					},
				);
			}
			// 2️⃣ Always sync Firebase in background
		};
		loadData();
		return () => unsubscribe && unsubscribe();
	}, []);

	return { variants, loading };
};
