// src/pages/HomePage.jsx
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Card, Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  const fetchPendingAppointments = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      navigate("/auth");
      return;
    }

    const { data, error } = await supabase
      .from("appointments")
      .select(
        `
        id,
        appointment_datetime,
        is_paid,
        cart_items (
          services (name)
        )
        `
      )
      .eq("user_id", user.id)
      .eq("is_paid", false)
      .order("appointment_datetime", { ascending: true });

    if (error) console.error(error);
    else setAppointments(data || []);
  };

  useEffect(() => {
    fetchPendingAppointments();
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Sticky Dashboard */}
      <div className="flex justify-between items-center sticky top-0 bg-white shadow p-4 mb-6">
        <h1 className="text-2xl font-bold text-purple-700">
          Tranquility & Beyond
        </h1>
        <Button color="purple" onClick={() => navigate("/profile")}>
          Profile
        </Button>
      </div>

      {/* Pending Appointments */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Pending Appointments</h2>
        {appointments.length === 0 ? (
          <p className="text-gray-600">No pending appointments found.</p>
        ) : (
          appointments.map((appt) => (
            <Card key={appt.id} className="mb-4">
              <h3 className="font-bold">{appt.cart_items.services.name}</h3>
              <p>
                Date: {new Date(appt.appointment_datetime).toLocaleString()}
              </p>
              <p>Status: {appt.is_paid ? "Paid" : "Awaiting Payment"}</p>
            </Card>
          ))
        )}
      </section>

      {/* Quick Links */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
        <div className="flex gap-4">
          <Button
            gradientDuoTone="purpleToPink"
            onClick={() => navigate("/menu")}
          >
            View Menu
          </Button>
          <Button
            gradientDuoTone="pinkToOrange"
            onClick={() => navigate("/appointments")}
          >
            View Appointments
          </Button>
        </div>
      </section>
    </div>
  );
}
