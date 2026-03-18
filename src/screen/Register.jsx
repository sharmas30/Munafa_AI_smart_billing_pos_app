import React, { useState } from "react";
import "../css/Register.css";
import {
	registerUser,
	setValueToDatabase,
} from "../apiIntegration/databaseConnection";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import LoaderComponentForScreens from "../component/LoaderComponentForScreens";

const Register = () => {
	const [data, setData] = useState({});
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleChange = (e) => {
		setData({ ...data, [e.target.name]: e.target.value });
	};

	const handleRegister = async () => {
		setLoading(true);
		try {
			if (!data.email || !data.password || !data.shopName) {
				toast.error("Required fields missing");
				setLoading(false);
				return;
			}

			// ✅ Firebase Auth Registration
			const userCred = await registerUser(data.email, data.password);
			const uid = userCred.user.uid;
			// ✅ REMOVE PASSWORD before saving anywhere
			const { password, ...safeData } = data;
			// ✅ Save shop details in Firebase DB
			await setValueToDatabase(`shopSettings/${uid}`, {
				...safeData,
				uid,
				createdAt: new Date().toISOString(),
			});

			// ✅ Save locally (without password)
			localStorage.setItem(
				"shopSettings",
				JSON.stringify({ ...safeData, uid }),
			);
			toast.success("Shop Registered Successfully 🎉");
			setLoading(false);
			navigate("/home");
		} catch (err) {
			console.error(err);
			setLoading(false);
			toast.error("Registrartion Failed recheck all inputs");
		}
	};

	return (
		<div className="register-container">
			<ToastContainer />
			{loading && <LoaderComponentForScreens />}
			<div className="register-card">
				<h2>🏪 Shop Registration</h2>

				<div className="register-grid">
					<div className="register-group">
						<label>Shop Name</label>
						<input name="shopName" onChange={handleChange} />
					</div>

					<div className="register-group">
						<label>Owner Name</label>
						<input name="ownerName" onChange={handleChange} />
					</div>

					<div className="register-group">
						<label>Email</label>
						<input name="email" onChange={handleChange} />
					</div>

					<div className="register-group">
						<label>Password</label>
						<input
							type="password"
							name="password"
							onChange={handleChange}
						/>
					</div>

					<div className="register-group">
						<label>Phone</label>
						<input name="phone" onChange={handleChange} />
					</div>

					<div className="register-group">
						<label>Currency</label>
						<input
							name="currency"
							defaultValue="INR"
							onChange={handleChange}
						/>
					</div>

					<div className="register-group full-width">
						<label>Address</label>
						<input name="address" onChange={handleChange} />
					</div>
				</div>

				<div className="section-title">🏦 Bank Details</div>

				<div className="register-grid">
					<div className="register-group">
						<label>Bank Name</label>
						<input name="bankName" onChange={handleChange} />
					</div>

					<div className="register-group">
						<label>Account Holder Name</label>
						<input
							name="accountHolderName"
							onChange={handleChange}
						/>
					</div>

					<div className="register-group">
						<label>Account Number</label>
						<input name="accountNumber" onChange={handleChange} />
					</div>

					<div className="register-group">
						<label>IFSC Code</label>
						<input name="ifsc" onChange={handleChange} />
					</div>
				</div>

				<button className="register-btn" onClick={handleRegister}>
					Register Shop
				</button>
				<div className="register-section pt-2">
					<p>
						Already have an account? <Link to="/login">Login</Link>
					</p>
				</div>
			</div>
		</div>
	);
};

export default Register;
