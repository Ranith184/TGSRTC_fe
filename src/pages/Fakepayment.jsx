import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/main.css";

export default function FakePayment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { formData, fare } = location.state || {};

  const [selectedMethod, setSelectedMethod] = useState("");

  const handlePayment = () => {
    if (!selectedMethod) {
      alert("Please select a payment method");
      return;
    }

    setTimeout(() => {
      navigate("/ticket-success", {
        state: {
          formData,
          fare,
          paymentMethod: selectedMethod,
        },
      });
    }, 1000);
  };

  const paymentOptions = [
    { name: "GPay", logo: "/assets/payments/gpay.png" },
    { name: "PhonePe", logo: "/assets/payments/phonepe.png" },
    { name: "Paytm", logo: "/assets/payments/paytm.png" },
    { name: "UPI", logo: "/assets/payments/upi.png" },
  ];

  return (
    <div className="payment-container">
      <h2>Select Payment Method</h2>

      <div className="payment-methods">
        {paymentOptions.map((method) => (
          <label
            key={method.name}
            className={`payment-option ${
              selectedMethod === method.name ? "selected" : ""
            }`}
          >
            <input
              type="radio"
              value={method.name}
              checked={selectedMethod === method.name}
              onChange={(e) => setSelectedMethod(e.target.value)}
            />
            <img src={method.logo} alt={method.name} className="payment-logo" />
            <span>{method.name}</span>
          </label>
        ))}
      </div>

      <p className="fare-summary"><strong>Fare:</strong> ₹{fare}</p>

      <button onClick={handlePayment} className="pay-button">
        Proceed to Pay
      </button>
    </div>
  );
}
