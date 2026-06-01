import DashboardLayout from "../../components/layouts/DashboardLayout";

function Dashboard() {

  return (

    <DashboardLayout>

      <div className="row">

        <div className="col-md-4">

          <div className="card shadow p-4">

            <h3>
              Patients
            </h3>

            <h1>
              120
            </h1>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow p-4">

            <h3>
              Doctors
            </h3>

            <h1>
              12
            </h1>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;