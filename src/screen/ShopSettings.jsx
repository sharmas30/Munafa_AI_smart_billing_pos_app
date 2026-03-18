import React, { useState, useEffect } from "react";
import "../css/ShopSettings.css";
import { saveToIndexedDB } from "../apiIntegration/indexedDb";
import { toast, ToastContainer } from "react-toastify";
import {
	getValueFromDatabase,
	updateValueToDatabase,
} from "../apiIntegration/databaseConnection";

const ShopSettings = () => {
	const [form, setForm] = useState({});
	const uid = JSON.parse(localStorage.getItem("shopSettings"))?.uid;

	useEffect(() => {
		loadShopSettings();
	}, []);

	// ✅ Load: LocalStorage → Firebase fallback
	const loadShopSettings = async () => {
		try {
			// 1️⃣ LocalStorage
			const local = localStorage.getItem("shopSettings");
			if (local) {
				console.log("Loaded from LocalStorage");
				setForm(JSON.parse(local));
				return;
			}

			// 2️⃣ Firebase fallback
			if (!uid) return;

			console.log("Loading from Firebase...");
			const firebaseData = await getValueFromDatabase(
				`shopSettings/${uid}`,
			);

			if (firebaseData) {
				setForm(firebaseData);
				localStorage.setItem(
					"shopSettings",
					JSON.stringify(firebaseData),
				);
			}
		} catch (err) {
			console.error("Load Error:", err);
		}
	};

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;

		setForm((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
	};

	// ✅ Save ONLY Firebase + cache
	const handleSubmit = async () => {
		try {
			if (!uid) return alert("User not logged in");

			// ❌ Never save password
			const { password, ...safeData } = form;

			// Save Firebase
			await updateValueToDatabase(`shopSettings/${uid}`, safeData);

			// Update cache
			localStorage.setItem("shopSettings", JSON.stringify(safeData));
			await saveToIndexedDB("shopSettings", { ...safeData, id: 1 });
			toast.success("Settings Saved Successfully ✅");
		} catch (err) {
			console.error("Save Error:", err);
			toast.error("saving failed error ocured");
		}
	};

	return (
		<div className="settings-container">
			<div className="settings-header">
				<h2>🏪 Shop Manager</h2>
				<p>Manage your shop and billing settings</p>
			</div>

			{/* ================= SHOP INFO ================= */}
			<div className="section-card">
				<h3>Shop Information</h3>

				<div className="settings-grid">
					<div className="form-group">
						<label>Shop Name</label>
						<input
							name="shopName"
							value={form.shopName || ""}
							onChange={handleChange}
							disabled
						/>
					</div>

					<div className="form-group">
						<label>Email</label>
						<input
							name="email"
							value={form.email || ""}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>Phone</label>
						<input
							name="phone"
							value={form.phone || ""}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>Address</label>
						<input
							name="address"
							value={form.address || ""}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>Currency</label>
						<select
							name="currency"
							value={form.currency || "INR"}
							onChange={handleChange}
						>
							<option>INR</option>
							<option>USD</option>
							<option>EUR</option>
						</select>
					</div>
				</div>
			</div>

			{/* ================= BUSINESS LEGAL DETAILS ================= */}
			<div className="section-card">
				<h3>Legal & Business Details</h3>

				<div className="settings-grid">
					<div className="form-group">
						<label>GST Number</label>
						<input
							name="gstNumber"
							value={form.gstNumber || ""}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>CIN Number</label>
						<input
							name="cinNumber"
							value={form.cinNumber || ""}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>FSSAI License No</label>
						<input
							name="fssai"
							value={form.fssai || ""}
							onChange={handleChange}
						/>
					</div>
				</div>
			</div>

			{/* ================= BANK DETAILS ================= */}
			<div className="section-card">
				<h3>Bank Details</h3>

				<div className="settings-grid">
					<div className="form-group">
						<label>Bank Name</label>
						<input
							name="bankName"
							value={form.bankName || ""}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>Account Holder Name</label>
						<input
							name="accountHolderName"
							value={form.accountHolderName || ""}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>Account Number</label>
						<input
							name="accountNumber"
							value={form.accountNumber || ""}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>IFSC Code</label>
						<input
							name="ifsc"
							value={form.ifsc || ""}
							onChange={handleChange}
						/>
					</div>
				</div>
			</div>

			{/* ================= BILLING SETTINGS ================= */}
			<div className="section-card">
				<h3>Billing Settings</h3>

				<div className="settings-grid">
					<div className="form-group">
						<label>Invoice Start Number</label>
						<input
							type="text"
							name="invoiceNumber"
							value={form.invoiceNumber || 1000}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>Selected Bill Template</label>
						<select
							name="selectedBillTemplate"
							value={
								form.selectedBillTemplate || "template_modern_1"
							}
							onChange={handleChange}
						>
							<option value="template_modern_1">
								Modern POS
							</option>
							<option value="template_thermal">
								Thermal 80mm
							</option>
							<option value="template_gst">GST Invoice A4</option>
							<option value="template_luxury">
								Luxury Brand
							</option>
						</select>
					</div>

					<div className="form-group">
						<label>Terms and condition message</label>
						<textarea
							type="text-area"
							name="termsConditionMsg"
							placeholder="write terms and condition message which will print on bill"
							value={form.termsConditionMsg}
							onChange={handleChange}
						/>
					</div>
				</div>
			</div>

			<button className="save-btn" onClick={handleSubmit}>
				Save Changes
			</button>
		</div>
	);
};

export default ShopSettings;
