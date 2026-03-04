import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"

import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import Divider from "@mui/material/Divider"
import Chip from "@mui/material/Chip"
import { Info } from "lucide-react"

const COLORS = ["#1e40af", "#059669"]

export default function ClusterDetailChart({ cluster }) {
  const hasCluster = !!cluster

  let chartData = []

  if (hasCluster) {
    chartData = [
      {
        name: "Population",
        value: cluster.population || 0
      },
      {
        name: "Households",
        value: cluster.households || 0
      }
    ]
  }

  return (
    <Card
      sx={{
        borderRadius: 3,
        background: "#ffffff",
        border: "1px solid #f1f5f9",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07), 0 10px 20px rgba(0, 0, 0, 0.05)",
        height: "100%",
        overflow: "hidden"
      }}
    >
      <CardContent sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
          <Info size={20} color="#1e40af" />
          <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b" }}>
            Cluster Details
          </Typography>
        </Box>

        {hasCluster ? (
          <>
            <Divider sx={{ my: 2, borderColor: "#f1f5f9" }} />

            <Box sx={{ mb: 3 }}>
              <Typography
                variant="caption"
                sx={{ color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>
                Selected Cluster
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: "#1e293b",
                  mt: 0.5,
                  mb: 0.5,
                  fontSize: "1.1rem"
                }}
              >
                {cluster.cluster_name}
              </Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <Chip
                  label={cluster.district || "Unknown"}
                  size="small"
                  sx={{
                    background: "#dbeafe",
                    color: "#1e40af",
                    fontWeight: 600,
                    fontSize: "0.75rem"
                  }}
                />
                <Chip
                  label={cluster.block || "Unknown"}
                  size="small"
                  sx={{
                    background: "#ecfdf5",
                    color: "#059669",
                    fontWeight: 600,
                    fontSize: "0.75rem"
                  }}
                />
              </Box>
            </Box>

            <Box sx={{ height: 220, mb: 2 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <defs>
                    <linearGradient
                      id="colorPopulation"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#1e40af" stopOpacity={1} />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.8} />
                    </linearGradient>
                    <linearGradient
                      id="colorHouseholds"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#059669" stopOpacity={1} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={`slice-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: 12,
                      fontSize: 12,
                      boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
                    }}
                    formatter={(value) => value.toLocaleString()}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>

            <Divider sx={{ my: 2, borderColor: "#f1f5f9" }} />

            {/* Statistics */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  p: 1.5,
                  borderRadius: 2,
                  background: "#f8fafc"
                }}
              >
                <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 600 }}>
                  Population
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    color: "#1e40af",
                    fontSize: "1rem"
                  }}
                >
                  {(cluster.population || 0).toLocaleString()}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  p: 1.5,
                  borderRadius: 2,
                  background: "#f8fafc"
                }}
              >
                <Typography variant="caption" sx={{ color: "#94a3b8", fontWeight: 600 }}>
                  Households
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    color: "#059669",
                    fontSize: "1rem"
                  }}
                >
                  {(cluster.households || 0).toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </>
        ) : (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              py: 4,
              textAlign: "center"
            }}
          >
            <Info size={40} color="#cbd5e1" style={{ opacity: 0.5, marginBottom: "1rem" }} />
            <Typography
              variant="body2"
              sx={{
                color: "#94a3b8",
                fontSize: "0.9rem",
                lineHeight: 1.5
              }}
            >
              Select a row from the Survey Records table to view cluster details and statistics.
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

