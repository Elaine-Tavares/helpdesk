
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        HelpDesk © {new Date().getFullYear()}. Todos os direitos reservados.
      </p>

      <span>
        Suporte simples, organizado e eficiente.
      </span>
    </footer>
  )
}
