import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import styles from './HeroSection.module.css';

export const HeroSection = ({ width }) => {
  const isVerySmallScreen = width < 480;

  return (
    <section className={styles.hero}>
      <Badge>Monitoramento de processos em tempo real</Badge>
      
      <h1 className={styles.title}>
        Centralize seus{' '}
        <span className={styles.gradientWord}>processos judiciais</span> em uma
        única timeline.
      </h1>

      <p className={styles.paragraph}>
        Conecte tribunais, importe autos e acompanhe movimentações em tempo
        real. Menos planilhas, mais controle. Ideal para escritórios que
        lidam com alto volume de ações.
      </p>

      <div className={`${styles.buttonsRow} ${isVerySmallScreen ? styles.column : ''}`}>
        <Button variant="primary">Começar teste gratuito</Button>
        <Button variant="secondary">Ver como funciona na prática</Button>
      </div>
    </section>
  );
};