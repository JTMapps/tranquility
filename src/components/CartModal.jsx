// src/components/CartModal.jsx
import { useEffect, useState } from "react";
import { Modal, Button, Label, Select } from "flowbite-react";
import { supabase } from "../supabase/client";

export default function CartModal({ open, onClose, service }) {
  const [snacks, setSnacks] = useState([]);
  const [drinks, setDrinks] = useState([]);
  const [selectedSnack, setSelectedSnack] = useState(null);
  const [selectedDrink, setSelectedDrink] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch addons (snacks & drinks) from Supabase
  const fetchAddons = async () => {
    const { data: snackData, error: snackError } = await supabase
      .from("addons")
      .select("*")
      .eq("category", "snack");

    const { data: drinkData, error: drinkError } = await supabase
      .from("addons")
      .select("*")
      .eq("category", "drink");

    if (snackError) console.error(snackError);
    if (drinkError) console.error(drinkError);

    setSnacks(snackData || []);
    setDrinks(drinkData || []);
  };

  useEffect(() => {
    if (open) {
      fetchAddons();
      setSelectedSnack(null);
      setSelectedDrink(null);
    }
  }, [open]);

  const calculateTotal = () => {
    const snackPrice =
      snacks.find((s) => s.id === parseInt(selectedSnack))?.price || 0;
    const drinkPrice =
      drinks.find((d) => d.id === parseInt(selectedDrink))?.price || 0;
    return (service?.price || 0) + snackPrice + drinkPrice;
  };

  const addToCart = async () => {
    if (!selectedSnack || !selectedDrink) {
      alert("Please select both a snack and a drink.");
      return;
    }

    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("You must be logged in to add items to the cart.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.from("cart_items").insert({
      user_id: user.id,
      service_id: service.id,
      snack_id: parseInt(selectedSnack),
      drink_id: parseInt(selectedDrink),
    });

    if (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add to cart.");
    } else {
      alert("Service added to cart!");
      onClose(); // close modal
    }

    setLoading(false);
  };

  return (
    <Modal show={open} onClose={onClose}>
      <Modal.Header>{service?.name}</Modal.Header>
      <Modal.Body>
        <p className="mb-4 text-gray-700">{service?.description}</p>
        <p className="mb-4 font-semibold">
          Base Price: R {service?.price?.toFixed(2)}
        </p>

        <div className="mb-4">
          <Label htmlFor="snack" value="Select a Snack" />
          <Select
            id="snack"
            value={selectedSnack || ""}
            onChange={(e) => setSelectedSnack(e.target.value)}
          >
            <option value="">-- Choose a snack --</option>
            {snacks.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} (R {s.price})
              </option>
            ))}
          </Select>
        </div>

        <div className="mb-4">
          <Label htmlFor="drink" value="Select a Drink" />
          <Select
            id="drink"
            value={selectedDrink || ""}
            onChange={(e) => setSelectedDrink(e.target.value)}
          >
            <option value="">-- Choose a drink --</option>
            {drinks.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} (R {d.price})
              </option>
            ))}
          </Select>
        </div>

        <p className="mt-4 font-bold">
          Total Price: R {calculateTotal().toFixed(2)}
        </p>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={addToCart} disabled={loading}>
          {loading ? "Adding..." : "Add to Cart"}
        </Button>
        <Button color="gray" onClick={onClose}>
          Cancel
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
