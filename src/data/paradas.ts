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
}

export const paradas: Parada[] = [
  {
    id: 1,
    origem: "Campo Grande",
    destino: "Campuã",
    distancia: 145,
    motivo: "Café",
    tempo_medio: "~02h05",
    saida: "05h00",
    chegada: "~07h05",
    icone: DirectionsCarIcon,
  },
  {
    id: 2,
    origem: "Camapuã",
    destino: "Chapadão do Sul",
    distancia: 190,
    motivo: "Abastecimento e banheiro",
    tempo_medio: "~02h15",
    saida: "07h30",
    chegada: "~09h45",
    icone: FreeBreakfastIcon,
  },
  {
    id: 3,
    origem: "Chapadão do Sul",
    destino: "Jataí",
    distancia: 198,
    motivo: "Abastecimento",
    tempo_medio: "~02h35",
    saida: "10h15",
    chegada: "~13h50*",
    icone: LocalGasStationIcon,
  },
  {
    id: 4,
    origem: "Jataí",
    destino: "Rio Verde",
    distancia: 93,
    motivo: "Almoço e descanso",
    tempo_medio: "~01h17",
    saida: "14h50*",
    chegada: "16h07*",
    icone: RestaurantIcon,
  },
  {
    id: 5,
    origem: "Rio Verde",
    destino: "Goiânia",
    distancia: 230,
    motivo: "Descanso",
    tempo_medio: "~02h58",
    saida: "16h30*",
    chegada: "~19h28*",
    icone: FreeBreakfastIcon,
  },
];
