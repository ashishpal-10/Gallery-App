const express = require("express")
const multer = require("multer");
const uploadFile = require("./services/storage.service"); 
const postmodel = require("./models/post.model");
const cors = require("cors");

const app = express();
app.use(cors()); 
app.use(express.json());

const upload = multer({storage: multer.memoryStorage()})

app.post('/create-post',upload.single("image"), async (req,res)=>{
    console.log(req.body)
    console.log(req.file)

    const result = await uploadFile(req.file.buffer)
    console.log(result);
    
    const post = await postmodel.create({
        image:result.url,
        caption:req.body.caption
    })



    return res.status(201).json({
       message:"Post created successfully ",
       post,
    })
})

app.get("/gallery", async (req,res)=>{
    const post =  await postmodel.find()
    console.log(post)
   return  res.status(200).json({
        message:"Data fetched Successfully",
        post,
    })
})





app.delete("/delete/:id", async (req, res) => {
      console.log("Delete route hit");
  console.log("ID:", req.params.id);
  try {
    const { id } = req.params;
    console.log(id)
    const post = await postmodel.findByIdAndDelete(id);
console.log(post._id)

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }


    
    res.status(200).json({
      message: "Post deleted successfully",
      post,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
});


// app.patch("/update/:id", async (req, res) => {
//   console.log("Update route hit");
//   console.log("ID:", req.params.id);

// })







module.exports = app;