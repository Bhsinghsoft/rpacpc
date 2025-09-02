import { Box, Typography, Stack } from "@mui/material";
import React from "react";

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Sept", "Oct", "Nov", "Des"
];

const data = {
  loyal:   [280, 300, 270, 200, 190, 250, 270, 260, 250, 240, 200, 180],
  new:     [200, 220, 190, 140, 180, 300, 290, 270, 260, 230, 210, 170],
  unique:  [230, 310, 290, 250, 200, 240, 260, 270, 260, 230, 210, 190]
};

const colors = {
  loyal: "#9B5DE5",     // purple
  new: "#F15BB5",       // red
  unique: "#00BB7E"     // green
};

const chartWidth = 700;
const chartHeight = 400;
const maxY = 400;

const toPath = (points: number[]) => {
  const step = chartWidth / (points.length - 1);
  let d = `M 0 ${chartHeight - points[0]}`;

  for (let i = 1; i < points.length; i++) {
    const x = i * step;
    const y = chartHeight - points[i];
    const prevX = (i - 1) * step;
    const prevY = chartHeight - points[i - 1];

    const cx1 = prevX + step / 2;
    const cy1 = prevY;
    const cx2 = prevX + step / 2;
    const cy2 = y;

    d += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x} ${y}`;
  }

  return d;
};

const CustomerTrendsChart = () => {
  return (
    <Box sx={{ bgcolor: "#fff", p: 3, borderRadius: 2, boxShadow: 1 }}>
      <svg width={chartWidth} height={chartHeight}>
        {/* Grid line at y = 400 */}
        <line x1="0" y1={chartHeight} x2={chartWidth} y2={chartHeight} stroke="#eee" />

        {/* Vertical dotted line for July */}
        <line
          x1={(6 * chartWidth) / 11}
          y1="0"
          x2={(6 * chartWidth) / 11}
          y2={chartHeight}
          stroke="#F15BB5"
          strokeDasharray="4"
        />

        {/* Chart lines */}
        <path d={toPath(data.loyal)} stroke={colors.loyal} strokeWidth={3} fill="none" />
        <path d={toPath(data.new)} stroke={colors.new} strokeWidth={3} fill="none" />
        <path d={toPath(data.unique)} stroke={colors.unique} strokeWidth={3} fill="none" />

        {/* Red highlight point on June (index 5) for New Customers */}
        <circle
          cx={(5 * chartWidth) / 11}
          cy={chartHeight - data.new[5]}
          r={8}
          fill={colors.new}
        />
      </svg>

      {/* Legends */}
      <Stack direction="row" justifyContent="center" spacing={4} mt={2}>
        <Box display="flex" alignItems="center" gap={1}>
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: colors.loyal }} />
          <Typography variant="body2">Loyal Customers</Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: colors.new }} />
          <Typography variant="body2">New Customers</Typography>
        </Box>
        <Box display="flex" alignItems="center" gap={1}>
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: colors.unique }} />
          <Typography variant="body2">Unique Customers</Typography>
        </Box>
      </Stack>

      {/* X-axis labels */}
      <Box mt={1} display="flex" justifyContent="space-between" px={1}>
        {months.map((month, idx) => (
          <Typography key={idx} variant="caption" sx={{ width: 30, textAlign: "center" }}>
            {month}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};

export default CustomerTrendsChart;
