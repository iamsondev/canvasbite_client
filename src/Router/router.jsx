import {
  createBrowserRouter,

} from "react-router";
import RootLayouts from "../Layouts/RootLayouts";
import Home from "../Pages/Home/Home";
import Register from "../Shared/Register";
import Login from "../Shared/Login";



const router = createBrowserRouter([
  {
    path: "/",
    Component:RootLayouts,
    children:[
      {
        index:true,
        Component:Home
      },
      {
        path:'allFoodPage'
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