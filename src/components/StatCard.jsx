import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import { motion } from "framer-motion"
import { Users, BarChart3, GraduationCap, TrendingUp } from 'lucide-react'

const MotionCard = motion(Card)

const accentMap = {
  primary: {
    gradient: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)",
    bgLight: "#eff6ff",
    icon: <GraduationCap className="w-6 h-6" />,
    iconColor: "#1e40af"
  },
  secondary: {
    gradient: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
    bgLight: "#ecfdf5",
    icon: <Users className="w-6 h-6" />,
    iconColor: "#059669"
  },
  info: {
    gradient: "linear-gradient(135deg, #2563eb 0%, #60a5fa 100%)",
    bgLight: "#eff6ff",
    icon: <BarChart3 className="w-6 h-6" />,
    iconColor: "#2563eb"
  },
  warning: {
    gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)",
    bgLight: "#fffbeb",
    icon: <TrendingUp className="w-6 h-6" />,
    iconColor: "#f59e0b"
  }
}

export default function StatCard({ title, value, accent = "primary", trend = null }) {
  const colors = accentMap[accent] || accentMap.primary

  return (
    <MotionCard
      whileHover={{ y: -8, transform: "scale(1.02)" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      sx={{
        borderRadius: 3,
        background: "#ffffff",
        border: "1px solid #f1f5f9",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07), 0 10px 20px rgba(0, 0, 0, 0.05)",
        overflow: "hidden",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: colors.gradient
        }
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 }, display: "flex", flexDirection: "column", gap: 2 }}>
        {/* Icon and Title Row */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box
            sx={{
              width: { xs: 40, md: 48 },
              height: { xs: 40, md: 48 },
              borderRadius: 2,
              background: colors.bgLight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: colors.iconColor,
              opacity: 0.9
            }}
          >
            {colors.icon}
          </Box>
          {trend && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                px: { xs: 1, md: 1.5 },
                py: { xs: 0.5, md: 0.75 },
                borderRadius: 1.5,
                background: trend > 0 ? "#ecfdf5" : "#fef2f2",
                color: trend > 0 ? "#059669" : "#dc2626",
                fontWeight: 700,
                fontSize: { xs: "0.7rem", md: "0.875rem" }
              }}
            >
              <TrendingUp size={12} />
              {trend > 0 ? "+" : ""}{trend}%
            </Box>
          )}
        </Box>

        {/* Value and Title */}
        <Box>
          <Typography
            variant="body2"
            sx={{
              color: "#94a3b8",
              fontSize: { xs: "0.65rem", md: "0.8rem" },
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              mb: 0.5
            }}
          >
            {title}
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              background: colors.gradient,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: { xs: "1.25rem", sm: "1.5rem", md: "2rem" },
              lineHeight: 1.1
            }}
          >
            {value}
          </Typography>
        </Box>
      </CardContent>
    </MotionCard>
  )
}