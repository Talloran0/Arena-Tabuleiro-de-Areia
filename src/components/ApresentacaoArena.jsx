import './ApresentacaoArena.css'
import { Link } from 'react-router-dom'
import destaqueVolei from '../assets/destaque_volei.jpg'

const ApresentacaoArena = () => {
  return (
    <section className="apresentacao-arena">
      <div className="apresentacao-conteudo">
        <p className="tag">ESPORTE • SAÚDE • DIVERSÃO</p>
        <h1>Sua próxima partida<br />começa aqui.</h1>
        <p className="apresentacao-descricao">
          Venha jogar, se movimentar e aproveitar bons momentos na areia.
          Encontre seu esporte favorito e reúna a galera para a próxima partida.
        </p>
        <Link className="primary-button apresentacao-botao" to="/cadastro">
          Cadastre-se agora <span>→</span>
        </Link>
      </div>
      <div className="apresentacao-imagem" style={{ backgroundImage: `url(${destaqueVolei})` }} />
    </section>
  )
}

export default ApresentacaoArena
