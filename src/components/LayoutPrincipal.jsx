import './LayoutPrincipal.css'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

const LayoutPrincipal = () => {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const destino = document.getElementById(location.hash.substring(1))

      if (destino) {
        destino.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.pathname, location.hash])

  return (
    <div className="app-shell">
      <Header />
      <div className="pagina-conteudo">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default LayoutPrincipal
