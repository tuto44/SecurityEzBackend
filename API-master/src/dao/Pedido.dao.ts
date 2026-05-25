import GetConnection from "../config/connection";
import { Pedido } from "../models/Pedido";
import mssql from 'mssql';

export const Listar = async (): Promise<Pedido[]> => {
    try {
        let tsql = "SELECT * FROM Pedido";
        const pool = await GetConnection();
        let rs = await pool.query(tsql);
        if (rs != undefined) {
            return rs.recordset;
        }
        return [];
    } catch (error) {
        throw error;
    }
}

export const Agregar = async (pedido: Pedido): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. IdUsuario es número (sin comillas).
        // 2. Fecha es string/Date para SQL (con comillas).
        // 3. Total es número (sin comillas).
        let tsql = `INSERT INTO Pedido (IdUsuario, Fecha, Total) 
                    VALUES (${pedido.IdUsuario}, '${pedido.Fecha}', ${pedido.Total})`;
        
        const pool = await GetConnection();
        let rs = await pool.query(tsql);
        if (rs != undefined) {
            return rs.rowsAffected[0] > 0;
        }
        return false;
    } catch (error) {
        throw error;
    }
}

export const Eliminar = async (id: number): Promise<boolean> => {
    try {
        // CORRECCIÓN: El campo en tu modelo es IdPedido
        let tsql = `DELETE FROM Pedido WHERE IdPedido = ${id}`;
        const pool = await GetConnection();
        let rs = await pool.query(tsql);
        if (rs != undefined) {
            return rs.rowsAffected[0] > 0;
        }
        return false;
    } catch (error) {
        throw error;
    }
}

export const Editar = async (pedido: Pedido, id: number): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. Se eliminaron comillas de IdUsuario y Total.
        // 2. Se corrigieron las comillas de Fecha.
        // 3. Se eliminó el '}' y las comillas triples del final.
        // 4. Se cambió 'id' por 'IdPedido' en el WHERE.
        let tsql = `UPDATE Pedido SET 
                    IdUsuario = ${pedido.IdUsuario}, 
                    Fecha = '${pedido.Fecha}', 
                    Total = ${pedido.Total} 
                    WHERE IdPedido = ${id}`;
                    
        const pool = await GetConnection();
        let rs = await pool.query(tsql);
        if (rs != undefined) {
            return rs.rowsAffected[0] > 0;
        }
        return false;
    } catch (error) {
        throw error;
    }
}

export const RegistrarCompraCompleta = async (pedidoDTO: any, pool: mssql.ConnectionPool, transaction: mssql.Transaction): Promise<number> => {
    try {
        // 1. Insertar el Pedido Maestro y retornar el ID generado con SCOPE_IDENTITY()
        let tsqlPedido = `INSERT INTO Pedido (IdUsuario, Fecha, Total) 
                          VALUES (${pedidoDTO.IdUsuario}, '${new Date().toISOString()}', ${pedidoDTO.Total});
                          SELECT SCOPE_IDENTITY() AS IdPedido;`;
        
        // Es vital pasar la transacción aquí para que corra dentro del bloque seguro
        let requestPedido = new mssql.Request(transaction);
        let rsPedido = await requestPedido.query(tsqlPedido);
        const idPedidoGenerado = rsPedido.recordset[0].IdPedido;

        // 2. Iterar sobre el vector de detalles usando el mismo bloque transaccional
        for (const item of pedidoDTO.Detalles) {
            
            // A. Insertar en descripcionpedido
            let tsqlDetalle = `INSERT INTO descripcionpedido (idproducto, idpedido, cantidad, precio, montototal)
                               VALUES (${item.IdProducto}, ${idPedidoGenerado}, ${item.Cantidad}, ${item.Precio}, ${item.MontoTotal})`;
            
            let requestDetalle = new mssql.Request(transaction);
            await requestDetalle.query(tsqlDetalle);

            // B. Descontar stock en la tabla Producto
            let tsqlStock = `UPDATE Producto 
                             SET Stock = Stock - ${item.Cantidad} 
                             WHERE IdProducto = ${item.IdProducto}`;
            
            let requestStock = new mssql.Request(transaction);
            await requestStock.query(tsqlStock);
        }

        // Retornamos el id por si el cliente lo necesita en el front
        return idPedidoGenerado;

    } catch (error) {
        throw error; // El controlador se encargará del rollback
    }
}

