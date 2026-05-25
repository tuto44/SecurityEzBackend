import GetConnection from "../config/connection";
import { Reserva } from "../models/Reserva";

export const Listar = async (): Promise<Reserva[]> => {
    try {
        let tsql = "SELECT * FROM Reserva";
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

export const Agregar = async (reserva: Reserva): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. IdUsuario es número (sin comillas).
        // 2. Fecha debe ir entre comillas.
        // 3. Se corrigieron las comillas triples/sueltas al final.
        let tsql = `INSERT INTO Reserva (IdUsuario, Fecha, Estado) 
                    VALUES (${reserva.IdUsuario}, '${reserva.Fecha}', '${reserva.Estado}')`;
        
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
        // CORRECCIÓN: Se usa IdReserva que es la llave primaria en tu modelo
        let tsql = `DELETE FROM Reserva WHERE IdReserva = ${id}`;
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

export const Editar = async (reserva: Reserva, id: number): Promise<boolean> => {
    try {
        // CORRECCIÓN: 
        // 1. Se corrigieron las comillas en Fecha y Estado.
        // 2. Se eliminaron las llaves '}' y comillas extras al final.
        // 3. IdUsuario se trata como número.
        let tsql = `UPDATE Reserva SET 
                    IdUsuario = ${reserva.IdUsuario}, 
                    Fecha = '${reserva.Fecha}', 
                    Estado = '${reserva.Estado}' 
                    WHERE IdReserva = ${id}`;
                    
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