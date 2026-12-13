import { useEffect, useState } from "react";

const categories = [
  {
    title: "Documentos",
    icon: "📁",
    items: [
      "CNH",
      "Documento do veículo (CRLV)",
      "Documentos pessoais",
      "Cartões bancários",
      "Dinheiro em espécie",
      "Cartão do plano de saúde",
    ],
  },
  {
    title: "Eletrônicos",
    icon: "📱",
    items: [
      "Celular do pai",
      "Celular da mãe",
      "Carregadores de celular",
      "Cabos USB",
      "Carregador veicular",
      "Power bank",
      "Fones de ouvido",
      "Tablet",
      "Carregador do tablet",
      "Suporte para celular/GPS",
    ],
  },
  {
    title: "Higiene pessoal",
    icon: "🧴",
    items: [
      "Escovas de dentes",
      "Creme dental",
      "Fio dental",
      "Desodorantes",
      "Sabonete",
      "Shampoo e condicionador",
      "Pente ou escova de cabelo",
      "Protetor solar",
      "Hidratante",
      "Papel higiênico",
      "Lenços umedecidos",
      "Álcool em gel",
      "Toalhas",
    ],
  },
  {
    title: "Lanches e bebidas",
    icon: "🥪",
    items: [
      "Garrafas de água",
      "Sanduíches",
      "Frutas",
      "Biscoitos doces",
      "Biscoitos salgados",
      "Barras de cereal",
      "Castanhas ou amendoim",
      "Sucos",
      "Chicletes ou balas",
      "Guardanapos",
      "Bolsa térmica",
      "Gelo reutilizável",
      "Copos e talheres",
    ],
  },
  {
    title: "Roupas e malas",
    icon: "🧳",
    items: [
      "Roupas do pai",
      "Roupas da mãe",
      "Roupas da filha",
      "Roupas íntimas",
      "Meias",
      "Pijamas",
      "Calçados",
      "Chinelos",
      "Casacos",
      "Roupas extras para a filha",
      "Sacolas para roupas sujas",
    ],
  },
  {
    title: "Conforto na estrada",
    icon: "🚗",
    items: [
      "Travesseiros de pescoço",
      "Manta ou cobertor",
      "Óculos de sol",
      "Lenços de papel",
      "Papel toalha",
      "Sacos para lixo",
      "Sacos para enjoo",
      "Almofada para a filha",
    ],
  },
  {
    title: "Entretenimento da filha",
    icon: "🎮",
    items: [
      "Tablet ou celular",
      "Filmes e desenhos baixados",
      "Jogos offline",
      "Fones de ouvido",
      "Livros ou gibis",
      "Caderno de desenho",
      "Lápis de cor",
      "Brinquedo favorito",
    ],
  },
  {
    title: "Farmácia",
    icon: "💊",
    items: [
      "Medicamentos de uso habitual",
      "Termômetro",
      "Curativos",
      "Antisséptico",
      "Repelente",
      "Protetor solar",
      "Medicamento para enjoo, se indicado",
    ],
  },
  {
    title: "Carro e segurança",
    icon: "🛠️",
    items: [
      "Revisar óleo do motor",
      "Conferir água do radiador",
      "Conferir pneus",
      "Calibrar estepe",
      "Conferir freios",
      "Conferir faróis e lanternas",
      "Conferir macaco e chave de roda",
      "Conferir triângulo",
      "Conferir combustível",
      "Conferir tag de pedágio",
      "Conferir seguro do veículo",
      "Lanterna",
      "Kit de primeiros socorros",
    ],
  },
  {
    title: "Antes de sair de casa",
    icon: "🏠",
    items: [
      "Carregar todos os celulares",
      "Conferir documentos",
      "Conferir malas",
      "Abastecer o carro",
      "Conferir rota no GPS",
      "Baixar mapas offline",
      "Conferir previsão do tempo",
      "Desligar aparelhos elétricos",
      "Conferir portas e janelas",
      "Fechar registro de gás, se aplicável",
      "Avisar familiares sobre a viagem",
    ],
  },
];

const STORAGE_KEY = "checklist-viagem-goiania";

export default function ChecklistComponent() {
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const totalItems = categories.reduce(
    (total, category) => total + category.items.length,
    0,
  );

  const completedItems = checked.length;
  const progress = Math.round((completedItems / totalItems) * 100);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      console.warn("Não foi possível salvar o checklist.");
    }
  }, [checked]);

  function toggleItem(id: string) {
    setChecked((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  }

  function clearChecklist() {
    if (checked.length === 0) return;

    if (window.confirm("Deseja desmarcar todos os itens?")) {
      setChecked([]);
    }
  }

  return (
    <main className="w-full max-w-3xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      {/* Cabeçalho */}
      <header className="space-y-2">
        <p className="text-sm font-semibold text-blue-600">
          ORGANIZAÇÃO DA VIAGEM
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Checklist de viagem
        </h1>

        <p className="text-sm sm:text-base text-gray-500">
          Campo Grande - MS → Goiânia - GO
        </p>

        <p className="text-sm text-gray-500">Viagem em família · 3 pessoas</p>
      </header>

      {/* Progresso */}
      <section className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500">Progresso da organização</p>

            <p className="text-2xl font-bold text-gray-900">{progress}%</p>
          </div>

          <div className="text-right">
            <p className="text-lg font-semibold text-gray-900">
              {completedItems}/{totalItems}
            </p>
            <p className="text-xs text-gray-500">itens concluídos</p>
          </div>
        </div>

        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            {progress === 100
              ? "Tudo pronto para a viagem! 🎉"
              : "Marque os itens conforme for organizando."}
          </p>

          <button
            type="button"
            onClick={clearChecklist}
            className="text-xs font-semibold text-red-600 hover:text-red-700"
          >
            Limpar tudo
          </button>
        </div>
      </section>

      {/* Categorias */}
      <div className="space-y-4">
        {categories.map((category, index) => {
          const categoryChecked = category.items.filter((item) =>
            checked.includes(`${index}-${item}`),
          ).length;

          return (
            <section
              key={category.title}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
            >
              {/* Título da categoria */}
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>

                  <h2 className="font-semibold text-gray-900 text-base sm:text-lg">
                    {category.title}
                  </h2>
                </div>

                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {categoryChecked}/{category.items.length}
                </span>
              </div>

              {/* Lista de itens */}
              <div className="p-4 sm:p-5 space-y-3">
                {category.items.map((item) => {
                  const id = `${index}-${item}`;
                  const isChecked = checked.includes(id);

                  return (
                    <label
                      key={id}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(id)}
                        className="w-5 h-5 shrink-0 accent-blue-600 cursor-pointer"
                      />

                      <span
                        className={`text-sm sm:text-base transition-colors ${
                          isChecked
                            ? "text-gray-400 line-through"
                            : "text-gray-700"
                        }`}
                      >
                        {item}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Rodapé */}
      <footer className="text-center py-4">
        <p className="text-sm font-medium text-gray-700">Boa viagem! 🚗</p>

        <p className="text-xs text-gray-400 mt-1">
          Checklist salvo automaticamente neste dispositivo.
        </p>
      </footer>
    </main>
  );
}
