import React from "react";
import CreatableSelect from "react-select/creatable";
import { pushValueToDatabase } from "../../apiIntegration/databaseConnection";

const ColorSelect = ({ value, colors, onChange }) => {
	// When User Creates New Color
	const handleCreate = async (inputValue) => {
		const formatted =
			inputValue.charAt(0).toUpperCase() +
			inputValue.slice(1).toLowerCase();

		const newColor = {
			name: formatted,
			label: formatted,
			value: formatted,
			hex: "#cccccc", // TODO: later add color picker
		};

		// Save to Firebase
		await pushValueToDatabase("colors", newColor);
	};

	// Custom UI
	const formatOptionLabel = (color) => (
		<div style={{ display: "flex", alignItems: "center", gap: 10 }}>
			<div
				style={{
					width: 14,
					height: 14,
					borderRadius: "50%",
					backgroundColor: color.hex,
					border: "1px solid #ccc",
				}}
			/>
			<span>{color.label}</span>
		</div>
	);

	return (
		<CreatableSelect
			options={colors}
			value={value}
			onChange={onChange}
			onCreateOption={handleCreate}
			formatOptionLabel={formatOptionLabel}
			placeholder="Select or type color"
		/>
	);
};

export default ColorSelect;
