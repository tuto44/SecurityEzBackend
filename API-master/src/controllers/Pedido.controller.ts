import { Pedido } from "../models/Pedido";
import * as PedidoDao from "../dao/Pedido.dao";
import mssql from 'mssql';
import GetConnection from "../config/connection";

export const listarPedidos = async (): Promise<Pedido[]> => {
    try {
        let u: Pedido[] = await PedidoDao.Listar();
        //BUSSINESS
        return u;
    } catch (error) {
        throw error;
    }
}

export const crearPedido = async (Pedido: Pedido): Promise<boolean> => {
    try {
        return await PedidoDao.Agregar(Pedido);
    } catch (error) {
        throw error;
    }
}

export const EliminarPedido = async (id: string): Promise<boolean> => {
    try {
        let obj = parseInt(id);
        return PedidoDao.Eliminar(obj);
    } catch (error) {
        throw error;
    }
}

export const ActualizarPedido = async (usr: Pedido, id: string): Promise<boolean> => {
    try {
        return await PedidoDao.Editar(usr, parseInt(id));
    } catch (error) {
        throw error;
    }
}

export const procesarCarritoTransaccional = async (pedidoDTO: any): Promise<number> => {
    const pool = await GetConnection();
    const transaction = new mssql.Transaction(pool);
    
    try {
        // Iniciamos la transacción en SQL Server
        await transaction.begin();

        // Llamamos al proceso del DAO pasándole las herramientas de control
        const idPedido = await PedidoDao.RegistrarCompraCompleta(pedidoDTO, pool, transaction);

        // Si no saltó ningún error en el proceso anterior, guardamos en la BD de forma definitiva
        await transaction.commit();
        return idPedido;

    } catch (error) {
        // Si falló la inserción del pedido, o algún producto se quedó sin stock, cancelamos TODO
        await transaction.rollback();
        throw error;
    }
}