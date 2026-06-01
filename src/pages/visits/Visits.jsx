import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { toast } from "react-toastify";

import Layout from "../../components/layouts/Layout";

import {
  getVisits,
  deleteVisit,
} from "../../services/visitService";

function Visits() {

  const [visits, setVisits] = useState([]);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const recordsPerPage = 5;

  useEffect(() => {

    fetchVisits();

  }, []);

  const fetchVisits = async () => {

    try {

      const res = await getVisits();

      setVisits(res.data);

    } catch (error) {

      console.log(error);

      toast.error("Failed To Load Visits");
    }
  };

  const handleDelete = async (id) => {

    try {

      await deleteVisit(id);

      toast.success("Visit Deleted Successfully");

      fetchVisits();

    } catch (error) {

      console.log(error);

      toast.error("Delete Failed");
    }
  };

  // 🔥 SEARCH
  const filteredVisits = visits.filter((v) =>

    v.patientid?.patient_name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  // 🔥 PAGINATION
  const lastIndex = currentPage * recordsPerPage;

  const firstIndex = lastIndex - recordsPerPage;

  const records = filteredVisits.slice(
    firstIndex,
    lastIndex
  );

  const totalPages = Math.ceil(
    filteredVisits.length / recordsPerPage
  );

  return (

    <Layout>

      <div className="container-fluid">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="fw-bold">
            Visits Management
          </h2>

          <Link
            to="/add-visit"
            className="btn btn-primary"
          >
            + Add Visit
          </Link>

        </div>

        {/* SEARCH */}
        <div className="card shadow-sm border-0 mb-3">

          <div className="card-body">

            <input
              type="text"
              className="form-control"
              placeholder="Search Patient..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        {/* TABLE */}
        <div className="card shadow border-0">

          <div className="card-body">

            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead className="table-dark">

                  <tr>

                    <th>ID</th>

                    <th>Patient</th>

                    <th>Doctor</th>

                    <th>Visit Date</th>

                    <th>BP</th>

                    <th>Pulse</th>

                    <th>Weight</th>

                    <th>Actions</th>

                  </tr>

                </thead>

                <tbody>

                  {
                    records.length > 0 ? (

                      records.map((visit) => (

                        <tr key={visit.id}>

                          <td>{visit.id}</td>

                          <td>
                            {visit.patientid?.patient_name}
                          </td>

                          <td>
                            Dr. {visit.doctorid?.name}
                          </td>

                          <td>
                            {
                              visit.visitDate
                                ?.replace("T", " ")
                            }
                          </td>

                          <td>{visit.bp}</td>

                          <td>{visit.pulse}</td>

                          <td>{visit.weight}</td>

                          <td>

                            <div className="d-flex gap-2">

                              <Link
                                to={`/edit-visit/${visit.id}`}
                                className="btn btn-warning btn-sm"
                              >
                                Edit
                              </Link>

                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() =>
                                  handleDelete(visit.id)
                                }
                              >
                                Delete
                              </button>

                            </div>

                          </td>

                        </tr>
                      ))

                    ) : (

                      <tr>

                        <td
                          colSpan="8"
                          className="text-center text-muted"
                        >
                          No Visits Found
                        </td>

                      </tr>
                    )
                  }

                </tbody>

              </table>

            </div>

          </div>

        </div>

        {/* PAGINATION */}
        <div className="d-flex justify-content-center mt-4 gap-2">

          {
            [...Array(totalPages)].map((_, index) => (

              <button
                key={index}
                className={`btn ${
                  currentPage === index + 1
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() =>
                  setCurrentPage(index + 1)
                }
              >
                {index + 1}
              </button>
            ))
          }

        </div>

      </div>

    </Layout>
  );
}

export default Visits;