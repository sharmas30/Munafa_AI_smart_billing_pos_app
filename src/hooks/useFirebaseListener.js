// hooks/useFirebaseListener.js
import { useEffect, useState } from "react";
import { listenToFirebase } from "../apiIntegration/databaseConnection";
import { saveToIndexedDB } from "../apiIntegration/indexedDb";

export const useFirebaseListener = (path) => {
	const [data, setData] = useState([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		let firstLoad = true;

		const unsubscribe = listenToFirebase(path, async (snapshotData) => {
			let arr = snapshotData
				? Object.entries(snapshotData).map(([id, v]) => ({ id, ...v }))
				: [];

			setData(arr);
			setIsLoading(false);

			// ✅ Save only first time or meaningful updates
			if (firstLoad) {
				firstLoad = false;
				await saveToIndexedDB(path, arr);
			}
		});

		return () => unsubscribe();
	}, [path]);

	return { data, isLoading };
};
