
import { usePropina } from "../hooks/usePropina";

const Propina = () => {
const { numero1, setNumero1, propina, setPropina,calcularPropina, calcularTotal } = usePropina();
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-6 mb-3">
          <label className="form-label">Ingrese Valor de la Cuenta :</label>
          <input
            type="number"
            className="form-control"
            onChange={(e) => setNumero1(Number(e.target.value))}
          />
        </div>

        <div className="row justify-content-center">
          <label className="form-label">Seleccione Propina :</label>
          <select
            className="form-select"
            value={propina}
            onChange={(e) => setPropina(Number(e.target.value))}
          >
            <option value="">-- Selecciona --</option>
            <option value="10">10%</option>
            <option value="15">15%</option>
            <option value="20">20%</option>
          </select>
        </div>

        {numero1 >0 && propina && (
          <div className="col-6 mt-3">
            <h5>Resumen:</h5>
            <p>💶💳 Monto de Propina: L. {calcularPropina()} ({propina}%)</p>
            <p>🧾 Total a Pagar: L. {calcularTotal()}👌</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Propina;
