import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip } from 'recharts';



const ChartDisplay = ({ data, xKey, yKey }) => (
  <ScatterChart width={600} height={400}>
    <XAxis dataKey={xKey} />
    <YAxis dataKey={yKey} />
    <Tooltip />
    <Scatter data={data} fill="#8884d8" />
  </ScatterChart>
);
export default ChartDisplay;