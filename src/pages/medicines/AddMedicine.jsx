import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import { toast } from "react-toastify";

import {
  createMedicine,
} from "../../services/medicineService";

import {
  getDoctors,
} from "../../services/doctorService";

import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function AddMedicine() {

  const navigate =
    useNavigate();

  const [doctors, setDoctors] =
    useState([]);

  const [formData, setFormData] =
    useState({
      medicine_name: "",
      type: "",
      doctor_id: "",
    });

  useEffect(() => {

    fetchDoctors();

  }, []);

  const fetchDoctors =
    async () => {

      try {

        const res =
          await getDoctors();

        setDoctors(res.data);

      } catch (error) {

        console.log(error);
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
          medicine_name:
            formData.medicine_name,

          type:
            formData.type,

          doctor_id: Number(
            formData.doctor_id
          ),
        };

        await createMedicine(
          payload
        );

        toast.success(
          "Medicine Added"
        );

        navigate("/medicines");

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
              Add Medicine
            </h2>

            <form
              onSubmit={
                handleSubmit
              }
            >

              <div className="mb-3">

                <label>
                  Medicine Name
                </label>

                <input
                  type="text"
                  name="medicine_name"
                  className="form-control"
                  value={
                    formData.medicine_name
                  }
                  onChange={
                    handleChange
                  }
                  required
                />

              </div>

              <div className="mb-3">

                <label>
                  Type
                </label>

                <input
                  type="text"
                  name="type"
                  className="form-control"
                  value={
                    formData.type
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
                  name="doctor_id"
                  className="form-select"
                  value={
                    formData.doctor_id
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

              <button
                className="btn btn-primary"
                type="submit"
              >
                Save Medicine
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddMedicine;