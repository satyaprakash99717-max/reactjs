import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Outlet } from 'react-router'
import { ToastContainer } from 'react-toastify'

const Layout = () => {
  return (
    <>
    <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" />
    <Navbar />
    <Outlet />
    <Footer />
    </>
  )
}

export default Layout