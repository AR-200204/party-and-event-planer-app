import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function EventEditor(){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startAt, setStartAt] = useState('');
  const [capacity, setCapacity] = useState(50);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const payload = { title, description, startAt, capacity };
    const res = await axios.post((import.meta.env.VITE_API_URL||'/api') + '/events', payload).catch(err=> { alert('Error'); });
    if(res && res.data) navigate('/dashboard');
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-xl mb-4">Create Event</h1>
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <input className="w-full p-2 border" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
          <textarea className="w-full p-2 border mt-2" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
        </div>
        <aside className="p-4 border">
          <label className="block">Start
            <input type="datetime-local" className="w-full p-2 border mt-1" value={startAt} onChange={e=>setStartAt(e.target.value)} />
          </label>
          <label className="block mt-2">Capacity
            <input type="number" className="w-full p-2 border mt-1" value={capacity} onChange={e=>setCapacity(e.target.value)} />
          </label>
          <button className="mt-4 w-full bg-green-600 text-white p-2 rounded">Save</button>
        </aside>
      </form>
    </div>
  )
}
