import React, { useState, useEffect } from "react";
import AddTicket from "./components/AddTicket";
import SearchBar from "./components/SearchBar";
import TicketList from "./components/TicketList";
import TicketStatusChart from "./components/TicketStatusChart";
import "./App.css";

function App() {
  // Load tickets from localStorage
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem("tickets");
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState("");

  // Save tickets to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  // Filter tickets by search
  const filteredTickets = tickets.filter(ticket =>
    ticket.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Customer Support Ticket Dashboard</h1>

      {/* Add Ticket */}
      <AddTicket setTickets={setTickets} />

      {/* Search Bar */}
      <SearchBar setSearchQuery={setSearchQuery} />

      {/* Ticket List */}
      <TicketList tickets={filteredTickets} setTickets={setTickets} />

      {/* Ticket Status Pie Chart */}
      <div style={{ marginTop: "40px" }}>
        <TicketStatusChart tickets={tickets} />
      </div>
    </div>
  );
}

export default App;
