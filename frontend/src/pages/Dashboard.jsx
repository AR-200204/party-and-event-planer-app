import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EventCard from '../components/EventCard';

export default function Dashboard(){
  const [events, setEvents] = useState([]);
  useEffect(()=>{
    axios.get((import.meta.env.VITE_API_URL||'/api') + '/events').then(r=> setEvents(r.data)).catch(()=>{});
  },[]);
  return (
    <div className="min-h-screen p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <a href="/create" className="px-4 py-2 bg-blue-600 text-white rounded">Create Event</a>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map(e=> <EventCard key={e._id} e={e} />)}
      </div>
    </div>
  )
}
