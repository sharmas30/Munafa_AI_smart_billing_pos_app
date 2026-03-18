import React from "react";

const PaymentMethod = ({ paymentMethod, setPaymentMethod }) => {
	return (
		<div className="customer-card my-3">
			<h6 className="text-left apply-gst-title">Payment Method</h6>
			<div>
				<label className="payment-option">
					<input
						type="radio"
						name="payment"
						value="Cash"
						checked={paymentMethod === "Cash"}
						onChange={(e) => setPaymentMethod(e.target.value)}
					/>
					<span className="custom-radio"></span> Cash
				</label>
				<label className="payment-option">
					<input
						type="radio"
						name="payment"
						value="UPI"
						checked={paymentMethod === "UPI"}
						onChange={(e) => setPaymentMethod(e.target.value)}
					/>
					<span className="custom-radio"></span> UPI
				</label>
				<label className="payment-option">
					<input
						type="radio"
						name="payment"
						value="Card"
						checked={paymentMethod === "Card"}
						onChange={(e) => setPaymentMethod(e.target.value)}
					/>
					<span className="custom-radio"></span> Card
				</label>
				<label className="payment-option">
					<input
						type="radio"
						name="payment"
						value="Bank Transfer"
						checked={paymentMethod === "Bank Transfer"}
						onChange={(e) => setPaymentMethod(e.target.value)}
					/>
					<span className="custom-radio"></span> Bank Transfer
				</label>
			</div>
		</div>
	);
};

export default PaymentMethod;
