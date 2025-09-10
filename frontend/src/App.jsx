import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Users from "./pages/Users";
import Register from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";
import AdminRoute from "./components/AdminRoute";
import NotFound from "./pages/NotFound";
import MainLayout from "./layouts/MainLayout";
import ErrorLayout from "./layouts/ErrorLayout";
import EditUser from "./pages/EditUser";
import DeleteUser from "./components/DeleteUser";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* MAIN LAYOUT */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to='/login' />}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* AUTHENTICATED */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard/>
            </ProtectedRoute>
          } />

          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile/>
            </ProtectedRoute>
          } />

          {/* ADMIN ONLY */}
          <Route path="/users" element={
            <AdminRoute>
              <Users/>
            </AdminRoute>
          } />

          <Route path="/editUser/:id" element={
            <ProtectedRoute>
              <EditUser/>
            </ProtectedRoute>
          } />

          <Route path="/deleteUser/:id" element={
            <AdminRoute>
              <DeleteUser/>
            </AdminRoute>
          } />
          
        </Route>

        {/* ERROR LAYOUT */}
        <Route element={<ErrorLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
        
      </Routes>
    </BrowserRouter>
  )
}

export default App