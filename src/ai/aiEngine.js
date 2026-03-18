import { detectDeadStock } from "./deadStockAI";
import { reorderSuggestion } from "./reorderAI";
import { profitLeakage } from "./profitLeakageAI";
import { dealerAnalysis } from "./dealerAnalysisAI";
import { colorProductTrend } from "./colorProductTrendAI";
import { categoryDemandAI } from "./categoryDemandAI";
import { monthlyTargetAI } from "./monthlyTargetAI";
import { festivalDemandAI } from "./festivalDemandAI";
import { salesForecast } from "./salesForecastAI";

export function runAI({ bills, variants }) {
	const month = new Date().getMonth() + 1;

	return {
		deadStock: detectDeadStock(variants, bills, 90),
		reorder: reorderSuggestion(variants, bills),
		profitLeakage: profitLeakage(bills),
		dealerAnalysis: dealerAnalysis(variants, bills),
		trend30Days: colorProductTrend(bills, 30),
		categoryTrend: categoryDemandAI(bills),
		monthlyTarget: monthlyTargetAI(bills),
		festivalInsight: festivalDemandAI(month, bills),
		forecast30Days: salesForecast(bills, 30),
	};
}
