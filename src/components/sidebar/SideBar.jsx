import { useState } from 'react';
import { Link } from "react-router-dom";
import { IoMenu, IoCloseCircleOutline } from "react-icons/io5";
import styles from './SideBar.module.css'

export default function SideBar() {
  const [navClose, setNavClose] = useState(true)

  // function Menu(){
  //     setNavClose(!navClose)
  // }

  return (
    <header 
      className={styles.nav_header} 
      >

      <IoMenu 
        className={styles.btn_open_menu} 
        />

        <nav className={styles.close}>

      

        {/* <IoCloseCircleOutline 
          className={styles.btn_close_menu}  
          onClick={Menu}/> */}
        <Link  to="/" className={styles.link_home}>Home</Link>
        <Link  to="/dashboard" className={styles.link_dashboard}>Dashboard</Link>
        <Link  to="/chamados" className={styles.link_chamados}>Chamados</Link>
        <Link  to="/novochamado" className={styles.link_chamado_detalhes}>Novo Chamado</Link>
      </nav>

      {/* Se o navbar estiver aberto o overlay aparece */}
      {/* {!navClose && (
        <div 
          className={styles.overlay} 
          onClick={Menu}>
        </div>
        )} */}
    </header>
  )
}
