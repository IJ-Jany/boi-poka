import React from 'react';
import { createBrowserRouter } from "react-router";
import Error from '../Pages/Error/Error';
import Home from '../Pages/Home/Home';
import Root from '../Pages/roots/Root';
import About from '../Pages/About/About';
import BookDetails from '../Pages/BookDetails/BookDetails';
import ReadList from '../Pages/ReadList/ReadList';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
    children:[
        {
            index:true,
             path: "/",
            Component:Home,
            loader:()=>fetch('booksData.json')
        },
        {
          path: "/about",
            Component:About,  
        },
          {
          path: "/bookDetails/:id",
            Component:BookDetails, 
             loader:()=>fetch('booksData.json') 
        },
        {
          path:'readList',
          Component: ReadList,
          loader:()=>fetch('booksData.json') 
        }
    ]
  },
]);