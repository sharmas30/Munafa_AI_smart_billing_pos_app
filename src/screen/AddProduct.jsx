import React, { useState, useEffect } from "react";
import "../css/AddProduct.css";
import { useNavigate, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import AddProductLeftView from "../component/Add_Inventory/AddProductLeftView";
import AddProductRightView from "../component/Add_Inventory/AddProductRightView";
import {
	pushValueToDatabase,
	setValueToDatabase,
	updateValueToDatabase,
} from "../apiIntegration/databaseConnection";
import {
	getAllFromIndexedDB,
	saveToIndexedDB,
} from "../apiIntegration/indexedDb";
import LoaderComponentForScreens from "../component/LoaderComponentForScreens";

const AddProduct = () => {
	const [loading, setLoading] = useState(false);
	const [form, setForm] = useState({});
	const [variants, setVariants] = useState([]);
	const navigate = useNavigate();
	const location = useLocation();

	// Edit Mode Data
	const editProduct = location.state?.variant;
	const editId = location.state?.id; // Firebase ID

	// FORM CHANGE
	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	// EDIT MODE PREFILL
	useEffect(() => {
		if (editProduct) {
			setForm(editProduct);
		}
	}, [editProduct]);

	// SAVE / UPDATE PRODUCT
	const handleSaveProduct = async () => {
		setLoading(true);
		const createdAt = new Date().toISOString();
		try {
			if (!form.productName || !form.price) {
				toast.error("Product Name & Price required");
				setLoading(false);
				return;
			}

			if (editId) {
				// UPDATE
				await updateValueToDatabase(`variants/${editId}`, {
					...form,
					size: variants[0].size,
					color: variants[0].color,
					stockQty: variants[0].stockQty,
					reorder: variants[0].reorder,
					updatedAt: createdAt,
				});

				// save actual object manually
				await saveToIndexedDB("variants", {
					id: editId,
					...form,
					stockQty: variants[0].stockQty,
					reorder: variants[0].reorder,
					updatedAt: createdAt,
				});
				setLoading(false);
				toast.success("✅ Product Updated Successfully");
			} else {
				// Get existing variants from IndexedDB
				const existingVariants = await getAllFromIndexedDB("variants");
				// 🔹 Create Map index for fast lookup
				const variantMap = new Map(
					existingVariants.map((v) => [v.variantKey_supplier, v]),
				);

				await Promise.all(
					variants.map(async (v) => {
						// Normalize supplier
						const normalizeSupplier = (form.supplier || "")
							.toUpperCase()
							.replace(/\s+/g, "");

						// Composite key
						const compositeKey = `${v.variantKey}|${normalizeSupplier}`;
						// 🔹 Fast lookup
						const existingVariant = variantMap.get(compositeKey);
						// -------------------------
						// VARIANT ALREADY EXISTS
						// -------------------------
						if (existingVariant) {
							const updatedStock =
								Number(existingVariant.stockQty || 0) +
								Number(v.stockQty || 0);

							// Update Firebase
							await updateValueToDatabase(
								`variants/${existingVariant.id}`,
								{
									stockQty: updatedStock,
									updatedAt: createdAt,
								},
							);

							// Update IndexedDB
							await saveToIndexedDB("variants", {
								...existingVariant,
								stockQty: updatedStock,
								updatedAt: createdAt,
							});
							setLoading(false);
						}

						// -------------------------
						// NEW VARIANT
						// -------------------------
						else {
							const variantData = {
								...v,
								...form,
								createdAt,
								variantKey_supplier: compositeKey,
							};

							const variantId = await pushValueToDatabase(
								"variants",
								variantData,
							);

							variantData.id = variantId;

							await saveToIndexedDB("variants", variantData);

							// 🔹 Update map so next lookup in same operation is fast
							variantMap.set(compositeKey, variantData);

							// Barcode index
							if (v.barcode) {
								await setValueToDatabase(
									`barcodeIndex/${v.barcode}`,
									variantId,
								);

								await saveToIndexedDB("barcodeIndex", {
									barcode: v.barcode,
									variantId,
								});
							}
							setLoading(false);
						}
					}),
				);
				toast.success("Product Added Successfully");
			}
			setTimeout(() => navigate("/inventory"), 1500);
		} catch (err) {
			console.error("Save error", err);
			setLoading(false);
			toast.error("❌ Failed to save product");
		}
	};

	return (
		<div className="container">
			<ToastContainer />
			<h2>{editId ? "Edit Product" : "Add New Product"}</h2>
			<p className="sub-text">Add a new product to your inventory</p>

			{loading ? (
				<LoaderComponentForScreens />
			) : (
				<div className="row">
					<AddProductLeftView
						form={form}
						handleChange={handleChange}
						variants={variants}
						setVariants={setVariants}
						setForm={setForm}
						editId={editId}
					/>

					<AddProductRightView
						form={form}
						editProduct={editProduct}
						handleSaveProduct={handleSaveProduct}
						navigate={navigate}
					/>
				</div>
			)}
		</div>
	);
};

export default AddProduct;
