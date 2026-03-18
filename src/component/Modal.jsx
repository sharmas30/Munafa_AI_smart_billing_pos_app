import React from "react";

const Modal = ({ isOpen, onClose, title, children, width = "600px" }) => {
	if (!isOpen) return null;

	return (
		<div style={styles.overlay} onClick={onClose}>
			<div
				style={{ ...styles.modal, width }}
				onClick={(e) => e.stopPropagation()}
			>
				<div style={styles.header}>
					<h3>{title}</h3>
					<button onClick={onClose} style={styles.closeBtn}>
						×
					</button>
				</div>

				<div style={styles.body}>{children}</div>
			</div>
		</div>
	);
};

const styles = {
	overlay: {
		position: "fixed",
		top: 0,
		left: 0,
		width: "100vw",
		height: "100vh",
		background: "rgba(0,0,0,0.5)",
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		zIndex: 10000000,
	},
	modal: {
		background: "#fff",
		borderRadius: "8px",
		padding: "16px",
		boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
	},
	header: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		// borderBottom: "1px solid #ddd",
		paddingBottom: "8px",
	},
	body: {
		marginTop: "10px",
	},
	closeBtn: {
		border: "none",
		background: "transparent",
		fontSize: "22px",
		cursor: "pointer",
	},
};

export default Modal;
