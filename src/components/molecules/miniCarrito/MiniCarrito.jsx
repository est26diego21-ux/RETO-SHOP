import './MiniCarrito.css';
import {useCarrito} from '../../../hooks/useCarrito';
import Boton from '../../atoms/Boton/Boton'

function MiniCarrito(){
    const {carrito, cambiarCantidad, quitarDelCarrito, totalPrecio} = useCarrito();
    
    if(carrito.lenght === 0 ) return <p className='mini-carrito-vacio'>SIN OBJETOS EN EL CARRITO</p>;

    return(
        <div className='mini-carrito'>
            <h2>TU CARRITO</h2>
            {carrito.map((item) => (
                <div key={item.id} className='mini-carrito-item'>
                    <span>{item.nombre} - ${item.precio} x {item.cantidad}</span>
                    <div className='mini-carrito-controladores'>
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
            <p className='mini-carrito-total'>TOTAL: ${totalPrecio}</p>
        </div>
    );
}

export default MiniCarrito;