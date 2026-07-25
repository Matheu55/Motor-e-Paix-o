import Navbar from "../../componentes/navbar/Navbar";
import CarDescription from "./cardescription/CarDescription";
import styles from "./gol.module.css"

import { carros } from "./data";
import Carousel from "../../componentes/carousel/carousel.jsx";
import Footer from "../../componentes/footer/footer.jsx";


export default function Gol() {

    const ultimoCarro = carros[4];

    return (
        <>
            <Navbar />

            <div >
                <h1 className={styles.bannerTitulo}>Volkswagen Gol</h1>
            </div>
            <div className={styles.banner}>
                <section className={styles.bannerTexto}>
                    <h5>VOLKSWAGEN</h5>
                    <h2>
                        GOL
                    </h2>
                    <h4>
                        O carro do Brasil
                    </h4>
                    <p>
                        Lançado em 1980, o Gol conquistou gerações
                        com sua simplicidade, resistência e baixo
                        custo de manutenção, tornando-se o carro
                        mais vendido do Brasil a partir de 1987,
                        mantendo a liderança por décadas.
                    </p>
                </section>
                <section>
                    <img 
                        className={styles.bannerImg}
                        src="../src/assets/Modelo Gol.png"
                        alt="Carro Gol" />
                </section>

            </div>
            <>
                {carros.slice(0, 4).map((carro, index) => (
                    <CarDescription
                        key={carro.id}
                        titulo={carro.nome}
                        descricao={carro.descricao}
                        conteudo={
                            <img
                                className={styles.carros}
                                src={carro.imagem}
                                alt={carro.nome}
                            />
                        }
                        inverter={index % 2 !== 0}
                    />
                ))}
            </>
            <section className={styles.carDescriptiondiv}>
                <CarDescription
                    key={ultimoCarro.id}
                    titulo={ultimoCarro.nome}
                    descricao={ultimoCarro.descricao}
                    conteudo={null}
                    inverter={false}
                />
                <Carousel imagens={ultimoCarro.imagens} mostrarInfo={false} tema="gol" />
            </section>
            <Footer />
            
        </>
    )

}