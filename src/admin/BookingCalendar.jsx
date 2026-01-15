// admin/BookingCalendar.jsx
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import axios from "axios";
import { useEffect, useState } from "react";

export default function BookingCalendar() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("/api/bookings").then(res => {
      setEvents(
        res.data.map(b => ({
          title: `${b.gardenId.name} (${b.paymentStatus})`,
          date: b.date
        }))
      );
    });
  }, []);

  return (
    <FullCalendar plugins={[dayGridPlugin]} initialView="dayGridMonth" events={events} />
  );
}
