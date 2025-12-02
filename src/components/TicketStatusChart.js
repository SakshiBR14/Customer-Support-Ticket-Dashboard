import React from "react";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

const TicketStatusChart = ({ tickets }) => {
  const statusCount = {
    Open: 0,
    Closed: 0,
    Pending: 0,
  };

  tickets.forEach(ticket => {
    statusCount[ticket.status]++;
  });

  const data = [
    { name: "Open", value: statusCount.Open },
    { name: "Closed", value: statusCount.Closed },
    { name: "Pending", value: statusCount.Pending },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

  return (
    <div style={{ width: "400px", margin: "20px auto" }}>
      <h3 style={{ textAlign: "center" }}>Ticket Status Distribution</h3>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default TicketStatusChart;
