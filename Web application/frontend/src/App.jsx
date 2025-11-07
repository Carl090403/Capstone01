import { Outlet } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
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
}
export default App
