import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LayoutPrincipal from '../components/LayoutPrincipal'
import PaginaInicial from '../Pages/PaginaInicial'
import PaginaCadastro from '../Pages/PaginaCadastro'
import PaginaClima from '../Pages/PaginaClima'

const router = createBrowserRouter([
  {
    path: '/',
    element: <LayoutPrincipal />,
    children: [
      {
        index: true,
        element: <PaginaInicial />
      },
      {
        path: 'cadastro',
        element: <PaginaCadastro />
      },
      {
        path: 'clima',
        element: <PaginaClima />
      }
    ]
  }
])

const Rotas = () => {
  return <RouterProvider router={router} />
}

export default Rotas
