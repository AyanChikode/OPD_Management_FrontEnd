import {
  useEffect,
  useState,
} from "react";

import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import {
  getDiagnostics,
  deleteDiagnostic,
} from "../../services/diagnosticService";

import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function Diagnostics() {

  const [diagnostics,
    setDiagnostics] =
    useState([]);

  const fetchDiagnostics =
    async () => {

      try {

        const res =
          await getDiagnostics();

        setDiagnostics(
          res.data
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed"
        );
      }
    };

  useEffect(() => {

    fetchDiagnostics();

  }, []);

  const handleDelete =
    async (id) => {

      try {

        await deleteDiagnostic(
          id
        );

        toast.success(
          "Deleted"
        );

        fetchDiagnostics();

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
              Diagnostics
            </h2>

            <Link
              to="/add-diagnostic"
              className="btn btn-primary"
            >
              Add Diagnostic
            </Link>

          </div>

          <div className="card shadow">

            <table className="table table-hover">

              <thead className="table-dark">

                <tr>

                  <th>ID</th>

                  <th>Name</th>

                  <th>Doctor</th>

                  <th>Visit</th>

                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {
                  diagnostics.map(
                    (d) => (

                      <tr key={d.id}>

                        <td>
                          {d.id}
                        </td>

                        <td>
                          {d.name}
                        </td>

                        <td>
                          {
                            d.doctorid?.name
                          }
                        </td>

                        <td>
                          Visit #
                          {
                            d.visitid?.id
                          }
                        </td>

                        <td>

                          <Link
                            to={`/edit-diagnostic/${d.id}`}
                            className="btn btn-warning btn-sm me-2"
                          >
                            Edit
                          </Link>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              handleDelete(
                                d.id
                              )
                            }
                          >
                            Delete
                          </button>

                        </td>

                      </tr>
                    )
                  )
                }

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Diagnostics;