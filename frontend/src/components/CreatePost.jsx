import React from 'react'
import { useState, useEffect } from "react";
import axios from "axios"

const CreatePost = () => {

  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
 

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("image", image);
    formData.append("caption", caption);




  await axios.post(
  "http://localhost:3000/create-post",
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }).then((res)=>{
      alert("Post Created Successfully ✅")
      e.target.reset();
  }).catch((err)=>{
    console.log("Error Creating Post ❌")
  })

  }



  return (
    <div className="main-container">
    <form className="gallery-form" onSubmit={handleSubmit}>
      <h2>Upload Image</h2>

      <div className="form-group">
        <label>Choose Image</label>
        <input
          type="file"
            name="image"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />
      </div>

      <div className="form-group">
        <label>Caption</label>
        <input
          type="text"
          placeholder="Enter image caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
      </div>

      <button type="submit">Submit</button>

     
    </form>

    </div>
  );
}





export default CreatePost