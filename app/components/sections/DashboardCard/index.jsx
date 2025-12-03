import { Chip } from "../../ui/Chip";
import { Carousel } from "../../carousel/index";
import styles from "./DashboardCard.module.css";
import { images } from "@/app/lib/const";

export const DashboardCard = ({ isMobile }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span>Resumo em tempo real</span>
        <span>Última atualização: 2 min atrás</span>
      </div>

      <div className={styles.chipRow}>
        <Chip>+32 novas movimentações</Chip>
        <Chip>5 audiências hoje</Chip>
        <Chip>3 prazos críticos</Chip>
      </div>

      <Carousel
        images={images}
        isMobile={isMobile}
        className={styles.carouselContainer}
      />

      <div className={styles.note}>
        * Em telas menores, exibimos uma visão simplificada para garantir
        performance.
      </div>
    </div>
  );
};
