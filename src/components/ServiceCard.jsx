// src/components/ServiceCard.jsx
import { Card, Button } from "flowbite-react";

export default function ServiceCard({ service, onSelect }) {
  return (
    <Card>
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-semibold">{service.name}</h3>
        {service.description && (
          <p className="text-gray-600">{service.description}</p>
        )}
        <p className="font-bold">R {Number(service.price || 0).toFixed(2)}</p>
        <Button onClick={() => onSelect?.(service)}>Select</Button>
      </div>
    </Card>
  );
}
