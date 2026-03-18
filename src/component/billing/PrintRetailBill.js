export const printRetailBill = ({
	billItems,
	paymentMethod,
	subtotal,
	gstAmount,
	totalAmount,
	storeInfo = {},
}) => {
	if (!billItems || billItems.length === 0) {
		alert("No items to print");
		return;
	}

	const win = window.open("", "_blank", "width=800,height=600");

	win.document.write(`
		<html>
			<head>
				<title>Retail Invoice</title>
				<style>
					body { font-family: Arial; padding: 20px; }
					.header { text-align: center; margin-bottom: 16px; }
					table { width: 100%; border-collapse: collapse; }
					th, td { border: 1px solid #ccc; padding: 8px; }
					th { background: #f2f2f2; }
					.total { text-align: right; margin-top: 20px; }
					.total div { margin-bottom: 6px; }
					.bold { font-weight: bold; }
				</style>
			</head>
			<body>
				<div class="header">
					<h2>${storeInfo.name || "ABC Fashion Store"}</h2>
					<p>Retail Invoice</p>
				</div>

				<p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
				<p><strong>Payment:</strong> ${paymentMethod}</p>

				<table>
					<tr>
						<th>#</th>
						<th>Product</th>
						<th>Variant</th>
						<th>Qty</th>
						<th>Rate</th>
						<th>Total</th>
					</tr>
					${billItems
						.map(
							(item, i) => `
						<tr>
							<td>${i + 1}</td>
							<td>${item.productName}</td>
							<td>${item.color} | ${item.size}</td>
							<td>${item.purchaseQuantity}</td>
							<td>₹${item.price}</td>
							<td>₹${item.price * item.purchaseQuantity}</td>
						</tr>
					`,
						)
						.join("")}
				</table>

				<div class="total">
					<div>Subtotal: ₹${subtotal.toFixed(2)}</div>
					<div>GST (5%): ₹${gstAmount.toFixed(2)}</div>
					<div class="bold">Total: ₹${totalAmount.toFixed(2)}</div>
				</div>

				<script>
					window.onload = function() {
						window.print();
						window.onafterprint = () => window.close();
					}
				</script>
			</body>
		</html>
	`);

	win.document.close();
};
