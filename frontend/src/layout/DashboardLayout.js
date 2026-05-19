import React, { useState } from "react";

import {
  Box,
  CssBaseline,
} from "@mui/material";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";

const drawerWidth = 240;

function DashboardLayout({
  children,
  selectedScreen,
  setSelectedScreen,
}) {
  const [drawerOpen, setDrawerOpen] =
    useState(true);

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <CssBaseline />

      <Navbar
        handleDrawerToggle={
          handleDrawerToggle
        }
      />

      <Sidebar
        drawerOpen={drawerOpen}
        drawerWidth={drawerWidth}
        selectedScreen={
          selectedScreen
        }
        setSelectedScreen={
          setSelectedScreen
        }
      />

      <MainContent
        drawerOpen={drawerOpen}
        drawerWidth={drawerWidth}
      >
        {children}
      </MainContent>
    </Box>
  );
}

export default DashboardLayout;