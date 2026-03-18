import { useState } from "react";

export default function Reviews({ employees, setReviews, reviews }: any) {
  const [employeeId, setEmployeeId] = useState(0);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const add = () => {
    setReviews([...reviews, { id: Date.now(), employeeId, rating, comment }]);
  };

  return (
    <div>
      <h2>Reviews</h2>
      <label htmlFor="employee">Chọn nhân viên</label>
      <select id="employee" onChange={(e) => setEmployeeId(Number(e.target.value))}>
        <option>Employee</option>
        {employees.map((e: any) => (
          <option value={e.id}>{e.name}</option>
        ))}
      </select>
    
         <label htmlFor="rating">Rating</label>
      <input id="rating" type="number" min={1} max={5} onChange={(e) => setRating(Number(e.target.value))} />
      <input placeholder="comment" onChange={(e) => setComment(e.target.value)} />

      <button onClick={add}>Add</button>
    </div>
  );
}