import CarritoLista from "../../components/organisms/CarritoLista/CarritoLista";

function Carrito(){
    return(
        <div className="pagina-carrito">
            <h1>Tu carrito</h1>
            <CarritoLista/>
        </div>
    );
}

export default Carrito;