import { useLocation } from "react-router-dom";
import jsPDF from "jspdf";

export default function Result() {
  const { state } = useLocation();
  const { result } = state;

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text("Certificate of Completion", 20, 30);
    doc.setFontSize(16);
    doc.text(`Name: ${result.userName}`, 20, 50);
    doc.text(`Score: ${result.score}`, 20, 60);
    doc.text(`Status: ${result.passed ? "Passed" : "Failed"}`, 20, 70);
    doc.save("certificate.pdf");
  };

  return (
    <div>
      <h1>Quiz Result</h1>
      <p>Score: {result.score}</p>
      <p>Status: {result.passed ? "Passed" : "Failed"}</p>
      <button onClick={generatePDF}>Download Certificate</button>
    </div>
  );
}
