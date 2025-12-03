import styles from "./Header.module.css"

export default function HeaderComponent() {

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <div className={styles.logoCircle} />
        <div>
          <div className={styles.logoSubtitle}>
            Plataforma jurídica
          </div>
          <div className={styles.logoTitle}>
            Processo Rápido
          </div>
        </div>
      </div>
      <nav className={styles.nav}>
        <span>Funcionalidades</span>
        <span>Planos</span>
        <span>Suporte</span>
      </nav>
    </header>
  );
}
