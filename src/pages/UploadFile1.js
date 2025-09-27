import React, { useState, useRef } from 'react';
import { Pie, Bar, Line } from 'react-chartjs-2';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import '../styles/Dashboard.css';

import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  PointElement,
  LineElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  ArcElement,
  BarElement,
  PointElement,
  LineElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const UploadFile1 = () => {
  const [chartData, setChartData] = useState(null);
  const [fileName, setFileName] = useState('');
  const [chartType, setChartType] = useState('pie');
  const [fileSummary, setFileSummary] = useState(null);
  const chartRef = useRef(null); // Ref moved here

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const parsedData = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      const labels = parsedData.slice(1).map(row => row[0]);
      const values = parsedData.slice(1).map(row => row[1]);

      setFileName(file.name);

      setFileSummary({
        name: file.name,
        size: `${(file.size / 1024).toFixed(2)} KB`,
        uploadDate: new Date().toLocaleString(),
        rows: parsedData.length - 1,
        columns: parsedData[0]?.length || 0,
      });

      setChartData({
        labels,
        datasets: [
          {
            label: 'Excel Data',
            data: values,
            backgroundColor: ['#ff6384', '#36a2eb', '#cc65fe', '#ffce56', '#4bc0c0'],
            borderColor: '#ffffff',
            pointBackgroundColor: '#ffffff',
            tension: 0.3,
            borderWidth: 2,
          },
        ],
      });

      const uploadedFiles = JSON.parse(localStorage.getItem('uploadedFiles')) || [];
      const fileInfo = {
        name: file.name,
        size: `${(file.size / 1024).toFixed(2)} KB`,
        date: new Date().toLocaleString(),
      };
      uploadedFiles.unshift(fileInfo);
      localStorage.setItem('uploadedFiles', JSON.stringify(uploadedFiles));

      const prevCount = parseInt(localStorage.getItem('chartCount')) || 0;
      localStorage.setItem('chartCount', prevCount + 1);
    };

    reader.readAsArrayBuffer(file);
  };

  const handleDownloadImage = () => {
    if (!chartRef.current) return;
    const url = chartRef.current.toBase64Image();
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileName}-${chartType}-chart.png`;
    link.click();
  };

  const handleDownloadPDF = () => {
    if (!chartRef.current) return;
    const image = chartRef.current.toBase64Image();
    const pdf = new jsPDF();
    pdf.addImage(image, 'PNG', 15, 40, 180, 100);
    pdf.save(`${fileName}-${chartType}-chart.pdf`);
  };

  const renderSelectedChart = () => {
    const commonProps = {
      data: chartData,
      ref: chartRef,
    };

    switch (chartType) {
      case 'pie':
        return <Pie {...commonProps} />;
      case 'bar':
        return <Bar {...commonProps} />;
      case 'line':
        return (
          <Line
            {...commonProps}
            data={{
              ...chartData,
              datasets: chartData.datasets.map((dataset) => ({
                ...dataset,
                borderColor: '#ffffff',
                pointBackgroundColor: '#ffffff',
                tension: 0.3,
              })),
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="upload-container">
      <h2>📁 Upload Excel File</h2>
      <input
        type="file"
        onChange={handleFileUpload}
        accept=".xlsx, .xls"
        className="file-input"
      />

      {chartData && (
        <div className="charts-wrapper">
          <h3 className="file-title">Preview for: <span>{fileName}</span></h3>

          <label className="chart-label">Select Chart Type:</label>
          <select
            className="chart-selector"
            value={chartType}
            onChange={(e) => setChartType(e.target.value)}
          >
            <option value="pie">Pie Chart</option>
            <option value="bar">Bar Chart</option>
            <option value="line">Line Chart</option>
          </select>

          <div className="chart-box small-chart">
            {renderSelectedChart()}
          </div>

          <div className="download-buttons">
            <button onClick={handleDownloadImage}>📷 Download Image</button>
            <button onClick={handleDownloadPDF}>📄 Download PDF</button>
          </div>

          <div className="chart-description">
            <h4>Description:</h4>
            <p>
              This chart represents data from your uploaded Excel file. Choose the chart type from the dropdown to visualize it in different formats.
            </p>
          </div>

          {fileSummary && (
            <div className="file-summary">
              <h4>📊 File Summary:</h4>
              <ul>
                <li><strong>File Name:</strong> {fileSummary.name}</li>
                <li><strong>Size:</strong> {fileSummary.size}</li>
                <li><strong>Uploaded On:</strong> {fileSummary.uploadDate}</li>
                <li><strong>Rows:</strong> {fileSummary.rows}</li>
                <li><strong>Columns:</strong> {fileSummary.columns}</li>
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UploadFile1;
