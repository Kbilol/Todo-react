import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'



import {
  DashboardPage
} from "./pages/dashboard.jsx"

import {
  SearchPage,
} from "./pages/search.jsx";

import{
  Completed,
}from"./pages/completed.jsx";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import { Layout } from './components/layout.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />, 
    children: [
      {
        index: true, 
        element: <DashboardPage />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'search',
        element: <SearchPage />,
      },
      {
        path:'completed',
        element:<Completed/>
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
    
  </StrictMode>,
)