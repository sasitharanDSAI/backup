import React from "react";
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import ApartmentIcon from "@mui/icons-material/Apartment";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: "border-box" }
      }}
    >
      <Toolbar>
        <Typography variant="h6" noWrap>
          Admin Panel
        </Typography>
      </Toolbar>
      <List>
        <ListItemButton onClick={() => navigate("/employees")}>
          <ListItemIcon><PeopleIcon /></ListItemIcon>
          <ListItemText primary="Employees" />
        </ListItemButton>
        <ListItemButton onClick={() => navigate("/departments")}>
          <ListItemIcon><ApartmentIcon /></ListItemIcon>
          <ListItemText primary="Departments" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}
