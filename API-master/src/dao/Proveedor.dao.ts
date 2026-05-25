import GetConnection from "../config/connection";
import { Proveedor } from "../models/Proveedor";

export const Listar = async (): Promise<Proveedor[]> => {
    try {
        let tsql = "SELECT * FROM Proveedor";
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

export const Agregar = async (proveedor: Proveedor): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. Nombre y Direccion entre comillas simples.
        // 2. Telefono es número, va sin comillas.
        let tsql = `INSERT INTO Proveedor (Nombre, Direccion, Telefono) 
                    VALUES ('${proveedor.Nombre}', '${proveedor.Direccion}', ${proveedor.Telefono})`;
        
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
        // CORRECCIÓN: El campo en tu modelo es IdProveedor
        let tsql = `DELETE FROM Proveedor WHERE IdProveedor = ${id}`;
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

export const Editar = async (proveedor: Proveedor, id: number): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. Se eliminaron las llaves '${}' literales que estaban dentro del string.
        // 2. Se corrigieron las comillas del Nombre y Direccion.
        // 3. Telefono va sin comillas por ser número.
        // 4. Se cambió 'id' por 'IdProveedor' en el WHERE.
        let tsql = `UPDATE Proveedor SET 
                    Nombre = '${proveedor.Nombre}', 
                    Direccion = '${proveedor.Direccion}', 
                    Telefono = ${proveedor.Telefono} 
                    WHERE IdProveedor = ${id}`;
                    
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