import React, { useEffect, useState } from 'react'
import Header from '../header/header'
import BlogPost from '../blogpost/blogpost'
import Footer from '../footer/footer'
import { useParams } from 'react-router'
import BlogPostsPage from './BlogPostsPage'
import axios from 'axios'
import './blogpostspage.css'




function IndividualPostPage(){
    const {post_id} = useParams();
    console.log({post_id});

    const [post, setPost] = useState();
    

    
    /* Fetching the specific post using axios */
    useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/posts/${post_id}`)
        .then(response => setPost(response.data))
        .catch(error => console.error('Error fetching posts:', error));
    }, [post_id]);

    const [users, setUsers] = useState();

    /* Fetching the users using axios */
    useEffect(() => {
            axios.get(`https://jsonplaceholder.typicode.com/users/`)
            .then(response => setUsers(response.data))
            .catch(error => console.error('Error fetching posts:', error));
    }, []);

    /* Find the user */

    

    

    const user = users && (users.find(u => u.id === post?.userId));

    console.log(user);
    

    

    return (
        <div>
            <Header />
                <div className="blogsection">
                    {(!post || !user) && <p className='loading'>Loading....</p>}
                    {post && user && <BlogPost title={post.title} body = {post.body} author = {user.name}/>}
                </div>
            <Footer />
        </div>
    )
}

export default IndividualPostPage;