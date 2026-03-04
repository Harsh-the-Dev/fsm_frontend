import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"

import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import Skeleton from "@mui/material/Skeleton"
import Divider from "@mui/material/Divider"
import { MapPin, Home } from "lucide-react"

export default function DistrictBlockCharts({
  districtData,
  blockData,
  loading
}) {
  const hasDistrict = !loading && districtData && districtData.length > 0
  const hasBlock = !loading && blockData && blockData.length > 0

  const totalDistrictPopulation = hasDistrict
    ? districtData.reduce((a, c) => a + (c.population || 0), 0)
    : 0

  const totalBlockHouseholds = hasBlock
    ? blockData.reduce((a, c) => a + (c.households || 0), 0)
    : 0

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
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: "#1e293b", mb: 0.5 }}
          >
            Geographic Overview
          </Typography>
          <Typography variant="caption" sx={{ color: "#94a3b8" }}>
            District and block-level statistics
          </Typography>
        </Box>

        {/* District Section */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <MapPin size={18} color="#1e40af" />
            <Typography
              variant="caption"
              sx={{
                color: "#475569",
                textTransform: "uppercase",
                fontWeight: 700,
                letterSpacing: "0.08em"
              }}
            >
              District-wise Population
            </Typography>
          </Box>

          {hasDistrict && (
            <Typography
              variant="caption"
              sx={{
                display: "block",
                mb: 1.5,
                color: "#94a3b8",
                fontSize: "0.8rem"
              }}
            >
              Total: {totalDistrictPopulation.toLocaleString()}
            </Typography>
          )}

          <Box sx={{ height: 150 }}>
            {loading ? (
              <Skeleton
                variant="rounded"
                width="100%"
                height="100%"
                sx={{ bgcolor: "rgba(191, 219, 254, 0.7)" }}
              />
            ) : hasDistrict ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={districtData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 40 }}
                >
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                    angle={-35}
                    textAnchor="end"
                    height={70}
                  />
                  <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} />
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: 12,
                      fontSize: 11,
                      boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
                    }}
                  />
                  <Bar
                    dataKey="population"
                    fill="#1e40af"
                    name="Population"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState label="No district data available" />
            )}
          </Box>
        </Box>

        <Divider sx={{ my: 2.5, borderColor: "#f1f5f9" }} />

        {/* Block Section */}
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <Home size={18} color="#059669" />
            <Typography
              variant="caption"
              sx={{
                color: "#475569",
                textTransform: "uppercase",
                fontWeight: 700,
                letterSpacing: "0.08em"
              }}
            >
              Block-wise Households
            </Typography>
          </Box>

          {hasBlock && (
            <Typography
              variant="caption"
              sx={{
                display: "block",
                mb: 1.5,
                color: "#94a3b8",
                fontSize: "0.8rem"
              }}
            >
              Total: {totalBlockHouseholds.toLocaleString()}
            </Typography>
          )}

          <Box sx={{ height: 150 }}>
            {loading ? (
              <Skeleton
                variant="rounded"
                width="100%"
                height="100%"
                sx={{ bgcolor: "rgba(191, 219, 254, 0.7)" }}
              />
            ) : hasBlock ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={blockData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 40 }}
                >
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                    angle={-35}
                    textAnchor="end"
                    height={70}
                  />
                  <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} />
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: 12,
                      fontSize: 11,
                      boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
                    }}
                  />
                  <Bar
                    dataKey="households"
                    fill="#059669"
                    name="Households"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState label="No block data available" />
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

function EmptyState({ label }) {
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#94a3b8",
        fontSize: 13
      }}
    >
      {label}
    </Box>
  )
}

