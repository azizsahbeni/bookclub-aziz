import { BrowserRouter, Routes, Route } from "react-router-dom";
import EventsPage from "./pages/EventsPage";
import ManageEventsPage from "./pages/ManageEventsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EventsPage />} />
        <Route path="/admin" element={<ManageEventsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
