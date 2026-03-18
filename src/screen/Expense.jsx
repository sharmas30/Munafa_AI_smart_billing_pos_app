import React, { useEffect, useState } from "react";
import "../css/Expense.css";
import { useNavigate } from "react-router-dom";
import {
	getAllFromIndexedDB,
	deleteFromIndexedDB,
	saveToIndexedDB,
} from "../apiIntegration/indexedDb";
import {
	deleteValueFromDatabase,
	getValueFromDatabase,
} from "../apiIntegration/databaseConnection";
import Modal from "../component/Modal";
import AddExpense from "./AddExpense";
import LoaderComponentForScreens from "../component/LoaderComponentForScreens";

const Expense = () => {
	const [expenses, setExpenses] = useState([]);
	const [search, setSearch] = useState("");
	const [open, setOpen] = useState(false);
	const [deleteModal, setDeleteModal] = useState(false);
	const [deleteId, setDeleteId] = useState(null);
	const [editData, setEditData] = useState(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		loadExpenses();
	}, []);

	// ✅ Load Expenses (IndexedDB first → Firebase fallback)
	const loadExpenses = async () => {
		setLoading(true);
		try {
			// 1️⃣ Try IndexedDB
			let localExpenses = await getAllFromIndexedDB("expenses");

			if (localExpenses && localExpenses.length > 0) {
				console.log("Loaded expenses from IndexedDB");
				setExpenses(localExpenses.reverse());
				setLoading(false);
				return;
			}

			// 2️⃣ Fallback Firebase
			console.log("IndexedDB empty → Loading expenses from Firebase");
			const firebaseData = await getValueFromDatabase("expenses");
			if (!firebaseData) {
				setExpenses([]);
				setLoading(false);
				return;
			}
			const firebaseExpenses = Object.values(firebaseData);
			setExpenses(firebaseExpenses);

			// // 3️⃣ Save Firebase data to IndexedDB cache
			for (let exp of firebaseExpenses) {
				await saveToIndexedDB("expenses", exp);
			}
			setLoading(false);
		} catch (err) {
			setLoading(false);
			console.error("Error loading expenses:", err);
		}
	};

	// ✅ Delete Expense (IndexedDB)
	const handleDelete = async () => {
		await deleteValueFromDatabase(`expenses/${deleteId}`);
		await deleteFromIndexedDB("expenses", deleteId);
		loadExpenses();
		setDeleteId(null);
		setDeleteModal(false);
	};

	// ✅ Edit Expense
	const handleEdit = (item) => {
		setEditData(item); // send full object
		setOpen(true);
	};

	const handleAdd = () => {
		setEditData(null);
		setOpen(true);
	};

	// 🔍 Search Filter
	const filteredExpenses =
		expenses &&
		expenses?.filter((item) => {
			const searchText = search.toLowerCase();
			return (
				item.date?.toLowerCase().includes(searchText) ||
				item.expenseAccount?.toLowerCase().includes(searchText) ||
				item.partyName?.toLowerCase().includes(searchText) ||
				item.notes?.toLowerCase().includes(searchText) ||
				item.amount?.toString().includes(searchText)
			);
		});

	return (
		<div className="expense-page">
			<div className="expense-header">
				<div>
					<h2>Expenses</h2>
				</div>

				<div className="expense-actions">
					<input
						type="text"
						placeholder="Search Expense..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
					/>

					<div className="btn-wrapper">
						<button className="add-btn" onClick={handleAdd}>
							➕ Add Expense
						</button>
					</div>
				</div>
			</div>

			{loading && <LoaderComponentForScreens />}

			<div className="expense-table-wrapper">
				<table className="expense-table">
					<thead>
						<tr>
							<th>Date</th>
							<th>Expense Account</th>
							<th>Party Name</th>
							<th>Note</th>
							<th>Amount</th>
							<th>Actions</th>
						</tr>
					</thead>

					<tbody>
						{filteredExpenses.length > 0 ? (
							filteredExpenses.map((item, index) => (
								<tr key={item.expenseId || index}>
									<td>{item.date}</td>
									<td>{item.expenseAccount}</td>
									<td>{item.partyName}</td>
									<td>{item.notes || "-"}</td>
									<td className="amount">₹ {item.amount}</td>

									<td>
										<button
											className="action-btn edit"
											onClick={() => handleEdit(item)}
										>
											✏️
										</button>

										<button
											className="action-btn delete"
											onClick={() => {
												setDeleteId(item.id);
												setDeleteModal(true);
											}}
										>
											🗑️
										</button>
									</td>
								</tr>
							))
						) : (
							<tr>
								<td colSpan="6" style={{ textAlign: "center" }}>
									No Expenses Found
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>

			<Modal isOpen={open} onClose={() => setOpen(false)} width="auto">
				<AddExpense
					setOpen={setOpen}
					refreshExpenses={loadExpenses}
					editData={editData}
				/>
			</Modal>

			<Modal
				isOpen={deleteModal}
				onClose={() => setDeleteModal(false)}
				title="Delete this expense?"
				width="400px"
			>
				<>
					<p>This action cannot be undone.</p>
					<div className="modal-actions">
						<button className="btn-danger" onClick={handleDelete}>
							Delete
						</button>
						<button
							className="btn-secondary"
							onClick={() => setDeleteModal(false)}
						>
							Cancel
						</button>
					</div>
				</>
			</Modal>
		</div>
	);
};

export default Expense;
