import { useState } from 'react'
import './App.css'
import './components/footer/footer.css'
import './components/header/header.css'
import BlogPost from './components/blogpost/blogpost'
import Header from './components/header/header'
import Footer from './components/footer/footer'
import IndividualPostPage from './components/blog/IndividualPostPage'
import { Route, Routes } from 'react-router'
import ContactPage from './components/contact/ContactPage'
import BlogPostsPage from './components/blog/BlogPostsPage'


function App() {
  return(
    <div className="appdiv">
      <Routes>
        <Route path="/" element={<BlogPostsPage/>}/>
        <Route path="/contact" element={<ContactPage/>}/>
        <Route path="/posts/:post_id" element={<IndividualPostPage/>}/>
      </Routes>
        {/*<IndividualPostPage />*/}
    </div>

    
  );
}
  

export default App
