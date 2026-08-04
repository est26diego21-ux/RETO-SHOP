import './CarritoLista.css';
import { Link } from 'react-router';
import {useCarrito} from '../../../hooks/useCarrito';
import Boton from '../../atoms/Boton/Boton'

function CarritoLista(){
    const {carrito, cambiarCantidad, quitarDelCarrito, vaciarCarrito, totalPrecio} = useCarrito();
    
    if (carrito.length === 0){
        return(
            <div className='carrito-lista-vacio'>
                <p>Tu carrito esta vacio</p>
                <Link to='/catalogo'>Ir al catálogo</Link>
            </div>
        );
    }
    return(
        <div className='carrito-lista'>
            <h2>TU CARRITO</h2>
            {carrito.map((item) => (
                <div key={item.id} className='carrito-item'>
                    <span>{item.nombre} - ${item.precio} x {item.cantidad}</span>
                    <div className='carrito-controladores'>
                        <Boton
                            texto='-'
                            variante='secondary'
                            tamano='pequeno'
                            onClick={() => cambiarCantidad(item.id, -1)}
                        />
                        <span>{item.cantidad}</span>
                        <Boton
                            texto='+'
                            variante='secondary'
                            tamano='pequeno'
                            onClick={() => cambiarCantidad(item.id, +1)}
                        />
                        <Boton
                            texto='QUITAR'
                            variante='danger'
                            tamano='pequeno'
                            onClick={() => quitarDelCarrito(item.id)}
                        />
                    </div>
                </div>
            ))}
            <p className='carrito-total'>TOTAL: ${totalPrecio}</p>
            <Boton
                texto='Vaciar Carrito'
                variante='danger'
                onClick={vaciarCarrito}
            />
        </div>
    );
}

export default CarritoLista;