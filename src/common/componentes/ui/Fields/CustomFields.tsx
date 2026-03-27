import { Box, Typography } from "@mui/material";
import React from "react";

interface FieldProps {
  label: string;
  value: string | number | undefined;
  colorText?: string;
  efectDeactive?: boolean;
}

export const Field: React.FC<FieldProps> = ({
  label,
  value,
  colorText,
  efectDeactive,
}) => {
  return (
    <Box display="flex" alignItems="center" mb={1}>
      <Typography
        variant="subtitle2"
        fontWeight="bold"
        color={colorText || "black"}
        sx={{ minWidth: 120 }}
      >
        {label}:
      </Typography>
      <Box
        sx={{
          border: "1px solid #ccc",
          padding: "4px 8px",
          borderRadius: "4px",
          backgroundColor: "#f9f9f9",
          width: "100%",
          fontFamily: "monospace",
          overflowX: "auto",
        }}
      >
        <Typography
          variant="subtitle2"
          color={efectDeactive ? "gray" : "black"}
          sx={{ minWidth: 120 }}
        >
          {value !== undefined ? value.toString() : "N/A"}
        </Typography>
      </Box>
    </Box>
  );
};
