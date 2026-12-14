import { Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import ProtectedRoute from "./components/protectedRoute";
import GuestRoute from "./components/guestRoute";

function App() {
  return(
    <>
      <img src="../public/bg-img_932x938.webp" srcSet="../public/bg-img_932x938.webp 900w, ../public/bg-img_400x531.webp 450w" alt="background image" width={932} height={938} />
      <Routes style= {{height: '100vh'}}>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;