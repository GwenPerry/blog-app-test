import React from 'react';
import { Link } from 'react-router';
import BlogPost from '../blogpost/blogpost';
import './blogpost.css'

function PostList({posts}) {

    console.log(posts[0]);

    /*<BlogPost title = {post.title} body = {post.body}/>*/

    /*<Link to="/posts/1" className='link'>Post 1</Link>
                <Link to="/posts/2" className='link'>Post 2</Link>
                <Link to="/posts/3" className='link'>Post 3</Link>*/


    return (
        <div>
                <div className="postList">
                    <h2>Posts</h2>

                    {posts.map((post) => (
                        <div key={post.id} className="linkDiv">
                            <Link to={`/posts/${post.id}`} className='postLink'>{post.title}</Link>
                            <p className="contentPreview">{post.body.substring(0,50)}...</p>
                            
                        </div>
                    ))}
                
                <p>No more posts yet...</p>
                </div>
            
        </div>
    );
}

export default PostList;
