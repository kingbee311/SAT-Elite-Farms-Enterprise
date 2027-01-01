import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number | null;
  image: string;
  available: boolean;
}

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = url && key ? createClient(url, key) : null;

const item = (id: string, name: string, description: string, file: string, price: number): Product =>
  ({ id, name, description, price, image: `/products/${file}.jpg`, available: true });

// Used only until Supabase is connected
const starter = [
  item('1', 'Snake Gourd', 'Snake Tomato', 'tomato', 500),
  item('2', 'Rabbit', 'New Zealand White', 'rabbit', 12000),
  item('3', 'Snail', 'Fresh snails', 'snail', 300),
  item('4', 'Smoked Fish', 'Smoked catfish', 'smokedfish', 3500),
  item('5', 'Catfish', 'Fresh catfish', 'catfish', 2500),
];

const local = (): Product[] => {
  try {
    return JSON.parse(localStorage.getItem('products') ?? 'null') ?? starter;
  } catch {
    return starter;
  }
};

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState('');

  const load = async () => {
    if (!supabase) return setProducts(local());
    const { data, error } = await supabase.from('products').select('*').order('name');
    if (error) setError(error.message);
    else setProducts(data as Product[]);
  };

  useEffect(() => { load(); }, []);

  const change = async (p: Product, remove = false) => {
    setError('');
    if (supabase) {
      const res = remove
        ? await supabase.rpc('remove_product', { t: token(), pid: p.id })
        : await supabase.rpc('save_product', { t: token(), p });
      if (res.error) { setError(res.error.message); return false; }
    } else {
      const rest = local().filter((x) => x.id !== p.id);
      try {
        localStorage.setItem('products', JSON.stringify(remove ? rest : [...rest, p]));
      } catch {
        setError('Browser storage is full. Use a smaller picture.');
        return false;
      }
    }
    await load();
    return true;
  };

  return { products, error, change };
}

// Admin accounts. The test-mode login below is NOT real security.
export const token = () => sessionStorage.getItem('admin') ?? '';
export const logout = () => sessionStorage.removeItem('admin');
type Account = { u: string; p: string };
const accounts = (): Account[] =>
  JSON.parse(localStorage.getItem('admins') ?? 'null') ?? [{ u: 'admin', p: 'ChangeMe123!' }];

export async function login(u: string, p: string) {
  if (supabase) {
    const { data, error } = await supabase.rpc('admin_login', { u, p });
    if (error || !data) return false;
    sessionStorage.setItem('admin', data as string);
  } else {
    if (!accounts().some((a) => a.u === u && a.p === p)) return false;
    sessionStorage.setItem('admin', u);
  }
  return true;
}

// Adds a new admin, or with no username changes your own password
export async function saveAdmin(p: string, u?: string) {
  if (p.length < 8) return 'Use at least 8 characters';
  if (supabase) {
    const { error } = u
      ? await supabase.rpc('add_admin', { t: token(), u, p })
      : await supabase.rpc('change_password', { t: token(), p });
    return error?.message ?? 'Saved';
  }
  const list = accounts();
  if (u && list.some((a) => a.u === u)) return 'That username is taken';
  const next = u ? [...list, { u, p }] : list.map((a) => (a.u === token() ? { ...a, p } : a));
  localStorage.setItem('admins', JSON.stringify(next));
  return 'Saved';
}
