import React, { useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  CssBaseline,
  Box,
  IconButton,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import StoreIcon from "@mui/icons-material/Store";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";

import Vendas from "./pages/Vendas";
import Comissoes from "./pages/Comissoes";

const drawerWidth = 240;
const navbarHeight = 64;

function Dashboard() {
  const [selectedScreen, setSelectedScreen] =
    useState("vendas");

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

      {/* NAVBAR */}
      <AppBar
        position="fixed"
        sx={{
          zIndex:
            (theme) =>
              theme.zIndex.drawer + 1,

          height: `${navbarHeight}px`,

          backgroundColor: "#ffffff",

          color: "#00585e",

          boxShadow:
            "0 1px 4px rgba(0,0,0,0.1)",

          justifyContent: "center",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={
              handleDrawerToggle
            }
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            noWrap
            sx={{
              fontWeight: 700,
            }}
          >
            Spassu - Code Challenge
          </Typography>
        </Toolbar>
      </AppBar>

      {/* SIDEBAR */}
      {drawerOpen && (
        <Drawer
          variant="persistent"
          anchor="left"
          open={drawerOpen}
          sx={{
            width: drawerWidth,
            flexShrink: 0,

            "& .MuiDrawer-paper": {
              width: drawerWidth,

              boxSizing:
                "border-box",

              top: `${navbarHeight}px`,

              height: `calc(100% - ${navbarHeight}px)`,

              backgroundColor:
                "#ffffff",

              color: "#00585e",

              borderRight:
                "1px solid #e0e0e0",
            },
          }}
        >
          <List>
            <ListItemButton
              selected={
                selectedScreen ===
                "vendas"
              }
              onClick={() =>
                setSelectedScreen(
                  "vendas"
                )
              }
            >
              <ListItemIcon
                sx={{
                  color: "#00585e",
                }}
              >
                <StoreIcon />
              </ListItemIcon>

              <ListItemText primary="Vendas" />
            </ListItemButton>

            <ListItemButton
              selected={
                selectedScreen ===
                "comissoes"
              }
              onClick={() =>
                setSelectedScreen(
                  "comissoes"
                )
              }
            >
              <ListItemIcon
                sx={{
                  color: "#00585e",
                }}
              >
                <MonetizationOnIcon />
              </ListItemIcon>

              <ListItemText primary="Comissões" />
            </ListItemButton>
          </List>
        </Drawer>
      )}

      {/* CONTEÚDO */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,

          width: "100%",

          mt: `${navbarHeight}px`,

          p: 2,

          transition:
            "all 0.3s ease",

          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            width: "100%",
          }}
        >
          {selectedScreen ===
            "vendas" && <Vendas />}

          {selectedScreen ===
            "comissoes" && (
            <Comissoes />
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default Dashboard;