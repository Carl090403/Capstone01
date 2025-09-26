import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { logout } from "../redux/features/auth/authSlice";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import CartModal from "../pages/shop/CartModal";
import avatarImg from "../assets/avatar.png";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Menu,
  X,
  ShoppingCart,
  LogOut,
  UserCircle,
  CreditCard,
  Package,
  LayoutDashboard,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const products = useSelector((state) => state.cart.products);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

<<<<<<< HEAD
  //show user if logged in
  const dispatch= useDispatch();
  const {user}= useSelector((state) => state.auth);
  const[logoutUser]= useLogoutUserMutation();
  const navigate=useNavigate();
  
// dropdown menus
const [isDropDownOpen, setIsDropDownOpen] = useState(false);
const handDropDownToggle = () => {
  setIsDropDownOpen(!isDropDownOpen);
}

//admin dropdown menus
const adminDropDownMenus = [
  {label: 'Dashboard', path: '/dashboard/admin'},
  {label: 'Manage Items', path: '/dashboard/manage-products'},
  {label: 'All orders', path: '/dashboard/manage-orders'},
  {label: 'Add New Post', path: '/dashboard/add-new-post'},
]

//user dropdown menus
const userDropDownMenus = [
  {label: 'Dashboard', path: '/dashboard'},
  {label: 'Profile', path: '/dashboard/profile'},
  {label: 'Paymemts', path: '/dashboard/payments'},
  {label: 'Orders', path: '/dashboard/orders'},
]
const dropdownMenus = user?.role === 'admin' ? [...adminDropDownMenus] : [...userDropDownMenus];

const handleLogout = async () => {
  try {
    await signOut(auth);       // ✅ déconnexion Firebase
    dispatch(logout());        // ✅ réinitialise Redux
    navigate("/");             // ✅ redirige vers la home
  } catch (error) {
    console.error("Erreur de déconnexion:", error);
  }
};

  return (
    <header className='fixed inset-x-0 top-0 z-50 bg-white shadow'>
      <nav className="max-w-screen-2xl mx-auto px-4 h-25 grid grid-cols-3 items-center">
        {/* Logo */}
        <div className='nav__logo justify-self-start'>
          <Link to="/">ChaseCart <span>.</span></Link>
        </div>

        {/* Centered links */}
        <div>
          <ul className='nav__links relative left-1/2 transform -translate-x-1/2 flex space-x-6'>
            <li className='link'><Link to="/">Home</Link></li>
            <li className='link'><Link to="/shop">Shop</Link></li>
            <li className='link'><Link to="/contact">Contact</Link></li>
            <li className='link text-center'><Link to="/why_chasecart">Why ChaseCart?</Link></li>
          </ul>
        </div>

        {/* Nav icons */}
        <div className='nav__icons relative justify-self-end flex items-center gap-5'>
            {/*research bar icon*/}
           <span>
                <Link to="/shop">
                    <i className="ri-search-line"></i>
                </Link>
            </span> 
            {/*shopping cart bar icon*/}
            <span>
                <button onClick={handleCartToggle} className='hover:text-primary'>
                    <i className="ri-shopping-cart-2-line"></i>
                    <sup className='text-sm inline-block px-1.5 text-white rounded-full bg-primary text-center'>
                    {products.length}
                    </sup>
                </button>
            </span> 
            <span>
              {
                user && user ? (<>
                <img 
                onClick={handDropDownToggle}
                src={user?.profileImage || avatarImg} alt="" className='size-6
                rounded-full cursor-pointer'/>

                {
                  isDropDownOpen && (
                    <div className='absolute right-0 mt-3 p-4 w-48 bg-white border 
                    border-gray-200 rounded-lg shadow-lg z-50'>
                      <ul className='font-medium space-y-4 p-2'>  { 
                      dropdownMenus.map((menu, index) => (
                        <li key={index}> 
                        <Link 
                        onClick={() => setIsDropDownOpen(false)}
                        className='dropdown-items' to={menu.path}>{menu.label}</Link>
                        </li>
                      ))}
                      <li><Link onClick={handleLogout}
                      className='dropdown-items' >Logout</Link></li>
                  </ul>
              </div>
              )
                      }
                      
                </>) :(<Link to="login">
                  <i className="ri-user-line"></i>
              </Link>)
              }
                    
            </span>
        </div>

=======
  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logout());
      navigate("/");
    } catch (error) {
      console.error("Erreur de déconnexion:", error);
    }
  };

  const adminMenus = [
    { label: "Dashboard", path: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manage Items", path: "/dashboard/manage-products", icon: Package },
    { label: "All Orders", path: "/dashboard/manage-orders", icon: Package },
    { label: "Add Post", path: "/dashboard/add-new-post", icon: CreditCard },
  ];
  const userMenus = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Profile", path: "/profile", icon: UserCircle },
    { label: "Payments", path: "/payments", icon: CreditCard },
    { label: "Orders", path: "/orders", icon: Package },
  ];
  const dropdownMenus = user?.role === "admin" ? adminMenus : userMenus;

  return (
    <header className="fixed inset-x-0 top-0 z-50 glass-effect border-b border-white/20">
      <nav className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold text-blue-600"
          >
            ChaseCart
          </motion.div>
        </Link>

        {/* Menu desktop */}
        <ul className="hidden md:flex gap-6 font-medium text-gray-900">
  <li>
    <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
  </li>
  <li>
    <Link to="/shop" className="hover:text-blue-600 transition-colors">Shop</Link>
  </li>
  <li>
    <Link to="/contact" className="hover:text-blue-600 transition-colors">Contact</Link>
  </li>
</ul>

        {/* Icons */}
        <div className="flex items-center gap-4">
          {/* Panier */}
          <button
            onClick={() => setIsCartOpen(!isCartOpen)}
            className="relative"
          >
            <ShoppingCart className="w-6 h-6 text-white" />
            {products.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {products.length}
              </span>
            )}
          </button>

          {/* Auth */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <img
                  src={user?.profileImage || avatarImg}
                  alt="avatar"
                  className="size-9 rounded-full border-2 border-purple-500 cursor-pointer"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass-effect border-white/20">
                <div className="px-2 py-1.5 text-sm font-medium">
                  {user?.name || user.email}
                </div>
                <DropdownMenuSeparator />
                {dropdownMenus.map(({ label, path, icon: Icon }, i) => (
                  <DropdownMenuItem key={i} asChild>
                    <Link to={path} className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {label}
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-500">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/login">
              <Button className="btn-gradient">Login</Button>
            </Link>
          )}

          {/* Burger menu (mobile) */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
>>>>>>> a05f0ba (Ajout des dernières modifications (Dashboard, Navbar, Auth, etc.))
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="md:hidden bg-black/70 backdrop-blur-md px-4 py-4 space-y-3 text-white"
          >
            <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/shop" onClick={() => setMobileOpen(false)}>Shop</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Modal */}
      {isCartOpen && (
        <CartModal
          products={products}
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
        />
      )}
    </header>
  );
};

export default Navbar;
