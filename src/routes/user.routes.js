import express from 'express';
import { getUsers, getUser, addUser, editUser, removeUser } from '../controllers/user.controller.js';
import { validateSchema }  from '../middlewares/validator.middleware.js';
import { createUser } from '../schemas/user.schema.js';


const router = express.Router();

router.get('/', getUsers);// https:localhost:3000/api/usuarios/
router.get('/:id', getUser); // https:localhost:3000/api/usuarios/format
router.post('/', validateSchema(createUser), addUser);
router.put('/:id', editUser);
router.delete('/:id', removeUser);

export default router;
