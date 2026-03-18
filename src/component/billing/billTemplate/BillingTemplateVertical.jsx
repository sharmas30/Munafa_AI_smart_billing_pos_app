import React, { useEffect } from "react";
import JsBarcode from "jsbarcode";
import "../../../css/BillingTemplateVertical.css";
import { toast } from "react-toastify";
import { reduceStock } from "../../../apiIntegration/updateStock";
import { pushValueToDatabase } from "../../../apiIntegration/databaseConnection";
import { saveToIndexedDB } from "../../../apiIntegration/indexedDb";

const BillingTemplateVertical = ({ billData, closeModal, resetBilling }) => {
	const { billingItems, summary, customerDetails, billType, paymentMethod } =
		billData;
	const shopSettings = JSON.parse(localStorage.getItem("shopSettings")) || {};
	const {
		uid,
		invoiceNumber,
		shopName,
		address,
		phone,
		gstNumber,
		cinNumber,
		fssai,
		termsConditionMsg,
	} = shopSettings;
	useEffect(() => {
		JsBarcode("#billBarcode", invoiceNumber, {
			format: "CODE128",
			width: 1,
			height: 50,
			displayValue: false,
		});
	}, [invoiceNumber]);

	const handlePrint = () => {
		let isHandled = false; // ✅ prevent double execution

		const afterPrintHandler = async () => {
			if (isHandled) return; // ✅ stop duplicate call
			isHandled = true;

			try {
				await reduceStock(billingItems);

				const finalBillData = {
					customerDetails,
					billType,
					paymentMethod,
					uid,
					invoiceNumber,
					shopName,
					billingItems,
					...summary,
					billDate: new Date().toLocaleString(),
				};

				const billId = await pushValueToDatabase(
					"bills",
					finalBillData,
				);

				finalBillData.id = billId;

				await saveToIndexedDB("bills", finalBillData);

				toast.success("Stock Updated & Bill Saved");

				// ✅ update invoice counter safely
				const updatedCounter = (shopSettings.invoiceNumber || 0) + 1;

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
			} finally {
				// ✅ remove listener after execution
				window.removeEventListener("afterprint", afterPrintHandler);
			}
		};

		// ✅ attach event once
		window.addEventListener("afterprint", afterPrintHandler);

		// ✅ open print dialog
		window.print();
	};

	return (
		<div className="bill-modal">
			<div className="bill-paper">
				{/* HEADER */}

				<div className="bill-header d-flex flex-column">
					<h4>{shopName}</h4>
					<span>shop address: {address}</span>
					<span>Store Contact No.: {phone}</span>
					<span>GSTIN: {gstNumber}</span>
					<span>CIN: {cinNumber}</span>
				</div>

				<div className="dash"></div>
				<h5 className="center">TAX INVOICE</h5>
				<div className="dash"></div>

				{/* BILL INFO (DATE FIXED INSIDE PAPER) */}
				<div className="bill-info-details d-flex flex-column">
					<span>
						<b>Invoice:</b> {invoiceNumber}
					</span>
					<span>
						<b>Date:</b> {new Date().toLocaleString()}
					</span>
				</div>
				<div className="dash"></div>

				{/* ITEM HEADER */}

				<div className="table-header pb-2">
					<span>Price</span>
					<span>Qty</span>
					<span>Discount</span>
					<span>Total</span>
				</div>
				<span className="bold">Item desc</span>
				<div className="dash"></div>

				{/* ----------------------------------------------------- */}

				{/* GST SLAB A */}
				{summary.slab5.taxable > 0 && (
					<>
						<div className="gst-slab">A) CGST@2.5% SGST@2.5%</div>
						<div className="dash"></div>
					</>
				)}
				{/* BILL ITEMS */}
				{billingItems
					.filter((item) => item.gstRate === 5 || item.gstRate === 0)
					.map((item, index) => (
						<div key={index} className="item-block">
							<div className="item-row">
								<span>₹{item.price}</span>
								<span>{item.purchaseQuantity}</span>
								<span>
									₹{item.itemDiscount?.toFixed(2) || 0}
								</span>
								<span>₹{item.lineTotal?.toFixed(2)}</span>
							</div>

							<div className="item-barcode pt-2">
								{item.barcode}
							</div>
							<div className="dash-light"></div>
						</div>
					))}
				{/* ----------------------------------------------------- */}

				{/* GST SLAB B */}

				{summary.slab18.taxable > 0 && (
					<>
						<div className="gst-slab pt-3">B) CGST@9% SGST@9%</div>

						{billingItems
							.filter((item) => item.gstRate === 18)
							.map((item, index) => (
								<div key={index} className="item-block">
									<div className="item-row">
										<span>₹{item.price}</span>
										<span>{item.purchaseQuantity}</span>
										<span>
											₹
											{item.itemDiscount?.toFixed(2) || 0}
										</span>
										<span>
											₹{item.lineTotal?.toFixed(2)}
										</span>
									</div>

									<div className="item-barcode">
										{item.barcode}
									</div>
								</div>
							))}
						<div className="dash"></div>
					</>
				)}

				{/* ----------------------------------------------------- */}

				{/* TAX DETAILS */}
				{summary.slab5.taxable > 0 || summary.slab18.taxable > 0 ? (
					<>
						<h5 className="center">Tax Details</h5>
						<div className="tax-table">
							<div className="tax-head">
								<span>GST</span>
								<span>Taxable</span>
								<span>CGST</span>
								<span>SGST</span>
								<span>Total</span>
							</div>

							{summary.slab5.taxable > 0 && (
								<div>
									<span>5%</span>
									<span>
										{summary.slab5.taxable.toFixed(2)}
									</span>
									<span>
										{(summary.slab5.gst / 2).toFixed(2)}
									</span>
									<span>
										{(summary.slab5.gst / 2).toFixed(2)}
									</span>
									<span>
										{(
											summary.slab5.taxable +
											summary.slab5.gst
										).toFixed(2)}
									</span>
								</div>
							)}
							{summary.slab18.taxable > 0 && (
								<div>
									<span>18%</span>
									<span>
										{summary.slab18.taxable.toFixed(2)}
									</span>
									<span>
										{(summary.slab18.gst / 2).toFixed(2)}
									</span>
									<span>
										{(summary.slab18.gst / 2).toFixed(2)}
									</span>
									<span>
										{(
											summary.slab18.taxable +
											summary.slab18.gst
										).toFixed(2)}
									</span>
								</div>
							)}
						</div>
						<div className="dash"></div>
					</>
				) : (
					""
				)}

				{/* TOTAL */}
				<div className="totals">
					<div>
						<span>Gross Total</span>
						<span>₹{summary.grandTotal.toFixed(2)}</span>
					</div>

					<div className="bold">
						<span>Total Invoice Amount</span>
						<span>₹{summary.grandTotal.toFixed(2)}</span>
					</div>
				</div>

				<div className="dash"></div>

				<div className="footer">
					<span>*All offers subject to T&C</span>
					<br></br>
					<span>{termsConditionMsg}</span>
				</div>

				<div className="barcode">
					<svg id="billBarcode"></svg>
					<div>{invoiceNumber}</div>
				</div>
				<div className="bill-controls py-3">
					<button
						className="btn btn-success bold"
						onClick={handlePrint}
					>
						Print
					</button>
					<button
						className="bold close-bill-btn"
						onClick={closeModal}
					>
						Close
					</button>
				</div>
			</div>
		</div>
	);
};

export default BillingTemplateVertical;
