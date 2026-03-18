import React, { useState } from "react";
import "../css/AddCategoryModal.css";

const AddCategoryModal = ({ show, handleClose, handleSave }) => {
	const [categoryName, setCategoryName] = useState("");

	if (!show) return null;

	const onSave = () => {
		if (!categoryName.trim()) {
			alert("Please enter category name");
			return;
		}

		handleSave(categoryName);
		setCategoryName("");
		handleClose();
	};

	return (
		<div className="categoryModalBackdrop">
			<div className="categoryModalContainer">
				<h3 className="categoryModalTitle">Add Category</h3>

				<input
					type="text"
					placeholder="Enter Category Name"
					value={categoryName}
					onChange={(e) => setCategoryName(e.target.value)}
					className="categoryModalInput"
				/>

				<div className="categoryModalButtonWrapper">
					<button
						className="categoryModalCancelBtn"
						onClick={handleClose}
					>
						Cancel
					</button>

					<button className="Buttonclass" onClick={onSave}>
						Save
					</button>
				</div>
			</div>
		</div>
	);
};

export default AddCategoryModal;
