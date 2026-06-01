import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { toast, ToastContainer } from "react-toastify";

import {
  getDoctors,
  deleteDoctor,
} from "../../services/doctorService";

import DashboardLayout from "../../components/layouts/DashboardLayout";

function Doctors() {

  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {

    try {

      const res = await getDoctors();

      setDoctors(res.data);

    } catch (error) {

      toast.error("Failed To Load Doctors");
    }
  };

 const handleDelete = async (id) => {

  try {

    await deleteDoctor(id);

    toast.success("Doctor Deleted");

    fetchDoctors();

  } catch (error) {

  console.log(error);

  toast.error(
    error.response?.data ||
    "Delete Failed"
  );
}
};

  return (

    <DashboardLayout>

      <ToastContainer />

      <div className="d-flex justify-content-between mb-3">

        <h2>
          Doctors
        </h2>

        <Link
          to="/add-doctor"
          className="btn btn-primary"
        >
          Add Doctor
        </Link>

      </div>

      <div className="card shadow">

        <table className="table table-hover">

          <thead className="table-dark">

            <tr>

              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {
              doctors.map((doctor) => (

                <tr key={doctor.id}>

                  <td>{doctor.id}</td>

                  <td>{doctor.name}</td>

                  <td>{doctor.email}</td>

                  <td>{doctor.specialization}</td>

                  <td>

                    <Link
                      to={`/edit-doctor/${doctor.id}`}
                      className="btn btn-warning btn-sm me-2"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(doctor.id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))
            }

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}

export default Doctors;