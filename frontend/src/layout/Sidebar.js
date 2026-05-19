import React from "react";

import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
} from "@mui/material";

import StoreIcon from "@mui/icons-material/Store";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";

function Sidebar({
  drawerOpen,
  drawerWidth,
  selectedScreen,
  setSelectedScreen,
}) {
  const menus = [
    {
      key: "vendas",
      label: "Vendas",
      icon: <StoreIcon />,
    },
    {
      key: "comissoes",
      label: "Comissões",
      icon: <MonetizationOnIcon />,
    },
  ];

  return (
    <Drawer
      variant="persistent"
      open={drawerOpen}
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#ffffff",
          borderRight:
            "1px solid #e0e0e0",
        },
      }}
    >
      <Toolbar />

      <Box sx={{ mt: 1 }}>
        <List>
          {menus.map((menu) => (
            <ListItemButton
              key={menu.key}
              selected={
                selectedScreen ===
                menu.key
              }
              onClick={() =>
                setSelectedScreen(
                  menu.key
                )
              }
              sx={{
                mx: 1,
                mb: 1,
                borderRadius: 2,

                "&.Mui-selected":
                  {
                    backgroundColor:
                      "#e6f3f4",

                    color:
                      "#00585e",

                    "& .MuiListItemIcon-root":
                      {
                        color:
                          "#00585e",
                      },
                  },
              }}
            >
              <ListItemIcon>
                {menu.icon}
              </ListItemIcon>

              <ListItemText
                primary={menu.label}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}

export default Sidebar;