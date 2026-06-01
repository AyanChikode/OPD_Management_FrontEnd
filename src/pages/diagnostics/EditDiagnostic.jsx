import { useEffect, useState } from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { toast } from "react-toastify";

import {
  getDiagnosticById,
  updateDiagnostic,
} from "../../services/diagnosticService";

import { getDoctors } from "../../services/doctorService";

import { getVisits } from "../../services/visitService";

import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function EditDiagnostic() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [doctors, setDoctors] =
    useState([]);

  const [visits, setVisits] =
    useState([]);

  const [formData, setFormData] =
    useState({
      name: "",
      doctorid: "",
      visitid: "",
    });

  useEffect(() => {

    fetchDiagnostic();

    fetchData();

  }, []);

  const fetchDiagnostic =
    async () => {

      try {

        const res =
          await getDiagnosticById(id);

        setFormData({
          name:
            res.data.name || "",

          doctorid:
            res.data.doctorid?.id || "",

          visitid:
            res.data.visitid?.id || "",
        });

      }

      catch (error) {

        console.log(error);

        toast.error(
          "Failed To Load"
        );
      }
    };

  const fetchData = async () => {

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

    }

    catch (error) {

      console.log(error);

      toast.error(
        "Failed To Fetch Data"
      );
    }
  };

  const handleChange = (e) => {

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

        console.log(payload);

        await updateDiagnostic(
          id,
          payload
        );

        toast.success(
          "Diagnostic Updated Successfully ✅"
        );

        navigate(
          "/diagnostics"
        );

      }

      catch (error) {

        console.log(error);

        console.log(
          error.response?.data
        );

        toast.error(
          error.response?.data ||
          "Update Failed ❌"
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
              Edit Diagnostic
            </h2>

            <form
              onSubmit={
                handleSubmit
              }
            >

              <div className="row">

                <div className="col-md-6 mb-3">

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

                <div className="col-md-6 mb-3">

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

                <div className="col-md-6 mb-3">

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
                            Visit #{v.id}
                          </option>
                        )
                      )
                    }

                  </select>

                </div>

              </div>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Update Diagnostic
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EditDiagnostic;