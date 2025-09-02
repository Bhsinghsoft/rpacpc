import React from "react";
import { Box, Typography, Stack } from "@mui/material";

const UsageSummaryChart = () => {
  const data = [
    { label: "Today", value: 38.6, color: "#000000" },
    { label: "Last 7 days", value: 22.5, color: "#B9FBC0" },
    { label: "Last 30 days", value: 30.8, color: "#A3C4F3" },
    { label: "Last 45 days", value: 8.1, color: "#CDE6F5" }
  ];

  // Convert percentages to degree angles for conic-gradient
  const getGradient = () => {
    let start = 0;
    return data
      .map((item) => {
        const end = start + (item.value * 3.6); // 3.6 = 360deg/100
        const gradient = `${item.color} ${start}deg ${end}deg`;
        start = end;
        return gradient;
      })
      .join(", ");
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        p: 2,
        borderRadius: 2,
        boxShadow: 1,
        backgroundColor: "#fff",
        maxWidth: 600,
        height:"100%"
      }}
    >
      {/* Donut Chart using conic-gradient */}
      <Box
        sx={{
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: `conic-gradient(${getGradient()})`,
          position: "relative",
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: "#fff",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
      </Box>

      {/* Legends */}
      <Stack spacing={1} sx={{ ml: 4 }}>
        <Typography variant="h6" fontWeight={600}>
          Usage Summary
        </Typography>
        {data.map((item, idx) => (
          <Box key={idx} display="flex" alignItems="center" gap={1}>
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: item.color,
              }}
            />
            <Typography variant="body2" sx={{ minWidth: 110 }}>
              {item.label}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {item.value}%
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default UsageSummaryChart;
