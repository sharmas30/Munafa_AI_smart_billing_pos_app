import React, { useState } from "react";
import "../css/Login.css";
import {
	getValueFromDatabase,
	loginUser,
} from "../apiIntegration/databaseConnection";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import LoaderComponentForScreens from "../component/LoaderComponentForScreens";

const Login = () => {
	const [loading, setLoading] = useState(false);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();

	const handleLogin = async () => {
		setLoading(true);
		try {
			const userCred = await loginUser(email, password);
			const uid = userCred.user.uid;

			// Fetch shop details
			const shopDetails = await getValueFromDatabase(
				`shopSettings/${uid}`,
			);
			localStorage.setItem("shopSettings", JSON.stringify(shopDetails));
			toast.success("Login Successful");
			setTimeout(() => {
				setLoading(false);
				navigate("/home");
			}, 900);
		} catch (err) {
			console.log("ERROR", err.message);
			setLoading(false);
			toast.error("Login failed, please provide correct credential");
		}
	};

	return (
		<div className="login-container">
			<ToastContainer />
			{loading && <LoaderComponentForScreens />}
			<div className="login-card">
				<div className="text-center h4">
					<span>🔐</span>
				</div>
				<h2> Login to Shop Manager</h2>
				<p>Enter your email & password to continue</p>

				<div className="login-group">
					<label>Email</label>
					<input
						placeholder="Enter email"
						onChange={(e) => setEmail(e.target.value)}
					/>
				</div>

				<div className="login-group">
					<label>Password</label>
					<input
						type="password"
						placeholder="Enter password"
						onChange={(e) => setPassword(e.target.value)}
					/>
				</div>

				<button className="login-btn" onClick={handleLogin}>
					Login
				</button>
				<div className="register-section pt-2">
					<p>
						Don't have an account?{" "}
						<Link to="/register">Register</Link>
					</p>
				</div>
			</div>
		</div>
	);
};

export default Login;
