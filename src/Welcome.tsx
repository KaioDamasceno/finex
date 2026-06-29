import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Users,
  Bot,
  BookOpen,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  PieChart,
  DollarSign,
  Briefcase,
  CheckCircle,
  Percent,
} from "lucide-react";

export default function Welcome({ onGetStarted, onLogin }) {
  // Estado para simular uma pequena oscilação de mercado em tempo real na tela inicial
  const [tickerIbov, setTickerIbov] = useState(128450);
  const [selectedObjective, setSelectedObjective] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIbov((prev) => prev + Math.floor(Math.random() * 60) - 30);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const objetivos = [
    {
      id: "save",
      icon: <DollarSign size={16} />,
      title: "Montar Reserva",
      desc: "Aprender a poupar o primeiro salário.",
    },
    {
      id: "invest",
      icon: <TrendingUp size={16} />,
      title: "Bolsa de Valores",
      desc: "Entender sobre Ações e Fundos Imobiliários.",
    },
    {
      id: "plan",
      icon: <PieChart size={16} />,
      title: "Organizar Gastos",
      desc: "Dominar o método dos 50/30/20.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white w-full max-w-md rounded-[32px] shadow-2xl border border-gray-100 flex flex-col justify-between min-h-[640px] relative overflow-hidden text-left">
        {/* TOP BAR: Ticker de Mercado Real-time simulado para gerar seriedade */}
        <div className="bg-slate-900 px-4 py-2 flex justify-between items-center text-[11px] text-slate-400 font-bold border-b border-slate-800">
          <div className="flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>MERCADO AO VIVO</span>
          </div>
          <div className="space-x-3 flex">
            <span>
              IBOV:{" "}
              <span className="text-emerald-400 font-mono">
                {tickerIbov.toLocaleString("pt-BR")} pts
              </span>
            </span>
            <span className="text-emerald-400 flex items-center">
              <Percent size={10} /> 0.42%
            </span>
          </div>
        </div>

        {/* CONTEÚDO PRINCIPAL */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
          {/* LOGO E APRESENTAÇÃO */}
          <div className="text-center pt-2">
            <div className="flex justify-center items-center space-x-2 font-bold text-4xl tracking-tight mb-2">
              <span className="text-azulFinex">Fi</span>
              <span className="text-verdeFinex">nex</span>
            </div>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
              Rede Social de Inteligência Financeira
            </p>
          </div>

          {/* HERO PRINCIPAL */}
          <div className="bg-gradient-to-tr from-blue-50 to-indigo-50/30 p-5 rounded-2xl border border-blue-100/50 space-y-2">
            <h2 className="text-lg font-black text-slate-900 leading-snug">
              Conectando pessoas prósperas. Simplificando investimentos.
            </h2>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              O ecossistema digital criado para guiar investidores de ponta a
              ponta: do aprendizado básico às ferramentas analíticas
              automatizadas.
            </p>
          </div>

          {/* SEÇÃO INTERATIVA: QUAL SEU OBJETIVO HOJE? */}
          <div className="space-y-2.5">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">
              Qual é o seu foco financeiro hoje?
            </span>
            <div className="space-y-2">
              {objetivos.map((obj) => (
                <button
                  key={obj.id}
                  onClick={() => setSelectedObjective(obj.id)}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                    selectedObjective === obj.id
                      ? "bg-blue-50/80 border-azulFinex shadow-sm"
                      : "bg-gray-50 border-gray-200/60 hover:bg-gray-100/80"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`p-2 rounded-lg ${selectedObjective === obj.id ? "bg-azulFinex text-white" : "bg-white text-gray-500 border border-gray-100"}`}
                    >
                      {obj.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">
                        {obj.title}
                      </h4>
                      <p className="text-[10px] text-gray-400 font-medium">
                        {obj.desc}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    size={14}
                    className={
                      selectedObjective === obj.id
                        ? "text-azulFinex"
                        : "text-gray-300"
                    }
                  />
                </button>
              ))}
            </div>
          </div>

          {/* TRÊS PILARES PRODUTO */}
          <div className="grid grid-cols-3 gap-2 text-center pt-2">
            <div className="space-y-1">
              <span className="text-blue-500 bg-blue-50 p-2 rounded-xl w-fit mx-auto block border border-blue-100/30">
                <Users size={16} />
              </span>
              <span className="text-[9px] font-bold text-slate-700 block">
                Fórum em Nuvem
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-indigo-500 bg-indigo-50 p-2 rounded-xl w-fit mx-auto block border border-indigo-100/30">
                <Bot size={16} />
              </span>
              <span className="text-[9px] font-bold text-slate-700 block">
                Hub de IA
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-emerald-500 bg-emerald-50 p-2 rounded-xl w-fit mx-auto block border border-emerald-100/30">
                <BookOpen size={16} />
              </span>
              <span className="text-[9px] font-bold text-slate-700 block">
                Trilhas de XP
              </span>
            </div>
          </div>

          {/* BOTÕES DE ENTRADA */}
          <div className="space-y-3 pt-2">
            <button
              onClick={onGetStarted}
              className="w-full bg-verdeFinex text-slate-900 font-black py-4 rounded-xl shadow-lg hover:opacity-95 transition transform active:scale-95 flex items-center justify-center space-x-2 text-sm"
            >
              <span>Entrar Gratuitamente</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={onLogin}
              className="w-full text-xs font-bold text-gray-400 hover:text-azulFinex text-center transition"
            >
              Já possui uma credencial?{" "}
              <span className="text-azulFinex font-black underline">
                Acessar Conta
              </span>
            </button>
          </div>
        </div>

        {/* BASEBOARD */}
        <div className="bg-slate-50 border-t border-gray-100 p-3 text-center flex items-center justify-center space-x-1.5 text-[10px] font-bold text-gray-400">
          <ShieldCheck size={13} className="text-emerald-500" />
          <span>Infraestrutura Homologada via Firebase Cloud Sandbox</span>
        </div>
      </div>
    </div>
  );
}
