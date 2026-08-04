import Boton from '../../atoms/Boton/Boton';
import ContadorCarrito from '../../atoms/ContadorCarrito/ContadorCarrito';
import Contenedor from '../../atoms/Contenedor/Contenedor';
import './Header.css';
import { useCarrito } from '../../../hooks/useCarrito';

function Header (){
    const {totalItems, totalPrecio, vaciarCarrito} = useCarrito();
    return(
        <header className='header'>
        <div>
            <h1 className='header-logo'>Reto-Shop</h1>
            <p className='header-subtitle'>Abrir consola del navegador con F12</p>
            <Contenedor titulo="¿Por que comprar con nosotros?">
                <ul>
                <li className='header-subtitle'><strong>Envio Express:</strong> Recibe tus productos en menos de 24hrs</li>
                <li className='header-subtitle'><strong>Compra segura:</strong> Tu dinero esta siempre protegido con nosotros</li>
                <li className='header-subtitle'><strong>Garantia:</strong> 1 año de garantia en todos nuestros productos</li>
                </ul>
            </Contenedor>
        </div>
        <div className='header-logo'>
            <span>TOTAL: ${totalPrecio}MXN</span>
            <ContadorCarrito cantidad = {totalItems}/>

            <Boton
                texto = "Ver carrito"
                variante = "secondary"
                tamano = "grande"
                onClick={() => {alert("Boton no configurado")}}
            />
            <Boton
                texto = "VACIAR CARRITO"
                variante = "danger"
                tamano = "pequeno"
                disabled = {totalItems === 0}
                onClick={vaciarCarrito}
            />
        </div>
      </header>
    );
}

export default (Header);