import { BarPlot } from "./BarPlot";
import "./App.css";

const marihuanaGasto30Dias = [
  { categoria: "0–4,999", frecuencia: 155 },
  { categoria: "5,000–9,999", frecuencia: 84 },
  { categoria: "10,000–14,999", frecuencia: 91 },
  { categoria: "15,000–19,999", frecuencia: 38 },
  { categoria: "20,000–29,999", frecuencia: 104 },
  { categoria: "30,000–49,999", frecuencia: 116 },
  { categoria: "50,000–79,999", frecuencia: 103 },
  { categoria: "80,000–119,999", frecuencia: 66 },
  { categoria: "120,000–199,999", frecuencia: 44 },
  { categoria: "200,000+", frecuencia: 22 },
];

function App() {
  return (
    <div style={{ maxWidth: 850, margin: "2rem auto", padding: "0 1rem" }}>
      <BarPlot
        data={marihuanaGasto30Dias}
        title="Gasto en Marihuana — Últimos 30 Días"
        subtitle="Variable K_07: ¿Cuánto gastó usted en marihuana durante los últimos 30 días?"
        source="Fuente: DANE — Encuesta Nacional de Consumo de Sustancias Psicoactivas (ENCSPA), 2019"
        xLabel="Rango de gasto (COP)"
        yLabel="Frecuencia"
      />
    </div>
  );
}

export default App;
