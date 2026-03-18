import React, { useMemo, useState } from "react";
import "../css/Billing.css";
import BillingRight from "../component/billing/BillingRight";
import { useParams } from "react-router-dom";
import BillingLeft from "../component/billing/BillingLeft";
import {
	getAllFromIndexedDB,
	getFromIndexedDB,
} from "../apiIntegration/indexedDb";
import { calculateBillItemsWithGST } from "../component/utils/gstCalculator";
import LoaderComponentForScreens from "../component/LoaderComponentForScreens";

const BillingScreen = () => {
	const [loading, setLoading] = useState(false);
	const [paymentMethod, setPaymentMethod] = useState("Cash");
	const [searchText, setSearchText] = useState("");
	const [searchResult, setSearchResult] = useState([]);
	const [discountRate, setDiscountRate] = useState(0);
	const [applyGST, setApplyGST] = useState(0);
	const [billItems, setBillItems] = useState([]);
	const [customerDetails, setCustomerDetails] = useState({
		name: "",
		mobile: "",
		address: "",
		dealerName: "",
		dueDate: "",
		bankDetails: {
			accountName: "",
			accountNumber: "",
			ifsc: "",
		},
	});

	const { billType } = useParams(); // retail-bill | wholesale-bill
	const isWholesale = billType === "wholesale-billing";

	const resetBilling = () => {
		setBillItems([]);
		setSearchText("");
		setSearchResult([]);
		setDiscountRate(0);
		setPaymentMethod("Cash");
		setCustomerDetails({
			name: "",
			mobile: "",
			address: "",
			dealerName: "",
			dueDate: "",
			bankDetails: {
				accountName: "",
				accountNumber: "",
				ifsc: "",
			},
		});
	};

	const handleSearch = async (value) => {
		setSearchText(value);
		if (!value || value.length < 3) {
			setSearchResult([]);
			return;
		}
		const barcodeKey = value.trim();

		// ✅ 1. BARCODE SEARCH
		try {
			const barcodeEntry = await getFromIndexedDB(
				"barcodeIndex",
				barcodeKey,
			);
			console.log("Barcode Entry:", barcodeEntry);

			if (barcodeEntry?.variantId) {
				const variant = await getFromIndexedDB(
					"variants",
					barcodeEntry.variantId,
				);

				console.log("Variant Found:", variant);

				if (variant) {
					setSearchResult([variant]);
					return;
				}
			}
		} catch (err) {
			console.error("IndexedDB barcode lookup failed", err);
		}

		// ✅ 2. TEXT SEARCH
		try {
			const allVariants = await getAllFromIndexedDB("variants");
			const lower = value.toLowerCase();

			const matches = allVariants.filter((v) =>
				`${v.productName} ${v.color} ${v.size} ${v.sku}`
					.toLowerCase()
					.includes(lower),
			);

			setSearchResult(matches.slice(0, 5));
			setLoading(false);
		} catch (err) {
			setLoading(false);
			console.error("IndexedDB text search failed", err);
		}
	};

	const addToBill = (variant) => {
		setBillItems((prev) => {
			const exists = prev.find((item) => item.id === variant.id);
			// SAME VARIANT → increase qty
			if (exists) {
				return prev.map((item) =>
					item.id === variant.id
						? {
								...item,
								purchaseQuantity: item.purchaseQuantity + 1,
							}
						: item,
				);
			}
			// DIFFERENT VARIANT → add new card
			return [
				...prev,
				{
					...variant,
					// price: Number(variant.price), // 👈 force number
					purchaseQuantity: 1,
				},
			];
		});
	};

	const increaseQty = (id) => {
		setBillItems((items) =>
			items.map((item) =>
				item.id === id
					? { ...item, purchaseQuantity: item.purchaseQuantity + 1 }
					: item,
			),
		);
	};

	const decreaseQty = (id) => {
		setBillItems(
			(prev = []) =>
				prev
					.map((item) => {
						if (item.id === id) {
							return {
								...item,
								purchaseQuantity:
									Number(item.purchaseQuantity) - 1,
							};
						}
						return item;
					})
					.filter((item) => item.purchaseQuantity > 0), // 👈 remove ONLY if 0
		);
	};

	const { billingItems, summary } = useMemo(() => {
		return calculateBillItemsWithGST(billItems, discountRate, applyGST);
	}, [billItems, discountRate, applyGST]);

	return (
		<div className="container">
			{loading && <LoaderComponentForScreens />}
			<div className="row retail-billing-component my-4">
				<div className="container">
					<div className="row retail-billing-component">
						<BillingLeft
							title={
								isWholesale
									? "Wholesale Billing"
									: "Retail Billing"
							}
							billType={billType}
							searchText={searchText}
							searchResult={searchResult}
							setCustomerDetails={setCustomerDetails}
							customerDetails={customerDetails}
							onSearch={handleSearch}
							onAddToBill={addToBill}
						/>

						<BillingRight
							billType={billType}
							billItems={billingItems} // ✅ calculated items
							paymentMethod={paymentMethod}
							setPaymentMethod={setPaymentMethod}
							increaseQty={increaseQty}
							decreaseQty={decreaseQty}
							customerDetails={customerDetails}
							resetBilling={resetBilling}
							summary={summary} // ✅ full GST summary
							setDiscountRate={setDiscountRate}
							applyGST={applyGST}
							setApplyGST={setApplyGST}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BillingScreen;
