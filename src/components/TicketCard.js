function TicketCard({ ticket, updateStatus }) {
  return (
    <div className="ticket-card">
      <h4>{ticket.title}</h4>

      <select
        value={ticket.status}
        onChange={(e) => updateStatus(ticket.id, e.target.value)}
      >
        <option>Open</option>
        <option>Pending</option>
        <option>Closed</option>
      </select>
    </div>
  );
}

export default TicketCard;
