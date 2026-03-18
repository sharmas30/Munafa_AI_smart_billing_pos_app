import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Inventory.css";
import {
	deleteValueFromDatabase,
	getValueFromDatabase,
} from "../apiIntegration/databaseConnection";
import { deleteFromIndexedDB } from "../apiIntegration/indexedDb";
import { useVariants } from "../hooks/useVariants";
import { toast } from "react-toastify";
import Modal from "../component/Modal";
import BarcodePrintForm from "../component/BarcodePrintForm";
import LoaderComponentForScreens from "../component/LoaderComponentForScreens";

const Inventory = () => {
	const navigate = useNavigate();
	const [search, setSearch] = useState("");
	const [modalOpen, setModalOpen] = useState(false);
	const [deleteId, setDeleteId] = useState(null);
	const { variants, loading } = useVariants();
	const [showPrintModal, setShowPrintModal] = useState(false);

	// DELETE PRODUCT
	const handleDelete = async () => {
		try {
			const variant = await getValueFromDatabase(`variants/${deleteId}`);
			if (!variant) return;

			const { barcode } = variant;

			await Promise.all([
				deleteValueFromDatabase(`variants/${deleteId}`),
				barcode && deleteValueFromDatabase(`barcodeIndex/${barcode}`),
				deleteFromIndexedDB("variants", deleteId),
				barcode && deleteFromIndexedDB("barcodeIndex", barcode),
			]);
			toast.success("Variant deleted");
			setModalOpen(false);
		} catch (err) {
			console.error(err);
			toast.error("Delete failed");
			setModalOpen(false);
		}
	};

	// SEARCH FILTER
	const filteredProducts =
		variants &&
		variants?.filter((item) => {
			const q = search.toLowerCase();
			return (
				item.productName?.toLowerCase().includes(q) ||
				item.sku?.toLowerCase().includes(q) ||
				item.categoryName?.toLowerCase().includes(q) ||
				item.barcode?.toLowerCase().includes(q)
			);
		});

	return (
		<div className="container-fluid">
			{/* HEADER */}
			<div className="inventory-header">
				<div>
					<h3>Inventory</h3>
					<p>Manage your product inventory</p>
				</div>
				{loading && <LoaderComponentForScreens />}

				<div className="header-actions">
					<button
						className="Buttonclass"
						onClick={() => navigate("/view-category")}
					>
						View Category
					</button>
					<button
						className="Buttonclass"
						onClick={() => navigate("/add-product")}
					>
						Add Product
					</button>
					<button
						className="Buttonclass"
						onClick={() => setShowPrintModal(true)}
					>
						Print Barcode
					</button>
				</div>
			</div>

			{/* SEARCH */}
			<input
				type="text"
				placeholder="Search by product name or SKU..."
				className="search-input"
				value={search}
				onChange={(e) => setSearch(e.target.value)}
			/>

			{/* TABLE */}
			<table className="inventory-table">
				<thead>
					<tr>
						<th>No.</th>
						<th>Product Name</th>
						<th>Category</th>
						<th>Stock Qty</th>
						<th>Barcode</th>
						<th>Cost Price</th>
						<th>Selling Price</th>
						<th>MRP Price</th>
						<th>Supplier name</th>
						<th>Creation date</th>
						<th>Actions</th>
					</tr>
				</thead>

				<tbody>
					{filteredProducts.length > 0 ? (
						filteredProducts.map((item, index) => (
							<tr key={item.id}>
								<td>{index + 1}</td>
								<td>{item.productName}</td>
								<td>{item.categoryName}</td>

								<td>
									<span
										className={
											item.stock < 50
												? "stock-badge low"
												: item.stock < 100
													? "stock-badge medium"
													: "stock-badge high"
										}
									>
										{item.size} | {item.color} |{" "}
										{item.stockQty} units
									</span>
								</td>

								<td>{item.barcode}</td>

								<td>₹{item.costPrice}</td>

								<td>₹{item.price}</td>

								<td>₹{item.MRP}</td>

								<td>{item.supplier}</td>

								<td className="small">
									{new Date(item.createdAt).toLocaleString()}
								</td>

								<td>
									<button
										className="action-btn-inventroy-edit"
										onClick={() =>
											navigate("/add-product", {
												state: {
													variant: item,
													id: item.id,
												},
											})
										}
									>
										<i className="fa-solid fa-pencil"></i>
									</button>

									<button
										className="action-btn-inventroy-delete"
										onClick={() => {
											setDeleteId(item.id);
											setModalOpen(true);
										}}
									>
										<i className="fa-solid fa-trash"></i>
									</button>
								</td>
							</tr>
						))
					) : (
						<tr>
							<td colSpan="6" style={{ textAlign: "center" }}>
								🚫 No Products Found
							</td>
						</tr>
					)}
				</tbody>
			</table>
			<Modal
				isOpen={modalOpen}
				onClose={() => setModalOpen(false)}
				title="Delete variant"
				width="400px"
			>
				<p>This action cannot be undone.</p>
				<p>Perform carfully</p>
				<div className="modal-actions">
					<button className="btn-danger" onClick={handleDelete}>
						Delete
					</button>
					<button
						className="btn-secondary"
						onClick={() => setModalOpen(false)}
					>
						Cancel
					</button>
				</div>
			</Modal>

			<Modal
				isOpen={showPrintModal}
				onClose={() => setShowPrintModal(false)}
			>
				<BarcodePrintForm setShowPrintModal={setShowPrintModal} />
			</Modal>
		</div>
	);
};

export default Inventory;
