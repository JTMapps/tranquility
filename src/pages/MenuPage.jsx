// src/pages/MenuPage.jsx
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { Button, Card } from "flowbite-react";
import CartModal from "../components/CartModal";

function MenuPage() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      const { data, error } = await supabase.from("services").select("*");
      if (error) console.error("Error fetching services:", error);
      else setServices(data);
    };
    fetchServices();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <Card key={service.id}>
            <h2 className="text-xl font-semibold">{service.name}</h2>
            <p className="text-gray-500">R {service.price.toFixed(2)}</p>
            <Button onClick={() => setSelectedService(service)}>Select</Button>
          </Card>
        ))}
      </div>

      {selectedService && (
        <CartModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  );
}

export default MenuPage;
