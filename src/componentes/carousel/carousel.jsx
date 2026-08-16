import { useState } from "react";
import Modal from "react-modal";
import stylesLancer from "./carouselLancer.module.css"
import stylesGol from "./carouselGol.module.css"



export default function Carousel({
    carros,
    imagens,
    mostrarInfo,
    tema,
    permitirZoom
}) {

    const [indice, setIndice] = useState(0);
    const dados = carros || imagens;
    const styles = tema === "gol" ? stylesGol : stylesLancer;

    // Função para avançar o carrossel
    const proximo = () => {
        setIndice((atual) =>
            atual === dados.length - 1 ? 0 : atual + 1
        );
    };

    // Função para voltar o carrossel
    const anterior = () => {
        setIndice((atual) =>
            atual === 0 ? dados.length - 1 : atual - 1
        );
    };


    const [modalOpen, setModalOpen] = useState(false);
    const [imagemSelecionada, setImagemSelecionada] = useState(null);

    const imagemAtual = mostrarInfo
        ? dados[indice].imagem
        : dados[indice];

    const openModal = (imagem) => {
        setImagemSelecionada(imagem);
        setModalOpen(true);
    }

    const closeModal = () => {
        setModalOpen(false);
        setImagemSelecionada(null)
    }

    return (
        <div className={styles.container}>

            <button
                className={`${styles.carouselButton} ${styles.left}`}
                onClick={anterior}
            >
                ❮

            </button>

            <div className={styles.carouselItem}>
                <img
                    className={styles.carros}
                    src={mostrarInfo ? dados[indice].imagem : dados[indice]}
                    alt={mostrarInfo ? `Imagem do ${dados[indice].nome}` : "Imagem do Gol"}
                    onClick={tema === "gol" ? () => openModal(imagemAtual) : undefined}
                />

                {mostrarInfo && (
                    <h3 className={styles.carouselTitle}>
                        {dados[indice].nome}
                    </h3>
                )}

                {mostrarInfo && (
                    <p className={styles.carouselText}>
                        {dados[indice].descricao}
                    </p>
                )}
            </div>

            <button
                className={`${styles.carouselButton} ${styles.right}`}
                onClick={proximo}
            >
                ❯

            </button>

            <Modal
                isOpen={modalOpen}
                onRequestClose={closeModal}
                contentLabel="Imagem em tela cheia do carro selecionado"
                className={styles.fullScreenModal}
                overlayClassName={styles.overlay}
            >
                <button onClick={closeModal} className={styles.closeButton}>X</button>
                <img src={imagemSelecionada} alt="Imagem em tela cheia do carro selecionado" className={styles.fullScreenImage} />
            </Modal>
        </div>
    )


}