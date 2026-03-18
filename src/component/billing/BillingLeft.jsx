import RetailBillForm from "./RetailBillForm";
import WholesaleBillForm from "./WholesaleBillForm";

const BillingLeft = ({
	title,
	billType,
	searchText,
	searchResult,
	setCustomerDetails,
	customerDetails,
	onSearch,
	onAddToBill,
}) => {
	const renderCustomerDetails = () => {
		switch (billType) {
			case "wholesale-billing":
				return (
					<WholesaleBillForm
						setCustomerDetails={setCustomerDetails}
						customerDetails={customerDetails}
					/>
				);

			case "retail-billing":
			default:
				return (
					<RetailBillForm
						setCustomerDetails={setCustomerDetails}
						customerDetails={customerDetails}
					/>
				);
		}
	};
	return (
		<div className="col-lg-8 col-12 text-left">
			<h3 className="retail-bill-heading">{title}</h3>

			{/* Render based on route param */}
			{renderCustomerDetails()}

			<div className="customer-card my-3">
				<h3 className="card-title">Search Products / Variants</h3>

				<div className="input-group">
					<span className="input-group-text bg-white">
						<i className="fa-solid fa-magnifying-glass"></i>
					</span>
					<input
						className="form-control"
						value={searchText}
						onChange={(e) => onSearch(e.target.value)}
						placeholder="Search by barcode, name, color, size"
					/>
				</div>

				{searchResult.length > 0 && (
					<div className="search-results-list">
						{searchResult.map((item) => (
							<div
								key={`${item.productName}-${item.color}-${item.size}`}
								className="search-result-card"
							>
								<div>
									<strong>{item.productName}</strong>
									<div className="text-muted">
										{item.color} | {item.size} |{" "}
										{item.stockQty} | {item.barcode}
									</div>
									<div>₹{item.price}</div>
								</div>

								<button
									className="Buttonclass"
									onClick={() => onAddToBill(item)}
								>
									<span className="span16">Add to Bill</span>
								</button>
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	);
};

export default BillingLeft;
