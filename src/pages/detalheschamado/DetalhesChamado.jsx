import { useParams } from 'react-router-dom'
import api from '../../services/api'
import { useEffect, useState } from 'react'
import styles from './DetalhesChamado.module.css'

export default function DetalhesChamado() {
  const dataAtual = new Date().toLocaleString("pt-BR")
  const { id } = useParams()
  const [status, setStatus] = useState("")
  const [texto, setTexto] = useState("")
  const [chamadoDetalhes, setChamadoDetalhes] = useState()
  const [msgToUser, setMsgToUser] = useState("")
  const [historic, setHistoric] = useState([])

  async function DetailsTicket(){
   
    const response = await api.get(`detalhes_chamado.php?id=${id}`)

    setChamadoDetalhes(response.data.chamado)
    console.log(response.data.chamado)

    setHistoric(response.data.historico)
    console.log(response.data.historico)

    setStatus(response.data.chamado.status) //Por enquanto, estou alterando somente o estado do React. Depois, vou enviar esse novo valor ao PHP para atualizar o banco de dados. Essa separação é útil porque preserva os dados originais do chamado enquanto controla a alteração do status.

    // setTexto(response.data.chamado.texto)

    // navigate(`/chamados/${id}`)      
  }

    useEffect(() => {
      DetailsTicket()
      window.scrollTo(0, 0)
    }, [])


    async function handleUpdate(e){
      e.preventDefault()

      try {
        const response = await api.patch(`update_chamado.php?id=${id}`, {
        status: status,
        texto: texto
      })
     
      console.log(response.data.mensagem)
        
      } catch (error) {
        console.log(error.response.data.mensagem)
      }
    }
    

  return (
    <main className={styles.details_ticket_page}>
      <h1>Detalhes do Chamado</h1>
      <section className={styles.section_details}>
      {chamadoDetalhes && (
        <form
          className={styles.form_novo_chamado}
            onSubmit={handleUpdate}
          >
          <div className={styles.form_row}>
            <label>Data de abertura:</label>
            <input
              type="text"
              value={chamadoDetalhes.data_abertura}
              
            />
          </div>

          <div className={styles.form_row}>
            <label>Status:</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
          >
              <option value="aberto">Aberto</option>
              <option value="progresso">Em progresso</option>
              <option value="finalizado">Finalizado</option>
            </select>
          </div>
          
          <div className={styles.form_row}>
            <label>Nome do Solicitante:</label>
            <input
              type="text"
              value={chamadoDetalhes.nome}
              
            />
          </div>

          <div className={styles.form_row}>
            <label>E-mail do Solicitante:</label>
            <input
              type="text" 
              value={chamadoDetalhes.email}
              
            />
          </div>

          <div className={styles.form_row}>
            <label>Título:</label>
            <input
              type="text" 
              value={chamadoDetalhes.titulo}
              
            />
          </div>

          <div className={styles.form_row}>
            <label>Texto de Abertura:</label>
            <textarea
              rows={10}   
              value={chamadoDetalhes.texto}                        
            />
          </div>

          <div className={styles.form_row}>
            <strong>Histórico:</strong>
            {historic.map((textos => (
            <div key={textos.id}>
              <p>{textos.data_atualizacao}</p>
              <p>{textos.mensagem}</p>
              <hr />
            </div>  
            )))}
          </div>

          <div className={styles.form_row}>
            Data atualização:
            <input type="text" 
             value={dataAtual}/>
          </div>

          <div className={styles.form_row}>
            <label>Texto atualização:</label>
            <textarea
              rows={10}   
              value={texto}  
              onChange={(e) => setTexto(e.target.value)}
            />
          </div>

          <button type="submit">Enviar Chamado</button>
        </form>
        )}

        

      </section>
      
    </main>
  )
}
