import { z } from 'zod';
import {existUser} from '../services/user.service.js';
import {existCategory} from '../services/category.service.js';
import {existSubcategory} from '../services/subcategory.services.js';




export const createUserSchema = z.object({
    nombre: z
    .string('El nombre es obligatorio')
    .min(3, 'El nombre debe tener al menos 3 caracteres'),
    
    correo: z
    .string('El correo es obligatorio')
    .email('El correo no tiene un formato válido')
    .min(6, 'El correo debe tener al menos 6 caracteres'),
    
    password: z
    .string('La contraseña es obligatoria')
    .min(6, 'La contraseña debe tener al menos 6 caracteres'),
});