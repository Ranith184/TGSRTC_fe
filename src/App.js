import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TicketBooking from "./pages/Home";
import FakePayment from "./pages/Fakepayment";
import TicketSuccess from "./pages/TicketSuccess";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TicketBooking />} />
        <Route path="/fake-payment" element={<FakePayment />} />
        <Route path="/ticket-success" element={<TicketSuccess />} />
      </Routes>
    </Router>
  );
}

export default App;
