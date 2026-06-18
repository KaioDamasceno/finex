import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  increment,
} from "firebase/firestore";

// Importamos os ícones modernos e minimalistas
import {
  Users,
  Bot,
  User,
  Heart,
  MessageSquare,
  Sprout,
  TrendingUp,
  Flame,
  Award,
  Coins,
  BarChart3,
  LogOut,
  Send,
  Sparkles,
} from "lucide-react";

const AI_INSIGHTS = [
  "📊 [BOLETIM FINEX] O Índice Bovespa apresenta viés de alta nesta semana puxado pelas commodities. Dica da IA: Excelente momento para revisar sua alocação em Renda Fixa atrelada ao IPCA para proteger seu poder de compra contra flutuações inflacionárias.",
  "💡 [INSIGHT DA IA] Educação Financeira não é sobre o quanto você ganha, mas sobre o quanto você poupa. Usuários que utilizam a estratégia dos 50/30/20 (Essencial/Desejos/Investimentos) apresentam 40% mais chances de atingir a liberdade financeira em 5 anos.",
  "🚀 [ALERTA DE MERCADO] O mercado de Fundos Imobiliários (FIIs) de tijolo está aquecido devido à estabilização das taxas de juros. Diversificar entre galpões logísticos e lajes corporativas pode mitigar riscos de vacância neste trimestre.",
];

export default function App() {
  const [user, setUser] = useState(localStorage.getItem("finex_user") || "");
  const [usernameInput, setUsernameInput] = useState("");
  const [currentTab, setCurrentTab] = useState("feed");
  const [feedFilter, setFeedFilter] = useState("iniciante");

  const [posts, setPosts] = useState([]);
  const [newPostText, setNewPostText] = useState("");
  const [likedPosts, setLikedPosts] = useState(
    JSON.parse(localStorage.getItem("finex_liked_posts")) || [],
  );

  const [aiText, setAiText] = useState(
    "Clique no botão abaixo para gerar uma análise exclusiva do mercado financeiro baseada em inteligência artificial.",
  );
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const postsArray = [];
      querySnapshot.forEach((doc) => {
        postsArray.push({ id: doc.id, ...doc.data() });
      });
      setPosts(postsArray);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem("finex_liked_posts", JSON.stringify(likedPosts));
  }, [likedPosts]);

  const loginUser = (e) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;
    localStorage.setItem("finex_user", usernameInput.trim());
    setUser(usernameInput.trim());
  };

  const logoutUser = () => {
    localStorage.removeItem("finex_user");
    setUser("");
    setCurrentTab("feed");
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    try {
      await addDoc(collection(db, "posts"), {
        author: user,
        role: feedFilter === "iniciante" ? "Iniciante" : "Investidor Avançado",
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${user}`,
        content: newPostText,
        category: feedFilter,
        likes: 0,
        createdAt: serverTimestamp(),
      });
      setNewPostText("");
    } catch (error) {
      console.error(error);
    }
  };

  const handleLike = async (id) => {
    const isAlreadyLiked = likedPosts.includes(id);
    const postRef = doc(db, "posts", id);

    try {
      if (isAlreadyLiked) {
        await updateDoc(postRef, { likes: increment(-1) });
        setLikedPosts(likedPosts.filter((postId) => postId !== id));
      } else {
        await updateDoc(postRef, { likes: increment(1) });
        setLikedPosts([...likedPosts, id]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const generateAiInsight = () => {
    setIsAiLoading(true);
    setAiText("");
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * AI_INSIGHTS.length);
      setAiText(AI_INSIGHTS[randomIndex]);
      setIsAiLoading(false);
    }, 1500);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 border border-gray-100 text-center">
          <div className="flex justify-center mb-2">
            <div className="flex items-center space-x-1 font-bold text-4xl tracking-tight">
              <span className="text-azulFinex">Fi</span>
              <span className="text-verdeFinex">nex</span>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-8 font-medium">
            A rede social de educação financeira e investimentos.
          </p>

          <form onSubmit={loginUser} className="space-y-5">
            <div className="text-left">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                Nome de usuário
              </label>
              <input
                type="text"
                placeholder="Ex: João"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                maxLength={20}
                className="w-full px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-azulFinex focus:bg-white transition text-gray-800 font-medium"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-verdeFinex text-slate-900 font-extrabold py-4 px-6 rounded-xl w-full shadow-lg hover:opacity-90 transition transform active:scale-95"
            >
              Criar Conta / Entrar
            </button>
          </form>
          <div className="mt-8 text-[11px] text-gray-400 font-medium bg-gray-50 py-2 rounded-lg">
            Protótipo de Alta Fidelidade • Banco de Dados Ativo
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex justify-center">
      <div className="bg-slate-50 w-full max-w-md min-h-screen flex flex-col relative shadow-2xl text-slate-800">
        {/* HEADER TOP BAR */}
        <header className="bg-white px-4 py-3 shadow-sm border-b border-gray-100 flex justify-between items-center sticky top-0 z-50">
          <div className="font-bold text-2xl flex items-center">
            <span className="text-azulFinex">Fi</span>
            <span className="text-verdeFinex">nex</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="bg-blue-50 text-azulFinex text-xs px-3 py-1 rounded-full font-bold">
              @{user}
            </span>
          </div>
        </header>

        {/* CONTEÚDO DAS TELAS NAVEGÁVEIS */}
        <main className="flex-1 overflow-y-auto pb-24 p-4">
          {/* TELA 1: FEED COMUNIDADE */}
          {currentTab === "feed" && (
            <div className="space-y-4">
              {/* Abas de Filtragem minimalistas */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-gray-200/60 rounded-xl">
                <button
                  onClick={() => setFeedFilter("iniciante")}
                  className={`py-2 text-sm font-bold rounded-lg transition flex items-center justify-center space-x-2 ${feedFilter === "iniciante" ? "bg-white text-azulFinex shadow-sm" : "text-gray-500"}`}
                >
                  <Sprout size={16} />
                  <span>#Iniciantes</span>
                </button>
                <button
                  onClick={() => setFeedFilter("avancado")}
                  className={`py-2 text-sm font-bold rounded-lg transition flex items-center justify-center space-x-2 ${feedFilter === "avancado" ? "bg-white text-verdeFinex shadow-sm" : "text-gray-500"}`}
                >
                  <TrendingUp size={16} />
                  <span>#Avançado</span>
                </button>
              </div>

              {/* Caixa de Publicação */}
              <form
                onSubmit={handleCreatePost}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3"
              >
                <textarea
                  placeholder={
                    feedFilter === "iniciante"
                      ? "Tem alguma dúvida sobre poupança ou investimentos básicos?"
                      : "Compartilhe sua análise técnica ou insights sobre a bolsa..."
                  }
                  value={newPostText}
                  onChange={(e) => setNewPostText(e.target.value)}
                  rows="3"
                  className="w-full text-sm bg-gray-50 p-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-azulFinex border border-gray-200/60 resize-none text-gray-700 font-medium"
                  required
                ></textarea>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-azulFinex text-white text-xs font-bold px-4 py-2.5 rounded-lg hover:opacity-90 transition shadow-sm flex items-center space-x-1.5"
                  >
                    <Send size={12} />
                    <span>Publicar</span>
                  </button>
                </div>
              </form>

              {/* Lista Dinâmica de Posts */}
              <div className="space-y-4">
                {posts
                  .filter((p) => p.category === feedFilter)
                  .map((post) => (
                    <div
                      key={post.id}
                      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3 transition-all"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={post.avatar}
                          alt="Avatar"
                          className="w-10 h-10 rounded-full bg-slate-100 border border-gray-100"
                        />
                        <div>
                          <h4 className="font-bold text-sm text-gray-900">
                            @{post.author}
                          </h4>
                          <span className="text-[10px] bg-slate-100 text-gray-500 font-bold px-2 py-0.5 rounded">
                            {post.role}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed font-medium">
                        {post.content}
                      </p>

                      {/* Botões de Ação Minimalistas */}
                      <div className="flex items-center pt-2 border-t border-gray-50 text-gray-500 text-xs">
                        <button
                          onClick={() => handleLike(post.id)}
                          className={`flex items-center space-x-1.5 font-bold transition ${likedPosts.includes(post.id) ? "text-red-500 scale-105" : "hover:text-gray-800"}`}
                        >
                          <Heart
                            size={15}
                            fill={
                              likedPosts.includes(post.id)
                                ? "currentColor"
                                : "none"
                            }
                          />
                          <span>{post.likes || 0} Curtidas</span>
                        </button>
                      </div>
                    </div>
                  ))}

                {posts.filter((p) => p.category === feedFilter).length ===
                  0 && (
                  <div className="text-center py-8 text-gray-400 text-sm font-medium">
                    Nenhuma publicação por aqui ainda. Seja o primeiro! 🚀
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TELA 2: CENTRAL DE IA */}
          {currentTab === "ai" && (
            <div className="space-y-4 text-center py-4">
              <div className="bg-gradient-to-tr from-slate-900 to-slate-800 text-white rounded-3xl p-6 shadow-xl space-y-4 relative overflow-hidden border border-slate-700/50">
                <div className="absolute right-[-20px] top-[-20px] text-slate-700/20 pointer-events-none">
                  <Bot size={180} />
                </div>
                <div className="bg-azulFinex/10 text-azulFinex border border-azulFinex/20 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center space-x-1">
                  <Sparkles size={12} />
                  <span>Finex Intelligence Hub</span>
                </div>
                <h3 className="text-xl font-extrabold tracking-tight">
                  Análise de Mercado via IA
                </h3>

                <div className="bg-slate-950/60 backdrop-blur-sm border border-slate-800 rounded-2xl p-4 min-h-[140px] flex items-center justify-center text-sm font-medium leading-relaxed">
                  {isAiLoading ? (
                    <div className="flex flex-col items-center space-y-3">
                      <div className="w-6 h-6 border-2 border-azulFinex border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-xs text-slate-400 font-normal">
                        Varrendo o mercado financeiro em tempo real...
                      </p>
                    </div>
                  ) : (
                    <p className="text-slate-300 font-normal text-left">
                      {aiText}
                    </p>
                  )}
                </div>

                <button
                  onClick={generateAiInsight}
                  disabled={isAiLoading}
                  className="w-full bg-verdeFinex text-slate-900 font-extrabold py-3.5 rounded-xl shadow-md transition hover:opacity-90 active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <Bot size={18} />
                  <span>Consultar Insights da IA</span>
                </button>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-gray-100 text-left space-y-2 text-xs text-gray-500">
                <span className="font-bold text-gray-700 block">
                  ⭐ Modelo de Monetização (Premium)
                </span>
                <p>
                  Na versão comercial da rede, o usuário comum tem direito a 3
                  consultas diárias. Assinantes do plano *Finex Pro* possuem
                  acesso ilimitado e relatórios consolidados.
                </p>
              </div>
            </div>
          )}

          {/* TELA 3: MEU PERFIL */}
          {currentTab === "profile" && (
            <div className="space-y-4">
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 text-center space-y-3">
                <div className="relative w-20 h-20 mx-auto">
                  <img
                    src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user}`}
                    alt="Sua foto"
                    className="w-20 h-20 rounded-full border-2 border-azulFinex bg-slate-50"
                  />
                  <span className="absolute bottom-0 right-0 bg-verdeFinex text-slate-900 font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                    1
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">@{user}</h3>
                  <p className="text-xs text-gray-400 font-medium">
                    Investidor Finex ativo
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-3 grid grid-cols-2 gap-2 text-center">
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 font-bold block">
                      Pontos XP
                    </span>
                    <span className="font-bold text-base text-azulFinex">
                      120 XP
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-[10px] uppercase text-gray-400 font-bold block">
                      Ofensiva
                    </span>
                    <div className="flex items-center space-x-1 text-orange-500 font-bold text-base">
                      <Flame size={16} fill="currentColor" />
                      <span>1 Dia</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Conquistas com Ícones Minimalistas */}
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 space-y-3">
                <h4 className="font-bold text-sm text-gray-900">
                  🏅 Suas Conquistas
                </h4>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 bg-blue-50 text-azulFinex rounded-xl flex flex-col items-center justify-center">
                    <Award size={24} />
                    <span className="text-[9px] font-bold text-gray-600 block mt-1.5">
                      Primeiro Post
                    </span>
                  </div>
                  <div className="p-3 bg-gray-50 text-gray-400 rounded-xl opacity-40 flex flex-col items-center justify-center">
                    <Coins size={24} />
                    <span className="text-[9px] font-bold text-gray-600 block mt-1.5">
                      Poupador Raiz
                    </span>
                  </div>
                  <div className="p-3 bg-gray-50 text-gray-400 rounded-xl opacity-40 flex flex-col items-center justify-center">
                    <BarChart3 size={24} />
                    <span className="text-[9px] font-bold text-gray-600 block mt-1.5">
                      Mestre FIIs
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={logoutUser}
                className="w-full bg-red-50 text-red-600 font-bold py-3 rounded-xl text-xs hover:bg-red-100 transition shadow-sm flex items-center justify-center space-x-1.5"
              >
                <LogOut size={14} />
                <span>Sair da Conta</span>
              </button>
            </div>
          )}
        </main>

        {/* NAVEGAÇÃO INFERIOR TAB BAR (ESTILO INSTAGRAM) */}
        <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
          <button
            onClick={() => setCurrentTab("feed")}
            className={`flex flex-col items-center space-y-1 transition ${currentTab === "feed" ? "text-azulFinex scale-105" : "text-gray-400"}`}
          >
            <Users size={20} />
            <span className="text-[10px] font-bold">Comunidade</span>
          </button>

          <button
            onClick={() => setCurrentTab("ai")}
            className={`flex flex-col items-center space-y-1 transition ${currentTab === "ai" ? "text-indigo-600 scale-105" : "text-gray-400"}`}
          >
            <Bot size={20} />
            <span className="text-[10px] font-bold">Finex IA</span>
          </button>

          <button
            onClick={() => setCurrentTab("profile")}
            className={`flex flex-col items-center space-y-1 transition ${currentTab === "profile" ? "text-verdeFinex scale-105" : "text-gray-400"}`}
          >
            <User size={20} />
            <span className="text-[10px] font-bold">Meu Perfil</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
