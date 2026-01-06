import { Route, Routes } from 'react-router-dom'
import { Login } from '../components/Login'
import AccountProvider from '../context/usersContext'
import Comunity from '../components/Comunity'
import Register from '../components/Register'

export default function Router() {
    return (

        <Routes>

            <Route path='/' element={<AccountProvider><Login /></AccountProvider>} />
            <Route path='/signup' element={<AccountProvider><Register /></AccountProvider>} />
            <Route path='/comunity' element={<AccountProvider><Comunity /></AccountProvider>} />
        </Routes>
    )
}
