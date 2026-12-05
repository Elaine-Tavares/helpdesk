
import { Link } from 'react-router-dom'
import styles from './Home.module.css'

export default function Home() {
  return (
    <main className={styles.home}>

      {/* CABEÇALHO */}
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>H</span>
          HelpDesk
        </Link>

        <nav className={styles.navigation}>
          <Link to="/login" className={styles.login}>
            Entrar
          </Link>

          <Link to="/novousuario" className={styles.register}>
            Criar conta
          </Link>
        </nav>
      </header>

      {/* APRESENTAÇÃO */}
      <section className={styles.hero}>
        <span className={styles.tag}>
          SUPORTE SIMPLES E ORGANIZADO
        </span>

        <h1>
          Seu suporte, mais simples.
          <span> Suas soluções, mais perto.</span>
        </h1>

        <p>
          Registre suas solicitações, acompanhe seus atendimentos
          e tenha todas as informações organizadas em um só lugar.
          Mais praticidade e transparência para você.
        </p>

        <div className={styles.heroButtons}>
          <Link to="/novousuario" className={styles.primaryButton}>
            Começar agora
          </Link>

          <Link to="/login" className={styles.secondaryButton}>
            Já tenho uma conta
          </Link>
        </div>
      </section>

      {/* DEMONSTRAÇÃO DOS PERFIS */}
      <section className={styles.demo}>

        <div className={styles.sectionTitle}>
          <h2>Explore os dois lados do HelpDesk</h2>

          <p>
            Este projeto foi desenvolvido para demonstrar
            o funcionamento de um sistema de atendimento.
            Por isso, disponibilizamos perfil cliente e perfil admnistrador para
            que todos possam experimentar suas funcionalidades.
          </p>
        </div>

        <div className={styles.featureList}>

          <article className={styles.featureCard}>
            <span className={styles.featureIcon}>01</span>

            <h3>Perfil de Cliente</h3>

            <p>
              Experimente a área do cliente, consulte seus chamados
              e acompanhe o andamento dos atendimentos.
            </p>
          </article>

          <article className={styles.featureCard}>
            <span className={styles.featureIcon}>02</span>

            <h3>Perfil de Administrador</h3>

            <p>
              Conheça o painel administrativo, visualize os chamados
              recebidos e experimente o gerenciamento dos atendimentos.
            </p>
          </article>

        </div>

        <p className={styles.demoNotice}>
          <strong>Importante:</strong> a escolha entre Cliente e
          Administrador está disponível neste ambiente exclusivamente
          para fins de demonstração e aprendizado. Em sistemas reais,
          o cadastro e o acesso de administradores devem ser restritos
          e autorizados.
        </p>

      </section>


      {/* FUNCIONALIDADES */}
      <section className={styles.features}>

        <div className={styles.sectionTitle}>
          <h2>Tudo o que você precisa em um só lugar</h2>
          <p>
            Acompanhe suas solicitações com facilidade
            em todas as etapas do atendimento.
          </p>
        </div>

        <div className={styles.featureList}>

          <article className={styles.featureCard}>
            <span className={styles.featureIcon}>01</span>
            <h3>Seus chamados</h3>
            <p>
              Registre suas solicitações e tenha acesso
              a todos os seus chamados em uma única plataforma.
            </p>
          </article>

          <article className={styles.featureCard}>
            <span className={styles.featureIcon}>02</span>
            <h3>Acompanhamento</h3>
            <p>
              Acompanhe o andamento das solicitações
              e saiba em qual etapa está cada atendimento.
            </p>
          </article>

          <article className={styles.featureCard}>
            <span className={styles.featureIcon}>03</span>
            <h3>Histórico completo</h3>
            <p>
              Consulte mensagens, atualizações e informações
              relacionadas aos seus atendimentos.
            </p>
          </article>

          <article className={styles.featureCard}>
            <span className={styles.featureIcon}>04</span>
            <h3>Controle de status</h3>
            <p>
              Identifique facilmente os chamados abertos,
              em andamento e resolvidos.
            </p>
          </article>

        </div>
      </section>

      

      {/* CHAMADA FINAL */}
      <section className={styles.cta}>
        <h2>Precisa de suporte?</h2>

        <p>
          Crie sua conta e tenha suas solicitações
          sempre ao seu alcance.
        </p>

        <Link to="/novousuario" className={styles.primaryButton}>
          Criar minha conta
        </Link>
      </section>

    </main>
  )
}
