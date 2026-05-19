import React from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

function Navbar({ handleDrawerToggle }) {
  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        width: "100%",
        backgroundColor: "#ffffff",
        color: "#00585e",
        zIndex: (theme) =>
          theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          Papelaria Dashboard
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;