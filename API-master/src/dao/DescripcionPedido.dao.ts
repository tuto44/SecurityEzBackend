import GetConnection from "../config/connection";
import { DescripcionPedido } from "../models/DescripcionPedido";

export const Listar = async (): Promise<DescripcionPedido[]> => {
    try {
        let tsql = "SELECT * FROM DescripcionPedido";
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

export const Agregar = async (desc: DescripcionPedido): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // Todos los campos son numéricos excepto quizás la unidad de medida si existiera.
        // Se quitaron las comillas simples de todos los valores y se agregaron las comas faltantes.
        let tsql = `INSERT INTO DescripcionPedido (IdProducto, IdPedido, Cantidad,Precio, Subtotal) 
                    VALUES (${desc.IdProducto}, ${desc.IdPedido}, ${desc.Cantidad}, ${desc.Precio}, ${desc.MontoTotal})`;
        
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
        // CORRECCIÓN: Se usa el nombre exacto de la llave primaria
        let tsql = `DELETE FROM DescripcionPedido WHERE IdDescripcionPedido = ${id}`;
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

export const Editar = async (desc: DescripcionPedido, id: number): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. Se eliminaron las comillas de los campos numéricos.
        // 2. Se corrigió la sintaxis del final (se quitó el '}' y comillas triples).
        // 3. Se cambió 'id' por 'IdDescripcionPedido' en el WHERE.
        let tsql = `UPDATE DescripcionPedido SET 
                    IdProducto = ${desc.IdProducto}, 
                    IdPedido = ${desc.IdPedido}, 
                    Cantidad = ${desc.Cantidad}, 
                    Precio = ${desc.Precio}, 
                    Subtotal = ${desc.MontoTotal} 
                    WHERE IdDescripcionPedido = ${id}`;
                    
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

