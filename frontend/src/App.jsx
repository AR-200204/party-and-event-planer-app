import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import EventEditor from './pages/EventEditor'
import EventPage from './pages/EventPage'

export default function App(){
  return (
    <Routes>
      <Route path='/' element={<Landing/>} />
      <Route path='/dashboard' element={<Dashboard/>} />
      <Route path='/create' element={<EventEditor/>} />
      <Route path='/events/:id' element={<EventPage/>} />
    </Routes>
  )
}
