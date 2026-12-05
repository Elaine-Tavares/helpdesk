
import { useState } from "react";
import api from '../../services/api'
import styles from "./NovoUsuario.module.css";

function NovoUsuario() {
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [tipoUsuario, setTipoUsuario] = useState("");
  const [senha, setSenha] = useState("")
  const [confirmarSenha, setConfirmarSenha] = useState("")
  

  async function handleSubmit(e) {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      alert("As senhas não coincidem.");
      return;
    }

    const response = await api.post("novo_usuario.php", {
      nome,
      email,
      tipoUsuario,
      senha
    })
    console.log("RESPONSE", response.data)

    

    console.log(nome, email, senha, confirmarSenha, tipoUsuario);
  }

  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <div className={styles.header}>
          <h1>Criar conta</h1>
          <p>Preencha os dados abaixo para acessar o HelpDesk.</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="nome">Nome completo</label>
            <input
              type="text"
              id="nome"
              name="nome"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="tipoUsuario">Tipo de usuário</label>

            <select
              id="tipoUsuario"
              name="tipoUsuario"
              value={tipoUsuario}
              onChange={(e) => setTipoUsuario(e.target.value)}
              required
            >
              <option value="" selected disabled>Escolha</option>
              <option value="cliente">Cliente</option>
              <option value="administrador">Administrador</option>
            </select>
          </div>
        
          <div className={styles.formGroup}>
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Crie uma senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="confirmarSenha">Confirmar senha</label>
            <input
              type="password"
              id="confirmarSenha"
              name="confirmarSenha"
              placeholder="Confirme sua senha"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.btnCadastrar}>
            Criar minha conta
          </button>
        </form>

        <div className={styles.footer}>
          <p>
            Já possui uma conta? <a href="/login">Faça login</a>
          </p>
        </div>
      </section>
    </main>
  );
}

export default NovoUsuario;
