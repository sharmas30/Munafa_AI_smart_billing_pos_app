import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "../css/Sidebar.css";

const Sidebar = () => {
	const [shopDetails, setShopDetails] = useState("");
	const local = localStorage.getItem("shopSettings");

	useEffect(() => {
		if (local) {
			console.log("Loaded from LocalStorage");
			setShopDetails(JSON.parse(local));
			return;
		}
	}, [local]);

	return (
		<div className="sidebar">
			<div className="sidebar-logo">
				<h2>Munafa</h2>
				<span>{shopDetails.shopName}</span>
			</div>

			<ul className="sidebar-menu">
				<li>
					<NavLink to="/home">
						<i className="fa-solid fa-gauge"></i>
						<span>Dashboard</span>
					</NavLink>
				</li>

				<li>
					<NavLink to="/inventory">
						<i className="fa-solid fa-boxes-stacked"></i>
						<span>Inventory</span>
					</NavLink>
				</li>

				<li>
					<NavLink to="/billing/retail-billing">
						<i className="fa-solid fa-cash-register"></i>
						<span>Retail Billing</span>
					</NavLink>
				</li>

				<li>
					<NavLink to="/billing/wholesale-billing">
						<i className="fa-solid fa-truck"></i>
						<span>Wholesale Billing</span>
					</NavLink>
				</li>

				<li>
					<NavLink to="/invoice-history">
						<i className="fa-solid fa-file-invoice"></i>
						<span>Invoice History</span>
					</NavLink>
				</li>

				<li>
					<NavLink to="/expenses">
						<i className="fas fa-hand-holding-usd"></i>
						<span>Expenses</span>
					</NavLink>
				</li>

				<li>
					<NavLink to="/ai-report">
						<i className="fa-solid fa-chart-line"></i>
						<span>Reports</span>
					</NavLink>
				</li>

				<li>
					<NavLink to="/settings">
						<i className="fa-solid fa-gear"></i>
						<span>Settings</span>
					</NavLink>
				</li>

				<li className="logout">
					<NavLink to="/login">
						<i className="fa-solid fa-right-from-bracket"></i>
						<span>Login</span>
					</NavLink>
				</li>
			</ul>
		</div>
	);
};

export default Sidebar;
