
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";

import "./App.css";

function App() {
    return (
        <BrowserRouter>

            <div className="app-layout">

                <Sidebar />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/applications" element={<Applications />} />
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </main>

            </div>

        </BrowserRouter>
    );
}

export default App;
