import bcrypt from "bcryptjs";
import GetConnection from "../config/connection";
import { Usuario } from "../models/usuario";

export const Listar = async (): Promise<Usuario[]> => {
    try {
        let tsql = "SELECT * FROM Usuario";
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

export const Agregar = async (usuario: Usuario): Promise<boolean> => {
    try {
        // CORRECCIÓN: Se quitaron comillas a campos numéricos (Telefono) 
        // y se arreglaron las comillas de Direccion y TipoUsuario.
        let tsql = `INSERT INTO Usuario (Nombre, Direccion, Telefono, Usuario, Contrasena, TipoUsuario) 
                    VALUES ('${usuario.Nombre}', '${usuario.Direccion}', ${usuario.Telefono}, '${usuario.Usuario}', '${usuario.Contrasena}', '${usuario.TipoUsuario}')`;
        
        const pool = await GetConnection();
        let rs = await pool.query(tsql);
        if (rs != undefined) {
            // Verificamos que se haya afectado al menos 1 fila
            return rs.rowsAffected[0] > 0;
        }
        return false;
    } catch (error) {
        throw error;
    }
}

export const RegistrarClientePublico = async (usuario: Usuario): Promise<boolean> => {
    try {
        // Encriptamos la contraseña con un hash seguro antes de guardarla
        const contrasenaEncriptada = await bcrypt.hash(usuario.Contrasena, 10);
        
        // Forzamos explícitamente que TipoUsuario sea 'Cliente'
        let tsql = `INSERT INTO Usuario (Nombre, Direccion, Telefono, Usuario, Contrasena, TipoUsuario) 
                    VALUES ('${usuario.Nombre}', '${usuario.Direccion}', ${usuario.Telefono}, '${usuario.Usuario}', '${contrasenaEncriptada}', 'Cliente')`;
        
        const pool = await GetConnection();
        let rs = await pool.query(tsql);
        if (rs != undefined) {
            return rs.rowsAffected[0] > 0;
        }
        return false;
    } catch (error) {
        throw error;
    }
};

export const ObtenerPorUsuario = async (Usuario: string): Promise<Usuario | null> => {
    try {
        let tsql = `SELECT * FROM Usuario WHERE Usuario = '${Usuario}'`;
        const pool = await GetConnection();
        let rs = await pool.query(tsql);
        
        if (rs != undefined && rs.recordset.length > 0) {
            return rs.recordset[0] as Usuario;
        }
        return null;
    } catch (error) {
        throw error;
    }
};

export const ActualizarTipoUsuario = async (idUsuario: number, nuevoTipo: "Administrador" | "Cliente"): Promise<boolean> => {
    try {
        let tsql = `UPDATE Usuario SET TipoUsuario = '${nuevoTipo}' WHERE IdUsuario = ${idUsuario}`;
        const pool = await GetConnection();
        let rs = await pool.query(tsql);
        if (rs != undefined) {
            return rs.rowsAffected[0] > 0;
        }
        return false;
    } catch (error) {
        throw error;
    }
};

export const Eliminar = async (id: number): Promise<boolean> => {
    try {
        // CORRECCIÓN: Se cambió 'id' por 'Idusuario' para que coincida con tu base de datos/modelo
        let tsql = `DELETE FROM Usuario WHERE IdUsuario = ${id}`;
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

export const Editar = async (usr: Usuario, id: number): Promise<boolean> => {
    try {
        // CORRECCIÓN: Se corrigieron las comillas, se quitó la llave '}' extra del final 
        // y se cambió 'id' por 'Idusuario' en el WHERE.
        let tsql = `UPDATE Usuario SET 
                    Nombre = '${usr.Nombre}', 
                    Direccion = '${usr.Direccion}', 
                    Telefono = ${usr.Telefono}, 
                    Usuario = '${usr.Usuario}', 
                    Contrasena = '${usr.Contrasena}', 
                    TipoUsuario = '${usr.TipoUsuario}' 
                    WHERE IdUsuario = ${id}`;
                    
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

