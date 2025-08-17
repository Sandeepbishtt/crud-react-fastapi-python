import  { useEffect, useState } from 'react';
import type { Item } from '../types/item';
import { deleteItem, getItems } from '../api/crudApi';
import ItemForm from '../components/itemForm';


const Home: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);

  const fetchItems = async () => {
    const data = await getItems();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id: number) => {
    await deleteItem(id);
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center w-full">
        <div className='w-[500px]'>
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Item Manager</h1>

      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md mb-8">
        <ItemForm onAdd={fetchItems} />
      </div>

      <div className="w-full max-w-2xl grid gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-lg text-gray-700">{item.name}</h2>
              <p className="text-gray-500">{item.description}</p>
            </div>
            <button
              onClick={() => handleDelete(item.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
};

export default Home;
