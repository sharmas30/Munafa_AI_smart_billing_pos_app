import React from "react";
import "../../css/AddVariant.css";
import ColorSelect from "./ColorSelect";
import { useFirebaseListener } from "../../hooks/useFirebaseListener";
import BulkVariantGenerator from "./BulkVariantGenerator";

const AddVariant = ({
	variants,
	addVariant,
	deleteVariant,
	handleVariantChange,
	newVariant,
	setNewVariant,
	setVariants,
}) => {
	const { data: colors = [] } = useFirebaseListener("colors");

	return (
		<>
			<div className="form-card">
				<h3>Product Variants</h3>

				{/* ⚡ BULK VARIANT GENERATOR */}
				<BulkVariantGenerator
					colors={colors}
					variants={variants}
					setVariants={setVariants}
				/>

				{/* ================= SINGLE VARIANT ADD ================= */}
				<h4 className="mt-3">➕ Add Single Variant</h4>

				<div className="variant-add-row">
					<select
						name="size"
						value={newVariant.size}
						onChange={handleVariantChange}
					>
						<option value="">Select Size</option>

						{["XS", "S", "M", "L", "XL", "XXL", "XXXL"].map((s) => (
							<option key={s} value={s}>
								{s}
							</option>
						))}

						{Array.from({ length: 25 }, (_, i) => 28 + i).map(
							(size) => (
								<option key={size} value={size}>
									{size}
								</option>
							),
						)}
					</select>

					<ColorSelect
						value={newVariant.color}
						colors={colors}
						onChange={(selected) =>
							setNewVariant({ ...newVariant, color: selected })
						}
					/>

					<input
						type="number"
						name="stockQty"
						placeholder="Qty"
						value={newVariant.stockQty}
						onChange={handleVariantChange}
					/>

					<input
						type="number"
						name="reorder"
						placeholder="Reorder"
						value={newVariant.reorder}
						onChange={handleVariantChange}
					/>

					<input
						name="barcode"
						value={newVariant.barcode || ""}
						placeholder="Barcode"
						onChange={handleVariantChange}
					/>
				</div>

				<div className="w-50">
					<button className="Buttonclass" onClick={addVariant}>
						+ Add Variant
					</button>
				</div>

				{/* ================= VARIANT TABLE ================= */}
				<table className="variant-table my-4">
					<thead>
						<tr>
							<th>Size</th>
							<th>Color</th>
							<th>Qty</th>
							<th>Reorder</th>
							<th>Barcode</th>
							<th>Action</th>
						</tr>
					</thead>

					<tbody>
						{variants.map((v, index) => (
							<tr key={v.variantKey || index}>
								<td>{v.size}</td>

								<td>
									<div
										style={{
											display: "flex",
											alignItems: "center",
											gap: 8,
										}}
									>
										<div
											style={{
												width: 14,
												height: 14,
												borderRadius: "50%",
												backgroundColor:
													colors.find(
														(c) =>
															c.value === v.color,
													)?.hex || "#ccc",
											}}
										/>
										{v.color}
									</div>
								</td>

								<td>{v.stockQty}</td>
								<td>{v.reorder}</td>
								<td>{v.barcode}</td>

								<td>
									<button
										className="delete-variant-btn"
										onClick={() => deleteVariant(index)}
									>
										Delete
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</>
	);
};

export default AddVariant;
