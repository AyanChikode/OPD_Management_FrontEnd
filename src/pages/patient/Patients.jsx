import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { toast, ToastContainer } from "react-toastify";

import {
  getPatients,
  deletePatient,
} from "../../services/patientService";

import DashboardLayout from "../../components/layouts/DashboardLayout";

function Patients() {

  const [patients, setPatients] = useState([]);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const recordsPerPage = 5;

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {

    try {

      const res = await getPatients();

      setPatients(res.data);

    } catch (error) {

      toast.error("Failed To Load Patients");
    }
  };

  const handleDelete = async (id) => {

    try {

      await deletePatient(id);

      toast.success("Patient Deleted");

      fetchPatients();

    } catch (error) {

      toast.error("Delete Failed");
    }
  };

  const filteredPatients = patients.filter((p) =>
    p.patient_name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const lastIndex = currentPage * recordsPerPage;

  const firstIndex = lastIndex - recordsPerPage;

  const records = filteredPatients.slice(
    firstIndex,
    lastIndex
  );

  const totalPages = Math.ceil(
    filteredPatients.length / recordsPerPage
  );

  return (

    <DashboardLayout>

      <ToastContainer />

      <div className="d-flex justify-content-between mb-3">

        <h2>
          Patients
        </h2>

        <Link
          to="/add-patient"
          className="btn btn-primary"
        >
          Add Patient
        </Link>

      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search Patient"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="card shadow">

        <table className="table table-hover">

          <thead className="table-dark">

            <tr>

              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {
              records.map((patient) => (

                <tr key={patient.id}>

                  <td>{patient.id}</td>

                  <td>{patient.patient_name}</td>

                  <td>{patient.age}</td>

                  <td>{patient.gender}</td>

                  <td>{patient.mobileNo}</td>

                  <td>

                    <Link
                      to={`/edit-patient/${patient.id}`}
                      className="btn btn-warning btn-sm me-2"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(patient.id)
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

      <div className="mt-3 d-flex gap-2">

        {
          [...Array(totalPages)].map((_, index) => (

            <button
              key={index}
              className="btn btn-outline-primary"
              onClick={() =>
                setCurrentPage(index + 1)
              }
            >
              {index + 1}
            </button>
          ))
        }

      </div>

    </DashboardLayout>
  );
}

export default Patients;