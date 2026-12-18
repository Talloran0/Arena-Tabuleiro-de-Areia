import './Header.css'
import { Link, useLocation } from 'react-router-dom'
import logoBola from '../assets/logo_bola.png'

const Header = () => {
  const location = useLocation()

  const inicioAtivo = location.pathname === '/' && !location.hash
  const modalidadesAtivo = location.pathname === '/' && location.hash === '#modalidades'
  const sobreAtivo = location.pathname === '/' && location.hash === '#sobre'
  const climaAtivo = location.pathname === '/clima'

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Voltar para o início">
        <img className="brand-mark" src={logoBola} alt="" />
        <span className="brand-copy">
          <strong>ARENA TABULEIRO DE AREIA</strong>
          <small>ESPORTES DE AREIA</small>
        </span>
      </Link>

      <nav className="main-nav">
        <Link className={`nav-link ${inicioAtivo ? 'active' : ''}`} to="/">Início</Link>
        <Link className={`nav-link ${modalidadesAtivo ? 'active' : ''}`} to="/#modalidades">Modalidades</Link>
        <Link className={`nav-link ${sobreAtivo ? 'active' : ''}`} to="/#sobre">Sobre</Link>
        <Link className={`nav-link ${climaAtivo ? 'active' : ''}`} to="/clima">Clima</Link>
      </nav>

      <Link className="header-button" to="/cadastro">Cadastre-se</Link>
    </header>
  )
}

export default Header
