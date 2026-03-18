import React, { useEffect, useState } from "react";
import "../css/InvoiceHistory.css";
import {
	deleteValueFromDatabase,
	getValueFromDatabase,
} from "../apiIntegration/databaseConnection";
import {
	deleteFromIndexedDB,
	getAllFromIndexedDB,
	saveToIndexedDB,
} from "../apiIntegration/indexedDb";
import LoaderComponentForScreens from "../component/LoaderComponentForScreens";
import BillingTemplateVertical from "../component/billing/billTemplate/BillingTemplateVertical";

const InvoiceHistory = () => {
	const [activeTab, setActiveTab] = useState("All");
	const [invoices, setInvoices] = useState([]);
	const [loading, setLoading] = useState(false);
	const [selectedBill, setSelectedBill] = useState(null);
	const [showTemplate, setShowTemplate] = useState(false);

	// Load Bills
	useEffect(() => {
		setLoading(true);
		const loadBills = async () => {
			let localBills = await getAllFromIndexedDB("bills");
			if (localBills && localBills.length > 0) {
				console.log("Loaded from IndexedDB");
				setInvoices(localBills.reverse());
				setLoading(false);
			} else {
				console.log("IndexedDB empty → Firebase fallback");
				const firebaseBills = await getValueFromDatabase("bills");
				const billsArray = firebaseBills
					? Object.entries(firebaseBills).map(([key, bill]) => ({
							...bill,
							id: bill.id || key, // ✅ ensure id
						}))
					: [];

				setInvoices(billsArray.reverse());
				// Save one by one
				for (const bill of billsArray) {
					await saveToIndexedDB("bills", bill);
				}
				setLoading(false);
			}
		};
		loadBills();
	}, []);

	// ✅ DELETE BILL FUNCTION
	const handleDeleteBill = async (billId) => {
		if (!window.confirm("Are you sure you want to delete this bill?"))
			return;

		try {
			// Delete from IndexedDB
			await deleteFromIndexedDB("bills", billId);
			// Update UI instantly
			setInvoices((prev) => prev.filter((bill) => bill.id !== billId));
			console.log("Bill deleted:", billId);

			// 🔥 OPTIONAL Firebase Delete (enable if needed)
			await deleteValueFromDatabase(`bills/${billId}`);
		} catch (err) {
			console.error("Delete failed", err);
		}
	};

	// Filter
	const filteredInvoices =
		activeTab === "All"
			? invoices
			: invoices.filter((inv) => inv.status === activeTab);

	const totalBills = invoices.length;
	const totalRevenue = invoices.reduce((a, b) => a + (b.grandTotal || 0), 0);
	const pendingBills = invoices.filter((i) => i.status === "Pending").length;

	return (
		<div className="invoice-container">
			<div className="invoice-header">
				<h2>Invoice History</h2>
				<p>View and manage past invoices</p>
			</div>
			{loading && <LoaderComponentForScreens />}

			{/* SUMMARY */}
			<div className="summary-grid">
				<div className="summary-card revenue">
					<h4>Total Revenue</h4>
					<span className="bold">
						₹{totalRevenue.toLocaleString()}
					</span>
				</div>
				<div className="summary-card total">
					<h4>Total Bills</h4>
					<span className="bold">{totalBills}</span>
				</div>
			</div>

			<div className="table-wrapper">
				<table className="invoice-table">
					<thead>
						<tr>
							<th>No.</th>
							<th>Bill ID</th>
							<th>Date</th>
							<th>Customer</th>
							<th>Bill Type</th>
							<th>Payment</th>
							<th>Total Amount</th>
							<th>Items</th>
							<th>Actions</th>
						</tr>
					</thead>

					<tbody>
						{filteredInvoices.map((inv, index) => (
							<React.Fragment key={inv.id || index}>
								{/* MAIN BILL ROW */}
								<tr className="bill-main-row">
									<td>{index + 1}</td>
									<td>{inv.id}</td>
									<td>{inv.billDate}</td>
									<td>
										{inv.billType === "wholesale-billing"
											? inv.customerDetails?.dealerName
											: inv.customerDetails?.name}
									</td>
									<td>{inv.billType}</td>
									<td>{inv.paymentMethod}</td>
									<td>
										₹
										{Number(
											inv.grandTotal || 0,
										).toLocaleString()}
									</td>
									<td>
										<button className="bill-history-details-btn">
											<span>Details</span>
										</button>
									</td>

									<td className="bill-actions d-block">
										<button
											className="icon-btn"
											onClick={() => {
												setSelectedBill(inv);
												setShowTemplate(true);
											}}
										>
											<i className="fa fa-eye"></i>
										</button>

										<button className="icon-btn px-2">
											<i className="fa fa-download"></i>
										</button>

										{/* ✅ DELETE BUTTON */}
										<button
											className="icon-btn delete-btn"
											onClick={() =>
												handleDeleteBill(inv.id)
											}
										>
											<i className="fa fa-trash"></i>
										</button>
									</td>
								</tr>
							</React.Fragment>
						))}
					</tbody>
				</table>
			</div>
			{showTemplate && selectedBill && (
				<BillingTemplateVertical
					billData={{
						...selectedBill,
						summary: {
							subtotal: selectedBill.subtotal,
							totalDiscountAmount:
								selectedBill.totalDiscountAmount,
							finalSubtotal: selectedBill.finalSubtotal,
							totalGST: selectedBill.totalGST,
							grandTotal: selectedBill.grandTotal,
							totalCGST: selectedBill.totalCGST,
							totalSGST: selectedBill.totalSGST,
							slab5: selectedBill.slab5,
							slab18: selectedBill.slab18,
						},
						billingItems: selectedBill.billingItems,
					}}
					closeModal={() => setShowTemplate(false)}
					resetBilling={() => {}} // ✅ no reset needed here
				/>
			)}
		</div>
	);
};

export default InvoiceHistory;
