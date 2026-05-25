import GetConnection from "../config/connection";
import { Categoria } from "../models/Categorias";

export const Listar = async (): Promise<Categoria[]> => {
    try {
        let tsql = "SELECT * FROM Categoria";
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

export const Agregar = async (categoria: Categoria): Promise<boolean> => {
    try {
        let tsql = `INSERT INTO Categoria (Nombre, Imagen) VALUES ('${categoria.Nombre}', '${categoria.Imagen}')`;
        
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
        // CORRECCIÓN: Se usa IdCategoria que es la llave primaria en tu modelo
        let tsql = `DELETE FROM Categoria WHERE IdCategoria = ${id}`;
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

export const Editar = async (categoria: Categoria, id: number): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. Se limpió la sintaxis del UPDATE.
        // 2. Se eliminó el '}' y las comillas de más.
        // 3. Se cambió 'id' por 'IdCategoria' en el WHERE.
        let tsql = `UPDATE Categoria SET Nombre = '${categoria.Nombre}', Imagen = '${categoria.Imagen}' WHERE IdCategoria = ${id}`;
                    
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