import React from "react";
import { Modal, Box, Typography } from "@mui/material";

const AddEmployeeModal = ({ open, handleClose }) => (
  <Modal open={open} onClose={handleClose}>
    <Box sx={{ p: 4, background: "#fff", margin: "auto", mt: 10, maxWidth: 400 }}>
      <Typography variant="h6" component="h2">
        Add Employee
      </Typography>
      {/* Add your form here */}
    </Box>
  </Modal>
);

export default AddEmployeeModal;