import { useQuery } from "@tanstack/react-query";
import { getValueFromDatabase } from "../apiIntegration/databaseConnection";

// Universal Firebase Hook
export const useFirebaseQuery = (path, options = {}) => {
	return useQuery({
		queryKey: ["firebase", path],
		queryFn: async () => {
			const data = await getValueFromDatabase(path);

			// Convert Firebase object → array (optional)
			if (data && typeof data === "object") {
				return Object.entries(data).map(([id, val]) => ({
					id,
					...val,
				}));
			}
			return data || [];
		},
		staleTime: Infinity, // no auto refetch
		cacheTime: Infinity,
		refetchOnWindowFocus: false,
		refetchOnMount: false,
		...options,
	});
};
