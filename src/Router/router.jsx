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
import FoodCardDetails from "../Pages/Home/FoodCardDetails";
import MyAddedFood from "../Pages/Owner/MyAddedFood";
import ErrorElement from "../Shared/ErrorElement";
import MyOrder from "../Pages/Owner/MyOrder";
import PrivateRoute from "./PrivateRoute";
import FoodPurchase from "../Shared/FoodPurchase";




const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    errorElement: <ErrorElement></ErrorElement>,
    children: [
      {
        index: true,
        loader: () => axios(`${import.meta.env.VITE_API_URL}/foods`),
        Component: Home
      },
      {
        path: 'allFoodPage',
        Component: AllFoodPage
      },
      {
        path: 'gallery',
        Component: GalleryPage
      },

      {
        path: '/foodCardDetails/:id',
        loader: async ({ params }) => {
          const res = await axios(`${import.meta.env.VITE_API_URL}/foods/${params.id}`);
          return res.data;
        },
        Component: FoodCardDetails
      },
      {
        path: 'foodPurchase/:id',
        element:(
          <PrivateRoute>
                <FoodPurchase></FoodPurchase>
          </PrivateRoute>
        ),
        loader: async ({ params }) => {
          const res = await axios(`${import.meta.env.VITE_API_URL}/foods/${params.id}`);
          return res.data;
        }
      },

      {
        path: 'addFood',
        element:<PrivateRoute>
             <AddFood></AddFood>
        </PrivateRoute>
      },
      {
        path: 'my-added-food/:email',
        loader: async ({ params }) => {
          const res = await axios(`${import.meta.env.VITE_API_URL}/my-added-food/${params.email}`);
          return res.data;
        },
        element:<PrivateRoute>
             <MyAddedFood></MyAddedFood>
        </PrivateRoute>,
      },
      {
         path:'/myOrder',
         element:<PrivateRoute>
             <MyOrder></MyOrder>
         </PrivateRoute>
      },
      {
        path: 'register',
        Component: Register
      },
      {
        path: 'login',
        Component: Login
      },
    ]
  },
]);

export default router;