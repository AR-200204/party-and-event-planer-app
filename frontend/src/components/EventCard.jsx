import React from 'react';

export default function EventCard({ e }){
  return (
    <a href={'/events/' + e._id} className="block p-4 border rounded bg-white">
      <div className="h-40 bg-gray-200 mb-3"></div>
      <h3 className="font-bold">{e.title}</h3>
      <p className="text-sm text-gray-600">{new Date(e.startAt).toLocaleString()}</p>
    </a>
  )
}
