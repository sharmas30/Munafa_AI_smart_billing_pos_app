import React, { useState } from "react";
import "../css/BarcodePrintForm.css";
import BarcodePrintPage from "./utils/BarcodePrintPage";

const BarcodePrintForm = ({ setShowPrintModal }) => {
	const [form, setForm] = useState({
		barcode: "",
		stockQty: 1,
	});
	const [stickerSize, setStickerSize] = useState("40x20");
	const [printData, setPrintData] = useState(null);
	const [barcodeInOneRow, setBarcodeInOneRow] = useState(1);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handlePrint = () => {
		if (!form.barcode) return;
		setPrintData([form]);
	};

	return (
		<div className="barcode-print-box m-0">
			<h3 className="barcode-title">Print Barcode</h3>

			<div className="barcode-form">
				<div className="field">
					<label>Barcode</label>
					<input
						type="text"
						name="barcode"
						value={form.barcode}
						onChange={handleChange}
						placeholder="Enter barcode"
					/>
				</div>

				<div className="field">
					<label>Quantity</label>
					<input
						type="number"
						name="stockQty"
						value={form.stockQty}
						onChange={handleChange}
						min={1}
					/>
				</div>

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

				<span className="mr-3 barcode-in-one-row">
					<input
						type="number"
						min={1}
						max={4}
						placeholder="barcode in one row"
						value={barcodeInOneRow || ""}
						onChange={(e) => setBarcodeInOneRow(e.target.value)}
					/>
					<label>Barcode print in one row</label>
				</span>
			</div>

			<div className="print-btn-wrapper">
				<button className="print-btn" onClick={handlePrint}>
					Print
				</button>
			</div>

			{printData && (
				<BarcodePrintPage
					variants={printData}
					stickerSize={stickerSize}
					onClose={() => {
						setPrintData(null);
						setShowPrintModal(false);
					}}
					barcodeInOneRow={barcodeInOneRow}
				/>
			)}
		</div>
	);
};

export default BarcodePrintForm;
