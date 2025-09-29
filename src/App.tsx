import { lazy, Suspense } from "react"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./components/Layout"

const Home = lazy(() => import("./pages/Home"))
const About = lazy(() => import("./pages/About"))
const Contact = lazy(() => import("./pages/Contact"))
const Login = lazy(() => import("./pages/Login"))
const Deafault = lazy(() => import("./pages/Deafault"))

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/contact/:id",
    element: <Contact />
  },
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Deafault />
      },
      {
        path: "/home",
        element: <Home />
      },
      {
        path: "/about",
        element: <About />
      }
    ]
  }
])

const App = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App

// import { BrowserRouter, Routes, Route } from "react-router-dom"
// import Deafault from "./pages/Deafault"
// import Layout from "./components/Layout"
// import { lazy, Suspense } from "react"

// const Home = lazy(() => import("./pages/Home"))
// const About = lazy(() => import("./pages/About"))
// const Contact = lazy(() => import("./pages/Contact"))
// const Login = lazy(() => import("./pages/Login"))
// export default function App() {
//   return (
//     <BrowserRouter>
//       <Suspense fallback={<div>Loading...</div>}>
//         {/* <Header /> */}
//         <Routes>
//           {/* with layout */}
//           <Route path="/" element={<Layout />}>
//             <Route index element={<Deafault />} />
//             <Route path="home" element={<Home />} />
//             <Route path="about" element={<About />} />
//           </Route>

//           {/* no layout */}
//           <Route path="/login" element={<Login />} />

//           {/* <Route path="/contact/me" element={<About />} /> */}
//           <Route path="/contact/:id" element={<Contact />} />
//         </Routes>
//       </Suspense>
//     </BrowserRouter>
//   )
// }
