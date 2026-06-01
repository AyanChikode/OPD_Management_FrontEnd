import { useEffect, useState } from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { toast } from "react-toastify";

import {
  getPrescriptionById,
  updatePrescription,
} from "../../services/prescriptionService";

import { getMedicines } from "../../services/medicineService";

import { getVisits } from "../../services/visitService";

import Sidebar from "../../components/layouts/Sidebar";

import Navbar from "../../components/layouts/Navbar";

function EditPrescription() {

  const { id } = useParams();

  const navigate = useNavigate();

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
    medicineid: "",
    visitid: "",
  });

  useEffect(() => {

    fetchPrescription();

    fetchData();

  }, []);

  const fetchPrescription = async () => {

    try {

      const res = await getPrescriptionById(id);

      setFormData({
        dosage: res.data.dosage || "",

        durtion: res.data.durtion || "",

        instrucations:
          res.data.instrucations || "",

        quality: res.data.quality || "",

        morning_dose:
          res.data.morning_dose || "",

        afternoon_dose:
          res.data.afternoon_dose || "",

        evening_dose:
          res.data.evening_dose || "",

        duration_days:
          res.data.duration_days || "",

        total_quantity:
          res.data.total_quantity || "",

        quantity_note:
          res.data.quantity_note || "",

        dose_qty:
          res.data.dose_qty || "",

        dose_unit:
          res.data.dose_unit || "",

        medicineid:
          res.data.medicineid?.id || "",

        visitid:
          res.data.visitid?.id || "",
      });

    }

    catch (error) {

      console.log(error);

      toast.error("Failed To Load Prescription");
    }
  };

  const fetchData = async () => {

    try {

      const medicineRes =
        await getMedicines();

      const visitRes =
        await getVisits();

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
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const payload = {

        dosage: formData.dosage,

        durtion: formData.durtion,

        instrucations:
          formData.instrucations,

        quality:
          Number(formData.quality),

        morning_dose:
          Number(formData.morning_dose),

        afternoon_dose:
          Number(formData.afternoon_dose),

        evening_dose:
          Number(formData.evening_dose),

        duration_days:
          Number(formData.duration_days),

        total_quantity:
          Number(formData.total_quantity),

        quantity_note:
          formData.quantity_note,

        dose_qty:
          formData.dose_qty,

        dose_unit:
          formData.dose_unit,

        visitid:
          Number(formData.visitid),

        medicineid:
          Number(formData.medicineid),
      };

      console.log(payload);

      await updatePrescription(
        id,
        payload
      );

      toast.success(
        "Prescription Updated Successfully"
      );

      navigate("/prescription");

    }

    catch (error) {

      console.log(error);

      console.log(
        error.response?.data
      );

      toast.error(
        "Update Failed"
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
              Edit Prescription
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="row">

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
                Update Prescription
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EditPrescription;