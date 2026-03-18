import React, { useEffect, useState } from "react";
import "../css/AddExpense.css";
import {
	saveToIndexedDB,
	getAllFromIndexedDB,
} from "../apiIntegration/indexedDb";
import {
	pushValueToDatabase,
	updateValueToDatabase,
} from "../apiIntegration/databaseConnection";
import LoaderComponentForScreens from "../component/LoaderComponentForScreens";

const AddExpense = ({ setOpen, refreshExpenses, editData }) => {
	const [partyList, setPartyList] = useState([]);
	const [loading, setLoading] = useState(false);
	const shopSettings = JSON.parse(localStorage.getItem("shopSettings")) || {};
	const bankName = shopSettings.bankName || "";
	const today = new Date().toISOString().split("T")[0];

	/* LOAD PARTY LIST */
	useEffect(() => {
		const loadParties = async () => {
			const parties = (await getAllFromIndexedDB("parties")) || [];
			setPartyList(parties);
		};
		loadParties();
	}, []);

	/* SAVE EXPENSE */
	const handleSubmit = async (e) => {
		setLoading(true);
		e.preventDefault();
		const formData = new FormData(e.target);
		let expenseData = Object.fromEntries(formData.entries());

		// ✅ EDIT MODE
		if (editData) {
			const finalExpense = {
				...expenseData,
				id: editData?.expenseId,
				expenseId: editData?.expenseId,
			};
			console.log("Updating Firebase Expense:", finalExpense.expenseId);
			await updateValueToDatabase(
				`expenses/${finalExpense.expenseId}`,
				finalExpense,
			);
			// ✅ Save IndexedDB
			await saveToIndexedDB("expenses", finalExpense);
			setLoading(false);
		}
		// ✅ ADD MODE
		else {
			console.log("Creating Firebase Expense");
			const newId = await pushValueToDatabase("expenses", expenseData);
			expenseData.expenseId = newId;
			expenseData.id = newId;
			// ✅ Save IndexedDB
			await saveToIndexedDB("expenses", expenseData);
			setLoading(false);
		}
		// Save party locally
		if (
			expenseData.partyName &&
			!partyList.some((p) => p.name === expenseData.partyName)
		) {
			await saveToIndexedDB("parties", {
				id: expenseData.partyName,
				name: expenseData.partyName,
			});
		}
		refreshExpenses();
		setOpen(false);
		setLoading(false);
	};

	return (
		<div className="expense-form-page">
			<div className="expense-form-card">
				{loading && <LoaderComponentForScreens />}
				<div className="expense-form-header">
					<h2>
						💸{" "}
						{editData !== undefined
							? "Edit Expense"
							: "Add New Expense"}
					</h2>
					<p>Expenses of you'r business</p>
				</div>

				<form onSubmit={handleSubmit}>
					<div className="expense-form-grid">
						<div className="form-group">
							<label>Date *</label>
							<input
								type="date"
								name="date"
								defaultValue={editData?.date || today}
								required
							/>
						</div>

						<div className="form-group">
							<label>Expense Account *</label>
							<select
								name="expenseAccount"
								defaultValue={editData?.expenseAccount || ""}
								required
							>
								<option value="">Select Account</option>
								<option>Delivery charges</option>
								<option>Insurance charges</option>
								<option>Staff salary</option>
								<option>Fuel charges</option>
								<option>Electricity charges</option>
								<option>Other charges</option>
							</select>
						</div>

						<div className="form-group">
							<label>Paid Through *</label>
							<select
								name="paidThrough"
								defaultValue={editData?.paidThrough || ""}
								required
							>
								<option value="">Select Mode</option>
								<option>Cash</option>
								{bankName && <option>{bankName}</option>}
							</select>
						</div>

						<div className="form-group">
							<label>Party Name *</label>
							<input
								list="partyList"
								name="partyName"
								defaultValue={editData?.partyName || ""}
								placeholder="Type or select party"
								required
							/>
							<datalist id="partyList">
								{partyList.map((p, i) => (
									<option key={i} value={p.name} />
								))}
							</datalist>
						</div>

						<div className="form-group">
							<label>Amount *</label>
							<input
								type="number"
								name="amount"
								defaultValue={editData?.amount || ""}
								required
							/>
						</div>

						<div className="form-group full-width">
							<label>Notes</label>
							<input
								name="notes"
								defaultValue={editData?.notes || ""}
							/>
						</div>
					</div>

					<div className="expense-form-actions">
						<button type="submit" className="btn-primary">
							Save Expense
						</button>
						<button
							type="button"
							className="btn-secondary"
							onClick={() => setOpen(false)}
						>
							Cancel
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AddExpense;
