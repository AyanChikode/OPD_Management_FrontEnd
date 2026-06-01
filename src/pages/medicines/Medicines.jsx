import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import {
  getMedicines,
  deleteMedicine,
} from "../../services/medicineService";

import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function Medicines() {

  const [medicines, setMedicines] =
    useState([]);

  const fetchMedicines = async () => {

    try {

      const res =
        await getMedicines();

      setMedicines(res.data);

    } catch (error) {

      console.log(error);

      toast.error("Failed");
    }
  };

  useEffect(() => {

    fetchMedicines();

  }, []);

  const handleDelete = async (
    id
  ) => {

    try {

      await deleteMedicine(id);

      toast.success(
        "Medicine Deleted"
      );

      fetchMedicines();

    } catch (error) {

      console.log(error);

      toast.error(
        "Delete Failed"
      );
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
              Medicines
            </h2>

            <Link
              to="/add-medicine"
              className="btn btn-primary"
            >
              Add Medicine
            </Link>

          </div>

          <div className="card shadow">

            <table className="table table-hover">

              <thead className="table-dark">

                <tr>

                  <th>ID</th>

                  <th>
                    Medicine Name
                  </th>

                  <th>Type</th>

                  <th>Doctor</th>

                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {
                  medicines.map((m) => (

                    <tr key={m.id}>

                      <td>
                        {m.id}
                      </td>

                      <td>
                        {
                          m.medicine_name
                        }
                      </td>

                      <td>
                        {m.type}
                      </td>

                      <td>
                        {
                          m.doctorid?.name
                        }
                      </td>

                      <td>

                        <Link
                          to={`/edit-medicine/${m.id}`}
                          className="btn btn-warning btn-sm me-2"
                        >
                          Edit
                        </Link>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            handleDelete(
                              m.id
                            )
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

export default Medicines;