// src/components/AppointmentList.jsx
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Card, Spinner, Button } from "flowbite-react";

export default function AppointmentList({
  pendingOnly = false,
  upcomingOnly = true,
  limit = 10,
  onConfirmPayment, // optional: (receiptId) => void
}) {
  const [loading, setLoading] = useState(true);
  const [appts, setAppts] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setAppts([]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("appointments")
      .select(
        `
        id,
        appointment_datetime,
        payment_type,
        is_paid,
        cart_items!inner (
          user_id,
          services ( id, name, price ),
          snack:addons!cart_items_snack_id_fkey ( id, name, price ),
          drink:addons!cart_items_drink_id_fkey ( id, name, price )
        ),
        receipts ( id, amount, is_complete, paid_at )
      `
      )
      .eq("cart_items.user_id", user.id)
      .order("appointment_datetime", { ascending: true })
      .limit(limit);

    if (error) {
      console.error(error);
      setAppts([]);
    } else {
      let rows = data || [];

      // Filter upcoming
      if (upcomingOnly) {
        const now = new Date();
        rows = rows.filter((r) => new Date(r.appointment_datetime) >= now);
      }

      // Filter pending (not fully paid)
      if (pendingOnly) {
        rows = rows.filter((r) => !r.receipts?.[0]?.is_complete);
      }

      setAppts(rows);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Spinner size="lg" />
      </div>
    );
  }

  if (appts.length === 0) {
    return <p className="text-gray-500">No appointments found.</p>;
  }

  return (
    <div className="space-y-4">
      {appts.map((a) => {
        const service = a.cart_items?.services;
        const snack = a.cart_items?.snack;
        const drink = a.cart_items?.drink;
        const total =
          (service?.price || 0) + (snack?.price || 0) + (drink?.price || 0);
        const receipt = a.receipts?.[0];

        return (
          <Card key={a.id}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold">{service?.name}</h3>
                <p className="text-sm text-gray-600">
                  {snack?.name} • {drink?.name}
                </p>
                <p className="text-sm">
                  When:{" "}
                  <strong>
                    {new Date(a.appointment_datetime).toLocaleString()}
                  </strong>
                </p>
                <p className="text-sm">
                  Payment: <strong>{a.payment_type}</strong> • Total:{" "}
                  <strong>R {total.toFixed(2)}</strong>
                </p>
                <p className="text-sm">
                  Status:{" "}
                  {receipt?.is_complete ? (
                    <span className="text-green-600 font-medium">Paid</span>
                  ) : (
                    <span className="text-yellow-700 font-medium">Pending</span>
                  )}
                </p>
              </div>

              {!receipt?.is_complete && onConfirmPayment && (
                <Button
                  color="success"
                  onClick={() => onConfirmPayment(receipt?.id)}
                >
                  Confirm Your Appointment with Payment
                </Button>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
