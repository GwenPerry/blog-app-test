import { useState } from "react";
import "./App.css";
import "./components/footer/footer.css";
import "./components/header/header.css";
import BlogPost from "./components/blogpost/blogpost";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import IndividualPostPage from "./components/blog/IndividualPostPage";
import { Route, Routes } from "react-router-dom";
import ContactPage from "./components/contact/ContactPage";
import BlogPostsPage from "./components/blog/BlogPostsPage";
import HomePage from "./components/homepage/HomePage";
import { Authentication } from "./context/Authentication";
import ProtectedPage from "./components/ProtectedPage/ProtectedPage";

function App() {
	return (
		<Authentication>
			<div className="appdiv">
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/posts" element={<BlogPostsPage />} />
					<Route
						path="/contact"
						element={
							<ProtectedPage>
								<ContactPage />
							</ProtectedPage>
						}
					/>
					<Route path="/posts/:post_id" element={<IndividualPostPage />} />
				</Routes>
				{/*<IndividualPostPage />*/}
			</div>
		</Authentication>
	);
}

export default App;
