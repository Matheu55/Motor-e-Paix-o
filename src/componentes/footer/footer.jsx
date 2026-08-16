import styles from "./footer.module.css"


export default function Footer() {

    return(
        <footer>
            <h3 className={styles.title}>Desenvolvido por Matheus Alves</h3>

            <p className={styles.copyright}>© 2026 - Projeto educativo. Imagens meramente ilustrativas.</p>

        </footer>
    )
}