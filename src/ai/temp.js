import { detectDeadStock } from "./deadStockAI";
import { reorderSuggestion } from "./reorderAI";
import { salesForecast } from "./forecastAI";
import { profitLeakage } from "./profitLeakageAI";
import { dealerAnalysis } from "./dealerAnalysisAI";
import { colorProductTrend } from "./colorProductTrendAI";
import { seasonalDemandAI } from "./seasonalDemandAI";
import { monthlyTargetAI } from "./monthlyTargetAI";
import { festivalForecastAI } from "./festivalForecastAI";

export function runAI(billingData) {
	return {
		deadStock: detectDeadStock(billingData),
		reorder: reorderSuggestion(billingData),
		forecast: salesForecast(billingData),
		profitLeakage: profitLeakage(billingData),
		dealerAnalysis: dealerAnalysis(billingData),

		// New AI Features
		trend30Days: colorProductTrend(billingData, 30),
		trend60Days: colorProductTrend(billingData, 60),
		seasonalDemand: seasonalDemandAI(billingData),
		monthlyTarget: monthlyTargetAI(billingData),
		festivalForecast: festivalForecastAI(billingData),
	};
}
