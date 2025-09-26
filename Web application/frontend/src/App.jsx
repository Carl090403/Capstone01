import { Outlet } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
<<<<<<< HEAD
import ScrollToTop from "./components/ScrollToTop"

=======
import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from "./components/ui/toaster";
>>>>>>> a05f0ba (Ajout des dernières modifications (Dashboard, Navbar, Auth, etc.))

function App() {
  return (
<<<<<<< HEAD
    <>
      <ScrollToTop />
      <Navbar />
      <main className="pt-16"> {/* 16 = la hauteur du Navbar (h-16) */}
        <Outlet />
      </main>
      <Footer />

    </>
  )
=======
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <ScrollToTop />
      <main className="flex-grow pt-16">
        <Outlet />
      </main>
      <Footer />
      <Toaster /> {/* ✅ Notifications accessibles partout */}
    </div>
  );
>>>>>>> a05f0ba (Ajout des dernières modifications (Dashboard, Navbar, Auth, etc.))
}
export default App
