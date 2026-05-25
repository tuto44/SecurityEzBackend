import GetConnection from "../config/connection";
import { Producto } from "../models/Producto";

export const Listar = async (): Promise<Producto[]> => {
    try {
        let tsql = "SELECT * FROM Producto";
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

export const Agregar = async (producto: Producto): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. IdProveedor e IdCategoria son números (sin comillas).
        // 2. Nombre e Imagen son strings (con comillas).
        // 3. Precio y Stock son números (sin comillas).
        let tsql = `INSERT INTO Producto (IdProveedor, IdCategoria, Nombre, Precio, Stock, Imagen,Descripcion) 
                    VALUES (${producto.IdProveedor}, ${producto.IdCategoria}, '${producto.Nombre}', ${producto.Precio}, ${producto.Stock}, '${producto.Imagen}', '${producto.Descripcion}')`;
        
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
        // CORRECCIÓN: El campo en tu modelo es IdProducto
        let tsql = `DELETE FROM Producto WHERE IdProducto = ${id}`;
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

export const Editar = async (producto: Producto, id: number): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. Se quitaron comillas innecesarias en campos numéricos.
        // 2. Se arregló el cierre del string en 'Imagen'.
        // 3. Se cambió 'id' por 'IdProducto' en el WHERE.
        let tsql = `UPDATE Producto SET 
                    IdProveedor = ${producto.IdProveedor}, 
                    IdCategoria = ${producto.IdCategoria}, 
                    Nombre = '${producto.Nombre}', 
                    Precio = ${producto.Precio}, 
                    Stock = ${producto.Stock}, 
                    Imagen = '${producto.Imagen}', 
                    Descripcion = '${producto.Descripcion}'
                    WHERE IdProducto = ${id}`;
                    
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