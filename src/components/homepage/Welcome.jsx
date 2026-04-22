import { useNavigate } from "react-router";

function Welcome() {
	const navigate = useNavigate();
	return (
		<div className="homepageWelcome">
			<h3>Welcome to my blog!</h3>
			<p className="explore">
				Explore posts here:{" "}
				<button onClick={() => navigate("/posts")}>Go to posts</button>
			</p>

			<h4>About my blog:</h4>
			<p>
				My name is Gwen, and this is my blog! Here, people can come together to
				post about whatever they want! If you want to interact with posts, you
				need to log in first.
			</p>

			<p>
				Contact me about my blog <a href="/contact">here! </a> (You must be
				logged in to send a message.)
			</p>
		</div>
	);
}

export default Welcome;
