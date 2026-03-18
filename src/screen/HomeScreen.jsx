import React from "react";
import StatsCard from "../component/StatsCard";
import SalesChartComponent from "../component/SalesChartComponent";
import "../css/Home.css";
import { stats } from "../constant/Stats";

const HomeScreen = () => {
	return (
		<div className="">
			<div className="my-4">
				<StatsCard stats={stats} />
			</div>
			<div className="chart-parent-component">
				<SalesChartComponent />
			</div>
			{/* <div className="my-5">
				<StatsCard stats={monthlyGrowthProfitData} />
			</div> */}
		</div>
	);
};

export default HomeScreen;
