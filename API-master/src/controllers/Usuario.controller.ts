import { Usuario } from "../models/usuario";
import * as usuarioDao from "../dao/usuario.dao";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'CLAVE_SECRETA_SECURITY_EZ_2026'

export const registrarCliente = async (usuario: Usuario): Promise<boolean> => {
    try {
        const usuarioExistente = await usuarioDao.ObtenerPorUsuario(usuario.Usuario);
        if (usuarioExistente) {
            throw new Error("El nombre de usuario ya se encuentra en uso.");
        }
        return await usuarioDao.RegistrarClientePublico(usuario);
    } catch (error) {
        throw error;
    }
};

export const loginUsuario = async (Usuario: string, Contrasena: string): Promise<{ token: string, user: any } | null> => {
    try {
        const user = await usuarioDao.ObtenerPorUsuario(Usuario);
        if (!user) return null;

        // Comparamos la contraseña enviada en texto plano con el hash encriptado de la BD
        const contrasenaValida = await bcrypt.compare(Contrasena, user.Contrasena);
        if (!contrasenaValida) return null;

        // El Token llevará empaquetado quién es y qué permisos tiene
        const payload = {
            IdUsuario: user.IdUsuario,
            Nombre: user.Nombre,
            Usuario: user.Usuario,
            TipoUsuario: user.TipoUsuario // 'Administrador' o 'Cliente'
        };

        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '3h' });

        return {
            token,
            user: {
                IdUsuario: user.IdUsuario,
                Nombre: user.Nombre,
                TipoUsuario: user.TipoUsuario
            }
        };
    } catch (error) {
        throw error;
    }
};

export const cambiarPermisosUsuario = async (id: string, nuevoTipo: any): Promise<boolean> => {
    try {
        if (nuevoTipo !== 'Administrador' && nuevoTipo !== 'Cliente') {
            throw new Error("Tipo de usuario inválido.");
        }
        return await usuarioDao.ActualizarTipoUsuario(parseInt(id), nuevoTipo);
    } catch (error) {
        throw error;
    }
};

export const listarUsuarios = async (): Promise<Usuario[]> => {
    try {
        let u: Usuario[] = await usuarioDao.Listar();
        //BUSSINESS
        return u;
    } catch (error) {
        throw error;
    }
}

export const crearUsuario = async (usuario: Usuario): Promise<boolean> => {
    try {
        return await usuarioDao.Agregar(usuario);
    } catch (error) {
        throw error;
    }
}

export const EliminarUsuario = async (id: string): Promise<boolean> => {
    try {
        let obj = parseInt(id);
        return usuarioDao.Eliminar(obj);
    } catch (error) {
        throw error;
    }
}

export const ActualizarUsuario = async (usr: Usuario, id: string): Promise<boolean> => {
    try {
        return await usuarioDao.Editar(usr, parseInt(id));
    } catch (error) {
        throw error;
    }
}

