import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import { toast } from "react-toastify";

import {
  createDiagnostic,
} from "../../services/diagnosticService";

import {
  getDoctors,
} from "../../services/doctorService";

import {
  getVisits,
} from "../../services/visitService";

import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function AddDiagnostic() {

  const navigate =
    useNavigate();

  const [doctors,
    setDoctors] =
    useState([]);

  const [visits,
    setVisits] =
    useState([]);

  const [formData,
    setFormData] =
    useState({
      name: "",
      doctorid: "",
      visitid: "",
    });

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData =
    async () => {

      try {

        const doctorRes =
          await getDoctors();

        const visitRes =
          await getVisits();

        setDoctors(
          doctorRes.data
        );

        setVisits(
          visitRes.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  const handleChange =
    (e) => {

      setFormData({
        ...formData,
        [e.target.name]:
          e.target.value,
      });
    };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const payload = {
          name:
            formData.name,

          doctorid:
            Number(
              formData.doctorid
            ),

          visitid:
            Number(
              formData.visitid
            ),
        };

        await createDiagnostic(
          payload
        );

        toast.success(
          "Diagnostic Added"
        );

        navigate(
          "/diagnostics"
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed"
        );
      }
    };

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container mt-4">

          <div className="card shadow p-4">

            <h2 className="mb-4">
              Add Diagnostic
            </h2>

            <form
              onSubmit={
                handleSubmit
              }
            >

              <div className="mb-3">

                <label>
                  Diagnostic Name
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={
                    formData.name
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>

              <div className="mb-3">

                <label>
                  Doctor
                </label>

                <select
                  name="doctorid"
                  className="form-select"
                  value={
                    formData.doctorid
                  }
                  onChange={
                    handleChange
                  }
                  required
                >

                  <option value="">
                    Select Doctor
                  </option>

                  {
                    doctors.map(
                      (d) => (

                        <option
                          key={d.id}
                          value={d.id}
                        >
                          {d.name}
                        </option>
                      )
                    )
                  }

                </select>

              </div>

              <div className="mb-3">

                <label>
                  Visit
                </label>

                <select
                  name="visitid"
                  className="form-select"
                  value={
                    formData.visitid
                  }
                  onChange={
                    handleChange
                  }
                  required
                >

                  <option value="">
                    Select Visit
                  </option>

                  {
                    visits.map(
                      (v) => (

                        <option
                          key={v.id}
                          value={v.id}
                        >
                          Visit #
                          {v.id}
                        </option>
                      )
                    )
                  }

                </select>

              </div>

              <button
                className="btn btn-primary"
                type="submit"
              >
                Save Diagnostic
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddDiagnostic;