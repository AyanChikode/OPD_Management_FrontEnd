import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function AdminDashboard() {

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container mt-4">

          <h2 className="mb-4">
            Admin Dashboard
          </h2>

          <div className="row">

            <div className="col-md-3 mb-3">

              <div className="card shadow p-4 text-center">

                <h5>Doctors</h5>

                <h2>Manage</h2>

              </div>

            </div>

            <div className="col-md-3 mb-3">

              <div className="card shadow p-4 text-center">

                <h5>Patients</h5>

                <h2>Manage</h2>

              </div>

            </div>

            <div className="col-md-3 mb-3">

              <div className="card shadow p-4 text-center">

                <h5>Visits</h5>

                <h2>Manage</h2>

              </div>

            </div>

            <div className="col-md-3 mb-3">

              <div className="card shadow p-4 text-center">

                <h5>Reports</h5>

                <h2>View</h2>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;