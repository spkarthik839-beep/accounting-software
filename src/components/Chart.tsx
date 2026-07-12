/**
 * Chart Components
 * Reusable charts using Recharts
 */
import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#556B2F', '#22c55e', '#3b82f6', '#f59e0b', '#ef4444'];

interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: any;
}

/**
 * Bar Chart
 */
interface BarChartProps {
  data: ChartDataPoint[];
  dataKey?: string;
  height?: number;
  showGrid?: boolean;
}

const ChartBarChart: React.FC<BarChartProps> = ({
  data,
  dataKey = 'value',
  height = 300,
  showGrid = true,
}) => {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" />}
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey={dataKey} fill="#556B2F" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

/**
 * Line Chart
 */
interface LineChartProps {
  data: ChartDataPoint[];
  dataKey?: string;
  height?: number;
  showGrid?: boolean;
}

const ChartLineChart: React.FC<LineChartProps> = ({
  data,
  dataKey = 'value',
  height = 300,
  showGrid = true,
}) => {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" />}
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey={dataKey} stroke="#556B2F" dot={{ fill: '#556B2F' }} />
      </LineChart>
    </ResponsiveContainer>
  );
};

/**
 * Pie Chart
 */
interface PieChartProps {
  data: ChartDataPoint[];
  dataKey?: string;
  height?: number;
}

const ChartPieChart: React.FC<PieChartProps> = ({
  data,
  dataKey = 'value',
  height = 300,
}) => {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, value }) => `${name}: ${value}`}
          outerRadius={80}
          fill="#8884d8"
          dataKey={dataKey}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

export { ChartBarChart, ChartLineChart, ChartPieChart };
export type { BarChartProps, LineChartProps, PieChartProps, ChartDataPoint };
