import React from "react";

const AddProductRightView = ({
	form,
	editProduct,
	handleSaveProduct,
	navigate,
}) => {
	return (
		<div className="col-12 col-md-4 col-lg-4">
			<div className="form-card summary">
				<h3>Summary</h3>

				<div className="summary-flex">
					<div className="summary-row">
						<b>Product name:</b>
						<span>{form.productName || "N/A"}</span>
					</div>

					{/* <div className="summary-row">
						<b>Item Id:</b>
						<span>{form.itemId || "N/A"}</span>
					</div>

					<div className="summary-row">
						<b>SKU:</b>
						<span>{form.sku || "N/A"}</span>
					</div> */}

					<div className="summary-row">
						<b>Category:</b>
						<span>{form.categoryName || "N/A"}</span>
					</div>

					<div className="summary-row">
						<b>Supplier name:</b>
						<span>{form.supplier || "N/A"}</span>
					</div>

					<div className="summary-row">
						<b>Cost price:</b>
						<span>₹{form.costPrice || 0}</span>
					</div>

					<div className="summary-row">
						<b>Selling price:</b>
						<span>₹{form.price || 0}</span>
					</div>

					<div className="summary-row">
						<b>MRP price:</b>
						<span>₹{form.MRP || 0}</span>
					</div>

					{/* <div className="summary-row">
						<b>Stock:</b>
						<span>{form.stock || 0} units</span>
					</div> */}
				</div>
			</div>

			{form.stock && form.reorder && form.stock <= form.reorder && (
				<div className="low-stock-box">
					<p className="alerts">⚠️ Low Stock Alert</p>
					<span>Current stock is at or below reorder level</span>
				</div>
			)}

			<div className="form-actions">
				<button className="Buttonclass" onClick={handleSaveProduct}>
					{editProduct ? "Update Product" : "Add Product"}
				</button>

				<button
					className="cancel-add-product"
					onClick={() => navigate("/inventory")}
				>
					Cancel
				</button>
			</div>

			<div className="edit-note pt-3">
				<span>
					<b>Note: </b>In edit view you can only edit product name,
					pricing and stock quentity, reorder count.
				</span>
			</div>
		</div>
	);
};

export default AddProductRightView;
