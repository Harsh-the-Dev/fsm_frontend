import { useEffect, useState } from "react"
import Grid from "@mui/material/Grid"
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"
import Fade from "@mui/material/Fade"
import Paper from "@mui/material/Paper"
import { Zap, Calendar, MapPin } from "lucide-react"

import { getSurvey } from "../services/surveyApi"
import StatCard from "../components/StatCard"
import PopulationChart from "../components/Charts"
import SurveyTable from "../components/SurveyTable"
import DistrictBlockCharts from "../components/DistrictBlockCharts"
import ClusterDetailChart from "../components/ClusterDetailChart"

export default function Dashboard() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getSurvey()
      .then(res => setData(res.data || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  const [selectedCluster, setSelectedCluster] = useState(null)

  const totalClusters = data.length

  const totalPopulation = data.reduce(
    (sum, item) => sum + (item.population || 0),
    0
  )

  const totalHouseholds = data.reduce(
    (sum, item) => sum + (item.households || 0),
    0
  )

  const districtMap = {}
  const blockMap = {}

  data.forEach(item => {
    const district = item.district || "Unknown"
    const block = item.block || "Unknown"

    if (!districtMap[district]) {
      districtMap[district] = { name: district, population: 0, households: 0 }
    }
    districtMap[district].population += item.population || 0
    districtMap[district].households += item.households || 0

    if (!blockMap[block]) {
      blockMap[block] = { name: block, population: 0, households: 0 }
    }
    blockMap[block].population += item.population || 0
    blockMap[block].households += item.households || 0
  })

  const districtData = Object.values(districtMap)
  const blockData = Object.values(blockMap)

  return (
    <Fade in timeout={500}>
      <Box sx={{ maxWidth: "1400px", mx: "auto", width: "100%" }}>
        {/* Header Section */}
        <Box
          sx={{
            mb: { xs: 4, sm: 5, md: 6 },
            pb: { xs: 3, md: 4 },
            borderBottom: "1px solid #e2e8f0"
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #10b981 0%, #34d399 100%)",
                animation: "pulse 2s infinite"
              }}
            />
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "#059669",
                fontSize: { xs: "0.65rem", sm: "0.75rem" }
              }}
            >
              Live Dashboard
            </Typography>
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              background: "linear-gradient(135deg, #1e40af 0%, #059669 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: { xs: 2, md: 3 },
              fontSize: { xs: "1.75rem", sm: "2rem", md: "2.75rem" },
              lineHeight: 1.2
            }}
          >
            FSM Survey Analytics
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: { xs: "space-between", sm: "flex-start" },
              flexWrap: "wrap"
            }}
          >
            <Typography
              variant="body1"
              sx={{
                color: "#64748b",
                fontSize: { xs: "0.875rem", md: "1rem" },
                flex: { xs: "1 1 100%", sm: "1 1 auto" }
              }}
            >
              Real-time survey data tracking and cluster analytics
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 1,
                flexWrap: "wrap",
                flex: { xs: "1 1 100%", sm: "0 0 auto" },
                justifyContent: { xs: "flex-start", sm: "flex-end" }
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  background: "#f1f5f9",
                  fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  color: "#475569"
                }}
              >
                <Calendar size={16} />
                Just now
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  background: "#f1f5f9",
                  fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  color: "#475569"
                }}
              >
                <MapPin size={16} />
                {districtData.length} Districts
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Key Metrics - 3 Cards */}
        <Box sx={{ mb: { xs: 3, md: 5 }, width: "100%" }}>
          <Grid container spacing={{ xs: 1.5, sm: 2, md: 2.5 }} sx={{ width: "100%" }}>
            <Grid item xs={12} sm={6} lg={4}>
              <StatCard
                title="Total Clusters"
                value={totalClusters.toLocaleString()}
                accent="primary"
                trend={12}
              />
            </Grid>

            <Grid item xs={12} sm={6} lg={4}>
              <StatCard
                title="Total Population"
                value={totalPopulation.toLocaleString()}
                accent="secondary"
                trend={8}
              />
            </Grid>

            <Grid item xs={12} sm={6} lg={4}>
              <StatCard
                title="Total Households"
                value={totalHouseholds.toLocaleString()}
                accent="info"
                trend={5}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Charts Section */}
        <Box sx={{ mb: { xs: 3, md: 5 }, width: "100%" }}>
          <Grid container spacing={{ xs: 1.5, sm: 2, md: 2.5 }} sx={{ width: "100%" }}>
            <Grid item xs={12} lg={7}>
              <PopulationChart data={data} loading={loading} />
            </Grid>

            <Grid item xs={12} lg={5}>
              <DistrictBlockCharts
                districtData={districtData}
                blockData={blockData}
                loading={loading}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Data Table & Detail Card Section */}
        <Box sx={{ width: "100%" }}>
          <Grid container spacing={{ xs: 1.5, sm: 2, md: 2.5 }} sx={{ width: "100%" }}>
            <Grid item xs={12} lg={9}>
              <SurveyTable
                data={data}
                loading={loading}
                selectedCluster={selectedCluster}
                onRowSelect={setSelectedCluster}
              />
            </Grid>

            <Grid item xs={12} lg={3}>
              <ClusterDetailChart cluster={selectedCluster} />
            </Grid>
          </Grid>
        </Box>

        {/* Bottom Padding */}
        <Box sx={{ py: { xs: 2, md: 4 } }} />

        <style>
          {`
            @keyframes pulse {
              0%, 100% {
                opacity: 1;
              }
              50% {
                opacity: 0.5;
              }
            }
          `}
        </style>
      </Box>
    </Fade>
  )
}