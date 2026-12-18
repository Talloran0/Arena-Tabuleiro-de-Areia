import './PaginaClima.css'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { URL_API_CLIMA, LOCALIZACAO_ARENA } from '../Config/clima'

const PaginaClima = () => {
  const [clima, setClima] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const buscarClima = async () => {
      try {
        const resposta = await axios.get(URL_API_CLIMA, {
          params: {
            latitude: LOCALIZACAO_ARENA.latitude,
            longitude: LOCALIZACAO_ARENA.longitude,
            current: 'temperature_2m,wind_speed_10m',
            wind_speed_unit: 'kmh',
            timezone: 'America/Fortaleza'
          }
        })

        if (!resposta.data.current) {
          throw new Error('Os dados do clima não foram encontrados.')
        }

        setClima(resposta.data.current)
      } catch {
        setErro('Não foi possível carregar as informações do clima. Verifique sua conexão e tente novamente.')
      } finally {
        setCarregando(false)
      }
    }

    buscarClima()
  }, [])

  const obterRecomendacao = (velocidadeVento) => {
    if (velocidadeVento >= 30) {
      return {
        tipo: 'alerta',
        titulo: 'Atenção aos ventos fortes',
        texto: 'O vento está intenso e pode atrapalhar o controle da bola. Avalie as condições antes de iniciar uma partida.'
      }
    }

    if (velocidadeVento >= 20) {
      return {
        tipo: 'atencao',
        titulo: 'Atenção às condições do vento',
        texto: 'Há uma brisa moderada na região. A prática pode acontecer, mas vale observar como o vento interfere no jogo.'
      }
    }

    return {
      tipo: 'favoravel',
      titulo: 'Condições favoráveis para jogar',
      texto: 'A velocidade do vento está baixa no momento, o que tende a favorecer as partidas ao ar livre.'
    }
  }

  const recomendacao = clima ? obterRecomendacao(clima.wind_speed_10m) : null

  return (
    <main className="clima-pagina">
      <div className="clima-cabecalho">
        <p className="tag">ACOMPANHE AS CONDIÇÕES DO TEMPO</p>
        <h1>Clima na Arena</h1>
        <p>Confira a temperatura e a velocidade do vento antes de organizar sua próxima partida.</p>
        <span className="clima-local">{LOCALIZACAO_ARENA.nome}</span>
      </div>

      {carregando && (
        <div className="clima-status" role="status">
          Carregando as condições climáticas...
        </div>
      )}

      {erro && (
        <div className="clima-status clima-erro" role="alert">
          {erro}
        </div>
      )}

      {clima && recomendacao && (
        <section className="clima-conteudo" aria-live="polite">
          <div className="clima-dados">
            <article className="clima-card temperatura-card">
              <span className="clima-card-titulo">Temperatura atual</span>
              <strong>{Number(clima.temperature_2m).toFixed(1)} °C</strong>
              <span className="clima-card-descricao">Temperatura do ar na região</span>
            </article>

            <article className="clima-card vento-card">
              <span className="clima-card-titulo">Velocidade do vento</span>
              <strong>{Number(clima.wind_speed_10m).toFixed(1)} km/h</strong>
              <span className="clima-card-descricao">Velocidade registrada no momento</span>
            </article>
          </div>

          <div className={`clima-recomendacao ${recomendacao.tipo}`}>
            <h2>{recomendacao.titulo}</h2>
            <p>{recomendacao.texto}</p>
          </div>

        </section>
      )}

    </main>
  )
}

export default PaginaClima
