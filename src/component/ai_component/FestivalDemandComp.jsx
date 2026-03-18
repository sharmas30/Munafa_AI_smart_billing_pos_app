import React from "react";

const FestivalDemandComp = ({ ai }) => {
	const data = ai.festivalInsight || {};
	return (
		<section className="festival-container">
			<h2 className="festival-title">🎉 Festival Demand Intelligence</h2>

			{/* FESTIVAL HEADER */}
			<div className="festival-header-card">
				<h5>Upcoming Festivals</h5>
				<p>
					{data.festivals?.length
						? data.festivals.join(", ")
						: "No Major Festival"}
				</p>
			</div>

			<div className="festival-grid">
				{/* MARKET TREND */}
				{data.marketCategories?.length > 0 && (
					<div className="festival-card">
						<h5>🔥 Market Trending Categories</h5>
						<div className="festival-chip-container">
							{data.marketCategories.map((c, i) => (
								<span key={i} className="festival-chip trend">
									{c}
								</span>
							))}
						</div>
					</div>
				)}

				{/* COLORS */}
				{data.trendingColors?.length > 0 && (
					<div className="festival-card">
						<h5>🎨 Trending Colors</h5>
						<div className="festival-chip-container">
							{data.trendingColors.map((c, i) => (
								<span key={i} className="festival-chip color">
									{c}
								</span>
							))}
						</div>
					</div>
				)}

				{/* FABRICS */}
				{data.fabrics?.length > 0 && (
					<div className="festival-card">
						<h5>🧵 Popular Fabrics</h5>
						<div className="festival-chip-container">
							{data.fabrics.map((f, i) => (
								<span key={i} className="festival-chip fabric">
									{f}
								</span>
							))}
						</div>
					</div>
				)}

				{/* SHOP BEST SELLERS */}
				{data.yourShopTopCategories?.length > 0 && (
					<div className="festival-card">
						<h5>🏪 Your Shop Best Sellers</h5>
						<div className="festival-chip-container">
							{data.yourShopTopCategories.map((c, i) => (
								<span key={i} className="festival-chip shop">
									{c}
								</span>
							))}
						</div>
					</div>
				)}

				{/* DEMAND GAP */}
				{data.demandGap?.length > 0 && (
					<div className="festival-card warning">
						<h5>⚠️ Demand Opportunity</h5>
						<div className="festival-chip-container">
							{data.demandGap.map((d, i) => (
								<span key={i} className="festival-chip gap">
									{d}
								</span>
							))}
						</div>
					</div>
				)}

				{/* RETAIL STRATEGY */}
				{data.retailStrategy?.length > 0 && (
					<div className="festival-card strategy">
						<h5>📈 Retail Strategy</h5>

						<ul className="festival-strategy-list">
							{data.retailStrategy.map((r, i) => (
								<li key={i}>{r}</li>
							))}
						</ul>
					</div>
				)}
			</div>

			{/* AI INSIGHT */}
			{data.aiSuggestion && (
				<div className="festival-ai-box">
					🤖 <b>AI Insight</b>
					<p>{data.aiSuggestion}</p>
				</div>
			)}
		</section>
	);
};

export default FestivalDemandComp;
