import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { toast, ToastContainer } from "react-toastify";

import {
  getPatientById,
  updatePatient,
} from "../../services/patientService";

import { getDoctors } from "../../services/doctorService";

import DashboardLayout from "../../components/layouts/DashboardLayout";

function EditPatient() {

  const { id } = useParams();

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

    fetchPatient();

    fetchDoctors();

  }, []);

  const fetchDoctors = async () => {

    try {

      const res = await getDoctors();

      setDoctors(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const fetchPatient = async () => {

    try {

      const res = await getPatientById(id);

      const patient = res.data;

      setFormData({
        patient_name: patient.patient_name || "",
        age: patient.age || "",
        gender: patient.gender || "",
        mobileNo: patient.mobileNo || "",
        address: patient.address || "",
        blood_group: patient.blood_group || "",
        height: patient.height || "",
        smoking: patient.smoking || "",
        alcohol: patient.alcohol || "",
        tobacco: patient.tobacco || "",
        doctor_id: patient.doctorid?.id || "",
      });

    } catch (error) {

      toast.error("Failed To Load Patient");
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

      const payload = {
        ...formData,
        age: Number(formData.age),
        doctor_id: Number(formData.doctor_id),
      };

      await updatePatient(id, payload);

      toast.success("Patient Updated");

      navigate("/patients");

    } catch (error) {

      toast.error("Update Failed");
    }
  };

  return (

    <DashboardLayout>

      <ToastContainer />

      <div className="card shadow p-4">

        <h2 className="mb-4">
          Edit Patient
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">

              <label>Name</label>

              <input
                type="text"
                name="patient_name"
                className="form-control"
                value={formData.patient_name}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Age</label>

              <input
                type="number"
                name="age"
                className="form-control"
                value={formData.age}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Gender</label>

              <select
                name="gender"
                className="form-select"
                value={formData.gender}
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
                value={formData.mobileNo}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-12 mb-3">

              <label>Address</label>

              <textarea
                name="address"
                className="form-control"
                value={formData.address}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Blood Group</label>

              <input
                type="text"
                name="blood_group"
                className="form-control"
                value={formData.blood_group}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Height</label>

              <input
                type="text"
                name="height"
                className="form-control"
                value={formData.height}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-4 mb-3">

              <label>Smoking</label>

              <input
                type="text"
                name="smoking"
                className="form-control"
                value={formData.smoking}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-4 mb-3">

              <label>Alcohol</label>

              <input
                type="text"
                name="alcohol"
                className="form-control"
                value={formData.alcohol}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-4 mb-3">

              <label>Tobacco</label>

              <input
                type="text"
                name="tobacco"
                className="form-control"
                value={formData.tobacco}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Select Doctor</label>

              <select
                name="doctor_id"
                className="form-select"
                value={formData.doctor_id}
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

          <button className="btn btn-warning">
            Update Patient
          </button>

        </form>

      </div>

    </DashboardLayout>
  );
}

export default EditPatient;