import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await axios.post(
          "http://localhost:8080",
          {},
          { withCredentials: true },
        );

        if (data.status) {
          setUser(data.user);
        } else {
          // Kick unauthorized users back to the frontend login page
          window.location.href = "http://localhost:3000/signup";
          console.log(data);
        }
      } catch (err) {
        window.location.href = "http://localhost:3000/signup";
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogout = async () => {
    await axios.post(
      "http://localhost:8080/logout",
      {},
      { withCredentials: true },
    );
    window.location.href = "http://localhost:3000";
  };

  if (loading) return <div>Loading TradeFlow Dashboard...</div>;

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
