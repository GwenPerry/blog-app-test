import { Link } from "react-router";
import "./header.css";
import { getAuth } from "../../context/getAuth";

function Header() {
	const auth = getAuth();
	const logout = auth.logout;
	const isAuthenticated = auth.isAuthenticated;
	const username = "Gwen";
	return (
		<header className="header">
			<h1>Gwen's Blog</h1>

			<nav className="navBar">
				<Link to="/">Home</Link>
				<Link to="/posts">Posts</Link>
				<Link to="/contact">Contact</Link>
			</nav>

			{isAuthenticated ? (
				<div className="loggedAsUser">
					<p className="loginAs">
						Logged in as <span className="loggedUser">{username}</span>
					</p>

					<button className="logoutButton" onClick={logout}>
						Log out
					</button>
				</div>
			) : (
				<div className="loggedAsUser">
					<p className="loginAs">Not currently logged in.</p>
				</div>
			)}
		</header>
	);
}

export default Header;
