import React from "react";

import {
  Box,
  Toolbar,
} from "@mui/material";

function MainContent({
  children,
  drawerOpen,
  drawerWidth,
}) {
  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,

        width: drawerOpen
          ? `calc(100% - ${drawerWidth}px)`
          : "100%",

        ml: drawerOpen
          ? `${drawerWidth}px`
          : 0,

        transition:
          "all 0.3s ease",

        minHeight: "100vh",

        p: 1,
      }}
    >
      <Toolbar />

      <Box
        sx={{
          width: "100%",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}

export default MainContent;