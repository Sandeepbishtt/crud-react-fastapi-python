import api from ".";
import type { Item } from "../types/item";

export const getItems = async (): Promise<Item[]> => {
  const res = await api.get('/items');
  return res.data;
};

export const createItem = async (item: Omit<Item, 'id'>) => {
  const res = await api.post('/items', item);
  return res.data;
};

export const updateItem = async (id: number, item: Omit<Item, 'id'>) => {
  const res = await api.put(`/items/${id}`, item);
  return res.data;
};

export const deleteItem = async (id: number) => {
  const res = await api.delete(`/items/${id}`);
  return res.data;
};
