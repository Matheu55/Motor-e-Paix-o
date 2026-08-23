import styles from "./gol.module.css"

import Navbar from "../../componentes/navbar/Navbar.jsx";
import CarDescription from "./cardescription/CarDescription.jsx";
import Carousel from "../../componentes/carousel/carousel.jsx";
import Footer from "../../componentes/footer/footer.jsx";
import Gallery from "./gallery/gallery.jsx";

import { carros } from "./data.js";
import FotoBannerGol from "../../assets/gol/bannerGol2.png"


export default function Gol() {

    const ultimoCarro = carros[2];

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
                        src={FotoBannerGol}
                        alt="Carro Gol" />
                </section>

            </div>
            <div className={styles.conteudo}>
                <section>
                    {carros.slice(0, 2).map((carro, index) => (
                        <CarDescription
                            key={carro.id}
                            titulo={carro.nome}
                            descricao={carro.descricao}
                            conteudo={<Gallery  imagens={carro.imagens}/>}
                            inverter={index % 2 !== 0}
                        />
                    ))}
                </section>
                <section className={styles.carDescriptiondiv}>
                    <CarDescription
                        key={ultimoCarro.id}    
                        titulo={ultimoCarro.nome}
                        descricao={ultimoCarro.descricao}
                        conteudo={null}
                        inverter={false}
                    />
                    <Carousel imagens={ultimoCarro.imagens} mostrarInfo={false} tema="gol" permitirZoom={true}/>
                </section>
            </div>
            <Footer />
            
        </>
    )

}