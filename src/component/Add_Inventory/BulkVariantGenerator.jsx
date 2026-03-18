import React, { useState } from "react";
import { COLORS, SIZES } from "../../constant/size_color_values";

// const SIZES = [
// 	"XS",
// 	"S",
// 	"M",
// 	"L",
// 	"XL",
// 	"XXL",
// 	"XXXL",
// 	"28",
// 	"30",
// 	"32",
// 	"34",
// 	"36",
// 	"38",
// 	"40",
// 	"42",
// ];
// const COLORS = [
// 	"Black",
// 	"White",
// 	"Navy",
// 	"Red",
// 	"Blue",
// 	"Green",
// 	"Gray",
// 	"Brown",
// 	"Purple",
// 	"Pink",
// ];

const BulkVariantCreator = ({ setVariants, formData, editId }) => {
	const [selectedSizes, setSelectedSizes] = useState([]);
	const [selectedColors, setSelectedColors] = useState([]);

	const toggleSelect = (value, list, setList) => {
		setList((prev) =>
			prev.includes(value)
				? prev.filter((v) => v !== value)
				: [...prev, value],
		);
	};

	const generateVariants = () => {
		if (!formData.categoryId) {
			alert("Please select category first");
			return;
		}

		const combinations = [];

		selectedSizes.forEach((size) => {
			selectedColors.forEach((color) => {
				const variantKey = `${formData.categoryId}|${size}|${color}`;

				combinations.push({
					size,
					color,
					stockQty: 1,
					reorder: 0,
					variantKey,
					barcode: variantKey,
				});
			});
		});

		setVariants((prev) => {
			const map = new Map();

			prev.forEach((v) => {
				map.set(v.variantKey, { ...v });
			});

			combinations.forEach((combo) => {
				if (map.has(combo.variantKey)) {
					const existing = map.get(combo.variantKey);
					existing.stockQty =
						Number(existing.stockQty) + Number(combo.stockQty);
				} else {
					map.set(combo.variantKey, combo);
				}
			});

			return Array.from(map.values());
		});

		setSelectedSizes([]);
		setSelectedColors([]);
	};

	return (
		<div className="bulk-box">
			<h3>⚡ Bulk Variant Creator</h3>

			<p>Select Sizes</p>
			<div className="tag-grid">
				{SIZES.map((s) => (
					<button
						key={s}
						className={
							selectedSizes.includes(s) ? "tag active" : "tag"
						}
						onClick={() =>
							toggleSelect(s, selectedSizes, setSelectedSizes)
						}
					>
						{s}
					</button>
				))}
			</div>

			<p className="pt-4">Select Colors</p>
			<div className="tag-grid">
				{COLORS.map((c) => (
					<button
						key={c}
						className={
							selectedColors.includes(c) ? "tag active" : "tag"
						}
						onClick={() =>
							toggleSelect(c, selectedColors, setSelectedColors)
						}
					>
						{c}
					</button>
				))}
			</div>

			<p>
				You will create:{" "}
				<b>{selectedSizes.length * selectedColors.length} variants</b>
			</p>

			<button
				className="Buttonclass"
				onClick={generateVariants}
				disabled={editId}
			>
				Generate Variants
			</button>
		</div>
	);
};

export default BulkVariantCreator;
