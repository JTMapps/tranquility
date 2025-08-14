// src/components/ReceiptTable.jsx
import { Table, Button } from "flowbite-react";

export default function ReceiptTable({ receipts = [], onConfirmPayment }) {
  if (!receipts.length) {
    return <p className="text-gray-500">No receipts found.</p>;
  }

  return (
    <Table striped>
      <Table.Head>
        <Table.HeadCell>Service</Table.HeadCell>
        <Table.HeadCell>Snack</Table.HeadCell>
        <Table.HeadCell>Drink</Table.HeadCell>
        <Table.HeadCell>Amount</Table.HeadCell>
        <Table.HeadCell>Type</Table.HeadCell>
        <Table.HeadCell>Paid</Table.HeadCell>
        <Table.HeadCell>Date</Table.HeadCell>
        {onConfirmPayment && <Table.HeadCell>Action</Table.HeadCell>}
      </Table.Head>
      <Table.Body className="divide-y">
        {receipts.map((r) => {
          const service = r.appointments?.cart_items?.services;
          const snack = r.appointments?.cart_items?.addons; // alias 1
          const drink = r.appointments?.cart_items?.addons_1; // alias 2
          return (
            <Table.Row key={r.id}>
              <Table.Cell>{service?.name}</Table.Cell>
              <Table.Cell>{snack?.name}</Table.Cell>
              <Table.Cell>{drink?.name}</Table.Cell>
              <Table.Cell>R {Number(r.amount).toFixed(2)}</Table.Cell>
              <Table.Cell>{r.payment_type}</Table.Cell>
              <Table.Cell>{r.is_complete ? "Yes" : "No"}</Table.Cell>
              <Table.Cell>
                {r.paid_at ? new Date(r.paid_at).toLocaleString() : "-"}
              </Table.Cell>
              {onConfirmPayment && (
                <Table.Cell>
                  {r.is_complete ? (
                    <span className="text-green-600 font-medium">Complete</span>
                  ) : (
                    <Button
                      color="success"
                      onClick={() => onConfirmPayment(r.id)}
                    >
                      Confirm Your Appointment with Payment
                    </Button>
                  )}
                </Table.Cell>
              )}
            </Table.Row>
          );
        })}
      </Table.Body>
    </Table>
  );
}
