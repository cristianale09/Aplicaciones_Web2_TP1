import { readFile } from 'fs/promises'

// función 
async function leerJSON(ruta) {
  try {
    const data = await readFile(ruta, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error(`Error leyendo ${ruta}:`, error.message)
    return null
  }
}

const productos = await leerJSON('./data/Productos.json')
const usuarios = await leerJSON('./data/Usuarios.json')
const ventas = await leerJSON('./data/Ventas.json')

console.log(productos)