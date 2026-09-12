import {
  Card,
  CardContent,
  CardMedia,
  Divider,
  Typography,
} from "@mui/material";

export default function Card1Custos() {
  return (
    <div className="flex items-center justify-around gap-2 w-full m-auto">
      <Card
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 0,
          width: "100%",
          borderRadius: 3,
          backgroundColor: "#0d3c76ff",
          background:
            "linear-gradient(5deg, rgba(255, 255, 255, 1) 40%, rgba(13, 60, 118, 1)  80%)",
        }}
      >
        <CardContent
          sx={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            gap: 1,
            padding: 0,
            width: "100%",
          }}
        >
          <CardContent>
            <CardMedia
              component="img"
              image="/iconcar.png"
              sx={{ width: "120px" }}
            />
          </CardContent>
          <CardContent>
            <Typography
              sx={{ color: "#fff", fontWeight: "500", fontSize: "24px" }}
            >
              T-Cross
            </Typography>
            <Typography
              sx={{ color: "#fff", fontWeight: "500", fontSize: "24px" }}
            >
              Sense 200 TSI
            </Typography>
          </CardContent>
        </CardContent>
        <CardContent
          sx={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            gap: 1,
            padding: 0,
            width: "100%",
            paddingBottom: "0 !important",
          }}
        >
          <CardContent>
            <Typography sx={{ color: "text.secondary", fontWeight: "500" }}>
              Consumo considerado
            </Typography>
            <Typography sx={{ fontWeight: "600", fontSize: "20px" }}>
              13 km/L
            </Typography>
          </CardContent>
          <Divider orientation="vertical" variant="middle" flexItem />
          <CardContent>
            <Typography sx={{ color: "text.secondary", fontWeight: "500" }}>
              Gasolina
            </Typography>
            <Typography sx={{ fontWeight: "600", fontSize: "20px" }}>
              R$ 6,29/L
            </Typography>
          </CardContent>
        </CardContent>
      </Card>
    </div>
  );
}
