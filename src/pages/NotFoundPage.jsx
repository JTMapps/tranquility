// src/pages/NotFoundPage.jsx
import { Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 text-center">
      <h1 className="text-6xl font-bold text-purple-700 mb-4">404</h1>
      <p className="text-gray-600 mb-6">
        Oops! The page you’re looking for doesn’t exist.
      </p>
      <Button gradientDuoTone="purpleToPink" onClick={() => navigate("/home")}>
        Go Home
      </Button>
    </div>
  );
}
