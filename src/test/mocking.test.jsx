import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, vi } from 'vitest';
import { CartProvider } from '../context/CartContext';
import { ProductProvider } from '../context/ProductContext';
import CatalogoProductos from '../components/organisms/CataloProductos/CatalogoProductos';
import { obtenerProductos } from '../services/productServices';

vi.mock('../services/productServices');

describe('Catalogo con service Mock', () => {
    test('Muestra los productos que el service devuelve', async () => {
        obtenerProductos.mockResolvedValue([
            {
                id:1,
                nombre: "Audifonos",
                precio: 500,
                stock: 3,
                descripcion: "Audifonos buenos, bonitos y baratos",
                imagen: 'audifonos.jpg'
            },
            {
                id:2,
                nombre: "Mouse",
                precio: 300,
                stock: 20,
                descripcion: "Buen Mouse para toda la familia",
                imagen: 'mouse.jpg'
            }
        ]);

        render(
            <MemoryRouter>
                <CartProvider>
                    <ProductProvider>
                        <CatalogoProductos/>
                    </ProductProvider>
                </CartProvider>
            </MemoryRouter>
        );

        expect(await screen.findByText('Mouse')).toBeInTheDocument();
        expect(await screen.findByText('Audifonos')).toBeInTheDocument();
        
    })
})