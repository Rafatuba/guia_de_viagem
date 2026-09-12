import * as React from "react";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Card, CardContent, Divider } from "@mui/material";
import LocalGasStationIcon from "@mui/icons-material/LocalGasStation";

interface TabPanelProps {
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      tabIndex={0}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

export default function CardCalculoCustos() {
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <div className="flex items-center justify-around gap-2 w-full m-auto">
      <Card
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          borderRadius: 3,
        }}
      >
        <Box sx={{ bgcolor: "background.paper", width: "100%" }}>
          <AppBar position="static">
            <Tabs
              value={value}
              onChange={handleChange}
              indicatorColor="secondary"
              textColor="inherit"
              variant="fullWidth"
              aria-label="full width"
            >
              <Tab label="Ida e Volta" {...a11yProps(0)} />
              <Tab label="Somente Ida" {...a11yProps(1)} />
            </Tabs>
          </AppBar>
          <TabPanel value={value} index={0} dir={theme.direction}>
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                padding: 0,
                width: "100%",
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1,
                  padding: 0,
                  width: "100%",
                }}
              >
                <Typography sx={{ color: "text.secondary", fontWeight: "500" }}>
                  Distância total
                </Typography>
                <Typography sx={{ fontWeight: "600" }}>1.680 km</Typography>
              </CardContent>
              <Divider />
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1,
                  padding: 0,
                  width: "100%",
                }}
              >
                <Typography sx={{ color: "text.secondary", fontWeight: "500" }}>
                  Combustível estimado
                </Typography>
                <Typography sx={{ fontWeight: "600" }}>129,2 L</Typography>
              </CardContent>
            </CardContent>
            <Card
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                borderRadius: 3,
                backgroundColor: "primary.main",
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "center",
                  gap: 0,
                  padding: 0,
                  width: "100%",
                  paddingBottom: "0 !important",
                }}
              >
                <CardContent sx={{ paddingBottom: "16px !important" }}>
                  <LocalGasStationIcon
                    sx={{ color: "#f6f6f6", fontSize: "50px" }}
                  />
                </CardContent>
                <CardContent sx={{ paddingBottom: "16px !important" }}>
                  <Typography sx={{ color: "#f6f6f6" }}>
                    Custo estimado
                  </Typography>
                  <Typography
                    sx={{
                      color: "#f6f6f6",
                      fontSize: "28px",
                      fontWeight: "600",
                    }}
                  >
                    R$ 813,85
                  </Typography>
                </CardContent>
              </CardContent>
            </Card>
          </TabPanel>
          <TabPanel value={value} index={1} dir={theme.direction}>
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                padding: 0,
                width: "100%",
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1,
                  padding: 0,
                  width: "100%",
                }}
              >
                <Typography sx={{ color: "text.secondary", fontWeight: "500" }}>
                  Distância Ida
                </Typography>
                <Typography sx={{ fontWeight: "600" }}>840 km</Typography>
              </CardContent>
              <Divider />
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1,
                  padding: 0,
                  width: "100%",
                }}
              >
                <Typography sx={{ color: "text.secondary", fontWeight: "500" }}>
                  Combustível estimado
                </Typography>
                <Typography sx={{ fontWeight: "600" }}>64,6 L</Typography>
              </CardContent>
            </CardContent>
            <Card
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                borderRadius: 3,
                backgroundColor: "primary.main",
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  alignItems: "center",
                  gap: 0,
                  padding: 0,
                  width: "100%",
                  paddingBottom: "0 !important",
                }}
              >
                <CardContent sx={{ paddingBottom: "16px !important" }}>
                  <LocalGasStationIcon
                    sx={{ color: "#f6f6f6", fontSize: "50px" }}
                  />
                </CardContent>
                <CardContent sx={{ paddingBottom: "16px !important" }}>
                  <Typography sx={{ color: "#f6f6f6" }}>
                    Custo estimado
                  </Typography>
                  <Typography
                    sx={{
                      color: "#f6f6f6",
                      fontSize: "28px",
                      fontWeight: "600",
                    }}
                  >
                    R$ 406,93
                  </Typography>
                </CardContent>
              </CardContent>
            </Card>
          </TabPanel>
        </Box>
      </Card>
    </div>
  );
}
