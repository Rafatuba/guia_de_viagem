import Card1Custos from "../../components/Card1Custos";
import CardCalculoCustos from "../../components/CardCalculoCustos";

export default function Custos() {
  return (
    <div className="flex flex-col items-start justify-center gap-3 pt-16 pb-20">
      <h1 className="text-2xl font-bold"> Combustível e Custos</h1>
      <Card1Custos />
      <h1 className="text-2xl font-bold"> Cálculo</h1>
      <CardCalculoCustos />
    </div>
  );
}
