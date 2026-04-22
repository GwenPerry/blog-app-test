import { getAuth } from "../../context/getAuth";
import Header from "../header/header";
import Footer from "../footer/footer";
import Login from "../login/Login";
import Welcome from "./Welcome";
import "./Homepage.css";

function HomePage() {
	// Create the homepage here
	return (
		<div className="homePage">
			<Header />
			<div className="homepageInternals">
				<Welcome />
				<Login />
			</div>
			<Footer />
		</div>
	);
}

export default HomePage;
