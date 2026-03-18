import React, { useEffect, useRef, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import {
	getValueFromDatabase,
	pushValueToDatabase,
} from "../../../apiIntegration/databaseConnection";
import { saveToIndexedDB } from "../../../apiIntegration/indexedDb";
import { reduceStock } from "../../../apiIntegration/updateStock";
import "../../../css/BillingTemplate.css";

const BillingTemplate = ({
	billData,
	billSummary,
	closeModal,
	resetBilling,
}) => {
	const printRef = useRef();
	const [shopDetails, setShopDetails] = useState({});
	const shopSettings = JSON.parse(localStorage.getItem("shopSettings")) || {};
	const { uid, invoiceNumber } = shopSettings;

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
				setShopDetails(JSON.parse(local));
				return;
			}

			// 2️⃣ Firebase fallback
			if (!uid) return;

			console.log("Loading from Firebase...");
			const firebaseData = await getValueFromDatabase(
				`shopSettings/${uid}`,
			);

			if (firebaseData) {
				setShopDetails(firebaseData);
				localStorage.setItem(
					"shopSettings",
					JSON.stringify(firebaseData),
				);
			}
		} catch (err) {
			console.error("Load Error:", err);
		}
	};
	const { customerDetails, billType, paymentMethod, summary } = billSummary;
	// Handle print
	const handlePrint = () => {
		// Trigger print dialog
		window.print();

		// After print dialog closes
		window.onafterprint = async () => {
			try {
				const billingItems = await reduceStock(billData);

				const finalBillData = {
					customerDetails,
					billType,
					paymentMethod,
					...summary,
					billingItems,
					billDate: new Date().toLocaleString(),
				};

				const billId = await pushValueToDatabase(
					"bills",
					finalBillData,
				);
				finalBillData.id = billId;

				await saveToIndexedDB("bills", finalBillData);
				toast.success("Stock Updated & Bill Saved");

				const updatedCounter = ++shopSettings.invoiceNumber || 0;

				localStorage.setItem(
					"shopSettings",
					JSON.stringify({
						...shopSettings,
						invoiceNumber: updatedCounter,
					}),
				);
				resetBilling();
				closeModal();
			} catch (err) {
				console.error(err);
				toast.error("Billing Failed");
			}

			// Clean event
			window.onafterprint = null;
		};
	};

	return (
		<div className="billing-invoice-modal">
			<ToastContainer />
			<div className="billing-invoice-container">
				{/* HEADER */}
				<h1 className="shop-name">{shopDetails.shopName}</h1>
				<div className="tagline">
					All types Men Readymade, Innerwear's, and Ladies Garments
					available here.
				</div>

				<div className="billing-invoice-top">
					<div>
						<strong>Bill to customer</strong>{" "}
						<div>
							<strong>name: </strong>
							{billSummary.customerDetails?.name}
						</div>
						<div>
							<strong>phone: </strong>
							{billSummary.customerDetails?.mobile}
						</div>
						{billSummary.billType === "wholesale-billing" && (
							<p>
								<strong>address: </strong>
								{billSummary.customerDetails?.address}
							</p>
						)}
					</div>

					<div className="bill-info">
						<div>
							<strong>Date:</strong> {new Date().toLocaleString()}
						</div>
						<div>
							<strong>Address: </strong>
							{shopDetails.address}
						</div>
						<div>
							<strong>Phone: </strong>
							{shopDetails.phone}
						</div>
						<div>
							<strong>Bill No:</strong> {invoiceNumber || "Auto"}
						</div>
						<div>
							<strong>GST No.: </strong> {shopDetails.gstNumber}
						</div>
						<div>
							<strong>CIN No.: </strong> {shopDetails.cinNumber}
						</div>
						<div>
							<strong>FSSAI License No.: </strong>
							{shopDetails.fssai}
						</div>
					</div>
				</div>

				<hr />

				{/* TABLE */}
				<table className="billing-invoice-table">
					<thead>
						<tr>
							<th>Item No.</th>
							<th>Description</th>
							<th>Quantity</th>
							<th>size</th>
							<th>Unit Price</th>
							<th>Discount Price</th>
							<th>CGST</th>
							<th>SGST</th>
							<th>Line Total</th>
						</tr>
					</thead>

					<tbody>
						{billData?.map((item, index) => (
							<tr key={index}>
								<td>{String(index + 1).padStart(2, "0")}</td>
								<td>{item.productName}</td>
								<td>{item.purchaseQuantity}</td>
								<td>{item.size}</td>
								<td>{item.price}</td>
								<td>{item.discountedTaxableValue}</td>
								<td>
									<div className="d-flex justify-content-between">
										<div>{item.cgstAmount} </div>
										<div className="tax-rate text-danger">
											({item.cgstRate}%)
										</div>
									</div>
								</td>
								<td>
									<div className="d-flex justify-content-between">
										<div>{item.sgstAmount} </div>
										<div className="tax-rate text-danger">
											({item.sgstRate}%)
										</div>
									</div>
								</td>
								<td>{item.lineTotal.toFixed(1)}</td>
							</tr>
						))}
					</tbody>
				</table>

				{/* SUMMARY + TERMS */}
				<div className=" d-flex justify-content-end">
					<div className="summary-box my-3">
						<div className="summary-box-bill-row">
							<span>Subtotal</span>
							<span>
								₹{billSummary.summary.subtotal.toFixed(2)}
							</span>
						</div>
						<div className="summary-box-bill-row">
							<span>CGST</span>
							<span>
								₹{billSummary.summary.totalCGST.toFixed(2)}
							</span>
						</div>
						<div className="summary-box-bill-row">
							<span>SGST</span>
							<span>
								₹{billSummary.summary.totalSGST.toFixed(2)}
							</span>
						</div>
						<hr className="Dark" />
						<div className="summary-box-bill-row">
							<span>discount</span>
							<span>
								- ₹{summary.totalDiscountAmount.toFixed(2)}
							</span>
						</div>
						<div className="summary-box-bill-row summary-box-bill-total">
							<span>Total</span>
							<span>
								₹{billSummary.summary.grandTotal.toFixed(2)}
							</span>
						</div>
					</div>
				</div>
				<div>
					<span>{shopDetails.termsConditionMsg}</span>
				</div>

				<div className="d-flex justify-content-around billing-invoice-buttons">
					<div className="print-invoice-bill">
						<button className=" px-3 py-1" onClick={handlePrint}>
							Print Invoice
						</button>
					</div>

					<div className="cancle-invoice-bill ">
						<button
							className="text-danger px-3 py-1"
							onClick={closeModal}
						>
							Cancel
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BillingTemplate;
