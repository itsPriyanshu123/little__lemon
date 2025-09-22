
import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import { Outlet } from "react-router-dom";
import Header from './src/Components/Header';
import Body from './src/Components/Body';
import Restaurant from './src/Components/Restaurant';
import About from './src/Components/About';
import Contact from './src/Components/Contact';
import Error from './src/Components/Error';
import About from './src/Components/About';
import Grocery from "./src/Components/Grocery";
import { lazy } from "react";
import Weather from "./src/Components/Weather";
import { Provider } from "react-redux";
import Store from "./src/Components/redux/store/index";


/* My Food App structure will look like this, 
            1) Header
                - Logo
                - Nav Items(right side)
                - Cart
            2) Body
                - Search bar
                - Restaurants List
                    - Restaurant card
                        - Image
                        - Name
                        - Rating
            3) Footer
                - Links
                - Copyrights
       
*/

// AppLayout component to render: Header, Body and Footer Component

const Grocery=lazy(()=>import('/src/Components/Grocery'));
const About = lazy(()=>('/src/Components/About'));
const AppLayout = () => {
  const [count, setCount] = React.useState(0);
  return (
    <React.Fragment>
      <Header  />
      <Outlet />
      {/* <Footer /> */}
    </React.Fragment>
  );
};
const router =createBrowserRouter([
  {
    path: "/",
    element:<AppLayout />,
    children:[
      {
        path: "/",
        element:<Body />,
      },
      {
        path: "/about",
        element: <Suspense fallback={<h1>loading.....</h1>}>
          <About />
        </Suspense>,
      },
      {
        path: "/contact",
        element:<Contact/>,
      },
      {
        path: "/restaurant/:id",
        element:<Restaurant/>,
      },
      {
        path: "/grocery",
        element: <Suspense fallback={<h1>loading....</h1>}>
        <Grocery />
      </Suspense>
      },
      {
        path: "/weather",
        element:<Weather/>,
      },
    ],
    errorElement:<Error />
  }

])
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={Store}>


<RouterProvider router={router}/>

  </Provider>
);
 