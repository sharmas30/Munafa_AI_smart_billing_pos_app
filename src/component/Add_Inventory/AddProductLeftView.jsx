import React, { useEffect, useState } from "react";
import { useFirebaseListener } from "../../hooks/useFirebaseListener";
import { useLocation } from "react-router-dom";
import BulkVariantCreator from "./BulkVariantGenerator";
import VariantTable from "./VariantTable";
import { getAllFromIndexedDB } from "../../apiIntegration/indexedDb";

const AddProductLeftView = ({
	form,
	handleChange,
	variants,
	setVariants,
	setForm,
	editId,
}) => {
	const [newVariant, setNewVariant] = useState({
		size: "",
		color: "",
		stockQty: "",
		reorder: "",
		barcode: "",
	});
	const [suppliers, setSuppliers] = useState([]);
	const { data: categories = [] } = useFirebaseListener("categories");
	const location = useLocation();
	const editProduct = location.state?.variant;
	// const editingIndex = location.state?.id;

	useEffect(() => {
		if (!location.state) return;

		setNewVariant({
			size: editProduct.size || "",
			color: editProduct.color || "",
			stockQty: editProduct.stockQty || "",
			reorder: editProduct.reorder || "",
			barcode: editProduct.barcode || "",
		});

		setVariants((prev) => (prev.length === 0 ? [editProduct] : prev));
	}, [editProduct]);

	useEffect(() => {
		const loadSuppliers = async () => {
			const variants = await getAllFromIndexedDB("variants");

			const uniqueSuppliers = [
				...new Set(
					variants
						.map((v) => v.supplier)
						.filter((s) => s && s.trim() !== ""),
				),
			];

			setSuppliers(uniqueSuppliers);
		};

		loadSuppliers();
	}, []);

	return (
		<div className="col-12 col-md-8 col-lg-8">
			{/* ================= BASIC INFO ================= */}
			<div className="form-card">
				<h3>Basic Information</h3>

				<div className="form-grid">
					<div>
						<label>Product Name *</label>
						<input
							name="productName"
							value={form.productName || ""}
							placeholder="Classic Cotton T-Shirt"
							onChange={handleChange}
						/>
					</div>

					{/* <div>
						<label>Item ID *</label>
						<input
							name="itemId"
							value={form.itemId || ""}
							placeholder="ITEM-001"
							onChange={handleChange}
						/>
					</div> */}

					{/* <div>
						<label>SKU *</label>
						<input
							name="sku"
							value={form.sku || ""}
							placeholder="TSH-001"
							onChange={handleChange}
						/>
					</div> */}

					<div>
						<label>Category *</label>
						<select
							name="categoryName"
							value={form.categoryName || ""}
							disabled={editId}
							onChange={(e) => {
								const selected = categories.find(
									(c) => c.categoryName === e.target.value,
								);

								setForm({
									...form,
									categoryName: selected.categoryName,
									categoryId: selected.categoryId,
								});
							}}
						>
							<option value="">Select Category</option>
							{categories.map((cat) => (
								<option
									key={cat.categoryId}
									value={cat.categoryName}
								>
									{cat.categoryName}
								</option>
							))}
						</select>
					</div>

					<div>
						<label>Supplier name</label>
						<input
							name="supplier"
							value={form.supplier || ""}
							placeholder="Select or type supplier"
							onChange={handleChange}
							disabled={editId}
							list="supplierList"
						/>

						<datalist id="supplierList">
							{suppliers.map((s, i) => (
								<option key={i} value={s} />
							))}
						</datalist>
					</div>
				</div>
			</div>

			{/* ================= PRICING ================= */}
			<div className="form-card">
				<h3>Pricing Information</h3>

				<div className="form-grid">
					<div>
						<label>Cost Price (₹)</label>
						<input
							type="number"
							name="costPrice"
							value={form.costPrice || ""}
							onChange={handleChange}
						/>
					</div>

					<div>
						<label>Selling Price (₹)</label>
						<input
							type="number"
							name="price"
							value={form.price || ""}
							onChange={handleChange}
						/>
					</div>

					<div>
						<label>MRP Price</label>
						<input
							type="number"
							name="MRP"
							value={form.MRP || ""}
							onChange={handleChange}
						/>
					</div>
				</div>
			</div>

			{/* ================= VARIANTS ================= */}
			<BulkVariantCreator
				setVariants={setVariants}
				formData={form}
				editId={editId}
			/>
			<VariantTable
				variants={variants}
				setVariants={setVariants}
				categorySelected={!!form.categoryId}
				editId={editId}
			/>
		</div>
	);
};

export default AddProductLeftView;
