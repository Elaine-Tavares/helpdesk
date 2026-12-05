import { useState } from 'react';
import api from '../../services/api'
import styles from './NovoChamado.module.css';

export default function NovoChamado() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [title, setTitle] = useState("")
  const [text, setText] = useState("")
  const [responseUser, setResponseUser] = useState("")

  function limparMensagemResponseUser() {
    setTimeout(() => {
      setResponseUser("")
    }, 3000)
  }

  async function handleSubmit(e){
    e.preventDefault()
    
    try {
      const response = await api.post('novo_chamado.php', {
      name,
      email,
      title, 
      text
    })
      // console.log("RESPOSTA DE SUCESSO", response.data.mensagem)
      setResponseUser(response.data.mensagem)
      limparMensagemResponseUser()
        
    } catch (error) {

      if (error.response) {
      // O PHP respondeu com erro HTTP
      // console.log("RESPOSTA DE ERRO", error.response.data.mensagem)
      setResponseUser(error.response.data.mensagem)
      limparMensagemResponseUser() 

    } else {
      // O PHP não respondeu por está off, por exemplo. Não vai ter error.response
      setResponseUser("Não foi possível conectar ao servidor.")
      limparMensagemResponseUser()
    }
           
    }
  }

  return (
    <main className={styles.novo_chamado_page}>
      <section className={styles.section_novo_chamado}>
        <h1>Novo Chamado</h1>
        <form
          className={styles.form_novo_chamado}
          onSubmit={handleSubmit}
        >
          {responseUser}
          <div className={styles.form_row}>
            <input
              type="text"
              placeholder="Nome"
              value={name}
              onChange={(e)=> setName(e.target.value)}  
            />
          </div>

          <div className={styles.form_row}>
            <input
              type="text" 
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className={styles.form_row}>
            <input
              type="text" 
              placeholder="Título do chamado"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className={styles.form_row}>
            <textarea
              rows={10}
              placeholder="Descreva seu problema"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          <button type="submit">Enviar Chamado</button>
        </form>

      </section>
    </main>
  );
}
