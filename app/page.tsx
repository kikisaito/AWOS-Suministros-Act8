import { addSupply } from './actions';
import fs from 'fs/promises';
import path from 'path';

export default async function Home() {
  const dbPath = path.join(process.cwd(), 'db.json');
  let supplies = [];
  try {
    const fileData = await fs.readFile(dbPath, 'utf-8');
    supplies = JSON.parse(fileData);
  } catch (e) {
   
  }

  return (
    <main className="max-w-md mx-auto p-6 font-sans text-gray-900">
      <h1 className="text-3xl font-bold mb-6 text-center">Suministros de Oficina</h1>

      {/* Formulario que ejecuta el Server Action */}
      <form action={addSupply as any} className="flex flex-col gap-4 mb-8 bg-gray-50 p-6 rounded-xl border shadow-sm">
        <div>
          <label htmlFor="nombre" className="block text-sm font-bold mb-1">
            Nombre del producto <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            className="w-full border border-gray-300 p-2 rounded-lg"
            placeholder="Ej. Café, Papel de baño..."
            minLength={2}
            required
          />
        </div>

        <div>
          <label htmlFor="cantidad" className="block text-sm font-bold mb-1">
            Cantidad
          </label>
          <input
            type="number"
            id="cantidad"
            name="cantidad"
            defaultValue={1}
            min={1}
            className="w-full border border-gray-300 p-2 rounded-lg"
            required
          />
        </div>

        <button 
          type="submit" 
          className="mt-2 bg-blue-600 text-white font-bold p-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Agregar a la lista
        </button>
      </form>

      <h2 className="text-xl font-bold mb-4 border-b pb-2">Por comprar:</h2>
      
      {/* Lista que se actualiza sola  */}
      {supplies.length === 0 ? (
        <p className="text-gray-500 text-center py-4 bg-gray-50 rounded-lg border border-dashed">
          La lista está vacía. Agrega algo arriba.
        </p>
      ) : (
        <ul className="space-y-3">
          {supplies.map((item: any) => (
            <li key={item.id} className="p-4 bg-white border rounded-lg shadow-sm flex justify-between items-center">
              <span className="font-semibold">{item.nombre}</span>
              <span className="text-sm font-bold text-blue-800 bg-blue-100 px-3 py-1 rounded-full">
                Cantidad: {item.cantidad}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}