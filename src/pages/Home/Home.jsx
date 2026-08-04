import './Home.css';
import { Link } from 'react-router';

function Home(){
    return(
        <div className='home'>
            <h1 className='home-titulo'>Bienvenido a Reto-SHOP</h1>
            <p className='home-subtitulo'>La mejor tienda online</p>
            <Link to='/catalogo' className='home-cta'>Ver Catalogo</Link>

        </div>
    );
}

export default Home;