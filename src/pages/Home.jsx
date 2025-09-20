import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import TicketSuccess from "./TicketSuccess";

import "../styles/main.css";

export default function TicketBooking() {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState("");
  const [stops, setStops] = useState([]);
  const [boarding, setBoarding] = useState("");
  const [destination, setDestination] = useState("");
  const [numTickets, setNumTickets] = useState(1);
  const [distance, setDistance] = useState(0);
  const [fare, setFare] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8080/api/routes").then((res) => setRoutes(res.data));
  }, []);

  const handleRouteChange = async (routeId) => {
    setSelectedRoute(routeId);
    const res = await axios.get(`http://localhost:8080/api/routes/${routeId}/stops`);
    setStops(res.data);
    setBoarding("");
    setDestination("");
    setFare(0);
    setDistance(0);
  };

  const calculateDistance = () => {
    const boardingStop = stops.find((s) => s.stopName === boarding);
    const destinationStop = stops.find((s) => s.stopName === destination);
    if (boardingStop && destinationStop) {
      const dist = Math.abs(destinationStop.stopOrder - boardingStop.stopOrder);
      setDistance(dist);
      setFare(dist * 5 * numTickets); // ₹5 per km
    }
  };

  const bookTicket = () => {
    if (!selectedRoute || !boarding || !destination || fare <= 0) {
      alert("Please fill all fields and calculate fare first.");
      return;
    }

    const formData = {
      routeNumber: selectedRoute,
      boarding,
      destination,
      distanceKm: distance,
      numTickets: numTickets
    };

    navigate("/fake-payment", {
      state: {
        fare,
        formData
      }
    });
  };

  return (
    <div className="container">
      <h1>Hyderabad City-Bus Ticket Booking</h1>

      <select value={selectedRoute} onChange={(e) => handleRouteChange(e.target.value)}>
        <option value="">Select Route</option>
        {routes.map((route) => (
          <option key={route.id} value={route.id}>
            {route.routeNumber}
          </option>
        ))}
      </select>

      {stops.length > 0 && (
        <>
          <select value={boarding} onChange={(e) => setBoarding(e.target.value)}>
            <option value="">Boarding Point</option>
            {stops.map((stop) => (
              <option key={stop.id}>{stop.stopName}</option>
            ))}
          </select>

          <select value={destination} onChange={(e) => setDestination(e.target.value)}>
            <option value="">Destination Point</option>
            {stops.map((stop) => (
              <option key={stop.id}>{stop.stopName}</option>
            ))}
          </select>
        </>
      )}

      <div className="ticket-count">
        <label>Tickets:</label>
        <button onClick={() => setNumTickets(Math.max(1, numTickets - 1))}>-</button>
        <span>{numTickets}</span>
        <button onClick={() => setNumTickets(numTickets + 1)}>+</button>
      </div>

      <button onClick={calculateDistance}>Calculate Fare</button>
      {fare > 0 && <p style={{ marginTop: "10px" }}>Total Fare: ₹{fare}</p>}

      <button onClick={bookTicket}>Proceed to Pay</button>
    </div>
  );
}
