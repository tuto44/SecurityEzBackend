import express from 'express';
import cors from 'cors';
import usuarioRouter from './routes/usuario.routes';
import proveedorRouter from './routes/Proveedor.routes';
import reservaRouter from './routes/Reserva.routes';
import productoRouter from './routes/Producto.routes';
import pedidoRouter from './routes/Pedido.routes';
import descripcionPedidoRouter from './routes/DescripcionPedido.routes';
import categoriaRouter from './routes/Categoria.routes';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())
const PORT = 3000;

app.use('/api/usuario', usuarioRouter);

app.use('/api/proveedor', proveedorRouter);

app.use('/api/reserva', reservaRouter);

app.use('/api/producto', productoRouter);

app.use('/api/pedido', pedidoRouter);

app.use('/api/descripcionPedido', descripcionPedidoRouter);

app.use('/api/categoria', categoriaRouter);

app.listen(PORT, () => {
    console.log(`Servidor escuchan el puerto ${PORT}`)
})