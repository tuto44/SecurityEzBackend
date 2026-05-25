import express from 'express'
import * as usuarioController from '../controllers/Usuario.controller';
import { Usuario } from '../models/usuario';

const router = express.Router();

router.post('/register', (req, res) => {
    usuarioController.registrarCliente(req.body)
        .then((creado) => {
            if (creado) res.status(201).json({ message: "Registro exitoso." });
            else res.status(500).send();
        })
        .catch((e) => {
            res.status(400).json({ message: e.message });
        });
});

router.post('/login', (req, res) => {
    const { Usuario, Contrasena } = req.body;
    usuarioController.loginUsuario(Usuario, Contrasena)
        .then((resultado) => {
            if (resultado) res.status(200).json(resultado);
            else res.status(401).json({ message: "Credenciales incorrectas." });
        })
        .catch((e) => {
            console.log(e);
            res.status(500).send();
        });
});

// 3. Ruta para que el Administrador cambie el rol desde su panel
router.put('/cambiar-rol/:id', (req, res) => {
    const { TipoUsuario } = req.body; // Espera 'Administrador' o 'Cliente'
    usuarioController.cambiarPermisosUsuario(req.params.id, TipoUsuario)
        .then((actualizado) => {
            if (actualizado) res.status(202).send();
            else res.status(500).send();
        })
        .catch((e) => {
            res.status(400).json({ message: e.message });
        });
});

router.get('/', (req, res) => {
    usuarioController.listarUsuarios()
        .then((data) => {
            res.json(data);
        })
        .catch((e) => {
            console.log(e);
            res.status(500).send();
        })
});

router.post('/add', (req, res) => {
    usuarioController.crearUsuario(req.body as Usuario)
        .then((f) => {
            if (f)
                res.status(201).send();
            else
                res.status(500).send();
        })
        .catch((e) => {
            console.log(e);
            res.status(500).send();
        })
});

router.delete('/:id', (req, res) => {
    usuarioController.EliminarUsuario(req.params.id)
        .then((f) => {
            if (f)
                res.status(202).send();
            else
                res.status(500).send();
        }).catch((e) => {
            console.log(e);
            res.status(500).send();
        })
});

router.put('/:id', (req, res) => {
    if (req.params.id != (req.body as Usuario).IdUsuario.toString()) {
        res.status(400).send();
    } else {
        usuarioController.ActualizarUsuario(req.body as Usuario, req.params.id)
            .then((f) => {
                if (f)
                    res.status(202).send();
                else
                    res.status(500).send();
            }).catch((e) => {
                console.log(e);
                res.status(500).send();
            });
    }
})

export default router;