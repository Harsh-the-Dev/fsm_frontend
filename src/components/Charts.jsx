import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from "recharts"

import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import Skeleton from "@mui/material/Skeleton"
import { TrendingUp } from "lucide-react"

export default function PopulationChart({ data, loading }) {
  const hasData = !loading && data && data.length > 0

  const maxPopulation = hasData ? Math.max(...data.map(d => d.population || 0)) : 0
  const avgPopulation = hasData ? Math.round(data.reduce((a, c) => a + (c.population || 0), 0) / data.length) : 0

  return (
    <Card
      sx={{
        borderRadius: 3,
        background: "#ffffff",
        border: "1px solid #f1f5f9",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.07), 0 10px 20px rgba(0, 0, 0, 0.05)",
        overflow: "hidden"
      }}
    >
      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            mb: 3,
            pb: 2,
            borderBottom: "1px solid #f1f5f9",
            flexDirection: { xs: "column", sm: "row" },
            gap: { xs: 1.5, md: 2 }
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5, flexWrap: "wrap" }}>
              <TrendingUp size={16} color="#1e40af" strokeWidth={2.5} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#1e293b", fontSize: { xs: "0.95rem", md: "1.1rem" } }}>
                Cluster Population Trend
              </Typography>
            </Box>
            {hasData && (
              <Typography
                variant="caption"
                sx={{
                  color: "#94a3b8",
                  display: "block",
                  ml: { xs: 0, sm: 3.75 },
                  fontSize: { xs: "0.7rem", md: "0.8rem" }
                }}
              >
                Tracking {data.length} clusters over time
              </Typography>
            )}
          </Box>

          {hasData && (
            <Box
              sx={{
                display: "flex",
                gap: { xs: 1.5, md: 2 },
                flexDirection: { xs: "row", md: "row" },
                width: { xs: "100%", sm: "auto" },
                justifyContent: { xs: "space-between", sm: "flex-end" }
              }}
            >
              <Box sx={{ textAlign: "right" }}>
                <Typography variant="caption" sx={{ color: "#94a3b8", display: "block", fontSize: { xs: "0.65rem", md: "0.75rem" } }}>
                  Peak Population
                </Typography>
                <Typography sx={{ fontWeight: 700, color: "#1e40af", fontSize: { xs: "0.9rem", md: "1.1rem" } }}>
                  {maxPopulation.toLocaleString()}
                </Typography>
              </Box>
              <Box sx={{ textAlign: "right" }}>
                <Typography variant="caption" sx={{ color: "#94a3b8", display: "block", fontSize: { xs: "0.65rem", md: "0.75rem" } }}>
                  Avg Population
                </Typography>
                <Typography sx={{ fontWeight: 700, color: "#059669", fontSize: { xs: "0.9rem", md: "1.1rem" } }}>
                  {avgPopulation.toLocaleString()}
                </Typography>
              </Box>
            </Box>
          )}
        </Box>

        <Box sx={{ height: { xs: 250, sm: 300, md: 340 } }}>
          {loading ? (
            <Skeleton
              variant="rounded"
              width="100%"
              height="100%"
              sx={{
                bgcolor: "rgba(191, 219, 254, 0.7)"
              }}
            />
          ) : hasData ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                <defs>
                  <linearGradient id="colorPopulation" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e40af" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#1e40af" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#f1f5f9"
                  vertical={false}
                />
                <XAxis
                  dataKey="cluster_name"
                  stroke="#cbd5e1"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                />
                <YAxis
                  stroke="#cbd5e1"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: 12,
                    fontSize: 12,
                    boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
                  }}
                  cursor={{ stroke: "#cbd5e1", strokeDasharray: "5 5" }}
                />
                <Line
                  type="monotone"
                  dataKey="population"
                  stroke="#1e40af"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 6, fill: "#1e40af" }}
                  isAnimationActive
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <Box
              sx={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#94a3b8",
                fontSize: 14
              }}
            >
              No survey data available to plot yet.
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}