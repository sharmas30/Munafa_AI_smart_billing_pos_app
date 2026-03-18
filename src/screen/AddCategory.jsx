import React, { useState } from "react";
import "../css/Inventory.css";
import "../css/AddCategory.css";
import { useNavigate } from "react-router-dom";
import AddCategoryModal from "../component/AddCategoryModal";
import {
	pushValueToDatabase,
	deleteValueFromDatabase,
} from "../apiIntegration/databaseConnection";
import Modal from "../component/Modal";
import { useFirebaseListener } from "../hooks/useFirebaseListener";
import LoaderComponentForScreens from "../component/LoaderComponentForScreens";

const AddCategory = () => {
	const navigate = useNavigate();
	const [showModal, setShowModal] = useState(false);
	const [deleteId, setDeleteId] = useState(null);
	const [open, setOpen] = useState(false);
	// LOAD CATEGORIES
	const { data: categories = [], isLoading } =
		useFirebaseListener("categories");

	const generateCategoryId = (name) => {
		return name
			.toUpperCase() // T-Shirt → T-SHIRT
			.replace(/[^A-Z0-9]/g, "") // remove space, -, _, etc
			.trim();
	};

	// SAVE CATEGORY
	const handleSaveCategory = async (name) => {
		const categoryId = generateCategoryId(name);
		const newCategory = {
			categoryName: name,
			categoryId,
			status: "Active",
			createdAt: new Date().toLocaleDateString(),
		};

		await pushValueToDatabase("categories", newCategory);
		setShowModal(false);
	};

	// DELETE CATEGORY
	const confirmDeleteCategory = async () => {
		await deleteValueFromDatabase(`categories/${deleteId}`);
		setOpen(false);
	};

	return (
		<div className="container-fluid">
			{/* Header */}
			<div className="inventory-header">
				<div>
					<h3>Categories</h3>
					<p>{categories.length} Categories</p>
				</div>

				<button
					className="Buttonclass"
					onClick={() => setShowModal(true)}
				>
					+ Add Category
				</button>
			</div>

			{/* Table */}
			<table className="inventory-table">
				<thead>
					<tr>
						<th>Category Name</th>
						<th>Status</th>
						<th>Created At</th>
						<th>Actions</th>
					</tr>
				</thead>
				<tbody>
					{isLoading ? (
						<tr>
							<td
								colSpan="4"
								style={{ textAlign: "center", padding: "40px" }}
							>
								<LoaderComponentForScreens />
							</td>
						</tr>
					) : categories.length > 0 ? (
						categories.map((item) => (
							<tr key={item.id}>
								<td>{item.categoryName}</td>

								<td>
									<span
										style={{
											padding: "4px 10px",
											borderRadius: "20px",
											background:
												item.status === "Active"
													? "#d4edda"
													: "#f8d7da",
											color:
												item.status === "Active"
													? "#155724"
													: "#721c24",
											fontSize: "12px",
										}}
									>
										{item.status}
									</span>
								</td>

								<td>{item.createdAt}</td>

								<td>
									<button
										className="action-btn delete mr-2"
										onClick={() => {
											setDeleteId(item.id);
											setOpen(true);
										}}
									>
										<i className="fa-solid fa-trash"></i>
									</button>

									<button
										className="action-btn edit"
										onClick={() =>
											navigate("/add-category", {
												state: { category: item },
											})
										}
									>
										<i className="fa-solid fa-pencil"></i>
									</button>
								</td>
							</tr>
						))
					) : (
						<tr>
							<td
								colSpan="4"
								style={{ textAlign: "center", padding: "20px" }}
							>
								🚫 No Categories Found
							</td>
						</tr>
					)}
				</tbody>
			</table>

			{/* Modal */}
			<AddCategoryModal
				show={showModal}
				handleClose={() => setShowModal(false)}
				handleSave={handleSaveCategory}
			/>
			<Modal
				isOpen={open}
				onClose={() => setOpen(false)}
				title="Delete Category"
				width="400px"
			>
				<>
					<p>This action cannot be undone.</p>
					<div className="modal-actions">
						<button
							className="btn-danger"
							onClick={confirmDeleteCategory}
						>
							Delete
						</button>
						<button
							className="btn-secondary"
							onClick={() => setOpen(false)}
						>
							Cancel
						</button>
					</div>
				</>
			</Modal>
		</div>
	);
};

export default AddCategory;
