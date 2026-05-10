import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './projects/Layout'; 
import Home from './projects/Home';
import Blog from './projects/Blog';
import AboutUs from './projects/AboutUs';
import Careers from './projects/Careers';
import Courses from './projects/Courses';
import First from './projects/First';

export default function App() {
  const route = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <First />
        },
        {
          path: "home", 
          element: <Home />
        },
        {
          path: "blog", 
          element: <Blog />
        },
        {
          path: "aboutUs", 
          element: <AboutUs />
        },
        {
          path: "careers", 
          element: <Careers />
        },
        {
          path: "courses", 
          element: <Courses />
        },
        {
          path: "first", 
          element: <First />
        }


      ]
    }
  ]);
    
  return <RouterProvider router={route} />;
}