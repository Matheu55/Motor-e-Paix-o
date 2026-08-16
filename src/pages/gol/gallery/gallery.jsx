import React, {useState} from "react";
import Modal from "react-modal";


import styles from "./gallery.module.css";

export default function Gallery({ imagens }) {

    const [modalOpen, setModalOpen] = useState(false);
    const [imagemSelecionada, setImagemSelecionada] = useState(null);

    const openModal = (imagem) =>{
        setImagemSelecionada(imagem);
        setModalOpen(true);
    }

    const closeModal = () =>{
        setModalOpen(false);
        setImagemSelecionada(null)
    }

    return (
        <div className={styles.gallery}>
            <section>
                {imagens.slice(0, 3).map((imagem, index) => (
                    <img key={index} src={imagem} alt="" onClick={() => openModal( imagem)}/>
                ))}
            </section>

            <section>
                {imagens.slice(3, 6).map((imagem, index) => (
                    <img key={index + 3} src={imagem} alt="" onClick={() => openModal(imagem)}/>
                ))}
            </section>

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
    );
}