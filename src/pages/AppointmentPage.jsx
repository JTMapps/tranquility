// src/pages/AppointmentPage.jsx
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Button, Select, Label, Datepicker } from "flowbite-react";
import { useNavigate } from "react-router-dom";

function AppointmentPage() {
  const [cartItems, setCartItems] = useState([]);
  const [selectedCartId, setSelectedCartId] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [paymentType, setPaymentType] = useState("deposit");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCartItems = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("cart_items")
        .select(
          `id, services(name), addons!cart_items_snack_id_fkey(name), addons!cart_items_drink_id_fkey(name)`
        )
        .eq("user_id", user.id);

      if (error) {
        console.error("Error fetching cart items:", error);
      } else {
        setCartItems(data);
      }
    };

    fetchCartItems();
  }, []);

  const handleSubmit = async () => {
    if (!selectedCartId || !appointmentDate || !appointmentTime) {
      alert("Please complete all fields.");
      return;
    }

    const fullDatetime = `${appointmentDate}T${appointmentTime}:00`;

    setLoading(true);

    const { error } = await supabase.from("appointments").insert({
      cart_item_id: selectedCartId,
      appointment_datetime: fullDatetime,
      payment_type: paymentType,
      is_paid: paymentType === "full",
    });

    setLoading(false);

    if (error) {
      alert("Booking failed: " + error.message);
    } else {
      alert("Appointment booked successfully!");
      navigate("/home");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Book Your Appointment</h2>

      {/* Cart Item Selection */}
      <div className="mb-4">
        <Label>Select Service</Label>
        <Select
          value={selectedCartId}
          onChange={(e) => setSelectedCartId(e.target.value)}
        >
          <option value="">-- Select a cart item --</option>
          {cartItems.map((item) => (
            <option key={item.id} value={item.id}>
              {item.services?.name} | {item.addons?.name} &{" "}
              {item.addons_1?.name}
            </option>
          ))}
        </Select>
      </div>

      {/* Date Selection */}
      <div className="mb-4">
        <Label>Appointment Date</Label>
        <input
          type="date"
          className="w-full p-2 border rounded"
          value={appointmentDate}
          onChange={(e) => setAppointmentDate(e.target.value)}
        />
      </div>

      {/* Time Selection */}
      <div className="mb-4">
        <Label>Appointment Time</Label>
        <input
          type="time"
          className="w-full p-2 border rounded"
          value={appointmentTime}
          onChange={(e) => setAppointmentTime(e.target.value)}
        />
      </div>

      {/* Payment Type */}
      <div className="mb-4">
        <Label>Payment Option</Label>
        <Select
          value={paymentType}
          onChange={(e) => setPaymentType(e.target.value)}
        >
          <option value="deposit">Deposit (50%)</option>
          <option value="full">Full Payment</option>
        </Select>
      </div>

      <Button isProcessing={loading} onClick={handleSubmit}>
        Confirm Appointment
      </Button>
    </div>
  );
}

export default AppointmentPage;
