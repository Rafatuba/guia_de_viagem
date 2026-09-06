import { paradas } from "../../data/paradas";
import SportsScoreIcon from "@mui/icons-material/SportsScore";

import ParadaCard from "../../components/ParadaCard";
import { Card, CardContent, Typography } from "@mui/material";

export default function Rota() {
  return (
    <div className="flex flex-col items-start justify-center gap-3 pt-16 pb-20">
      <h1 className="text-2xl font-bold">Rota detalhada</h1>
      <div className="flex flex-col items-center justify-center gap-2 w-full m-auto">
        {paradas.map((parada) => (
          <ParadaCard key={parada.id} parada={parada} />
        ))}
      </div>
      <Card
        variant="elevation"
        elevation={0}
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 3,
          backgroundColor: "#dde9fdff",
        }}
      >
        <SportsScoreIcon sx={{ fontSize: "60px", color: "#0d3c76ff" }} />
        <CardContent>
          <Typography sx={{ fontWeight: "600" }}>
            Distância total: 840 km
          </Typography>
          <Typography>Tempo estimado: ~11h30</Typography>
        </CardContent>
      </Card>
      <h4>* Horário de Brasília</h4>
    </div>
  );
}
