import { useEffect } from "react";
import JsBarcode from "jsbarcode";
// import "../../css/barcodePrint.css";

const BarcodePrintPage = ({
	variants,
	stickerSize,
	onClose,
	barcodeInOneRow = 1,
}) => {
	useEffect(() => {
		let labelWidth = "40mm";
		let labelHeight = "20mm";

		if (stickerSize === "50x25") {
			labelWidth = "50mm";
			labelHeight = "25mm";
		}

		if (stickerSize === "70x40") {
			labelWidth = "70mm";
			labelHeight = "40mm";
		}

		const width = Math.floor(window.screen.width * 0.7);
		const height = Math.floor(window.screen.height * 0.8);

		const left = (window.screen.width - width) / 2;
		const top = (window.screen.height - height) / 2;

		const popup = window.open(
			"",
			"BarcodePrint",
			`width=${width},height=${height},left=${left},top=${top}`,
		);

		let labelsHTML = "";
		let index = 0;

		variants.forEach((v) => {
			const qty = Number(v.stockQty) || 1;

			for (let i = 0; i < qty; i++) {
				labelsHTML += `
					<div class="label" style="width:${labelWidth};height:${labelHeight}">
						<svg id="barcode${index}"></svg>
						<div class="barcode-text">${v.barcode}</div>
					</div>
				`;
				index++;
			}
		});

		popup.document.write(`
        <html>
        <head>
        <title>Barcode Labels</title>

        <style>

        body{
        font-family: Arial, sans-serif;
        background:white;
        padding:20px;
        display:flex;
        flex-direction:column;
        align-items:center;
        }

        /* TOP BUTTON */

        .controls{
        width:100%;
        display:flex;
        justify-content:center;
        margin-bottom:20px;
        }

        .controls button{
        padding:8px 20px;
        font-size:14px;
        cursor:pointer;
        border-radius:4px;
        border:1px solid #444;
        background:#f5f5f5;
        }

        /* LABEL GRID */

        .label-container{
        display:grid;
        grid-template-columns: repeat(${barcodeInOneRow}, auto);
        gap:6mm;
        justify-content:center;
        max-width:80%;
        }

        /* LABEL */

        .label{
        width:30mm;
        height:10mm;
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        text-align:center;
        padding:1mm;
        box-sizing:border-box;
        border:1px dashed #ccc;
        }

        /* BARCODE */

        svg{
        width:100%;
        height:50%;
        }

        /* TEXT */

        .barcode-text{
        font-size:9px;
        margin-top:2px;
        word-break:break-all;
        }

        /* PRINT MODE */

        @media print{

        .controls{
        display:none;
        }

        body{
        margin:0;
        padding:0;
        }

        .label{
        border:none;
        }

        }

        </style>

        </head>

        <body>

        <div class="controls">
            <button onclick="window.print()">Print</button>
        </div>

        <div class="label-container">
        ${labelsHTML}
        </div>

        </body>
        </html>
        `);

		popup.document.close();

		popup.onload = () => {
			let counter = 0;

			variants.forEach((v) => {
				const qty = Number(v.stockQty) || 1;

				for (let i = 0; i < qty; i++) {
					const el = popup.document.getElementById(
						`barcode${counter}`,
					);

					if (el) {
						JsBarcode(el, v.barcode, {
							format: "CODE128",
							width: 1,
							height: 40,
							displayValue: false,
						});
					}

					counter++;
				}
			});
		};

		onClose();
	}, [variants, stickerSize, onClose, barcodeInOneRow]);

	return null;
};

export default BarcodePrintPage;
