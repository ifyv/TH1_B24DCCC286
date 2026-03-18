import { useState } from "react";
import Employees from "./Employees";
import Baocao from "./Baocao";
import Reviews from "./Reviews";

export default function TH03() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);

  return (
    <div>
      <h1>TH03</h1>

      <Employees
        employees={employees}
        setEmployees={setEmployees}
        reviews={reviews}
      />

      <Baocao
        appointments={appointments}
        setAppointments={setAppointments}
        employees={employees}
      />

      <Reviews
        reviews={reviews}
        setReviews={setReviews}
        employees={employees}
      />
    </div>
  );
}