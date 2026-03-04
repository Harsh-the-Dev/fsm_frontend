import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Typography from "@mui/material/Typography"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Box from "@mui/material/Box"
import Skeleton from "@mui/material/Skeleton"
import Chip from "@mui/material/Chip"
import { Database } from "lucide-react"

export default function SurveyTable({
  data,
  loading,
  selectedCluster,
  onRowSelect
}) {
  const hasData = !loading && data && data.length > 0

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
      <CardContent sx={{ p: 0 }}>
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            pt: 3,
            pb: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #f1f5f9",
            flexWrap: "wrap",
            gap: 2
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, minWidth: "fit-content" }}>
            <Database size={20} color="#1e40af" />
            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, color: "#1e293b", fontSize: { xs: "0.95rem", md: "1.1rem" } }}
              >
                Survey Records
              </Typography>
              {hasData && (
                <Typography variant="caption" sx={{ color: "#94a3b8", fontSize: { xs: "0.7rem", md: "0.8rem" } }}>
                  {data.length} total records
                </Typography>
              )}
            </Box>
          </Box>

          {hasData && (
            <Chip
              label={`${data.length} records`}
              sx={{
                background: "linear-gradient(135deg, #dbeafe 0%, #e0f2fe 100%)",
                color: "#1e40af",
                fontWeight: 700
              }}
            />
          )}
        </Box>

        {loading ? (
          <Box sx={{ px: { xs: 2, sm: 3 }, py: 3 }}>
            <Skeleton
              variant="rounded"
              height={240}
              sx={{ bgcolor: "rgba(191, 219, 254, 0.7)" }}
            />
          </Box>
        ) : hasData ? (
          <TableContainer
            sx={{
              maxHeight: 400,
              "&::-webkit-scrollbar": {
                width: 8,
                height: 8
              },
              "&::-webkit-scrollbar-track": {
                background: "#f1f5f9"
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#cbd5e1",
                borderRadius: 999,
                border: "2px solid #f1f5f9"
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "#94a3b8"
              }
            }}
          >
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow sx={{ background: "#f8f9fb" }}>
                  <TableCell sx={headCellSx}>Cluster Name</TableCell>
                  <TableCell sx={headCellSx}>District</TableCell>
                  <TableCell sx={headCellSx}>Block</TableCell>
                  <TableCell sx={headCellSx} align="right">
                    Population
                  </TableCell>
                  <TableCell sx={headCellSx} align="right">
                    Households
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {data.map((row, idx) => {
                  const isSelected =
                    selectedCluster &&
                    selectedCluster.cluster_name === row.cluster_name

                  return (
                    <TableRow
                      key={`${row.cluster_name}-${idx}`}
                      hover
                      onClick={() => onRowSelect && onRowSelect(row)}
                      sx={{
                        cursor: "pointer",
                        backgroundColor: isSelected
                          ? "#dbeafe"
                          : "transparent",
                        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                        borderBottom: "1px solid #f1f5f9",
                        "&:hover": {
                          backgroundColor: isSelected ? "#dbeafe" : "#f8fafc"
                        }
                      }}
                    >
                      <TableCell sx={bodyCellSx}>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            color: isSelected ? "#1e40af" : "#1e293b"
                          }}
                        >
                          {row.cluster_name || "-"}
                        </Typography>
                      </TableCell>
                      <TableCell sx={bodyCellSx}>
                        {row.district || "-"}
                      </TableCell>
                      <TableCell sx={bodyCellSx}>
                        {row.block || "-"}
                      </TableCell>
                      <TableCell sx={bodyCellSx} align="right">
                        <Typography sx={{ fontWeight: 600, color: "#059669" }}>
                          {row.population?.toLocaleString?.() ??
                            row.population ??
                            "-"}
                        </Typography>
                      </TableCell>
                      <TableCell sx={bodyCellSx} align="right">
                        <Typography sx={{ fontWeight: 600, color: "#3b82f6" }}>
                          {row.households?.toLocaleString?.() ??
                            row.households ??
                            "-"}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box
            sx={{
              px: { xs: 2, sm: 3 },
              py: { xs: 4, md: 6 },
              textAlign: "center",
              color: "#94a3b8",
              fontSize: { xs: "0.85rem", md: "0.9rem" }
            }}
          >
            <Database size={40} style={{ opacity: 0.3, margin: "0 auto 1rem" }} />
            <Typography sx={{ fontSize: { xs: "0.9rem", md: "1rem" } }}>
              No survey records available yet.
            </Typography>
            <Typography variant="caption" sx={{ fontSize: { xs: "0.75rem", md: "0.85rem" } }}>
              Start ingesting data from the FSM backend to see records here.
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  )
}

const headCellSx = {
  backgroundColor: "#f8f9fb",
  color: "#475569",
  borderBottom: "2px solid #e2e8f0",
  fontSize: { xs: "0.65rem", sm: "0.75rem", md: "0.8rem" },
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: ".06em",
  padding: { xs: "10px 8px", sm: "12px 12px", md: "14px 16px" }
}

const bodyCellSx = {
  color: "#475569",
  borderBottom: "1px solid #f1f5f9",
  fontSize: { xs: "0.75rem", sm: "0.85rem", md: "0.9rem" },
  padding: { xs: "10px 8px", sm: "11px 12px", md: "12px 16px" }
}

