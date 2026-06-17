import React, { useState, useEffect } from 'react'
import axios from "axios"
import CreatePost from './CreatePost';


const Gallery = () => {
  const [posts, setPosts] = useState([{
    "_id": "1",
    " image": "https://unsplash.com/photos/milky-way-and-mountains-reflected-in-a-serene-lake-HUYPJupBvwE",
    "caption": "Caption",
  }]);


  useEffect(() => {
    axios.get("http://localhost:3000/gallery").then((res) => {
      console.log(res.data)
      // setPosts(res.data.post)
      fetchPosts();
    })
  }, [])


    const fetchPosts = async () => {
    const res = await axios.get("http://localhost:3000/gallery");
  
    setPosts(res.data.post);
    
   
  };



    const handleDelete = async (id) => {
       console.log("Deleting:", id);
    try {
      await axios.delete(`http://localhost:3000/delete/${id}`);

      // Remove deleted post from UI
      setPosts(posts.filter((post) => post._id !== id));

      alert("Post Deleted Successfully ✅");
    } catch (error) {
      console.log(error);
      alert("Failed to Delete ❌");
    }
  };

 

  return (
    <div className="gallery">
      <h1>My Gallery</h1>
      <div className="btn-container">
        <button className="btn" onClick={() => window.location.href = "/create-post"}>
          Add Post
        </button>
      </div>

      <div className="gallery-container">


        {posts?.map((post) => (
          <div key={post._id} className="card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>

            <button className='delete-btn' onClick={() => handleDelete(post._id)}>
      Delete
      
    </button>
          </div>

        ))}



      </div>
    </div>
  );

}

export default Gallery