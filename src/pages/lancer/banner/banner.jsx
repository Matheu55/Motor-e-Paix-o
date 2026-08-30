import styles from "./banner.module.css";

import LancerCin from "../../../assets/lancer/lancer-cinza.png";
import LancerBran from "../../../assets/lancer/lancer-branco.png";
import LancerAzul from "../../../assets/lancer/lancer-azul.png";

export default function Banner() {
    return(
        <>
            <div className={styles.banner}>
                <h1 className={styles.bannerTitulo}>Mitsubishi Lancer Evolution X</h1>
            </div>
            <div className={styles.bannerDiv}>
                <img className={styles.bannerImg} src={LancerCin} alt="Foto lancer Cinza" />
                <img className={styles.bannerImg} src={LancerBran} alt="Foto lancer Branco" />
                <img className={styles.bannerImg} src={LancerAzul} alt="Foto lancer Azul" />
            </div>
        </>
    )
}