import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Tiivra from './pages/case-studies/Tiivra.jsx'
import LabelUtha from './pages/case-studies/LabelUtha.jsx'
import Tvarra from './pages/case-studies/Tvarra.jsx'
import HighX from './pages/case-studies/HighX.jsx'
import Acquistare from './pages/case-studies/Acquistare.jsx'
import Thespian from './pages/Thespian.jsx'
import HocusFocus from './pages/HocusFocus.jsx'

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/tiivra" element={<Tiivra />} />
          <Route path="/label-utha" element={<LabelUtha />} />
          <Route path="/tvarra" element={<Tvarra />} />
          <Route path="/highx" element={<HighX />} />
          <Route path="/acquistare" element={<Acquistare />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/hocusfocus" element={<HocusFocus />} />
          <Route path="/thespian" element={<Thespian />} />
        </Route>
      </Routes>
    </>
  )
}