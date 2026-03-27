import { Route, Routes } from 'react-router-dom'
import { PageCuenta } from './pages/admin/PageCuenta'
import { Inicio } from './pages/inicio'
import PageTransaccion from './pages/admin/PageTransaccion'

function App() {

  return (
      <>
         <Routes>
            <Route path="/admin/inicio" element={<Inicio />} />
            <Route path="/admin/trasacciones" element={<PageTransaccion />} />
            <Route path="/admin/cuentas" element={<PageCuenta />} />
         </Routes>
      </>
  )
}

export default App
