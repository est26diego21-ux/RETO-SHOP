import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { CartProvider } from '../context/CartContext';
import { useCarrito } from '../hooks/useCarrito';
import Navbar from '../components/organisms/Navbar/Navbar';
import ProductCard from '../components/molecules/productCard/ProductCard';
import CarritoLista from '../components/organisms/CarritoLista/CarritoLista';

const productoFake = {
    id:20,
    nombre: "Audifonos",
    precio: 500,
    stock: 3,
    descripcion: "Audifonos buenos, bonitos y baratos",
    imagen: 'audifonos.jpg'
};

function AppPruebas () {
    const { agregarAlCarrito } = useCarrito();
    return(
        <>
            <Navbar/>
            <ProductCard producto={productoFake} onAgregar={agregarAlCarrito} />
            <CarritoLista/>
        </>
    );
};

describe('Integracion: Agregar al carrito', () => {
    test('al hacer click en agregar, el contador del NAVBAR sube', () => {
        localStorage.clear();
        render(
            <CartProvider>
            <MemoryRouter>
                <AppPruebas/>
            </MemoryRouter>
            </CartProvider>
        );
        expect(screen.getByText("carrito (0)")).toBeInTheDocument();
        const boton = screen.getByRole('button', {name: /agregar al carrito/i});
        fireEvent.click(boton);
        expect(screen.getByText("carrito (1)")).toBeInTheDocument();
    });

    test('Comprobacion del precio del carrito al agregar un producto', () => {
        localStorage.clear();
        render(
            <CartProvider>
            <MemoryRouter>
                <AppPruebas/>
            </MemoryRouter>
            </CartProvider>
        );
        expect(screen.getByText("Tu carrito esta vacio")).toBeInTheDocument();
        const boton = screen.getByRole('button', {name: /agregar al carrito/i});
        fireEvent.click(boton);
        expect(screen.getByText("TOTAL: $500")).toBeInTheDocument();
    });
});
