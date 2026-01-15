import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./auth/Login";
import Register from "./auth/Register";
import GardenBooking from "./user/GardenBooking";
import GardenManagement from "./admin/Gardens.jsx";
import Profile from "./user/Profile";
import RoomBooking from "./user/RoomBooking";
import Rooms from "./admin/Rooms.jsx";
import StoreManagement from "./admin/Store.jsx";
import PaymentsManagement from "./admin/Payments.jsx";
import Services from "./Services/api.jsx";
import UserChat from "./user/UserChat.jsx";
import AdminChat from "./admin/AdminChat.jsx";
import Roomsnotification from "./admin/RoomLiveNotification.jsx";
import RoomPage from "./pages/Roompage.jsx"
import EdittPROfil from "./user/EdittPROfil.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import Home from "./pages/Home.jsx";
import Menuservicess from "./pages/Menuservicess.jsx";
/* ============ COMMON CARD ============ */
const Card = ({ title, desc }) => (
  <div className="bg-white rounded-2xl shadow-md p-6 
                  hover:shadow-xl hover:-translate-y-1 
                  transition-all duration-300 cursor-pointer
                  border border-gray-100">
    <h2 className="text-xl font-semibold text-emerald-600 mb-2">
      {title}
    </h2>
    <p className="text-gray-600 text-sm">{desc}</p>
  </div>
);


/* ============ ADMIN COMPONENTS ============ */
const AdminDashboard = () => (
  <div className="p-6">
    <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Link to="/admin/rooms">
        <Card title="Rooms Management" desc="Add / Edit / Delete rooms" />
      </Link>

      <Link to="/admin/store">
        <Card title="Store Management" desc="Manage inventory & prices" />
      </Link>

      <Link to="/admin/gardens">
        <Card title="Garden Management" desc="Garden booking & availability" />
      </Link>

      <Link to="/admin/payments">
        <Card title="Payments" desc="Check-in / Check-out & reports" />
      </Link>
    </div>
  </div>

  
);







/* ============ USER COMPONENTS ============ */
const UserDashboard = () => (
  <div className="p-6">
    <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Link to="/rooms">
        <Card title="Book Room" desc="Check availability & pricing" />
      </Link>

      <Link to="/gardens">
        <Card title="Book Garden" desc="Book garden with calendar" />
      </Link>

      <Link to="/profile">
        <Card title="Profile" desc="View booking history" />
      </Link>
    </div>
  </div>
);






/* ============ AUTH ============ */




/* ============ APP ROOT ============ */
export default function App() {
  return (
    <Router>
      <nav className="
  px-6 py-4 
  bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500
  shadow-lg flex justify-between items-center
">
  <h1 className="text-xl font-bold text-white tracking-wide">
    HotelGarden CRM
  </h1>

  <div className="flex gap-6">
    <Link
      to="/"
      className="text-white font-medium hover:text-yellow-300 transition duration-300"
    >
      Home
    </Link>

    <Link
      to="/admin"
      className="text-white font-medium hover:text-yellow-300 transition duration-300"
    >
      Admin
    </Link>

    <Link
      to="/login"
      className="text-white font-medium hover:text-yellow-300 transition duration-300"
    >
      User
    </Link>

    <Link
      to="/allSevices"
      className="text-white font-medium hover:text-yellow-300 transition duration-300"
    >
      Services
    </Link>
  </div>
</nav>

    

      <div className="bg-gray-100 min-h-screen">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/adminlogin" element={<Login />} />
          <Route path="/adminRegister" element={<Register />} />
          <Route path="/admin/rooms" element={<Rooms />} />
          <Route path="/admin/store" element={<StoreManagement />} />
          <Route path="/admin/gardens" element={<GardenManagement />} />
          <Route path="/admin/payments" element={<PaymentsManagement />} />
          <Route path="/servicesss" element={ <ServicePage/>} />
          <Route path="/Homeee" element={ <Home/>} />
          <Route path="/allSevices" element={ <Menuservicess/>} />

          <Route path="/" element={<UserDashboard />} />
          <Route path="/rooms" element={<RoomPage/>} />
          <Route path="/roomss" element={<RoomBooking />} />
          <Route path="/gardens" element={<GardenBooking />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/servicee" element={<Services />} />
          <Route path="/profile/edit" element={<EdittPROfil />} />
          {/* <Route path="/notification" element={<Roomsnotification />} />
          <Route path="/notification" element={<Roomsnotification />} />
            */}
        {/* User Chat */}
        <Route path="/" element={<UserChat />} />

        {/* Admin Chat */}
        <Route path="/admin" element={<AdminChat />} />
    
        </Routes>
      </div>
    </Router>
  );
}
