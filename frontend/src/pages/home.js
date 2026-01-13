import TaskList from "../components/renderTasks";
import AddTaskComponent from "../components/addTask";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { Button } from "react-bootstrap";
import Navbar from "../components/Navbar";

function Home({ setLogout }) {
  const [show, setShow] = useState(false);

  return (
    <div className="container">
      <Navbar
        onLogout={setLogout}
        active="home"
        onNavigate={(key) => {
          // Intentionally no new routes. If Tasks is the same view, we do nothing.
          // This hook exists so future routing can be added without changing Navbar.
          if (key === "home") return;
          if (key === "tasks") return;
        }}
      />

      <AddTaskComponent show={show} setShow={setShow} actionType={"save"} />
      <TaskList />

      <nav className="navbar fixed-bottom navbar-light bg-light justify-content-center">
        <Button variant="primary" size="lg" onClick={() => setShow(true)}>
          Add New
        </Button>
      </nav>
    </div>
  );
}

export default Home;
