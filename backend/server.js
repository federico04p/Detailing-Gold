const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
const PORT = process.env.PORT || 3000;
app.use(express.json());
const productos = [
     {
    id: 1,
    nombre: 'Shampoo Automotor',
    precio: 12000,
    descripcion: 'Limpieza profunda para la carrocería.',
    imagen: 'https://images.pexels.com/photos/35871082/pexels-photo-35871082.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 2,
    nombre: 'Cera Líquida',
    precio: 18500,
    descripcion: 'Aporta brillo y ayuda a proteger la pintura.',
    imagen: 'https://images.pexels.com/photos/12920558/pexels-photo-12920558.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 3,
    nombre: 'Limpiador de Llantas',
    precio: 9500,
    descripcion: 'Ayuda a remover la suciedad de las llantas.',
    imagen: 'https://images.pexels.com/photos/11139243/pexels-photo-11139243.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 4,
    nombre: 'Limpiador Multipropósito',
    precio: 11000,
    descripcion: 'Para limpiar distintas superficies del vehículo.',
    imagen: 'https://images.pexels.com/photos/35871082/pexels-photo-35871082.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 5,
    nombre: 'Renovador de Neumáticos',
    precio: 14500,
    descripcion: 'Mejora el aspecto de las cubiertas.',
    imagen: 'https://images.pexels.com/photos/12920558/pexels-photo-12920558.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 6,
    nombre: 'Paño de Microfibra',
    precio: 4500,
    descripcion: 'Ideal para secar y retirar residuos sin rayar.',
    imagen: 'https://images.pexels.com/photos/20042048/pexels-photo-20042048.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 7,
    nombre: 'Pulverizador de Detailing',
    precio: 7000,
    descripcion: 'Práctico para aplicar productos de limpieza.',
    imagen: 'https://images.pexels.com/photos/11139243/pexels-photo-11139243.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 8,
    nombre: 'Kit de Cepillos',
    precio: 13500,
    descripcion: 'Accesorios para limpiar rincones y detalles.',
    imagen: 'https://images.pexels.com/photos/20042048/pexels-photo-20042048.jpeg?auto=compress&cs=tinysrgb&w=600',
  },

];
app.get('/api/productos', (req, res) => {
    res.json(productos);
});
app.listen(PORT, () => {
    console.log(`Servidor funcionando en el puerto ${PORT}`);
});

