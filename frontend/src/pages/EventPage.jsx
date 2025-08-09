import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function EventPage(){
  const { id } = useParams();
  const [ev, setEv] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(()=>{
    axios.get((import.meta.env.VITE_API_URL||'/api') + '/events/' + id).then(r=> setEv(r.data)).catch(()=>{});
  },[id]);

  const rsvp = async () => {
    await axios.post((import.meta.env.VITE_API_URL||'/api') + '/events/' + id + '/rsvp', { name, email });
    alert('RSVP sent');
  };

  if(!ev) return <div>Loading...</div>;
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-2">{ev.title}</h1>
      <p className="mb-4">{ev.description}</p>
      <div className="md:flex gap-6">
        <div className="flex-1">
          <div className="h-64 bg-gray-200 rounded mb-4"></div>
          <p><strong>When:</strong> {new Date(ev.startAt).toLocaleString()}</p>
          <p><strong>Where:</strong> {ev.venue || 'TBA'}</p>
        </div>
        <aside className="w-80 p-4 border rounded">
          <h3 className="font-bold">RSVP</h3>
          <input className="w-full p-2 border mt-2" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="w-full p-2 border mt-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <button className="mt-3 w-full bg-blue-600 text-white p-2 rounded" onClick={rsvp}>RSVP / Buy Ticket</button>
        </aside>
      </div>
    </div>
  )
}
