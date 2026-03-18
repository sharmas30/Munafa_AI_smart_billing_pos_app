import React from "react";

const BillingItems = ({ billItems, decreaseQty, increaseQty }) => {
	return (
		<div className="customer-card mb-3 mt-5">
			<h5 className="card-title">Bill Items</h5>
			{billItems?.length === 0 && (
				<span>Search and add item to bill</span>
			)}

			{billItems?.map((item) => (
				<div key={item.variantKey} className="bill-item-row">
					<div className="text-left w-50">
						<span>{item.productName}</span>
						<div className="text-muted">
							{item.color} | {item.size}
						</div>
					</div>

					<div className="bill-item-actions w-25">
						<button onClick={() => decreaseQty(item.id)}>-</button>
						<span>{item.purchaseQuantity}</span>
						<button onClick={() => increaseQty(item.id)}>+</button>
					</div>

					<div className="w-25">
						₹{item.price * item.purchaseQuantity}
					</div>
				</div>
			))}
		</div>
	);
};

export default BillingItems;
