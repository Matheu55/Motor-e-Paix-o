import styles from "./carDescription.module.css";

export default function CarDescription({ 
    titulo, 
    descricao,
    conteudo,
    inverter
}) {
    // let classe;

    // if (inverter) {
    //     classe = styles.reverse;
    // } else {
    //     classe = styles.normal;
    // }

    // return (
    //     <section className={classe}></section>
    return (
        // OPERADOR TERNÁRIO 
        // condição ? valorSeVerdadeiro : valorSeFalso
        <section className={inverter ? styles.reverse : styles.normal}>
            <div className={styles.sectionText}>
                <h3 className={styles.title}>{titulo}</h3>
                <p className={styles.text}>{descricao}</p>
            </div>

            {conteudo}
        </section>
    );
}