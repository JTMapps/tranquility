// src/pages/ReceiptsPage.jsx
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Table, Card } from "flowbite-react";

function ReceiptsPage() {
  const [receipts, setReceipts] = useState([]);

  useEffect(() => {
    const fetchReceipts = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("You must be logged in to view receipts.");
        return;
      }

      // Step 1: Get user's cart_item ids
      const { data: cartItems } = await supabase
        .from("cart_items")
        .select("id")
        .eq("user_id", user.id);

      const cartItemIds = cartItems?.map((ci) => ci.id) || [];

      // Step 2: Fetch receipts joined to those cart items via appointments
      const { data: receiptData, error } = await supabase
        .from("receipts")
        .select(
          `
          id,
          amount,
          payment_type,
          is_complete,
          paid_at,
          appointments (
            cart_items (
              services ( name ),
              addons!cart_items_snack_id_fkey ( name ),
              addons!cart_items_drink_id_fkey ( name )
            )
          )
        `
        )
        .in("appointments.cart_item_id", cartItemIds)
        .order("paid_at", { ascending: false });

      if (error) {
        console.error("Error fetching receipts:", error);
      } else {
        setReceipts(receiptData);
      }
    };

    fetchReceipts();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <Card>
        <h2 className="text-xl font-bold mb-4">Your Payment Receipts</h2>

        {receipts.length === 0 ? (
          <p className="text-gray-500">No receipts found.</p>
        ) : (
          <Table striped>
            <Table.Head>
              <Table.HeadCell>Service</Table.HeadCell>
              <Table.HeadCell>Snack</Table.HeadCell>
              <Table.HeadCell>Drink</Table.HeadCell>
              <Table.HeadCell>Amount</Table.HeadCell>
              <Table.HeadCell>Type</Table.HeadCell>
              <Table.HeadCell>Paid</Table.HeadCell>
              <Table.HeadCell>Date</Table.HeadCell>
            </Table.Head>
            <Table.Body className="divide-y">
              {receipts.map((r) => (
                <Table.Row key={r.id}>
                  <Table.Cell>
                    {r.appointments.cart_items.services?.name}
                  </Table.Cell>
                  <Table.Cell>
                    {r.appointments.cart_items.addons?.name}
                  </Table.Cell>
                  <Table.Cell>
                    {r.appointments.cart_items.addons_1?.name}
                  </Table.Cell>
                  <Table.Cell>R {r.amount.toFixed(2)}</Table.Cell>
                  <Table.Cell>{r.payment_type}</Table.Cell>
                  <Table.Cell>{r.is_complete ? "Yes" : "No"}</Table.Cell>
                  <Table.Cell>
                    {new Date(r.paid_at).toLocaleString()}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        )}
      </Card>
    </div>
  );
}

export default ReceiptsPage;
