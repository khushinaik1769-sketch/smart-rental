import { Routes, Route } from "react-router-dom";

// public page 
import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Authentication page 
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import VerifyOTP from "./pages/auth/VerifyOTP";

//comman profile
import Profile from "./pages/Profile";

//tenant page 
import TenantDashboard from "./pages/tenant/TenantDashboard";
import SavedProperties from "./pages/tenant/SavedProperties";
import MyRequests from "./pages/tenant/MyRequests";
import MyBookings from "./pages/tenant/MyBookings";

//owner page 
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import AddProperty from "./pages/owner/AddProperty";
import MyProperties from "./pages/owner/MyProperties";
import EditProperty from "./pages/owner/EditProperty";
import BookingRequests from "./pages/owner/BookingRequests";

//admin page 
import AdminDashboard from "./admin/AdminDashboard";
import AdminProfile from "./admin/AdminProfile";
import ManageUsers from "./admin/ManageUsers";
import ManageProperties from "./admin/ManageProperties";
import ManageBookings from "./admin/ManageBookings";
import AdminOwners from "./admin/AdminOwners";

function App() {
  return (
    <Routes>

      {/* public route */}
      <Route
       path="/"
       element={<Home />}
     />
      <Route
     path="/properties"
        element={<Properties />}
   />
      <Route
       path="/properties/:id"
     element={<PropertyDetails />}
    />
      <Route
        path="/about"
        element={<About />}
      />
      <Route
        path="/contact"
        element={<Contact />}
      />

      {/*authentication route*/}
      <Route
      path="/login"
      element={<Login />}
      />
      <Route
        path="/register"
        element={<Register />}
      />
      <Route
        path="/verify-otp"
        element={<VerifyOTP />}
      />

      {/*comman profile*/}
      <Route
        path="/profile"
        element={<Profile />}
      />

      {/* tenant route*/}
      <Route
       path="/tenant/dashboard"
       element={<TenantDashboard />}
      />
      <Route
       path="/tenant/saved"
      element={<SavedProperties />}
      />
      <Route
       path="/tenant/requests"
       element={<MyRequests />}
      />
      <Route
        path="/tenant/bookings"
        element={<MyBookings />}
      />

      {/*tenant profile*/}

      <Route
       path="/tenant/profile"
      element={<Profile />}
      />


      {/*owner routes*/}

      <Route
      path="/owner/dashboard"
      element={<OwnerDashboard />}
     />
      <Route
       path="/owner/properties"
       element={<MyProperties />}
      />
      <Route
       path="/owner/add-property"
       element={<AddProperty />}
      />
      <Route
      path="/owner/edit-property/:id"
      element={<EditProperty />}
      />
      <Route
      path="/owner/requests"
      element={<BookingRequests />}
      />


      {/*admin route*/}
      {/* Admin dashbord*/}
      <Route
        path="/admin/dashboard"
       element={<AdminDashboard />}
      />
      {/* Admin Profile */}

      <Route
       path="/admin/profile"
      element={<AdminProfile />}
      />

      {/*mange user*/}
      <Route
       path="/admin/users"
       element={<ManageUsers />}
      />
      {/* Manage property*/}
      <Route
        path="/admin/properties"
        element={<ManageProperties />}
      />
      {/* Manag booking */}
    <Route
        path="/admin/bookings"
    element={<ManageBookings />}
      />
<Route
  path="/admin/owners"
  element={<AdminOwners />}
/>
    </Routes>
  );
}

export default App;