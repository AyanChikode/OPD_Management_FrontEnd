import { useEffect, useState } from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { toast } from "react-toastify";

import {
  getVisitById,
  updateVisit,
} from "../../services/visitService";

import { getPatients } from "../../services/patientService";

import { getDoctors } from "../../services/doctorService";

import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function EditVisit() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);

  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    complaints: "",
    diagnosis: "",
    advice: "",

    bp: "",
    pulse: "",
    saturation: "",
    temperature: "",
    respiration: "",

    sugar: "",
    fasting_sugar: "",
    pp_sugar: "",
    random_sugar: "",
    urea_creatinine: "",

    past_history: "",
    current_medication: "",
    additional_notes: "",

    weight: "",
    edema: "",
    pallor: "",
    jaundice: "",

    cvs: "",
    rs: "",
    pa: "",
    cns: "",

    hb: "",
    ecg: "",

    patientid: "",
    doctorid: "",
  });

  useEffect(() => {

    fetchVisit();

    fetchPatients();

    fetchDoctors();

  }, []);

  const fetchVisit = async () => {

    try {

      const res = await getVisitById(id);

      const data = res.data;

      setFormData({
        complaints: data.complaints || "",
        diagnosis: data.diagnosis || "",
        advice: data.advice || "",

        bp: data.bp || "",
        pulse: data.pulse || "",
        saturation: data.saturation || "",
        temperature: data.temperature || "",
        respiration: data.respiration || "",

        sugar: data.sugar || "",
        fasting_sugar: data.fasting_sugar || "",
        pp_sugar: data.pp_sugar || "",
        random_sugar: data.random_sugar || "",
        urea_creatinine: data.urea_creatinine || "",

        past_history: data.past_history || "",
        current_medication: data.current_medication || "",
        additional_notes: data.additional_notes || "",

        weight: data.weight || "",
        edema: data.edema || "",
        pallor: data.pallor || "",
        jaundice: data.jaundice || "",

        cvs: data.cvs || "",
        rs: data.rs || "",
        pa: data.pa || "",
        cns: data.cns || "",

        hb: data.hb || "",
        ecg: data.ecg || "",

        patientid: data.patientid?.id || "",
        doctorid: data.doctorid?.id || "",
      });

    } catch (error) {

      console.log(error);

      toast.error("Failed To Load Visit");
    }
  };

  const fetchPatients = async () => {

    try {

      const res = await getPatients();

      setPatients(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const fetchDoctors = async () => {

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

      const payload = {
        ...formData,
        weight: Number(formData.weight),
        patientid: Number(formData.patientid),
        doctorid: Number(formData.doctorid),
      };

      await updateVisit(id, payload);

      toast.success("Visit Updated Successfully");

      navigate("/visits");

    } catch (error) {

      console.log(error);

      toast.error("Update Failed");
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
              Edit Visit
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="row">

                {/* PATIENT */}

                <div className="col-md-6 mb-3">

                  <label>Patient</label>

                  <select
                    name="patientid"
                    className="form-select"
                    value={formData.patientid}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select Patient
                    </option>

                    {
                      patients.map((p) => (

                        <option
                          key={p.id}
                          value={p.id}
                        >
                          {p.patient_name}
                        </option>
                      ))
                    }

                  </select>

                </div>

                {/* DOCTOR */}

                <div className="col-md-6 mb-3">

                  <label>Doctor</label>

                  <select
                    name="doctorid"
                    className="form-select"
                    value={formData.doctorid}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select Doctor
                    </option>

                    {
                      doctors.map((d) => (

                        <option
                          key={d.id}
                          value={d.id}
                        >
                          {d.name}
                        </option>
                      ))
                    }

                  </select>

                </div>

                {/* COMPLAINTS */}

                <div className="col-md-6 mb-3">

                  <label>Complaints</label>

                  <textarea
                    name="complaints"
                    className="form-control"
                    value={formData.complaints}
                    onChange={handleChange}
                  />

                </div>

                {/* DIAGNOSIS */}

                <div className="col-md-6 mb-3">

                  <label>Diagnosis</label>

                  <textarea
                    name="diagnosis"
                    className="form-control"
                    value={formData.diagnosis}
                    onChange={handleChange}
                  />

                </div>

                {/* ADVICE */}

                <div className="col-md-12 mb-3">

                  <label>Advice</label>

                  <textarea
                    name="advice"
                    className="form-control"
                    value={formData.advice}
                    onChange={handleChange}
                  />

                </div>

                {/* VITALS */}

                <div className="col-md-3 mb-3">
                  <label>BP</label>
                  <input
                    type="text"
                    name="bp"
                    className="form-control"
                    value={formData.bp}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Pulse</label>
                  <input
                    type="text"
                    name="pulse"
                    className="form-control"
                    value={formData.pulse}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Saturation</label>
                  <input
                    type="text"
                    name="saturation"
                    className="form-control"
                    value={formData.saturation}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Temperature</label>
                  <input
                    type="text"
                    name="temperature"
                    className="form-control"
                    value={formData.temperature}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Respiration</label>
                  <input
                    type="text"
                    name="respiration"
                    className="form-control"
                    value={formData.respiration}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Weight</label>
                  <input
                    type="number"
                    name="weight"
                    className="form-control"
                    value={formData.weight}
                    onChange={handleChange}
                  />
                </div>

                {/* SUGAR */}

                <div className="col-md-3 mb-3">
                  <label>Sugar</label>
                  <input
                    type="text"
                    name="sugar"
                    className="form-control"
                    value={formData.sugar}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Fasting Sugar</label>
                  <input
                    type="text"
                    name="fasting_sugar"
                    className="form-control"
                    value={formData.fasting_sugar}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>PP Sugar</label>
                  <input
                    type="text"
                    name="pp_sugar"
                    className="form-control"
                    value={formData.pp_sugar}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Random Sugar</label>
                  <input
                    type="text"
                    name="random_sugar"
                    className="form-control"
                    value={formData.random_sugar}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>Urea Creatinine</label>
                  <input
                    type="text"
                    name="urea_creatinine"
                    className="form-control"
                    value={formData.urea_creatinine}
                    onChange={handleChange}
                  />
                </div>

                {/* HISTORY */}

                <div className="col-md-6 mb-3">
                  <label>Past History</label>
                  <textarea
                    name="past_history"
                    className="form-control"
                    value={formData.past_history}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Current Medication</label>
                  <textarea
                    name="current_medication"
                    className="form-control"
                    value={formData.current_medication}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-12 mb-3">
                  <label>Additional Notes</label>
                  <textarea
                    name="additional_notes"
                    className="form-control"
                    value={formData.additional_notes}
                    onChange={handleChange}
                  />
                </div>

                {/* EXAMINATION */}

                <div className="col-md-3 mb-3">
                  <label>Edema</label>
                  <input
                    type="text"
                    name="edema"
                    className="form-control"
                    value={formData.edema}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Pallor</label>
                  <input
                    type="text"
                    name="pallor"
                    className="form-control"
                    value={formData.pallor}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Jaundice</label>
                  <input
                    type="text"
                    name="jaundice"
                    className="form-control"
                    value={formData.jaundice}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>CVS</label>
                  <input
                    type="text"
                    name="cvs"
                    className="form-control"
                    value={formData.cvs}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>RS</label>
                  <input
                    type="text"
                    name="rs"
                    className="form-control"
                    value={formData.rs}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>PA</label>
                  <input
                    type="text"
                    name="pa"
                    className="form-control"
                    value={formData.pa}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <label>CNS</label>
                  <input
                    type="text"
                    name="cns"
                    className="form-control"
                    value={formData.cns}
                    onChange={handleChange}
                  />
                </div>

                {/* LAB */}

                <div className="col-md-6 mb-3">
                  <label>HB</label>
                  <input
                    type="text"
                    name="hb"
                    className="form-control"
                    value={formData.hb}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>ECG</label>
                  <input
                    type="text"
                    name="ecg"
                    className="form-control"
                    value={formData.ecg}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <button
                className="btn btn-primary"
                type="submit"
              >
                Update Visit
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EditVisit;