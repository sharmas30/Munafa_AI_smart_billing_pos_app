import React, { useEffect, useState } from "react";
import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	BarChart,
	Bar,
	ResponsiveContainer,
} from "recharts";

import SalesChartCard from "./SalesChartCard";
import { listenToFirebase } from "../apiIntegration/databaseConnection";
import { getAllFromIndexedDB } from "../apiIntegration/indexedDb";

export default function SalesChartComponent() {
	const [weeklySalesData, setWeeklySalesData] = useState([]);
	const [inventoryCategoryData, setInventoryCategoryData] = useState([]);
	const [categoryMap, setCategoryMap] = useState({});
	const [uid, setUid] = useState(null);

	useEffect(() => {
		const shop = JSON.parse(localStorage.getItem("shopSettings"));
		if (shop?.uid) setUid(shop.uid);
	}, []);

	// ================= LOAD INDEXEDDB FIRST =================
	const loadFromIndexedDB = async () => {
		const bills = await getAllFromIndexedDB("bills");
		const variants = await getAllFromIndexedDB("variants");

		if (bills?.length) calculateWeeklySales(bills);
		if (variants?.length) calculateInventory(variants, categoryMap);
	};

	useEffect(() => {
		if (!uid) return;

		loadFromIndexedDB();

		// 🔥 BILLS LISTENER (Correct Path)
		const unsubBills = listenToFirebase("bills", (data) => {
			if (!data) return;
			const bills = Object.values(data);
			calculateWeeklySales(bills);
		});

		// 🔥 VARIANTS LISTENER
		const unsubVariants = listenToFirebase("variants", (data) => {
			if (!data) return;
			const variants = Object.values(data);
			calculateInventory(variants, categoryMap);
		});

		// 🔥 CATEGORIES LISTENER
		const unsubCategories = listenToFirebase("categories", (data) => {
			if (!data || Object.keys(data).length === 0) {
				console.log("Empty firebase data — skipping overwrite");
				return;
			}

			const map = {};
			Object.values(data).forEach((cat) => {
				map[cat.categoryId] = cat.categoryName;
			});

			setCategoryMap(map);
		});

		return () => {
			unsubBills && unsubBills();
			unsubVariants && unsubVariants();
			unsubCategories && unsubCategories();
		};
	}, [uid]);

	// ================= WEEKLY SALES (Updated Schema) =================
	const calculateWeeklySales = (bills) => {
		const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

		const today = new Date();
		const todayDay = today.getDay();

		const startOfWeek = new Date(today);
		startOfWeek.setDate(today.getDate() - todayDay);
		startOfWeek.setHours(0, 0, 0, 0);

		const weekly = days.map((d) => ({
			day: d,
			sales: 0,
			revenue: 0,
		}));

		bills.forEach((bill) => {
			if (!bill.billDate) return;

			const billDate = new Date(Date.parse(bill.billDate));
			if (isNaN(billDate)) return;

			// Normalize time to midnight
			billDate.setHours(0, 0, 0, 0);

			if (billDate < startOfWeek) return;

			const dayIndex = billDate.getDay();
			const revenue = Number(bill.grandTotal || 0);

			let itemsSold = 0;
			if (Array.isArray(bill.billingItems)) {
				bill.billingItems.forEach((item) => {
					itemsSold += Number(item.purchaseQuantity || 0);
				});
			}

			weekly[dayIndex].revenue += revenue;
			weekly[dayIndex].sales += itemsSold;
		});

		setWeeklySalesData(weekly.slice(0, todayDay + 1));
	};

	// ================= INVENTORY CATEGORY =================
	const calculateInventory = (variants, catMap) => {
		const map = {};
		console.log("calculateInventory called with:", variants.length);
		variants.forEach((v) => {
			const categoryId = v.categoryId || "UNKNOWN";
			const categoryName =
				catMap?.[categoryId] || v.categoryName || "Other";

			const stock = Number(v.stockQty || 0);

			if (!map[categoryName]) map[categoryName] = 0;
			map[categoryName] += stock;
		});

		const result = Object.keys(map).map((cat) => ({
			category: cat,
			stock: map[cat],
		}));

		setInventoryCategoryData(result);
	};

	return (
		<>
			<div className="chart-component">
				<SalesChartCard title="Weekly Sales & Revenue Trend">
					<ResponsiveContainer width="100%" height={300}>
						<LineChart data={weeklySalesData}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="day" />
							<YAxis yAxisId="left" />
							<YAxis yAxisId="right" orientation="right" />
							<Tooltip />
							<Legend />

							<Line
								yAxisId="left"
								type="monotone"
								dataKey="sales"
								name="Items Sold"
								stroke="#459bf7"
								strokeWidth={3}
								dot={{ r: 4 }}
							/>

							<Line
								yAxisId="right"
								type="monotone"
								dataKey="revenue"
								name="Revenue (₹)"
								stroke="#25ca61"
								strokeWidth={3}
								dot={{ r: 4 }}
							/>
						</LineChart>
					</ResponsiveContainer>
				</SalesChartCard>
			</div>

			<div className="chart-component">
				<SalesChartCard title="Inventory by Category">
					<ResponsiveContainer width="100%" height={300}>
						<BarChart data={inventoryCategoryData}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="category" />
							<YAxis />
							<Tooltip />
							<Legend />
							<Bar
								dataKey="stock"
								name="Stock Quantity"
								fill="#8e45e8"
								radius={[6, 6, 0, 0]}
							/>
						</BarChart>
					</ResponsiveContainer>
				</SalesChartCard>
			</div>
		</>
	);
}
