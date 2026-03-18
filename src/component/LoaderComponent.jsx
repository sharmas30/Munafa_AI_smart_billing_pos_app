import React from "react";
import "../css/LoaderComponent.css";

const LoaderComponent = ({ text = "Loading..." }) => {
	return (
		<div className="loader-overlay">
			<div className="loader-box">
				<div className="spinner"></div>
				<p>{text}</p>
			</div>
		</div>
	);
};

export default LoaderComponent;
