import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Box, Toolbar } from "@mui/material";

const AdminLayout = ({ children }) => (
  <Box sx={{ display: "flex" }}>
    <Sidebar />
    <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
      <Navbar />
      <Toolbar /> {/* Push content below AppBar */}
      {children}
    </Box>
  </Box>
);

export default AdminLayout;
