// src/pages/ProfilesPage.jsx
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Card, Button, Table } from "flowbite-react";
import { useNavigate } from "react-router-dom";

function ProfilesPage() {
  const [profile, setProfile] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfileAndHistory = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("User not logged in.");
        return;
      }

      // Fetch profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      setProfile(profileData);

      // Fetch appointment history
      const { data: historyData, error } = await supabase
        .from("appointments")
        .select(
          `
          id,
          appointment_datetime,
          payment_type,
          is_paid,
          cart_items (
            services ( name, price ),
            addons!cart_items_snack_id_fkey ( name, price ),
            addons!cart_items_drink_id_fkey ( name, price )
          )
        `
        )
        .in(
          "cart_item_id",
          (
            await supabase
              .from("cart_items")
              .select("id")
              .eq("user_id", user.id)
          ).data.map((item) => item.id)
        )
        .order("appointment_datetime", { ascending: false });

      if (error) {
        console.error("Error fetching history:", error);
      } else {
        setAppointments(historyData);
      }
    };

    fetchProfileAndHistory();
  }, []);

  if (!profile) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <Card>
        <h2 className="text-xl font-bold mb-2">Profile Info</h2>
        <p>
          <strong>Email:</strong> {profile.id}
        </p>
        <p>
          <strong>Username:</strong> {profile.username}
        </p>
        <p>
          <strong>Role:</strong> {profile.role}
        </p>
        <Button className="mt-4" onClick={() => navigate("/appointment")}>
          Book New Appointment
        </Button>
      </Card>

      <Card>
        <h2 className="text-xl font-bold mb-4">Appointment History</h2>
        {appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          <Table striped>
            <Table.Head>
              <Table.HeadCell>Service</Table.HeadCell>
              <Table.HeadCell>Snack</Table.HeadCell>
              <Table.HeadCell>Drink</Table.HeadCell>
              <Table.HeadCell>Date</Table.HeadCell>
              <Table.HeadCell>Paid</Table.HeadCell>
              <Table.HeadCell>Type</Table.HeadCell>
            </Table.Head>
            <Table.Body className="divide-y">
              {appointments.map((appt) => (
                <Table.Row key={appt.id}>
                  <Table.Cell>{appt.cart_items.services?.name}</Table.Cell>
                  <Table.Cell>{appt.cart_items.addons?.name}</Table.Cell>
                  <Table.Cell>{appt.cart_items.addons_1?.name}</Table.Cell>
                  <Table.Cell>
                    {new Date(appt.appointment_datetime).toLocaleString()}
                  </Table.Cell>
                  <Table.Cell>{appt.is_paid ? "Yes" : "No"}</Table.Cell>
                  <Table.Cell>{appt.payment_type}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        )}
      </Card>
    </div>
  );
}

export default ProfilesPage;
