
import CarDescription from "./cardescription/CarDescription";
import Carousel from "../../componentes/carousel/carousel";
import Footer from "../../componentes/footer/footer";

import Banner from "./banner/banner";
import { carros } from "./data";

import Navbar from "../../componentes/navbar/navbar";

export default function Lancer() {

    return (
        <>
            <Navbar />
            <Banner />
            <CarDescription />
            <Carousel carros={carros} mostrarInfo={true} tema="lancer" permitirZoom={false} />
            <Footer />
        </>
    )

}