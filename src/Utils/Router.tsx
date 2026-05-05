import { createBrowserRouter } from 'react-router-dom';
import Layout from '../Components/Layout';
import Home from '../Pages/HomePage';
import About from '../Pages/AboutPage';
import Pricing from '../PricingPage';
import Contact from '../Pages/ContactPage';
import Blog from '../Pages/BlogPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      //{ path: 'tools', element: <Tools /> },
      { path: 'pricing', element: <Pricing /> },
      { path: 'contact', element: <Contact /> },
      { path: 'blog', element: <Blog /> }
    ],
    errorElement: <Layout />
  },
]);