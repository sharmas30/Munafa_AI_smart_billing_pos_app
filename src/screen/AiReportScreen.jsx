import React, { useEffect, useMemo, useState } from "react";
import { runAI } from "../ai/aiEngine";

import {
	ResponsiveContainer,
	BarChart,
	Bar,
	XAxis,
	YAxis,
	Tooltip,
	LineChart,
	Line,
	CartesianGrid,
	Cell,
	Legend,
} from "recharts";

import "../css/AiReportScreen.css";
import { useVariants } from "../hooks/useVariants";
import { getValueFromDatabase } from "../apiIntegration/databaseConnection";
import { CATEGORY_COLORS } from "../constant/colorMap";
import FestivalDemandComp from "../component/ai_component/FestivalDemandComp";
import LoaderComponentForAIReport from "../component/LoaderComponentForAIReport";

const AiReportScreen = () => {
	const [billingData, setBillingData] = useState([]);
	const [loadingBills, setLoadingBills] = useState(true);
	const { variants: variantsData, loading: loadingVariants } = useVariants();
	function getDeadStockLabel(item) {
		if (item.status === "never_sold") return "Never Sold";

		if (item.status === "dead_stock")
			return `Not sold for ${item.days} days`;

		if (item.status === "low_rotation") return "Low Rotation";

		return "";
	}
	/* ================= FETCH FIREBASE BILLS ================= */
	useEffect(() => {
		const fetchBills = async () => {
			try {
				const firebaseBills = await getValueFromDatabase("bills");

				if (!firebaseBills) {
					setBillingData([]);
				} else {
					const formatted = Object.entries(firebaseBills).map(
						([key, bill]) => ({
							...bill,
							id: bill.id || key,
						}),
					);

					setBillingData(formatted);
				}
			} catch (error) {
				console.error("Error fetching bills:", error);
				setBillingData([]);
			} finally {
				setLoadingBills(false);
			}
		};

		fetchBills();
	}, []);

	/* ================= RUN AI ONLY WHEN DATA READY ================= */
	const ai = useMemo(() => {
		if (loadingBills || loadingVariants || !variantsData) {
			return null;
		}

		return runAI({
			bills: billingData || [],
			variants: variantsData || [],
		});
	}, [billingData, variantsData, loadingBills, loadingVariants]);

	if (loadingBills || loadingVariants || !ai) {
		return <LoaderComponentForAIReport />;
	}

	return (
		<div className="ai-container container m-0">
			<h2 className="ai-title">🤖 Smart Retail AI Dashboard</h2>
			{/* ================= CATEGORY DEMAND ================= */}
			<section className="ai-section">
				<h3>📈 Category Growth Trend (Last 30 Days)</h3>
				{ai.categoryTrend.growth.length === 0 ? (
					<p>No growth data available</p>
				) : (
					<div style={{ width: "100%", overflowX: "hidden" }}>
						<ResponsiveContainer width="100%" height={350}>
							<LineChart
								data={ai.categoryTrend.growth}
								margin={{
									top: 10,
									right: 20,
									left: 10,
									bottom: 20,
								}}
							>
								<CartesianGrid strokeDasharray="3 3" />

								<XAxis
									dataKey="month"
									interval={0}
									angle={-65}
									textAnchor="end"
									height={55}
									tickMargin={10}
								/>

								<YAxis
									allowDecimals={false}
									label={{
										value: "Pieces Sold",
										angle: -90,
										position: "insideLeft",
									}}
								/>

								<Tooltip />
								<Legend />

								{Array.from(
									new Set(
										ai.categoryTrend.growth.flatMap(
											(item) =>
												Object.keys(item).filter(
													(k) => k !== "month",
												),
										),
									),
								).map((key, index) => (
									<Line
										key={key}
										type="monotone"
										dataKey={key}
										stroke={CATEGORY_COLORS[key]}
										strokeWidth={3}
										dot={{ r: 4 }}
										strokeDasharray={
											index % 2 === 0 ? "1" : "4 4"
										}
									/>
								))}
							</LineChart>
						</ResponsiveContainer>
					</div>
				)}
			</section>

			{/* ================= PRODUCT TREND ================= */}
			<section className="ai-section">
				<h3>📈 Top Products (Last 30 Days)</h3>

				<ResponsiveContainer width="100%" height={300}>
					<BarChart data={ai.trend30Days.products}>
						<XAxis dataKey="product" />
						<YAxis />
						<Tooltip />
						<Bar dataKey="qty" fill="#4f46e5" />
					</BarChart>
				</ResponsiveContainer>
			</section>
			{/* ================= COLOR TREND ================= */}
			<section className="ai-section">
				<h3>🎨 Color Trend (Last 30 Days)</h3>

				<ResponsiveContainer width="100%" height={300}>
					<BarChart data={ai.trend30Days.colors}>
						<XAxis dataKey="color" />
						<YAxis />
						<Tooltip />
						<Bar dataKey="qty">
							{ai.trend30Days.colors.map((c, index) => (
								<Cell
									key={index}
									fill={c.color?.toLowerCase() || "#8884d8"}
								/>
							))}
						</Bar>
					</BarChart>
				</ResponsiveContainer>
			</section>
			{/* ================= SIZE DEMAND ================= */}
			<section className="ai-section">
				<h3>📏 Size Demand</h3>

				<ResponsiveContainer width="100%" height={300}>
					<BarChart data={ai.reorder}>
						<XAxis dataKey="size" />
						<YAxis />
						<Tooltip />
						<Bar dataKey="qty" fill="#82dbdb" />
					</BarChart>
				</ResponsiveContainer>
			</section>
			{/* ================= DEALER RANKING ================= */}
			<section className="ai-section">
				<h3>🚚 Supplier Profit Ranking</h3>

				<div className="d-flex flex-wrap">
					{ai.dealerAnalysis.map((d, i) => (
						<div key={i} className="dealer-card d-flex m-2">
							<div>{d.dealer}</div>
							<div>
								<label>Business: </label> ₹
								{d.profit.toLocaleString()}
							</div>
						</div>
					))}
				</div>
			</section>
			{/* ================= PROFIT LEAKAGE ================= */}
			<section className="ai-section">
				<h3>💰 Profit Leakage Analysis</h3>

				<div className="metric-grid">
					<div className="metric-card">
						<p>Total Revenue</p>
						<h2>
							₹ {ai.profitLeakage.totalRevenue.toLocaleString()}
						</h2>
					</div>

					<div className="metric-card total-discount-given">
						<p>Total Discount Given</p>
						<h2>
							₹ {ai.profitLeakage.totalDiscount.toLocaleString()}
						</h2>
					</div>

					<div className="metric-card highlight">
						<p>Leakage %</p>
						<h2>{ai.profitLeakage.leakagePercent}%</h2>
					</div>
				</div>
			</section>
			{/* ================= MONTHLY TARGET ================= */}
			<section className="ai-section">
				<h3>🎯 Monthly Sales Target</h3>

				<div className="target-card">
					<p>Suggested Target</p>
					<h2>
						₹ {ai.monthlyTarget.suggestedTarget.toLocaleString()}
					</h2>

					<div className="progress-bar">
						<div
							className="progress-fill"
							style={{
								width: `${ai.monthlyTarget.progress}%`,
							}}
						>
							{ai.monthlyTarget.progress}%
						</div>
					</div>
				</div>
			</section>
			{/* ================= FORECAST ================= */}
			<section className="ai-section">
				<h3>📊 30 Days Revenue Forecast</h3>

				<div className="forecast-card">
					<h2>
						₹ {ai.forecast30Days.predictedRevenue.toLocaleString()}
					</h2>
					<p>AI Predicted Revenue Next 30 Days</p>
				</div>
			</section>
			{/* ================= FESTIVAL ================= */}
			<FestivalDemandComp ai={ai} />
			{/* ================= DEAD STOCK ================= */}
			<section className="ai-section">
				<h3>🔴 Dead Stock (60+ Days)</h3>

				{ai.deadStock.length === 0 ? (
					<p>No dead stock detected</p>
				) : (
					<div className="deadstock-category-grid">
						{ai.deadStock.map((category, index) => (
							<div
								key={index}
								className="deadstock-category-card"
							>
								<h4>{category.product}</h4>

								<ul className="deadstock-list">
									{category.items.map((item, i) => (
										<li key={i}>
											<span>
												{item.color} | {item.size}
											</span>

											<span
												className={`status ${item.status}`}
											>
												{getDeadStockLabel(item)}
											</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				)}
			</section>
		</div>
	);
};

export default AiReportScreen;
