import React, { useEffect, useState } from "react";
import "../css/StatsCard.css";
import { listenToFirebase } from "../apiIntegration/databaseConnection";
import { getAllFromIndexedDB } from "../apiIntegration/indexedDb";

const StatsCard = () => {
	const [stats, setStats] = useState({
		totalRevenue: 0,
		todayRevenue: 0,
		totalItemsSold: 0,
		growthRate: 0,
	});

	const calculateStats = (bills = []) => {
		const today = new Date();
		const yesterday = new Date();
		yesterday.setDate(today.getDate() - 1);

		let todayRevenue = 0;
		let yesterdayRevenue = 0;
		let totalRevenue = 0;
		let totalItemsSold = 0;

		bills.forEach((bill) => {
			if (!bill) return;

			const total = Number(bill.grandTotal || 0);
			totalRevenue += total;

			// 🔥 Updated: Using billDate
			const billDate = bill.billDate ? new Date(bill.billDate) : null;

			if (billDate && !isNaN(billDate)) {
				if (billDate.toDateString() === today.toDateString()) {
					todayRevenue += total;
				}

				if (billDate.toDateString() === yesterday.toDateString()) {
					yesterdayRevenue += total;
				}
			}

			if (Array.isArray(bill.billingItems)) {
				bill.billingItems.forEach((item) => {
					totalItemsSold += Number(item.purchaseQuantity || 0);
				});
			}
		});

		let growthRate = 0;
		if (yesterdayRevenue > 0) {
			growthRate =
				((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100;
		}

		setStats({
			totalRevenue,
			todayRevenue,
			totalItemsSold,
			growthRate,
		});
	};

	const loadFromIndexedDB = async () => {
		const bills = await getAllFromIndexedDB("bills");
		if (bills?.length > 0) {
			calculateStats(bills);
		}
	};

	useEffect(() => {
		loadFromIndexedDB();

		const unsubscribe = listenToFirebase("bills", (data) => {
			if (!data) return;

			const bills = Object.values(data);
			calculateStats(bills);
		});

		return () => unsubscribe && unsubscribe();
	}, []);

	return (
		<div className="d-flex flex-wrap status-card-component">
			<div className="kpi-card green-bg">
				<div className="kpi-icon">💰</div>
				<div className="kpi-content">
					<h4>Today's Revenue</h4>
					<h2>₹{stats.todayRevenue.toFixed(2)}</h2>
					<p>Live today</p>
				</div>
			</div>

			<div className="kpi-card purple-bg">
				<div className="kpi-icon">📦</div>
				<div className="kpi-content">
					<h4>Total Items Sold</h4>
					<h2>{stats.totalItemsSold}</h2>
					<p>All bills combined</p>
				</div>
			</div>

			<div className="kpi-card red-bg">
				<div className="kpi-icon">📈</div>
				<div className="kpi-content">
					<h4>Growth Rate</h4>
					<h2>{stats.growthRate.toFixed(2)}%</h2>
					<p>Compared to yesterday</p>
				</div>
			</div>

			<div className="kpi-card blue-bg">
				<div className="kpi-icon">₹</div>
				<div className="kpi-content">
					<h4>Total Revenue</h4>
					<h2>₹{stats.totalRevenue.toFixed(2)}</h2>
					<p>All time sales</p>
				</div>
			</div>
		</div>
	);
};

export default StatsCard;
