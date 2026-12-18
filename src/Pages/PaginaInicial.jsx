import { Link } from 'react-router-dom'
import ApresentacaoArena from '../components/ApresentacaoArena'
import ModalidadeCard from '../components/ModalidadeCard'
import SobreArena from '../components/SobreArena'

import beachTennis from '../assets/beach_tennis.jpg'
import voleiPraia from '../assets/volei_praia.jpg'
import futevolei from '../assets/futevolei.jpg'

const PaginaInicial = () => {
  const modalidades = [
    {
      nome: 'Beach Tennis',
      descricao: 'Uma mistura de tênis, agilidade e muita diversão na areia! Com raquetes e uma bolinha, o objetivo é fazer a bola passar por cima da rede sem deixá-la cair no seu lado da quadra. Chame sua dupla e venha descobrir por que esse esporte conquista tantos jogadores.',
      imagem: beachTennis
    },
    {
      nome: 'Vôlei de Praia',
      descricao: 'Trabalho em equipe, bons saques e disputas ponto a ponto! No vôlei de praia, você e seu time precisam de sintonia e estratégia para manter a bola no ar e superar os adversários. Reúna os amigos, monte sua equipe e venha aproveitar cada partida na areia.',
      imagem: voleiPraia
    },
    {
      nome: 'Futevôlei',
      descricao: 'Já imaginou jogar vôlei usando os pés, a cabeça e o peito para controlar a bola? Essa é a proposta do futevôlei, um esporte que combina habilidade, coordenação e espírito de equipe. Junte sua dupla, entre em quadra e venha mostrar seu talento na areia!',
      imagem: futevolei
    }
  ]

  return (
    <main>
      <ApresentacaoArena />

      <section className="modalidades-section" id="modalidades">
        <div className="section-heading">
          <h2>Nossas modalidades</h2>
          <Link to="/#modalidades">Ver todas <span>→</span></Link>
        </div>

        <div className="modalidades-lista">
          {modalidades.map((modalidade) => (
            <ModalidadeCard
              key={modalidade.nome}
              nome={modalidade.nome}
              descricao={modalidade.descricao}
              imagem={modalidade.imagem}
            />
          ))}
        </div>
      </section>

      <SobreArena />
    </main>
  )
}

export default PaginaInicial
