import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [estados, setEstados] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const buscarEstados = async () => {
      try {
        const response = await fetch(
          'https://servicodados.ibge.gov.br/api/v1/localidades/estados',
        )

        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`)
        }

        const dados = await response.json()
        setEstados(dados)
      } catch (error) {
        setErro(error.message)
        console.error('Erro ao buscar estados:', error)
      } finally {
        setCarregando(false)
      }
    }

    buscarEstados()
  }, [])

  return (
    <main className="estados-container">
      <h1>Estados Brasileiros</h1>

      {carregando && <p className="status">Carregando estados...</p>}
      {erro && <p className="status erro">Não foi possível carregar os estados: {erro}</p>}

      {!carregando && !erro && (
        <ul className="lista-estados">
          {estados.map((estado) => (
            <li key={estado.id}>
              {estado.nome} ({estado.sigla})
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
