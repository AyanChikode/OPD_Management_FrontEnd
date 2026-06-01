import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function ReceptionDashboard() {

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container mt-4">

          <h2 className="mb-4">
            Reception Dashboard
          </h2>

          <div className="row">

            <div className="col-md-4 mb-3">

              <div className="card shadow p-4 text-center">

                <h5>Register Patient</h5>

                <h2>Add</h2>

              </div>

            </div>

            <div className="col-md-4 mb-3">

              <div className="card shadow p-4 text-center">

                <h5>Appointments</h5>

                <h2>Manage</h2>

              </div>

            </div>

            <div className="col-md-4 mb-3">

              <div className="card shadow p-4 text-center">

                <h5>Billing</h5>

                <h2>View</h2>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ReceptionDashboard;