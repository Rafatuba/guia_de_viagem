import { Button, Card, CardContent, Typography } from "@mui/material";
import NearMeIcon from "@mui/icons-material/NearMe";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";

import { NavLink } from "react-router-dom";

import type { Parada } from "../../data/paradas";
import { LocationOn } from "@mui/icons-material";

interface ParadaCardProps {
  parada: Parada;
}

export default function ParadaCard({ parada }: ParadaCardProps) {
  const Icone = parada.icone;

  return (
    <Card
      variant="outlined"
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        borderRadius: 3,
        backgroundColor: "#f8fafc",
      }}
    >
      {/* Titulo */}
      <CardContent
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          paddingBottom: "0 !important",
        }}
      >
        <Icone sx={{ fontSize: "30px" }} color="primary" />
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "18px",
          }}
        >
          {parada.origem} <ArrowRightAltIcon /> {parada.destino}
        </Typography>
      </CardContent>

      {/* Distancia - Tempo */}
      <CardContent
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          gap: 8,
          paddingBottom: "0 !important",
          color: "text.secondary",
        }}
      >
        <Typography sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <NearMeIcon />
          {parada.distancia} km
        </Typography>
        <Typography sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <AccessTimeIcon />
          {parada.tempo_medio}
        </Typography>
      </CardContent>

      {/* Saida - Chegada */}
      <CardContent
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          gap: 7,
          paddingBottom: "0 !important",
          color: "text.secondary",
        }}
      >
        <Typography>
          <strong>Saída:</strong> {parada.saida}
        </Typography>
        <Typography>
          <strong>Chegada:</strong> {parada.chegada}
        </Typography>
      </CardContent>

      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingBottom: "0 !important",
        }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "18px",
            marginLeft: "8px",
          }}
        >
          {parada.localParada}
        </Typography>
        <Button
          component={NavLink}
          to={parada.rotaUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<LocationOn />}
        >
          Abrir no Google Maps
        </Button>
      </CardContent>
    </Card>
  );
}
