import { useState } from "react";
import { getAuth } from "../../context/getAuth";
import { useNavigate } from "react-router";

function Login() {
	const navigate = useNavigate();

	// Getting the login function from AuthContext.jsx
	const auth = getAuth();
	const login = auth.login;
	console.log(auth);

	// Creating the state for both username and passowrd to be changed by a form
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();

		// Returns true if the entered credentials are correct

		const correctEntry = login(username, password);

		if (!correctEntry) {
			alert("Invalid Credentials");
		} else {
			navigate("/posts");
		}
	};

	return (
		<div className="loginDiv">
			<h3>Login:</h3>

			<form className="loginForm" onSubmit={handleSubmit}>
				<div className="loginInputs">
					<p>Username</p>
					<input
						type="text"
						placeholder="Username"
						className="usernameInput"
						value={username ?? ""}
						onChange={(e) => setUsername(e.target.value)}
					/>
					<p>Password</p>
					<input
						type="password"
						placeholder="Password"
						className="passwordInput"
						value={password ?? ""}
						onChange={(e) => setPassword(e.target.value)}
					/>
				</div>
				<p className="mustLog">
					You must log in if you want to contribute to posts.
				</p>

				<button type="submit">Login</button>
			</form>
		</div>
	);
}

export default Login;
