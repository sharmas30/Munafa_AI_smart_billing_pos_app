const WholesaleBillForm = ({ setCustomerDetails }) => {
	const local = JSON.parse(localStorage.getItem("shopSettings")) || {};
	const updateField = (path, value) => {
		setCustomerDetails((prev) => ({
			...prev,
			[path]: value,
		}));
	};

	const updateBank = (field, value) => {
		setCustomerDetails((prev) => ({
			...prev,
			bankDetails: {
				...prev.bankDetails,
				[field]: value,
			},
		}));
	};

	return (
		<>
			<div className="customer-card my-3">
				<h3 className="card-title">Bill Information</h3>

				<div className="form-grid">
					<div className="form-group">
						<label>Bill No.</label>
						<input
							name="billNo"
							type="text"
							value={`WHL-${local?.invoiceNumber}`}
							placeholder="bill number"
							disabled
						/>
					</div>

					<div className="form-group">
						<label>Bill Date</label>
						<input type="date" value="2026-07-07" disabled />
					</div>

					<div className="form-group">
						<label>Due Date</label>
						<input
							type="date"
							onChange={(e) =>
								updateField("dueDate", e.target.value)
							}
						/>
					</div>
				</div>
			</div>

			<div className="customer-card my-3">
				<h3 className="card-title">Dealer Details</h3>

				<div className="form-grid">
					<div className="form-group">
						<label>Dealer Name</label>
						<input
							placeholder="Dealer Name"
							onChange={(e) =>
								updateField("dealerName", e.target.value)
							}
						/>
					</div>

					<div className="form-group">
						<label>Mobile Number</label>
						<input
							placeholder="Mobile Number"
							onChange={(e) =>
								updateField("mobile", e.target.value)
							}
						/>
					</div>

					<div className="form-group full-width">
						<label>Address</label>
						<textarea
							rows="3"
							placeholder="Address"
							onChange={(e) =>
								updateField("address", e.target.value)
							}
						/>
					</div>
				</div>
			</div>

			<div className="customer-card my-3">
				<h3 className="card-title">Bank Details</h3>

				<div className="form-grid">
					<div className="form-group">
						<label>Account Name</label>
						<input
							placeholder="Account Name"
							onChange={(e) =>
								updateBank("accountName", e.target.value)
							}
						/>
					</div>

					<div className="form-group">
						<label>Account Number</label>
						<input
							placeholder="Account Number"
							onChange={(e) =>
								updateBank("accountNumber", e.target.value)
							}
						/>
					</div>

					<div className="form-group">
						<label>IFSC Code</label>
						<input
							placeholder="IFSC Code"
							onChange={(e) => updateBank("ifsc", e.target.value)}
						/>
					</div>
				</div>
			</div>
		</>
	);
};

export default WholesaleBillForm;
