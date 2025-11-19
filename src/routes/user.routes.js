import express from 'express';
import { getUsers, getUser, addUser, editUser, removeUser } from '../controllers/user.controller.js';

const router = express.Router();

router.get('/', getUsers);// https:localhost:3000/api/usuarios/
router.get('/:id', getUser); // https:localhost:3000/api/usuarios/format
router.post('/', addUser);
router.put('/:id', editUser);
router.delete('/:id', removeUser);

export default router;
