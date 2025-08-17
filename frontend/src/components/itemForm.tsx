import  { useState } from 'react';
import { createItem } from '../api/crudApi';


interface ItemFormProps {
  onAdd: () => void;
}

const ItemForm: React.FC<ItemFormProps> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createItem({ name, description });
    setName('');
    setDescription('');
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded transition"
      >
        Add Item
      </button>
    </form>
  );
};

export default ItemForm;
