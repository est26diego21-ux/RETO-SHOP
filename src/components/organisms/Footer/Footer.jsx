import './Footer.css';
import { memo } from 'react';
import Boton from '../../atoms/Boton/Boton';

function Footer () {
    return(
        <footer className='footer'>
            <h3 className='footer-titulo'> RETO-SHOP </h3>
            <p className='footer-info'>
                El ecommerce del curso de REACT Inadaptados 2026
            </p>
            <div className='footer-redes'>
                <Boton
                    texto = "X" variante='secondary' tamano='pequeno' onClick={() => alert("redes sociales - PROXIMAMENTE")}
                />
                <Boton
                    texto = "Instagram" variante='secondary' tamano='pequeno' onClick={() => alert("redes sociales - PROXIMAMENTE")}
                />
                <Boton
                    texto = "Tiktok" variante='secondary' tamano='pequeno' onClick={() => alert("redes sociales - PROXIMAMENTE")}
                />
            </div>

            <p className='footer-creditos'>2026 INADAPTADOS ACADEMY - MADE BY REACT</p>
        </footer>
    );
};

export default memo(Footer);