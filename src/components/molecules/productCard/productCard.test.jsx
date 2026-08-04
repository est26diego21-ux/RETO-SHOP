import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, vi } from 'vitest';
import ProductCard from './ProductCard';

const productoFake = {
    id:1,
    nombre: "Audifonos",
    precio: 500,
    stock: 3,
    descripcion: "Audifonos buenos, bonitos y baratos",
    imagen: 'audifonos.jpg'
};

const renderCard = (props = {}) => {
    return render(
        <MemoryRouter>
            <ProductCard producto={productoFake} onAgregar={() => {}} {...props}/>
        </MemoryRouter>
    );
};

describe("PRODUCT CARD", () => {
    test('Muestra el nombre del producto', () => {
        renderCard();
        expect(screen.getByText('Audifonos')).toBeInTheDocument();
    });

    test('Muestra la descripcion del producto', () => {
        renderCard();
        expect(screen.getByText('Audifonos buenos, bonitos y baratos')).toBeInTheDocument();
    });

    test('LLama a la funcion al hacer click', () => {
        const onAgregar = vi.fn();
        renderCard({onAgregar});
        const boton = screen.getByRole('button', {name: /agregar al carrito/i});
        fireEvent.click(boton);
        expect(onAgregar).toHaveBeenCalledWith(productoFake);
    });

    test('Deshabilita el boton cuando no hay stock', () => {
        renderCard({producto: {...productoFake, stock: 0}});
        const boton = screen.getByRole('button', {name: /sin disponibilidad/i});
        expect(boton).toBeDisabled();
    });
});