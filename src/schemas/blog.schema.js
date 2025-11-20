import { z } from 'zod';
import {existUser} from '../services/user.service.js';
import {existCategory} from '../services/category.service.js';
import {existSubcategory} from '../services/subcategory.services.js';


export const createBlogSchema = z.object({
    titulo: z
    .string('El titulo es obligatorio')
    .min(3, 'El titulo debe tener al menos 3 caracteres'),
    // Contenido
    contenido: z
    .string('El contenido es obligatorio')
    .min(150, 'El contenido debe tener al menos 150 caracteres'),
    
   id_usuario: z
   .coerce //Sirve para convertir el valor a otro tipo de dato
   .number('El usuario es obligatorio')
   .int('El usuario no tiene el formato válido'),

   id_categoria: z
   .number ('La categoria es obligatoria')
    .int('La categoria no tiene el formato válido'),

    id_subcategoria: z
    .number ('La subcategoria es obligatoria')
    .int('La subcategoria no tiene el formato válido'),
})
.superRefine(async (data, ctx) =>{
    // Coherencia de datos
    const userExist = await existUser(data.id_usuario);
    // Si viene null no entra al if
    if(!userExist){
        ctx.addIssue({
            code: "custom", //Porque nosotros lo estamos creando
            message: "El usuario no existe",
            path: ["id_usuario"] //Ruta donde se encuentra el error
        });
    }

    const categoryExist = await existCategory(data.id_categoria);
    if(!categoryExist){
        ctx.addIssue({
            code: "custom", //Porque nosotros lo estamos creando
            message: "La categoria no existe",
            path: ["id_categoria"] //Ruta donde se encuentra el error
        });
    } 

    const subcategoryExist = await existSubcategory(data.id_subcategoria);
    if(!subcategoryExist){
        ctx.addIssue({
            code: "custom", //Porque nosotros lo estamos creando
            message: "La subcategoria no existe",
            path: ["id_subcategoria"] //Ruta donde se encuentra el error
        });
    }
});
