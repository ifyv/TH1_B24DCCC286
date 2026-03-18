import { useState } from "react";
import { Employee } from "./type";

export default function Employees({ employees, setEmployees, reviews }: any) {
  const [name, setName] = useState("");
  const [max, setMax] = useState(1);

  const add = () => {
    setEmployees([...employees, { id: Date.now(), name, maxPerDay: max }]);
  };

  const getAvg = (id: number) => {
    const list = reviews.filter((r: any) => r.employeeId === id);
    if (list.length === 0) return 0;
    return (list.reduce((s: number, r: any) => s + r.rating, 0) / list.length).toFixed(1);
  };

  return (
    <div>
      <h2>Employees</h2>
      <input placeholder="name" onChange={(e) => setName(e.target.value)} />

      <input type="number" placeholder="Max per day" onChange={(e) => setMax(Number(e.target.value))} />
      <button onClick={add}>Add</button>

      <ul>
        {employees.map((e: Employee) => (
          <li key={e.id}>{e.name} - {getAvg(e.id)} ⭐</li>
        ))}
      </ul>
    </div>
  );
}
