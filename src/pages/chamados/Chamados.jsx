import { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";
import api from '../../services/api'
import styles from './Chamados.module.css'

export default function Chamados() {
  const navigate = useNavigate()
  const [chamados, setChamados] = useState([])
  const [termoBusca, setTermoBusca] = useState("")
  const [resultadoBusca, setResultadoBusca] = useState([])
  
    async function resgatarChamados(){
        
      const response = await api.get("dashboard.php")
        console.log(response.data)
        setChamados(response.data)
        console.log(chamados)
      }
  
  
      useEffect(() => {
        resgatarChamados()
      }, [])
  
    
     const ticketStatusCards = [
        {
          title: "Abertos",
          background: "#a1e7a191",
          amount: chamados.reduce((acc, chamado) => {
            if(chamado.status === "aberto"){
               return acc + 1;
            }
            return acc;
          }, 0)  
        },
        {
          title: "Em Progresso",
          background: "#e9e95352",
          amount: chamados.reduce((acc, chamado) => {
            if(chamado.status === "progresso"){
               return acc + 1;
            }
            return acc;
          }, 0)
        },
        {
          title: "Finalizados",
          background: "#80808050",
          amount: chamados.reduce((acc, chamado) => {
            if(chamado.status === "finalizado"){
               return acc + 1;
            }
            return acc;
          } ,0)
        },
        {
          title: "Total",
          background: "#e0ee2291",
          amount: chamados.reduce((acc, chamado) => {
            if(chamado){
               return acc + 1;
            }
            return acc;
          }, 0)
        }
      ]
  
  
      function DetailsTicket(id){
         navigate(`/detalheschamado/${id}`)
        // const response = await api.get(`detalhes_chamado.php?id=${id}`)
  
        // console.log(response.data.chamado)
  
        // console.log(`cliquei no id: ${id}`)
        // navigate(`/detalheschamado/${id}`)
      }

      async function handleSearch() {
        if (termoBusca.trim() === "") {
          console.log("Necessário preencher o campo de busca")
          return
        }

        try {
          const response = await api.get("buscar_chamado.php", {
            params: {
              termo: termoBusca
            }
          })

          setResultadoBusca(response.data.resultados)
          console.log(response.data.resultados)

        } catch (error) {
          
          if (error.response) {
            // O PHP respondeu com erro HTTP
            // console.log("RESPOSTA DE ERRO", error.response.data.mensagem)
            console.log(error.response.data)

          } else {
            // O PHP não respondeu por está off, por exemplo. Não vai ter error.response
            console.log("Não foi possível conectar ao servidor.")
     
          }
        } 
      }


      
  
    
    return (
      <main className={styles.dashboard_page}>
        <h1>Todos os Chamados</h1>
        <section className={styles.section_tickets_statistics}>
  
          <strong>Status Ticket</strong>
          
          {/*  */}
            
                {ticketStatusCards.map((statusCard) => (
                  <div 
                    className={styles.ticket_statistic} 
                    style={{background: `${statusCard.background}`}}
                  >
                    <p className={styles.ticket_statistic_title}>{statusCard.title}:</p>
                    <p>Montante:</p>
                    <p>{statusCard.amount}</p>
                  </div>
                ))}
      
        </section>

        <section className={styles.section_search_ticket}>
           <input 
              type="text" 
              placeholder='Buscar chamado...' 
              value={termoBusca}
              onChange={(e) => setTermoBusca(e.target.value)}
           />
           <button onClick={handleSearch}>Ir</button>
        </section>
  
        <section className={styles.section_recent_tickets}>
          <strong>Tickets</strong>
          {resultadoBusca.map((chamado => (
                    <div 
                      className={styles.card_recent_ticket}
                    >
                      <div className={styles.card_recent_ticket_row}>
                        <p>Chamado nº:</p>
                        <span>{chamado.id}</span>
                      </div>
                      <div className={styles.card_recent_ticket_row}>
                        <p>Data de Abertura:</p>
                        <span>{chamado.data_abertura}</span>
                      </div>
                      <div className={styles.card_recent_ticket_row}>
                        <p>Nome:</p>
                        <span>{chamado.nome}</span>
                      </div>
                      <div className={styles.card_recent_ticket_row}>
                        <p>Email:</p>
                        <span>{chamado.email}</span>
                      </div>  
                      <div className={styles.card_recent_ticket_row}>
                        <p>Título:</p>
                        <span>{chamado.titulo}</span>
                      </div>
                      <div className={styles.card_recent_ticket_row}>
                        <p>Descrição:</p>
                        <span>{chamado.texto.slice(0, 50)}...</span>
                      </div>  
                      <div className={styles.card_recent_ticket_row}>
                        <p>Status:</p>
                        <span>{chamado.status}</span>
                      </div> 
                      <button 
                      onClick={() => DetailsTicket(chamado.id)}>Acessar</button>
                    </div>
                  )))}
          
          
         
  
  
        </section>
      </main>
      
  
    ) 
}
