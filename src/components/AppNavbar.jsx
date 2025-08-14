// src/components/AppNavbar.jsx
import { Navbar, Avatar, Dropdown, Button } from "flowbite-react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase/client";
import { useEffect, useState } from "react";

export default function AppNavbar() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(null);

  useEffect(() => {
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setEmail(user?.email ?? null);
    })();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  return (
    <Navbar fluid rounded className="sticky top-0 z-40">
      <Navbar.Brand as={Link} to="/home">
        <img
          src="/logo.png"
          className="mr-3 h-8 w-8 object-contain"
          alt="Logo"
        />
        <span className="self-center whitespace-nowrap text-xl font-semibold">
          Tranquility &amp; Beyond
        </span>
      </Navbar.Brand>

      <div className="flex md:order-2 items-center gap-2">
        <Button size="sm" color="purple" onClick={() => navigate("/menu")}>
          Menu
        </Button>
        <Dropdown
          inline
          arrowIcon={false}
          label={<Avatar rounded img="/avatar.png" alt="user avatar" />}
        >
          <Dropdown.Header>
            <span className="block text-sm">{email ?? "Guest"}</span>
          </Dropdown.Header>
          <Dropdown.Item onClick={() => navigate("/profile")}>
            Profile
          </Dropdown.Item>
          <Dropdown.Item onClick={() => navigate("/appointments")}>
            Appointments
          </Dropdown.Item>
          <Dropdown.Item onClick={() => navigate("/receipts")}>
            Receipts
          </Dropdown.Item>
          <Dropdown.Divider />
          <Dropdown.Item onClick={handleLogout}>Sign out</Dropdown.Item>
        </Dropdown>
        <Navbar.Toggle />
      </div>

      <Navbar.Collapse>
        <Navbar.Link as={Link} to="/home">
          Home
        </Navbar.Link>
        <Navbar.Link as={Link} to="/menu">
          Menu
        </Navbar.Link>
        <Navbar.Link as={Link} to="/appointments">
          Appointments
        </Navbar.Link>
        <Navbar.Link as={Link} to="/receipts">
          Receipts
        </Navbar.Link>
        <Navbar.Link as={Link} to="/profile">
          Profile
        </Navbar.Link>
      </Navbar.Collapse>
    </Navbar>
  );
}
