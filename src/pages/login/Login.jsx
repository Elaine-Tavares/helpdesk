
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import styles from "./Login.module.css";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await api.post("login.php", {
        email,
        senha
      });

      console.log("RESPONSE", response.data);

    } catch (error) {
      console.log("ERRO", error.response?.data);

      alert(
        error.response?.data?.mensagem ||
        "Erro ao realizar login. Tente novamente."
      );
    }
  }

  return (
    <main className={styles.container}>
      <section className={styles.card}>

        <div className={styles.header}>
          <h1>Bem-vindo de volta!</h1>
          <p>Entre com seus dados para acessar o HelpDesk.</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>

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
            <label htmlFor="senha">Senha</label>

            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.btnCadastrar}>
            Entrar
          </button>

        </form>

        <div className={styles.footer}>
          <p>
            Ainda não possui uma conta?{" "}
            <Link to="/novousuario">Cadastre-se</Link>
          </p>
        </div>

      </section>
    </main>
  );
}

export default Login;
