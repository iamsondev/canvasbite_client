import {
  createBrowserRouter,

} from "react-router";
import RootLayouts from "../Layouts/RootLayouts";
import Home from "../Pages/Home/Home";
import Register from "../Shared/Register";
import Login from "../Shared/Login";
import GalleryPage from "../Shared/GalleryPage";
import AllFoodPage from "../Shared/AllFoodPage"
import AddFood from "../Pages/Owner/AddFood";
import axios from "axios";




const router = createBrowserRouter([
  {
    path: "/",
    Component:RootLayouts,
    children:[
      {
        index:true,
        loader: ()=> axios(`${import.meta.env.VITE_API_URL}/foods`),
        Component:Home
      },
      {
        path:'allFoodPage',
        Component:AllFoodPage
      },
      {
        path:'gallery',
        Component:GalleryPage
      },
      {
        path:'addFood',
        Component:AddFood
      },
      {
        path:'register',
        Component:Register
      },
      {
         path:'login',
         Component:Login
      },
    ]
  },
]);

export default router;