import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >

      <h3 className="mb-4">
        OPD System
      </h3>

      <ul className="list-unstyled">

        <li className="mb-3">

          <Link
            to="/dashboard"
            className="text-white text-decoration-none"
          >
            Dashboard
          </Link>

        </li>

        <li className="mb-3">

          <Link
            to="/patients"
            className="text-white text-decoration-none"
          >
            Patients
          </Link>

        </li>

        <li className="mb-3">

          <Link
            to="/doctors"
            className="text-white text-decoration-none"
          >
            Doctors
          </Link>

        </li>
        <li className="mb-3">
          <Link
            to="/visits"
            className="text-white text-decoration-none"
          >
            Visits
          </Link>
        </li>

         <li className="mb-3">
          <Link
            to="/prescription"
            className="text-white text-decoration-none"
          >
            Prescription
          </Link>
          
        </li>
        <li className="mb-3">
          <Link
            to="/medicines"
            className="text-white text-decoration-none"
          >
            Medicine
          </Link>
        </li>

        <li className="mb-3">
          <Link
            to="/diagnostics"
            className="text-white text-decoration-none"
          >
            Diagnostics
          </Link>
        </li>
        

      </ul>

    </div>
  );
}

export default Sidebar;