// src/pages/LandingPage.jsx
import { Button, Card } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200">
      <Card className="w-full max-w-md shadow-lg text-center">
        <h1 className="text-4xl font-bold text-purple-700 mb-4">
          Tranquility & Beyond
        </h1>
        <p className="text-gray-600 mb-6">
          Your mobile spa experience starts here. Indulge in luxury and
          relaxation — wherever you are.
        </p>
        <Button
          gradientDuoTone="purpleToPink"
          size="lg"
          onClick={() => navigate("/auth")}
        >
          Get Started
        </Button>
      </Card>
    </div>
  );
}
