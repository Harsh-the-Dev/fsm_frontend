import { useState } from "react"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import Divider from "@mui/material/Divider"
import Chip from "@mui/material/Chip"
import Avatar from "@mui/material/Avatar"
import IconButton from "@mui/material/IconButton"
import { Dashboard, BarChart, Settings, Menu, Close } from "@mui/icons-material"

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const menuItems = [
    { icon: <Dashboard />, label: "Dashboard", desc: "Overview & analytics" },
    { icon: <BarChart />, label: "Reports", desc: "Detailed insights" },
    { icon: <Settings />, label: "Settings", desc: "Configuration" }
  ]

  const SidebarContent = () => (
    <>
      {/* Logo Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 1.5 }}>
          <Avatar
            sx={{
              width: 40,
              height: 40,
              background: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)",
              fontWeight: 700,
              fontSize: "1.2rem"
            }}
          >
            FM
          </Avatar>
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                background: "linear-gradient(135deg, #1e40af 0%, #059669 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              FSM
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontSize: "0.7rem",
                color: "#64748b",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.05em"
              }}
            >
              Analytics
            </Typography>
          </Box>
        </Box>
        <Chip
          label="● LIVE"
          size="small"
          sx={{
            background: "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(34, 197, 94, 0.1) 100%)",
            borderColor: "#10b981",
            fontWeight: 700,
            fontSize: "0.75rem",
            color: "#059669"
          }}
          variant="outlined"
        />
      </Box>

      <Divider sx={{ borderColor: "#e2e8f0", mb: 3 }} />

      {/* Menu Items */}
      <List sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 1 }}>
        {menuItems.map((item, idx) => (
          <ListItem
            key={idx}
            sx={{
              borderRadius: 3,
              px: 2,
              py: 1.5,
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              cursor: "pointer",
              background: idx === 0 ? "linear-gradient(135deg, #dbeafe 0%, #e0f2fe 100%)" : "transparent",
              border: idx === 0 ? "1px solid #bfdbfe" : "none",
              "&:hover": {
                background: idx === 0 
                  ? "linear-gradient(135deg, #bfdbfe 0%, #cffafe 100%)"
                  : "#f1f5f9",
                transform: "translateX(4px)"
              }
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 40,
                color: idx === 0 ? "#1e40af" : "#64748b",
                transition: "color 0.3s"
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              secondary={item.desc}
              primaryTypographyProps={{
                fontWeight: 700,
                fontSize: "0.95rem",
                color: idx === 0 ? "#1e3a8a" : "#1e293b"
              }}
              secondaryTypographyProps={{
                fontSize: "0.75rem",
                color: "#94a3b8"
              }}
            />
          </ListItem>
        ))}
      </List>

      <Divider sx={{ borderColor: "#e2e8f0", mb: 2 }} />

      {/* Footer Info */}
      <Box sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>
        <Box sx={{ p: 2, background: "#f8fbff", borderRadius: 2, mb: 2 }}>
          <Typography variant="caption" sx={{ fontWeight: 700, display: "block", mb: 0.5, color: "#475569" }}>
            Survey Data
          </Typography>
          <Typography variant="caption" display="block">
            ✓ Synced
          </Typography>
        </Box>
        <Typography variant="caption" display="block" sx={{ opacity: 0.7 }}>
          v1.0.0 • Django API
        </Typography>
      </Box>
    </>
  )

  return (
    <>
      {/* Hamburger Menu Button - Mobile Only */}
      <IconButton
        sx={{
          display: { xs: "flex", md: "none" },
          position: "fixed",
          top: 16,
          left: 16,
          zIndex: 1300,
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          "&:hover": { background: "#f8fbff" }
        }}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <Close /> : <Menu />}
      </IconButton>

      {/* Overlay - Mobile Only */}
      {mobileOpen && (
        <Box
          sx={{
            display: { xs: "block", md: "none" },
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.5)",
            zIndex: 1100,
            animation: "fadeIn 0.3s ease"
          }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <Box
        sx={{
          width: 280,
          flexShrink: 0,
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          background: "linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)",
          borderRight: "1px solid #e2e8f0",
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          px: 3,
          py: 3,
          zIndex: 1200,
          boxShadow: "4px 0 12px rgba(0, 0, 0, 0.05)"
        }}
      >
        <SidebarContent />
      </Box>

      {/* Mobile Sidebar */}
      <Box
        sx={{
          width: 280,
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          background: "linear-gradient(180deg, #ffffff 0%, #f8fbff 100%)",
          borderRight: "1px solid #e2e8f0",
          display: { xs: mobileOpen ? "flex" : "none", md: "none" },
          flexDirection: "column",
          px: 3,
          py: 3,
          zIndex: 1150,
          boxShadow: "4px 0 12px rgba(0, 0, 0, 0.15)",
          animation: mobileOpen ? "slideIn 0.3s ease" : "slideOut 0.3s ease"
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <IconButton onClick={() => setMobileOpen(false)} size="small">
            <Close />
          </IconButton>
        </Box>
        <SidebarContent />
      </Box>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideIn {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
          }
          @keyframes slideOut {
            from { transform: translateX(0); }
            to { transform: translateX(-100%); }
          }
        `}
      </style>
    </>
  )
}