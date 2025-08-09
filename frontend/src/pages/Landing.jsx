import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EventCard from '../components/EventCard';

export default function Landing(){
  const [events, setEvents] = useState([]);
  useEffect(()=>{
    axios.get((import.meta.env.VITE_API_URL||'/api') + '/events').then(r=> setEvents(r.data)).catch(()=>{});
  },[]);
  return (
    <div className="min-h-screen p-8">
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-2xl font-bold">PartyPlanner</h1>
        <div>
          <a href="/dashboard" className="px-4 py-2 border rounded">Dashboard</a>
        </div>
      </header>
      <main>
        <h2 className="text-xl">Upcoming Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {events.map(e=> <EventCard key={e._id} e={e} />)}
        </div>
      </main>
    </div>
  )
}
