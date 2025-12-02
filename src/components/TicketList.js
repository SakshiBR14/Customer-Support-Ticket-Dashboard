import TicketCard from "./TicketCard";

function TicketList({ tickets, search, updateStatus }) {
  return (
    <div className="ticket-list">
      {tickets
        .filter((t) =>
          t.title.toLowerCase().includes(search.toLowerCase())
        )
        .map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            updateStatus={updateStatus}
          />
        ))}
    </div>
  );
}

export default TicketList;
