import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './TodayGraph.css';

const TodayGraph = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;

  // Take the next 24 hours of data (8 segments of 3-hour intervals)
  const todayData = forecast.list.slice(0, 8).map((item) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
    temp: Math.round(item.main.temp),
    condition: item.weather[0].main
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip glass-panel">
          <p className="time">{label}</p>
          <p className="temp">{`${payload[0].value}°C`}</p>
          <p className="condition">{payload[0].payload.condition}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="today-graph-container glass-panel">
      <h3 className="graph-title">Today's Timeline</h3>
      <div className="graph-wrapper">
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={todayData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#facc15" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#facc15" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="time" 
              stroke="var(--text-secondary)" 
              tick={{ fill: 'var(--text-secondary)' }}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="var(--text-secondary)" 
              tick={{ fill: 'var(--text-secondary)' }}
              tickLine={false}
              axisLine={false}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="temp" 
              stroke="#facc15" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorTemp)" 
              activeDot={{ r: 6, fill: '#facc15', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TodayGraph;
