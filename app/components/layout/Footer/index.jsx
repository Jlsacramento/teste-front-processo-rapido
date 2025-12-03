import styles from "./Footer.module.css";

export default function FooterComponent() {
  return (
    <footer className={styles.footer}>
      <span>
        © {new Date().getFullYear()} Processo Rápido. Todos os direitos
        reservados.
      </span>
      <span>LGPD-ready • Ambiente seguro • Logs e alertas em tempo real</span>
    </footer>
  );
}
