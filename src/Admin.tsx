import { useState } from 'react';
import Header from './Header';
import { supabase, useProducts, token, login, logout, saveAdmin, type Product } from './store';

const blank = (): Product => ({ id: crypto.randomUUID(), name: '', description: '', price: null, image: '', available: true });
const input = 'w-full border border-gray-300 rounded px-3 py-2';
const button = 'bg-emerald-700 text-white px-4 py-2 rounded';

// Shrinks a photo so it loads fast on phones
async function shrink(file: File) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 600 / img.width);
  const canvas = document.createElement('canvas');
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.75);
}

function Login({ done }: { done: () => void }) {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [error, setError] = useState('');
  return (
    <form
      className="max-w-sm mx-auto p-6 space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await login(u.trim(), p)) done();
        else setError('Wrong username or password');
      }}
    >
      <h1 className="text-2xl font-bold text-emerald-700">Admin sign in</h1>
      <input className={input} placeholder="Username" value={u} onChange={(e) => setU(e.target.value)} required />
      <input className={input} type="password" placeholder="Password" value={p} onChange={(e) => setP(e.target.value)} required />
      {error && <p className="text-red-700">{error}</p>}
      <button className={button}>Sign in</button>
    </form>
  );
}

function AdminForm({ title, withName }: { title: string; withName?: boolean }) {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [note, setNote] = useState('');
  return (
    <form
      className="space-y-2 bg-white p-4 rounded-xl shadow"
      onSubmit={async (e) => {
        e.preventDefault();
        setNote(await saveAdmin(p, withName ? u.trim() : undefined));
        setP('');
      }}
    >
      <h2 className="font-semibold">{title}</h2>
      {withName && <input className={input} placeholder="Username" value={u} onChange={(e) => setU(e.target.value)} required />}
      <input className={input} type="password" placeholder="New password" value={p} onChange={(e) => setP(e.target.value)} required />
      {note && <p>{note}</p>}
      <button className={button}>{title}</button>
    </form>
  );
}

function Dashboard({ signOut }: { signOut: () => void }) {
  const { products, error, change } = useProducts();
  const [draft, setDraft] = useState<Product>(blank);
  const set = (patch: Partial<Product>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <main className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold text-emerald-700">Shop dashboard</h1>
      {!supabase && <p className="bg-yellow-100 p-3 rounded">Test mode: changes show only on this device. Connect Supabase (see SETUP.md).</p>}
      {error && <p className="text-red-700">{error}</p>}
      <form
        className="space-y-2 bg-white p-4 rounded-xl shadow"
        onSubmit={async (e) => {
          e.preventDefault();
          if (await change(draft)) setDraft(blank());
        }}
      >
        <input className={input} placeholder="Item name" value={draft.name} onChange={(e) => set({ name: e.target.value })} required />
        <input className={input} placeholder="Description" value={draft.description} onChange={(e) => set({ description: e.target.value })} />
        <input className={input} type="number" min="0" placeholder="Price in naira (optional)" value={draft.price ?? ''} onChange={(e) => set({ price: e.target.value === '' ? null : Number(e.target.value) })} />
        <input type="file" accept="image/*" onChange={async (e) => e.target.files?.[0] && set({ image: await shrink(e.target.files[0]) })} />
        {draft.image && <img src={draft.image} alt="" className="h-24 rounded" />}
        <button className={button}>Save item</button>
      </form>
      {products.map((p) => (
        <div key={p.id} className="bg-white p-3 rounded-xl shadow flex flex-wrap items-center gap-3">
          <img src={p.image} alt="" className="h-12 w-12 object-cover rounded" />
          <span className="flex-grow font-semibold">{p.name}</span>
          <label><input type="checkbox" checked={p.available} onChange={() => change({ ...p, available: !p.available })} /> Available</label>
          <button className="text-blue-600" onClick={() => setDraft(p)}>Edit</button>
          <button className="text-red-600" onClick={() => change(p, true)}>Remove</button>
        </div>
      ))}
      <AdminForm title="Add admin" withName />
      <AdminForm title="Change my password" />
      <button className="text-gray-600 underline" onClick={signOut}>Sign out</button>
    </main>
  );
}

export default function Admin() {
  const [signedIn, setSignedIn] = useState(() => !!token());
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      {signedIn ? <Dashboard signOut={() => { logout(); setSignedIn(false); }} /> : <Login done={() => setSignedIn(true)} />}
    </div>
  );
}
