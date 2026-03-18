const RetailBillForm = ({ customerDetails, setCustomerDetails }) => {
	const local = JSON.parse(localStorage.getItem("shopSettings")) || {};
	const handleChange = (e) => {
		const { name, value } = e.target;

		setCustomerDetails((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	return (
		<div className="customer-card my-3">
			<h3 className="card-title">Customer Details</h3>

			<div className="form-grid">
				<div className="form-group">
					<label>Customer Name</label>
					<input
						name="name"
						value={customerDetails?.name}
						onChange={handleChange}
						placeholder="Enter customer name"
					/>
				</div>

				<div className="form-group">
					<label>Mobile Number</label>
					<input
						name="mobile"
						type="number"
						value={customerDetails?.mobile}
						onChange={handleChange}
						placeholder="10-digit mobile number"
					/>
				</div>

				<div className="form-group">
					<label>Bill No.</label>
					<input
						name="invoiceNumber"
						type="text"
						value={`RTL-${local?.invoiceNumber}`}
						onChange={handleChange}
						placeholder="bill number"
						disabled
					/>
				</div>
			</div>
		</div>
	);
};

export default RetailBillForm;
