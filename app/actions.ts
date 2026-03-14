'use server'

import { revalidatePath } from 'next/cache';
import fs from 'fs/promises';
import path from 'path';


const dbPath = path.join(process.cwd(), 'db.json');

export async function addSupply(formData: FormData) {
  const nombre = formData.get('nombre') as string;
  const cantidadStr = formData.get('cantidad') as string;
  
  
  const cantidad = cantidadStr ? parseInt(cantidadStr, 10) : 1;

  // 1. Validaciones en el servidor 
  if (!nombre || nombre.trim().length < 2) {
    return { error: 'El nombre debe tener al menos 2 caracteres.' };
  }
  if (cantidad < 1) {
    return { error: 'La cantidad debe ser al menos 1.' };
  }

  try {
    
    let supplies = [];
    try {
      const fileData = await fs.readFile(dbPath, 'utf-8');
      supplies = JSON.parse(fileData);
    } catch (e) {
    
    }

   
    supplies.push({ id: Date.now(), nombre: nombre.trim(), cantidad });

    
    await fs.writeFile(dbPath, JSON.stringify(supplies, null, 2));

    revalidatePath('/');

    return { success: true };
  } catch (error) {
    return { error: 'Hubo un error al guardar el insumo.' };
  }
}