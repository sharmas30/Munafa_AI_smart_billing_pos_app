import "./App.css";
import HomeScreen from "./screen/HomeScreen";
import { Route, Routes } from "react-router-dom";
import BillingScreen from "./screen/BillingScreen";
import AddProduct from "./screen/AddProduct";
import AddCategory from "./screen/AddCategory";
import Inventory from "./screen/Inventory";
import Sidebar from "./component/Sidebar";
import { useState } from "react";
import AiReportScreen from "./screen/AiReportScreen";
import InvoiceHistory from "./screen/InvoiceHistory";
import Expense from "./screen/Expense";
import ShopSettings from "./screen/ShopSettings";
import Register from "./screen/Register";
import Login from "./screen/Login";
import BillingTemplate from "./component/billing/billTemplate/BillingTemplate";

function App() {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	return (
		<div className="app-layout">
			<Sidebar
				isOpen={sidebarOpen}
				onClose={() => setSidebarOpen(false)}
			/>
			<div className="main-content">
				<Routes>
					<Route path="/home" element={<HomeScreen />} />
					<Route path="/add-product" element={<AddProduct />} />
					<Route path="/inventory" element={<Inventory />} />
					<Route path="/view-category" element={<AddCategory />} />
					<Route
						path="/billing/:billType"
						element={<BillingScreen />}
					/>
					<Route
						path="/invoice-history"
						element={<InvoiceHistory />}
					/>
					<Route path="/expenses" element={<Expense />} />
					<Route path="/ai-report" element={<AiReportScreen />} />
					<Route path="/settings" element={<ShopSettings />} />
					<Route path="/register" element={<Register />} />
					<Route path="/login" element={<Login />} />
					<Route
						path="/billing-template"
						element={<BillingTemplate />}
					/>
				</Routes>
				{/* <div>footer</div> */}
			</div>
		</div>
	);
}

export default App;
