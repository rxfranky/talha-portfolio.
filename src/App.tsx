import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Homepage from './pages/Homepage/homepage'
import RootComponent from './components/root-component'
import Projects from './pages/projects'
import Error from './pages/error'
import Contact from './pages/contacts'


const router = createBrowserRouter([
  {
    path: '/',
    Component: RootComponent,
    children: [
      {
        index: true,
        Component: Homepage,
        ErrorBoundary: Error
      },
      {
        path: 'projects',
        Component: Projects,
        ErrorBoundary: Error
      },
      {
        path: 'contact',
        Component: Contact,
        ErrorBoundary: Error
      }
    ]
  }
])

export default function App() {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}