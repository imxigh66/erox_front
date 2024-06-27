// src/admin/components/Dashboard/diagram.jsx
import React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import './diagram.css';

const data = [
  { name: 'Page A', pv: 2400, uv: 2400 },
  { name: 'Page B', pv: 1398, uv: 2210 },
  { name: 'Page C', pv: 9800, uv: 2290 },
  { name: 'Page D', pv: 3908, uv: 2000 },
  { name: 'Page E', pv: 4800, uv: 2181 },
  { name: 'Page F', pv: 3800, uv: 2500 },
  { name: 'Page G', pv: 4300, uv: 2100 },
];

const pData = data.map(d => d.pv);
const uData = data.map(d => d.uv);
const xLabels = data.map(d => d.name);

function Diagram() {
  return (
    <div className="diagram-card">
      <div className="diagram-header">SimpleBarChart</div>
      <BarChart
        width={500}
        height={300}
        series={[
          { data: pData, label: 'pv', id: 'pvId' },
          { data: uData, label: 'uv', id: 'uvId' },
        ]}
        xAxis={[{ data: xLabels, scaleType: 'band' }]}
      />
    </div>
  );
}

export default Diagram;
