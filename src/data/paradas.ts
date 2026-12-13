import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import FreeBreakfastIcon from "@mui/icons-material/FreeBreakfast";
import LocalGasStationIcon from "@mui/icons-material/LocalGasStation";
import RestaurantIcon from "@mui/icons-material/Restaurant";

import type { SvgIconComponent } from "@mui/icons-material";

export interface Parada {
  id: number;
  origem: string;
  destino: string;
  distancia: number;
  motivo: string;
  tempo_medio: string;
  saida: string;
  chegada: string;
  icone: SvgIconComponent;
  localParada?: string;
  rotaUrl?: string;
}

export const paradas: Parada[] = [
  {
    id: 1,
    origem: "Campo Grande",
    destino: "Campuã",
    distancia: 144,
    motivo: "Café",
    tempo_medio: "~02h05",
    saida: "04h30",
    chegada: "~06h35",
    icone: DirectionsCarIcon,
    localParada: "Posto Tapajós",
    rotaUrl: "https://maps.app.goo.gl/HHEYibqTVz8FXFw29",
  },
  {
    id: 2,
    origem: "Camapuã",
    destino: "Chapadão do Sul",
    distancia: 191,
    motivo: "Abastecimento e banheiro",
    tempo_medio: "~02h15",
    saida: "06h50",
    chegada: "~09h05",
    icone: FreeBreakfastIcon,
    localParada: "Posto Avenida Shell",
    rotaUrl: "https://maps.app.goo.gl/Goe3vEQwj5oF9xRY6",
  },
  {
    id: 3,
    origem: "Chapadão do Sul",
    destino: "Jataí",
    distancia: 196,
    motivo: "Abastecimento",
    tempo_medio: "~02h35",
    saida: "09h25",
    chegada: "~13h00*",
    icone: LocalGasStationIcon,
    localParada: "Mais Sabor Restaurante",
    rotaUrl: "https://maps.app.goo.gl/MiQ1AiXaSz2xfybQA",
  },
  {
    id: 4,
    origem: "Jataí",
    destino: "Rio Verde",
    distancia: 98,
    motivo: "Almoço e descanso",
    tempo_medio: "~01h05",
    saida: "13h50*",
    chegada: "14h50*",
    icone: RestaurantIcon,
    localParada: "Posto Decio",
    rotaUrl: "https://maps.app.goo.gl/SHSs3QGPSrvK8zMX7",
  },
  {
    id: 5,
    origem: "Rio Verde",
    destino: "Ap. de Goiânia",
    distancia: 228,
    motivo: "Descanso",
    tempo_medio: "~02h25",
    saida: "15h10*",
    chegada: "~17h35*",
    icone: FreeBreakfastIcon,
    localParada: "Casa do papai",
    rotaUrl: "https://maps.app.goo.gl/jdDnNXzccAbJ8jqD6",
  },
];
