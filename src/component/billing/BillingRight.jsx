import React, { useState } from "react";
import BillingItems from "./BillingItems";
import PaymentMethod from "./PaymentMethod";
import BillingTemplate from "./billTemplate/BillingTemplate";
import BillingTemplateVertical from "./billTemplate/BillingTemplateVertical";

const BillingRight = ({
	billType,
	billItems,
	paymentMethod,
	setPaymentMethod,
	increaseQty,
	decreaseQty,
	customerDetails,
	resetBilling,
	summary,
	setDiscountRate,
	applyGST,
	setApplyGST,
}) => {
	const [showTemplate, setShowTemplate] = useState(false);
	// const billSummary = { customerDetails, summary, billType, paymentMethod };
	const finalBillData = {
		customerDetails,
		billingItems: billItems,
		summary,
		billType,
		paymentMethod,
		invoiceNumber: "INV-" + Date.now(),
	};

	return (
		<>
			<div className="col-lg-4 col-12 retail-bill-summary">
				<BillingItems
					billItems={billItems}
					decreaseQty={decreaseQty}
					increaseQty={increaseQty}
				/>

				<div className="customer-card my-3">
					<h6 className="text-left apply-gst-title">
						Apply Discount
					</h6>
					<div className="form-group pt-2">
						<input
							type="number"
							onChange={(e) => setDiscountRate(e.target.value)}
							min={0}
							placeholder="Enter discount"
						/>
					</div>
				</div>

				<PaymentMethod
					paymentMethod={paymentMethod}
					setPaymentMethod={setPaymentMethod}
				/>

				<div className="apply-gst bg-white text-dark p-3">
					<label className="d-flex m-0">
						<input
							type="checkbox"
							className="apply-gst-check"
							checked={applyGST}
							onChange={(e) => setApplyGST(e.target.checked)}
						/>
						<span className="pl-3 h6 m-0">Apply GST</span>
					</label>
				</div>

				<div className="bill-total-card my-3">
					<div className="bill-row">
						<span>Subtotal</span>
						<span>₹{summary.subtotal.toFixed(2)}</span>
					</div>
					<div className="bill-row">
						<span>SGST</span>
						<span>₹{summary.totalSGST.toFixed(2)}</span>
					</div>
					<div className="bill-row">
						<span>CGST</span>
						<span>₹{summary.totalCGST.toFixed(2)}</span>
					</div>
					<hr />
					<div className="bill-row">
						<span>discount</span>
						<span>-₹{summary.totalDiscountAmount.toFixed(2)}</span>
					</div>
					<div className="bill-row bill-total">
						<span>Total</span>
						<span>₹{summary.grandTotal.toFixed(2)}</span>
					</div>
				</div>

				<button
					className="Buttonclass w-100"
					onClick={() => setShowTemplate(true)}
				>
					<span className="span18">🖨 Print Bill</span>
				</button>
			</div>

			{/* BILL TEMPLATE MODAL */}
			{showTemplate && (
				<BillingTemplateVertical
					billData={finalBillData}
					closeModal={() => setShowTemplate(false)}
					resetBilling={resetBilling}
				/>
			)}
		</>
	);
};

export default BillingRight;
