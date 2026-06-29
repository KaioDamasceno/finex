import React, { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  PieChart,
  ShieldCheck,
  HelpCircle,
  Coins,
  Smile,
  Target,
} from "lucide-react";

export default function Aprendizado({ onUnlockAdvanced, isAdvancedUnlocked }) {
  const [currentLesson, setCurrentLesson] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const trilhaAulas = [
    {
      id: 1,
      title: "Aula 1: A Regra dos 50/30/20",
      desc: "O ponto de partida para organizar seu salário.",
      status: "disponivel",
      duration: "3 min",
    },
    {
      id: 2,
      title: "Aula 2: Montando a Reserva de Emergência",
      desc: "Como criar seu colchão de segurança financeira.",
      status: "bloqueado",
      duration: "5 min",
    },
    {
      id: 3,
      title: "Aula 3: Renda Fixa sem Segredos",
      desc: "Diga adeus à poupança e conheça o Tesouro Direto.",
      status: "bloqueado",
      duration: "7 min",
    },
  ];

  const handleQuizAnswer = (option) => {
    if (quizSubmitted) return;
    setSelectedAnswer(option);
  };

  const handleQuizSubmit = () => {
    if (selectedAnswer !== null) {
      setQuizSubmitted(true);
      if (selectedAnswer === "B") {
        onUnlockAdvanced(); // Ativa a liberação do feed avançado e ganho de XP real
      }
    }
  };

  if (currentLesson === 1) {
    return (
      <div className="space-y-6 animate-fadeIn text-left">
        <button
          onClick={() => {
            setCurrentLesson(null);
            setQuizSubmitted(false);
            setSelectedAnswer(null);
          }}
          className="text-xs font-bold text-azulFinex flex items-center space-x-1 hover:underline"
        >
          <span>← Voltar para a Trilha</span>
        </button>

        <div className="space-y-1">
          <div className="bg-blue-50 text-azulFinex text-[10px] font-extrabold px-2.5 py-1 rounded-full w-fit uppercase">
            Módulo 1 • Iniciante
          </div>
          <h2 className="text-xl font-extrabold text-gray-900">
            A Regra dos 50/30/20
          </h2>
          <p className="text-xs text-gray-400 font-medium">
            Aprenda a dividir seu dinheiro de forma inteligente sem passar
            sufoco.
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1">
            <PieChart size={14} />
            <span>Divisão Perfeita do seu Salário</span>
          </h4>

          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-700 flex items-center space-x-1">
                  <ShieldCheck size={14} className="text-blue-500" />
                  <span>50% - Necessidades Básicas</span>
                </span>
                <span className="text-blue-600">Metade</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-full rounded-full"
                  style={{ width: "50%" }}
                ></div>
              </div>
              <span className="text-[11px] text-gray-400 block font-medium">
                Aluguel, contas de luz/água, mercado, saúde e transporte.
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold pt-1">
                <span className="text-slate-700 flex items-center space-x-1">
                  <Smile size={14} className="text-amber-500" />
                  <span>30% - Desejos Pessoais</span>
                </span>
                <span className="text-amber-600">Estilo de Vida</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full"
                  style={{ width: "30%" }}
                ></div>
              </div>
              <span className="text-[11px] text-gray-400 block font-medium">
                Lazer, saídas no fim de semana, compras, assinaturas e hobbies.
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold pt-1">
                <span className="text-slate-700 flex items-center space-x-1">
                  <Target size={14} className="text-verdeFinex" />
                  <span>20% - Investimentos e Futuro</span>
                </span>
                <span className="text-emerald-600">Seu Futuro</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-verdeFinex h-full rounded-full"
                  style={{ width: "20%" }}
                ></div>
              </div>
              <span className="text-[11px] text-gray-400 block font-medium">
                Construção da reserva de emergência, pagamento de dívidas e
                aportes.
              </span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-md space-y-2">
          <span className="text-[10px] font-bold text-verdeFinex uppercase tracking-wider block">
            Exemplo Prático
          </span>
          <p className="text-xs text-slate-300 font-medium leading-relaxed">
            Se você ganha **R$ 2.000,00** limpos por mês, aplicando a regra você
            deve separar:
          </p>
          <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-800">
            <div className="bg-slate-800 p-2 rounded-xl border border-slate-700/50">
              <span className="text-[10px] text-slate-400 block font-bold">
                Essencial
              </span>
              <span className="text-xs font-extrabold text-blue-400">
                R$ 1.000
              </span>
            </div>
            <div className="bg-slate-800 p-2 rounded-xl border border-slate-700/50">
              <span className="text-[10px] text-slate-400 block font-bold">
                Lazer
              </span>
              <span className="text-xs font-extrabold text-amber-400">
                R$ 600
              </span>
            </div>
            <div className="bg-slate-800 p-2 rounded-xl border border-slate-700/50">
              <span className="text-[10px] text-slate-400 block font-bold">
                Investir
              </span>
              <span className="text-xs font-extrabold text-verdeFinex">
                R$ 400
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center space-x-2 text-gray-900 font-bold text-sm">
            <HelpCircle size={16} className="text-azulFinex" />
            <span>Quiz de Fixação Rápida</span>
          </div>
          <p className="text-xs font-medium text-gray-600">
            Se você deseja começar a investir para o seu futuro hoje, qual
            porcentagem do seu salário deve poupar segundo o método aprendido?
          </p>

          <div className="space-y-2">
            {[
              {
                id: "A",
                text: "50%, pois o futuro é a maior prioridade.",
                correct: false,
              },
              {
                id: "B",
                text: "20%, destinando para investimentos ou quitação de dívidas.",
                correct: true,
              },
              {
                id: "C",
                text: "30%, focando no estilo de vida atual.",
                correct: false,
              },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => handleQuizAnswer(option.id)}
                disabled={quizSubmitted || isAdvancedUnlocked}
                className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition flex items-center justify-between ${
                  selectedAnswer === option.id ||
                  (isAdvancedUnlocked && option.id === "B")
                    ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                    : "bg-gray-50 border-gray-200/60 text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span>
                  {option.id}) {option.text}
                </span>
                {isAdvancedUnlocked && option.id === "B" && (
                  <CheckCircle2 size={14} className="text-emerald-600" />
                )}
              </button>
            ))}
          </div>

          {!quizSubmitted && !isAdvancedUnlocked ? (
            <button
              onClick={handleQuizSubmit}
              disabled={selectedAnswer === null}
              className="w-full bg-azulFinex text-white font-bold py-2.5 rounded-xl text-xs shadow transition hover:opacity-90 disabled:opacity-50"
            >
              Confirmar Resposta
            </button>
          ) : (
            <div className="text-center p-2.5 rounded-xl bg-slate-50 border border-gray-100 text-xs font-bold text-gray-600">
              {isAdvancedUnlocked || selectedAnswer === "B"
                ? "🎉 Resposta correta! Aba #Avançado e +50 XP liberados no seu Perfil."
                : "❌ Ops! A resposta correta era a B (20%). Recarregue a aba para tentar novamente."}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-left">
      <div className="space-y-1">
        <h2 className="text-xl font-extrabold text-gray-900 tracking-tight flex items-center space-x-2">
          <BookOpen size={20} className="text-azulFinex" />
          <span>Sua Trilha de Conhecimento</span>
        </h2>
        <p className="text-xs text-gray-400 font-medium">
          Aprenda finanças básicas e mude seu nível na plataforma.
        </p>
      </div>

      <div className="space-y-3">
        {trilhaAulas.map((aula) => (
          <div
            key={aula.id}
            onClick={() =>
              aula.status === "disponivel" && setCurrentLesson(aula.id)
            }
            className={`p-4 rounded-2xl border transition-all ${
              aula.status === "disponivel"
                ? "bg-white border-gray-100 shadow-sm cursor-pointer hover:border-blue-200 hover:shadow"
                : "bg-gray-100/70 border-gray-200/40 opacity-60 cursor-not-allowed"
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="space-y-1 max-w-[85%]">
                <div className="flex items-center space-x-2">
                  <h4 className="font-bold text-sm text-gray-900">
                    {aula.title}
                  </h4>
                  {aula.status === "disponivel" ? (
                    <span className="text-[9px] bg-emerald-50 text-emerald-600 border border-emerald-100 font-extrabold px-1.5 py-0.5 rounded">
                      {isAdvancedUnlocked ? "Concluída ✨" : "Pendente"}
                    </span>
                  ) : (
                    <span className="text-[9px] bg-gray-200 text-gray-500 font-extrabold px-1.5 py-0.5 rounded">
                      Bloqueada
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 font-medium leading-relaxed">
                  {aula.desc}
                </p>
                <span className="text-[10px] text-slate-400 font-bold block pt-1">
                  ⏱ Tempo de leitura: {aula.duration}
                </span>
              </div>

              {aula.status === "disponivel" && (
                <div className="bg-slate-50 p-2 rounded-xl text-azulFinex border border-gray-100 mt-1">
                  <ChevronRight size={16} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100/50 flex items-start space-x-3 text-xs text-slate-600 font-medium leading-relaxed">
        <span className="mt-0.5 text-azulFinex">
          <Coins size={16} />
        </span>
        <p>
          A conclusão do primeiro módulo altera a sua categoria de conta para
          **Investidor Avançado**, permitindo a leitura e escrita no chat
          avançado da comunidade.
        </p>
      </div>
    </div>
  );
}
