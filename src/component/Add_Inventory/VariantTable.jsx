import React, { useState } from "react";
import BarcodePrintPage from "../utils/BarcodePrintPage";

const VariantTable = ({ variants, setVariants, editId }) => {
	const [stickerSize, setStickerSize] = useState("40x20");
	const [printData, setPrintData] = useState(null);
	const [barcodeInOneRow, setBarcodeInOneRow] = useState(1);

	const updateVariant = (index, field, value) => {
		setVariants((prev) =>
			prev.map((v, i) => (i === index ? { ...v, [field]: value } : v)),
		);
	};

	const deleteVariant = (index) => {
		setVariants((prev) => prev.filter((_, i) => i !== index));
	};

	const toggleSelect = (index) => {
		setVariants((prev) =>
			prev.map((v, i) =>
				i === index ? { ...v, selected: !v.selected } : v,
			),
		);
	};

	const toggleSelectAll = () => {
		const allSelected = variants.every((v) => v.selected);

		setVariants((prev) =>
			prev.map((v) => ({
				...v,
				selected: !allSelected,
			})),
		);
	};

	const printSelectedBarcodes = () => {
		const selected = variants.filter((v) => v.selected);

		if (selected.length === 0) {
			alert("Select at least one variant");
			return;
		}

		setPrintData(selected);
	};

	// Render print screen
	if (printData) {
		return (
			<BarcodePrintPage
				variants={printData}
				stickerSize={stickerSize}
				onClose={() => setPrintData(null)}
				barcodeInOneRow={barcodeInOneRow}
			/>
		);
	}

	return (
		<div>
			{/* Controls */}

			<div className="d-flex flex-column">
				<div>
					<select
						value={stickerSize}
						onChange={(e) => setStickerSize(e.target.value)}
					>
						<option value="40x20">40mm × 20mm</option>
						<option value="50x25">50mm × 25mm</option>
						<option value="70x40">70mm × 40mm</option>
					</select>
				</div>

				<div style={{ textAlign: "right" }}>
					<span className="mr-3 barcode-in-one-row">
						<label>Barcode print in one row</label>
						<input
							type="number"
							min={1}
							max={4}
							placeholder="barcode in one row"
							value={barcodeInOneRow || ""}
							onChange={(e) => setBarcodeInOneRow(e.target.value)}
						/>
					</span>

					<button
						className="print-btn-label"
						onClick={printSelectedBarcodes}
					>
						Print selected labels
					</button>
				</div>
			</div>

			<table className="variant-table">
				<thead>
					<tr>
						<th>
							<input
								type="checkbox"
								onChange={toggleSelectAll}
								checked={
									variants.length > 0 &&
									variants.every((v) => v.selected)
								}
								style={{ width: "20px", height: "20px" }}
							/>
						</th>

						<th>Variant</th>
						{/* <th>SKU</th> */}
						<th>Stock</th>
						<th>Reorder</th>
						<th>Barcode</th>
						<th>Remove</th>
					</tr>
				</thead>

				<tbody>
					{variants.map((v, i) => (
						<tr key={i}>
							<td>
								<input
									type="checkbox"
									checked={v.selected || false}
									onChange={() => toggleSelect(i)}
									style={{ width: "20px", height: "20px" }}
								/>
							</td>

							<td className="selected-variant">
								{v.color} / {v.size}
							</td>

							{/* <td>
								<input
									value={v.sku || ""}
									onChange={(e) =>
										updateVariant(i, "sku", e.target.value)
									}
								/>
							</td> */}

							<td>
								<input
									type="number"
									value={v.stockQty}
									onChange={(e) =>
										updateVariant(
											i,
											"stockQty",
											e.target.value,
										)
									}
								/>
							</td>

							<td>
								<input
									type="number"
									value={v.reorder}
									onChange={(e) =>
										updateVariant(
											i,
											"reorder",
											e.target.value,
										)
									}
								/>
							</td>

							<td className="barcode-field">
								<input value={v.barcode} readOnly />
							</td>

							<td>
								<button
									className="action-btn delete"
									onClick={() => deleteVariant(i)}
									disabled={editId}
								>
									<i className="fa-solid fa-trash"></i>
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default VariantTable;
