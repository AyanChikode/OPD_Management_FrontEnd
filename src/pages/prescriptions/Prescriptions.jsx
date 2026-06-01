import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import {
  getPrescriptions,
  deletePrescription,
} from "../../services/prescriptionService";

import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function Prescriptions() {

  const [prescriptions, setPrescriptions] =
    useState([]);

  const fetchPrescriptions = async () => {

    try {

      const res = await getPrescriptions();

      setPrescriptions(res.data);

    }

    catch (error) {

      console.log(error);

      toast.error("Failed");
    }
  };

  useEffect(() => {

    fetchPrescriptions();

  }, []);

  const handleDelete = async (id) => {

  try {

    await deletePrescription(id);

    toast.success("Deleted");

    setPrescriptions(
      prescriptions.filter(
        (p) => p.id !== id
      )
    );

  } catch (error) {

    console.log(error);

    if (
      error.response?.status === 404
    ) {

      toast.error(
        "Prescription Already Deleted"
      );

    } else {

      toast.error("Delete Failed");
    }
  }
};

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container mt-4">

          <div className="d-flex justify-content-between mb-3">

            <h2>
              Prescriptions
            </h2>

            <Link
              to="/add-prescription"
              className="btn btn-primary"
            >
              Add Prescription
            </Link>

          </div>

          <div className="card shadow">

            <table className="table table-hover">

              <thead className="table-dark">

                <tr>

                  <th>ID</th>

                  <th>Duration_Days</th>

                  <th>Quality</th>

                  <th>Medicine</th>

                  <th>Dosage</th>

                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {
                  prescriptions.map((p) => (

                    <tr key={p.id}>

                      <td>{p.id}</td>

                      <td>
                        {p.duration_days}
                      </td>

                      <td>
                        {p.quality}
                      </td>

                      <td>
                        {p.medicineid?.medicine_name}
                      </td>

                      <td>{p.dosage}</td>

                      <td>

                        <Link
                          to={`/edit-prescription/${p.id}`}
                          className="btn btn-warning btn-sm me-2"
                        >
                          Edit
                        </Link>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            handleDelete(p.id)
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

        </div>

      </div>

    </div>
  );
}

export default Prescriptions;