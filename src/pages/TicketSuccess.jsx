import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
// import QRCode from "qrcode.react";
import { QRCodeCanvas } from "qrcode.react";

import "../styles/main.css";

export default function TicketSuccess() {
  const { state } = useLocation();
  const { formData, fare } = state || {};
  const [ticketId, setTicketId] = useState("");
  const [timestamp, setTimestamp] = useState("");

  useEffect(() => {
    const now = new Date();
    const ticketTime = now.toISOString();
    setTimestamp(ticketTime);

    const id = now
      .toLocaleString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
      .replace(/[^\d]/g, ""); // Format: DDMMYYYYHHMMSS

    setTicketId(id);
  }, []);

  if (!formData) {
    return <h2>No ticket data found. Please go back and book a ticket.</h2>;
  }

  const qrData = {
    ticketId,
    routeNumber: formData.routeNumber,
    from: formData.boarding,
    to: formData.destination,
    fare,
    timestamp,
  };

  return (
    <div className="ticket-container">
      <h2>Your Ticket</h2>
      <div className="ticket-box">
        <p><strong>Ticket ID:</strong> {ticketId}</p>
        <p><strong>Route:</strong> {formData.routeNumber}</p>
        <p><strong>From:</strong> {formData.boarding}</p>
        <p><strong>To:</strong> {formData.destination}</p>
        <p><strong>Fare:</strong> ₹{fare}</p>
        <p><strong>Valid Till:</strong> {timestamp}</p>
       
        <QRCodeCanvas value={JSON.stringify(qrData)} size={128} />

      </div>
    </div>
  );
}
