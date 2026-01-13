import {CreateBrowserRouter, RouterProvider} from "react-router-dom"
import './App.css'
import Home from './components/Home'
import Navbar from "./components/Navbar"

const router = CreateBrowserRouter(
  {
    path: "/",
    element: <Home />,
  },
)



function App() {

  return (
    <>
    <h1>Product Page</h1>
    <Navbar/>

    <RouterProvider router={router} />;
    </>
  )
}

export default App
