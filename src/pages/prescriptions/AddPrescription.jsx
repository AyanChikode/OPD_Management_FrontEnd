import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import { getPatients } from "../../services/patientService";

import { getDoctors } from "../../services/doctorService";

import { getMedicines } from "../../services/medicineService";

import { getVisits } from "../../services/visitService";

import { createPrescription } from "../../services/prescriptionService";

import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function AddPrescription() {

  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);

  const [doctors, setDoctors] = useState([]);

  const [medicines, setMedicines] = useState([]);

  const [visits, setVisits] = useState([]);

  const [formData, setFormData] = useState({
    dosage: "",
    durtion: "",
    instrucations: "",
    quality: "",
    morning_dose: "",
    afternoon_dose: "",
    evening_dose: "",
    duration_days: "",
    total_quantity: "",
    quantity_note: "",
    dose_qty: "",
    dose_unit: "",
    patientid: "",
    doctorid: "",
    medicineid: "",
    visitid: "",
  });

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      const patientRes = await getPatients();

      const doctorRes = await getDoctors();

      const medicineRes = await getMedicines();

      const visitRes = await getVisits();

      setPatients(patientRes.data);

      setDoctors(doctorRes.data);

      setMedicines(medicineRes.data);

      setVisits(visitRes.data);

    }

    catch (error) {

      console.log(error);

      toast.error("Failed To Load Data");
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

        dosage: formData.dosage,

        durtion: formData.durtion,

        instrucations: formData.instrucations,

        quality: Number(formData.quality),

        morning_dose: Number(formData.morning_dose),

        afternoon_dose: Number(formData.afternoon_dose),

        evening_dose: Number(formData.evening_dose),

        duration_days: Number(formData.duration_days),

        total_quantity: Number(formData.total_quantity),

        quantity_note: formData.quantity_note,

        dose_qty: formData.dose_qty,

        dose_unit: formData.dose_unit,

        patientid: Number(formData.patientid),

        doctorid: Number(formData.doctorid),

        medicineid: Number(formData.medicineid),

        visitid: Number(formData.visitid),
      };

      console.log(payload);

      await createPrescription(payload);

      toast.success(
        "Prescription Added Successfully ✅"
      );

      navigate("/prescription");

    }

    catch (error) {

      console.log(error);

      console.log(error.response?.data);

      toast.error(
        error.response?.data ||
        "Failed To Add Prescription ❌"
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
              Add Prescription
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

                {/* VISIT */}

                <div className="col-md-6 mb-3">

                  <label>Visit</label>

                  <select
                    name="visitid"
                    className="form-select"
                    value={formData.visitid}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select Visit
                    </option>

                    {
                      visits.map((v) => (

                        <option
                          key={v.id}
                          value={v.id}
                        >
                          Visit #{v.id}
                        </option>
                      ))
                    }

                  </select>

                </div>

                {/* MEDICINE */}

                <div className="col-md-6 mb-3">

                  <label>Medicine</label>

                  <select
                    name="medicineid"
                    className="form-select"
                    value={formData.medicineid}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select Medicine
                    </option>

                    {
                      medicines.map((m) => (

                        <option
                          key={m.id}
                          value={m.id}
                        >
                          {m.medicine_name}
                        </option>
                      ))
                    }

                  </select>

                </div>

                {/* DOSAGE */}

                <div className="col-md-6 mb-3">

                  <label>Dosage</label>

                  <input
                    type="text"
                    name="dosage"
                    className="form-control"
                    value={formData.dosage}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* DURATION */}

                <div className="col-md-6 mb-3">

                  <label>Duration</label>

                  <input
                    type="text"
                    name="durtion"
                    className="form-control"
                    value={formData.durtion}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* INSTRUCTIONS */}

                <div className="col-md-12 mb-3">

                  <label>Instructions</label>

                  <textarea
                    name="instrucations"
                    className="form-control"
                    value={formData.instrucations}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* MORNING */}

                <div className="col-md-4 mb-3">

                  <label>Morning Dose</label>

                  <input
                    type="number"
                    name="morning_dose"
                    className="form-control"
                    value={formData.morning_dose}
                    onChange={handleChange}
                  />

                </div>

                {/* AFTERNOON */}

                <div className="col-md-4 mb-3">

                  <label>Afternoon Dose</label>

                  <input
                    type="number"
                    name="afternoon_dose"
                    className="form-control"
                    value={formData.afternoon_dose}
                    onChange={handleChange}
                  />

                </div>

                {/* EVENING */}

                <div className="col-md-4 mb-3">

                  <label>Evening Dose</label>

                  <input
                    type="number"
                    name="evening_dose"
                    className="form-control"
                    value={formData.evening_dose}
                    onChange={handleChange}
                  />

                </div>

                {/* DURATION DAYS */}

                <div className="col-md-4 mb-3">

                  <label>Duration Days</label>

                  <input
                    type="number"
                    name="duration_days"
                    className="form-control"
                    value={formData.duration_days}
                    onChange={handleChange}
                    
                  />

                </div>

                {/* TOTAL QUANTITY */}

                <div className="col-md-4 mb-3">

                  <label>Total Quantity</label>

                  <input
                    type="number"
                    name="total_quantity"
                    className="form-control"
                    value={formData.total_quantity}
                    onChange={handleChange}
                  />

                </div>

                {/* QUALITY */}

                <div className="col-md-4 mb-3">

                  <label>Quality</label>

                  <input
                    type="number"
                    name="quality"
                    className="form-control"
                    value={formData.quality}
                    onChange={handleChange}
                  />

                </div>

                {/* DOSE QTY */}

                <div className="col-md-6 mb-3">

                  <label>Dose Qty</label>

                  <input
                    type="text"
                    name="dose_qty"
                    className="form-control"
                    value={formData.dose_qty}
                    onChange={handleChange}
                  />

                </div>

                {/* DOSE UNIT */}

                <div className="col-md-6 mb-3">

                  <label>Dose Unit</label>

                  <input
                    type="text"
                    name="dose_unit"
                    className="form-control"
                    value={formData.dose_unit}
                    onChange={handleChange}
                  />

                </div>

                {/* QUANTITY NOTE */}

                <div className="col-md-12 mb-3">

                  <label>Quantity Note</label>

                  <textarea
                    name="quantity_note"
                    className="form-control"
                    value={formData.quantity_note}
                    onChange={handleChange}
                  />

                </div>

              </div>

              <button
                className="btn btn-primary"
                type="submit"
              >
                Save Prescription
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddPrescription;