import React from 'react'
import Gallery from './components/Gallery'
import CreatePost from './components/CreatePost'
import { Routes , Route, BrowserRouter} from "react-router"


const App = () => {
  return (
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/create-post" element={<CreatePost/>}/>
        <Route path="/" element={<Gallery/>}/>
      </Routes>
    </BrowserRouter>
  </>
  )
}

export default App