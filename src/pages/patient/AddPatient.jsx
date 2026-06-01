import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { toast, ToastContainer } from "react-toastify";

import { createPatient } from "../../services/patientService";

import { getDoctors } from "../../services/doctorService";

import DashboardLayout from "../../components/layouts/DashboardLayout";

function AddPatient() {

  const navigate = useNavigate();

  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    patient_name: "",
    age: "",
    gender: "",
    mobileNo: "",
    address: "",
    blood_group: "",
    height: "",
    smoking: "",
    alcohol: "",
    tobacco: "",
    doctor_id: "",
  });

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {

    try {

      const res = await getDoctors();

      setDoctors(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await createPatient({
        ...formData,
        age: Number(formData.age),
        doctor_id: Number(formData.doctor_id),
      });

      toast.success("Patient Added");

      navigate("/patients");

    } catch (error) {

      toast.error("Add Failed");
    }
  };

  return (

    <DashboardLayout>

      <ToastContainer />

      <div className="card shadow p-4">

        <h2 className="mb-4">
          Add Patient
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">

              <label>Name</label>

              <input
                type="text"
                name="patient_name"
                className="form-control"
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Age</label>

              <input
                type="number"
                name="age"
                className="form-control"
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Gender</label>

              <select
                name="gender"
                className="form-select"
                onChange={handleChange}
              >

                <option value="">
                  Select
                </option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

              </select>

            </div>

            <div className="col-md-6 mb-3">

              <label>Phone</label>

              <input
                type="text"
                name="mobileNo"
                className="form-control"
                onChange={handleChange}
              />

            </div>

            <div className="col-md-12 mb-3">

              <label>Address</label>

              <textarea
                name="address"
                className="form-control"
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Blood Group</label>

              <input
                type="text"
                name="blood_group"
                className="form-control"
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Height</label>

              <input
                type="text"
                name="height"
                className="form-control"
                onChange={handleChange}
              />

            </div>

            <div className="col-md-4 mb-3">

              <label>Smoking</label>

              <input
                type="text"
                name="smoking"
                className="form-control"
                onChange={handleChange}
              />

            </div>

            <div className="col-md-4 mb-3">

              <label>Alcohol</label>

              <input
                type="text"
                name="alcohol"
                className="form-control"
                onChange={handleChange}
              />

            </div>

            <div className="col-md-4 mb-3">

              <label>Tobacco</label>

              <input
                type="text"
                name="tobacco"
                className="form-control"
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Select Doctor</label>

              <select
                name="doctor_id"
                className="form-select"
                onChange={handleChange}
              >

                <option value="">
                  Select Doctor
                </option>

                {
                  doctors.map((doctor) => (

                    <option
                      key={doctor.id}
                      value={doctor.id}
                    >
                      {doctor.name}
                    </option>
                  ))
                }

              </select>

            </div>

          </div>

          <button className="btn btn-primary">
            Save Patient
          </button>

        </form>

      </div>

    </DashboardLayout>
  );
}

export default AddPatient;