import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";

import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Profile } from "./pages/Profile";
import { Book } from "./pages/Book";
import { Favorites } from "./pages/Favorites";
import { Settings } from "./pages/Settings";

import { Sidebar } from "./components/Sidebar";

// Layout/outlet Wrapper

function Layout() {
  return (
    <div className="d-flex">
      <Sidebar />

      <div className="p-4 w-100">
        <Outlet />
      </div>
    </div>
  );
}

//  App Default functiom/Layout Wrapper

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/book" element={<Book />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

      </Routes>
    </Router>
  );
}
export default App