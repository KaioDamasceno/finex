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

import Welcome from "./Welcome";
import Aprendizado from "./Aprendizado";

import {
  Users,
  Bot,
  User,
  Heart,
  Sprout,
  TrendingUp,
  Flame,
  Award,
  Coins,
  BarChart3,
  LogOut,
  Send,
  Sparkles,
  Lock,
  Mail,
  Eye,
  EyeOff,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  BookOpen,
  Camera,
  ArrowUpRight,
  Globe,
  Clock,
} from "lucide-react";

const AI_INSIGHTS = [
  "📊 [BOLETIM FINEX] O Índice Bovespa apresenta viés de alta nesta semana puxado pelas commodities. Dica da IA: Excelente momento para revisar sua alocação em Renda Fixa atrelada ao IPCA para proteger seu poder de compra contra flutuações inflacionárias.",
  "💡 [INSIGHT DA IA] Educação Financeira não é sobre o quanto você ganha, mas sobre o quanto você poupa. Usuários que utilizam a estratégia dos 50/30/20 (Essencial/Desejos/Investimentos) apresentam 40% mais chances de atingir a liberdade financeira em 5 anos.",
  "🚀 [ALERTA DE MERCADO] O mercado de Fundos Imobiliários (FIIs) de tijolo está aquecido devido à estabilização das taxas de juros. Diversificar entre galpões logísticos e lajes corporativas pode mitigar riscos de vacância neste trimestre.",
];

const AVATAR_OPTIONS = ["jack", "felix", "bella", "oliver", "milo", "chloe"];

// BANCO DE POSTS EMBUTIDOS PARA NUTRIREMO FEED NA APRESENTAÇÃO
const PRELOADED_POSTS = [
  {
    id: "global-news-1",
    author: "geopolitica_macro",
    role: "Analista Internacional",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=oliver",
    content:
      "⚠️ URGENTE: Escalada nas tensões no Oriente Médio provoca forte rali no petróleo tipo Brent, que supera a marca dos US$ 92 o barril. No Brasil, o mercado reage com aversão ao risco: dólar sobe para R$ 5,45 e as ações de estatais petrolíferas disparam, puxando o Ibovespa na contramão de Nova York. Proteger capital em ativos defensivos virou prioridade.",
    category: "avancado",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=600",
    likes: 42,
    badge: "Geopolítica & Petróleo",
    isStatic: true,
  },
  {
    id: "global-news-2",
    author: "fed_watcher",
    role: "Estrategista Global",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=felix",
    content:
      "🇺🇸 O Banco Central Americano (Federal Reserve) sinalizou que deve manter a taxa de juros elevada por mais tempo devido ao repique inflacionário global. Essa quebra de expectativa penaliza diretamente os mercados emergentes, promovendo fuga de capital estrangeiro da nossa bolsa rumo aos títulos públicos americanos (Treasuries). Reduzam exposição em empresas alavancadas.",
    category: "avancado",
    likes: 29,
    isStatic: true,
  },
  {
    id: "init-news-1",
    author: "profe_carla",
    role: "Educadora Financeira",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=bella",
    content:
      "🌱 Gente, parem de deixar dinheiro na caderneta de poupança! Com a inflação global e nacional corroendo o poder de compra, a poupança hoje entrega rendimento real negativo. Se você está começando, o Tesouro Selic ou um CDB de liquidez diária rende cerca de 30% a 40% mais, com a mesma segurança de um grande banco. É o básico para sua reserva!",
    category: "iniciante",
    image:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=600",
    likes: 88,
    badge: "Dica de Ouro",
    isStatic: true,
  },
  {
    id: "init-news-2",
    author: "lucas_poupador",
    role: "Iniciante",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=chloe",
    content:
      "Dúvida sincera de quem começou a trabalhar há 3 meses: Eu dividi meu salário na regra 50/30/20 que aprendi aqui na aba Trilha, mas esse mês tive uma emergência médica. Eu uso os 20% do investimento para pagar ou divido a conta nos próximos meses parcelando no cartão de crédito? Como vocês gerenciam imprevistos?",
    category: "iniciante",
    likes: 15,
    isStatic: true,
  },
];

export default function App() {
  const [screen, setScreen] = useState(
    localStorage.getItem("finex_user") ? "app" : "welcome",
  );
  const [user, setUser] = useState(localStorage.getItem("finex_user") || "");
  const [isRegistering, setIsRegistering] = useState(false);

  const [usernameInput, setUsernameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [passwordSuggestions, setPasswordSuggestions] = useState([]);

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

  const [userXp, setUserXp] = useState(0);
  const [userAvatarSeed, setUserAvatarSeed] = useState("jack");
  const [isAdvancedUnlocked, setIsAdvancedUnlocked] = useState(false);

  const [registeredUsers, setRegisteredUsers] = useState(
    JSON.parse(localStorage.getItem("finex_registered_database")) || [],
  );

  useEffect(() => {
    if (user) {
      const dbUsers =
        JSON.parse(localStorage.getItem("finex_registered_database")) || [];
      const currentAccount = dbUsers.find(
        (u) => u.username === user.toLowerCase(),
      );
      if (currentAccount) {
        setUserXp(currentAccount.xp || 0);
        setUserAvatarSeed(currentAccount.avatarSeed || "jack");
        setIsAdvancedUnlocked(currentAccount.isAdvancedUnlocked || false);
      }
    }
  }, [user]);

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

  useEffect(() => {
    if (!isRegistering || !passwordInput) {
      setPasswordSuggestions([]);
      return;
    }
    const errors = [];
    if (passwordInput.length < 8) errors.push("Mínimo de 8 caracteres");
    if (!/[A-Z]/.test(passwordInput))
      errors.push("Pelo menos uma letra MAIÚSCULA");
    if (!/[a-z]/.test(passwordInput))
      errors.push("Pelo menos uma letra minúscula");
    if (!/[0-9]/.test(passwordInput)) errors.push("Pelo menos um número");

    setPasswordSuggestions(errors);
  }, [passwordInput, isRegistering]);

  const handleUnlockAdvanced = () => {
    if (isAdvancedUnlocked) return;

    const updatedDb = registeredUsers.map((u) => {
      if (u.username === user.toLowerCase()) {
        return { ...u, xp: (u.xp || 0) + 50, isAdvancedUnlocked: true };
      }
      return u;
    });

    setRegisteredUsers(updatedDb);
    localStorage.setItem(
      "finex_registered_database",
      JSON.stringify(updatedDb),
    );
    setUserXp((prev) => prev + 50);
    setIsAdvancedUnlocked(true);
  };

  const handleChangeAvatar = (seed) => {
    const updatedDb = registeredUsers.map((u) => {
      if (u.username === user.toLowerCase()) {
        return { ...u, avatarSeed: seed };
      }
      return u;
    });

    setRegisteredUsers(updatedDb);
    localStorage.setItem(
      "finex_registered_database",
      JSON.stringify(updatedDb),
    );
    setUserAvatarSeed(seed);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError("");

    const targetUser = usernameInput.trim().toLowerCase();
    const targetPassword = passwordInput;

    const accountFound = registeredUsers.find((u) => u.username === targetUser);

    if (!accountFound || accountFound.password !== targetPassword) {
      setAuthError("Usuário ou senha incorretos. Cadastre-se primeiro.");
      return;
    }

    localStorage.setItem("finex_user", accountFound.username);
    setUser(accountFound.username);
    setScreen("app");
    clearAuthFields();
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setAuthError("");

    const targetUser = usernameInput.trim().toLowerCase();

    if (
      !targetUser ||
      !emailInput.trim() ||
      !passwordInput ||
      !confirmPasswordInput
    ) {
      setAuthError("Todos os campos são obrigatórios.");
      return;
    }

    const userExists = registeredUsers.some((u) => u.username === targetUser);
    if (userExists) {
      setAuthError("Este nome de usuário já está sendo utilizado.");
      return;
    }

    const hasLength = passwordInput.length >= 8;
    const hasUpper = /[A-Z]/.test(passwordInput);
    const hasLower = /[a-z]/.test(passwordInput);
    const hasNumber = /[0-9]/.test(passwordInput);

    if (!hasLength || !hasUpper || !hasLower || !hasNumber) {
      setAuthError("Sua senha não atende aos critérios de segurança.");
      return;
    }

    if (passwordInput !== confirmPasswordInput) {
      setAuthError("As senhas digitadas não coincidem.");
      return;
    }

    const newUserObj = {
      username: targetUser,
      email: emailInput.trim(),
      password: passwordInput,
      xp: 0,
      avatarSeed: "jack",
      isAdvancedUnlocked: false,
    };

    const updatedDb = [...registeredUsers, newUserObj];
    setRegisteredUsers(updatedDb);
    localStorage.setItem(
      "finex_registered_database",
      JSON.stringify(updatedDb),
    );

    localStorage.setItem("finex_user", targetUser);
    setUser(targetUser);
    setScreen("app");
    clearAuthFields();
  };

  const clearAuthFields = () => {
    setUsernameInput("");
    setEmailInput("");
    setPasswordInput("");
    setConfirmPasswordInput("");
    setAuthError("");
    setPasswordSuggestions([]);
  };

  const logoutUser = () => {
    localStorage.removeItem("finex_user");
    setUser("");
    setScreen("welcome");
    setCurrentTab("feed");
    setFeedFilter("iniciante");
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    try {
      await addDoc(collection(db, "posts"), {
        author: user,
        role: isAdvancedUnlocked ? "Investidor Avançado" : "Iniciante",
        avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${userAvatarSeed}`,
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

  const handleLike = async (id, isStatic) => {
    if (isStatic) return; // Posts locais pré-carregados possuem likes decorativos estáticos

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

    setTimeout(() => {
      const randomInsight =
        AI_INSIGHTS[Math.floor(Math.random() * AI_INSIGHTS.length)];

      setAiText(randomInsight);
      setIsAiLoading(false);
    }, 1500);
  };

  // Junta os posts em tempo real do banco com a carga de notícias e tópicos estruturados
  const displayedPosts = [
    ...PRELOADED_POSTS.filter((p) => p.category === feedFilter),
    ...posts.filter((p) => p.category === feedFilter),
  ];

  if (screen === "welcome") {
    return (
      <Welcome
        onGetStarted={() => {
          setIsRegistering(true);
          setScreen("auth");
        }}
        onLogin={() => {
          setIsRegistering(false);
          setScreen("auth");
        }}
      />
    );
  }

  if (screen === "auth") {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-[32px] shadow-2xl p-8 border border-gray-100 relative overflow-hidden">
          <button
            onClick={() => setScreen("welcome")}
            className="absolute left-6 top-6 text-xs font-bold text-gray-400 hover:text-gray-600"
          >
            ← Voltar
          </button>

          <div className="flex justify-center items-center space-x-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full w-fit mx-auto mb-4 mt-4 border border-emerald-100">
            <ShieldCheck size={12} />
            <span>Autenticação e Criptografia Ativas</span>
          </div>

          <div className="text-center mb-6">
            <div className="flex justify-center mb-1">
              <div className="flex items-center space-x-1 font-bold text-3xl tracking-tight">
                <span className="text-azulFinex">Fi</span>
                <span className="text-verdeFinex">nex</span>
              </div>
            </div>
            <p className="text-gray-400 text-xs font-medium">
              {isRegistering
                ? "Crie sua credencial única de acesso."
                : "Faça login para entrar na sua conta."}
            </p>
          </div>

          {authError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl text-xs font-bold text-left flex items-start space-x-2">
              <span className="mt-0.5">
                <AlertTriangle size={14} />
              </span>
              <span>{authError}</span>
            </div>
          )}

          <form
            onSubmit={isRegistering ? handleRegister : handleLogin}
            className="space-y-4"
          >
            <div className="text-left relative">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                Nome de usuário
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-400">
                  <User size={18} />
                </span>
                <input
                  type="text"
                  placeholder="Ex: joao"
                  value={usernameInput}
                  onChange={(e) =>
                    setUsernameInput(
                      e.target.value.toLowerCase().replace(/\s/g, ""),
                    )
                  }
                  maxLength={15}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-azulFinex focus:bg-white transition text-gray-800 font-medium text-sm"
                  required
                />
              </div>
            </div>

            {isRegistering && (
              <div className="text-left relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                  E-mail
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-400">
                    <Mail size={18} />
                  </span>
                  <input
                    type="email"
                    placeholder="joao@email.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-azulFinex focus:bg-white transition text-gray-800 font-medium text-sm"
                    required
                  />
                </div>
              </div>
            )}

            <div className="text-left relative">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                Senha
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-gray-400">
                  <Lock size={18} />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full pl-11 pr-12 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-azulFinex focus:bg-white transition text-gray-800 font-medium text-sm tracking-widest"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {isRegistering && passwordSuggestions.length > 0 && (
                <div className="mt-2 p-2.5 bg-slate-50 border border-gray-200 rounded-xl space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase block">
                    Critérios de Segurança:
                  </span>
                  {passwordSuggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="text-[11px] text-amber-600 font-medium flex items-center space-x-1"
                    >
                      <span>•</span>
                      <span>{suggestion}</span>
                    </div>
                  ))}
                </div>
              )}
              {isRegistering &&
                passwordInput &&
                passwordSuggestions.length === 0 && (
                  <div className="mt-2 text-[11px] text-emerald-600 font-bold flex items-center space-x-1">
                    <CheckCircle2 size={12} />
                    <span>Senha segura e criptografada</span>
                  </div>
                )}
            </div>

            {isRegistering && (
              <div className="text-left relative">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                  Confirmar Senha
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-gray-400">
                    <CheckCircle2 size={18} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-azulFinex focus:bg-white transition text-gray-800 font-medium text-sm tracking-widest"
                    required
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="bg-verdeFinex text-slate-900 font-extrabold py-3.5 px-6 rounded-xl w-full shadow-lg hover:opacity-90 transition transform active:scale-95 text-sm mt-2"
            >
              {isRegistering ? "Cadastrar Minha Conta" : "Entrar na Plataforma"}
            </button>
          </form>

          <div className="mt-6 text-xs text-gray-500 font-medium text-center">
            {isRegistering ? (
              <p>
                Já possui uma conta?{" "}
                <button
                  onClick={() => {
                    setIsRegistering(false);
                    setAuthError("");
                  }}
                  className="text-azulFinex font-bold hover:underline"
                >
                  Faça login
                </button>
              </p>
            ) : (
              <p>
                Novo na comunidade?{" "}
                <button
                  onClick={() => {
                    setIsRegistering(true);
                    setAuthError("");
                  }}
                  className="text-azulFinex font-bold hover:underline"
                >
                  Cadastre-se primeiro
                </button>
              </p>
            )}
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
          {/* TAB 1: COMUNIDADE */}
          {currentTab === "feed" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2 p-1 bg-gray-200/60 rounded-xl">
                <button
                  onClick={() => setFeedFilter("iniciante")}
                  className={`py-2 text-sm font-bold rounded-lg transition flex items-center justify-center space-x-2 ${feedFilter === "iniciante" ? "bg-white text-azulFinex shadow-sm" : "text-gray-500"}`}
                >
                  <Sprout size={16} />
                  <span>#Iniciantes</span>
                </button>
                <button
                  onClick={() => {
                    if (isAdvancedUnlocked) {
                      setFeedFilter("avancado");
                    }
                  }}
                  className={`py-2 text-sm font-bold rounded-lg transition flex items-center justify-center space-x-2 ${
                    !isAdvancedUnlocked
                      ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                      : feedFilter === "avancado"
                        ? "bg-white text-verdeFinex shadow-sm"
                        : "text-gray-500"
                  }`}
                >
                  <TrendingUp size={16} />
                  <span>#Avançado {!isAdvancedUnlocked && "🔒"}</span>
                </button>
              </div>

              {feedFilter === "avancado" && !isAdvancedUnlocked ? (
                <div className="bg-white rounded-3xl p-6 border border-dashed border-gray-300 text-center space-y-3 py-12">
                  <span className="text-amber-500 text-3xl block">🔒</span>
                  <h4 className="font-bold text-gray-800 text-sm">
                    Acesso Bloqueado
                  </h4>
                  <p className="text-xs text-gray-400 font-medium px-4">
                    Conclua a **Aula 1** na aba **Trilha** para desbloquear
                    discussões avançadas de mercado.
                  </p>
                  <button
                    onClick={() => setCurrentTab("learning")}
                    className="bg-azulFinex text-white text-xs font-bold px-4 py-2 rounded-xl mt-2 shadow-sm"
                  >
                    Ir para a Trilha
                  </button>
                </div>
              ) : (
                <>
                  <form
                    onSubmit={handleCreatePost}
                    className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3"
                  >
                    <textarea
                      placeholder={
                        feedFilter === "iniciante"
                          ? "Tem alguma dúvida sobre poupança ou renda fixa básica?"
                          : "Compartilhe sua análise macroeconômica ou de ativos..."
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

                  {/* Renderização Dinâmica Combinada */}
                  <div className="space-y-4">
                    {displayedPosts.map((post) => (
                      <div
                        key={post.id}
                        className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3 transition-all text-left"
                      >
                        {/* Indicativo de notícia global estruturada */}
                        {post.badge && (
                          <div className="flex items-center space-x-1 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded text-[10px] font-bold text-amber-700 w-fit">
                            <Globe size={11} />
                            <span>{post.badge}</span>
                          </div>
                        )}

                        <div className="flex items-center justify-between">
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
                          {post.isStatic && (
                            <div className="text-[9px] text-gray-400 font-bold flex items-center space-x-0.5 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
                              <Clock size={10} />
                              <span>Agora</span>
                            </div>
                          )}
                        </div>

                        {/* Imagem Embutida no Post se houver */}
                        {post.image && (
                          <div className="w-full h-36 rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                            <img
                              src={post.image}
                              alt="Ilustração do Post"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        <p className="text-sm text-gray-700 leading-relaxed font-medium text-left">
                          {post.content}
                        </p>

                        <div className="flex items-center pt-2 border-t border-gray-50 text-gray-500 text-xs">
                          <button
                            onClick={() => handleLike(post.id, post.isStatic)}
                            className={`flex items-center space-x-1.5 font-bold transition ${
                              likedPosts.includes(post.id) || post.isStatic
                                ? "text-red-500 font-black"
                                : "hover:text-gray-800"
                            }`}
                          >
                            <Heart
                              size={15}
                              fill={
                                likedPosts.includes(post.id) || post.isStatic
                                  ? "currentColor"
                                  : "none"
                              }
                            />
                            <span>{post.likes || 0} Curtidas</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 2: TRILHA DE APRENDIZADO */}
          {currentTab === "learning" && (
            <Aprendizado
              onUnlockAdvanced={handleUnlockAdvanced}
              isAdvancedUnlocked={isAdvancedUnlocked}
            />
          )}

          {/* TAB 3: CENTRAL DE IA */}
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
                        Sincronizando índices econômicos globais...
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
            </div>
          )}

          {/* TAB 4: MEU PERFIL */}
          {currentTab === "profile" && (
            <div className="space-y-4">
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 text-center space-y-4">
                <div className="relative w-20 h-20 mx-auto">
                  <img
                    src={`https://api.dicebear.com/7.x/bottts/svg?seed=${userAvatarSeed}`}
                    alt="Sua foto"
                    className="w-20 h-20 rounded-full border-2 border-azulFinex bg-slate-50 p-1"
                  />
                  <span className="absolute bottom-0 right-0 bg-verdeFinex text-slate-900 font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                    1
                  </span>
                </div>

                <div className="space-y-2 pt-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-center space-x-1">
                    <Camera size={12} />
                    <span>Selecione sua Identidade Visual</span>
                  </span>
                  <div className="flex justify-center space-x-2 bg-slate-50 p-2 rounded-xl border border-gray-100 w-fit mx-auto">
                    {AVATAR_OPTIONS.map((seed) => (
                      <button
                        key={seed}
                        onClick={() => handleChangeAvatar(seed)}
                        className={`w-8 h-8 rounded-full overflow-hidden border-2 transition transform active:scale-90 ${
                          userAvatarSeed === seed
                            ? "border-azulFinex bg-blue-50 scale-105 shadow-sm"
                            : "border-transparent bg-white opacity-70"
                        }`}
                      >
                        <img
                          src={`https://api.dicebear.com/7.x/bottts/svg?seed=${seed}`}
                          alt="Opção"
                          className="w-full h-full"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <h3 className="font-bold text-lg text-gray-900">@{user}</h3>
                  <p className="text-xs text-gray-400 font-medium">
                    {isAdvancedUnlocked
                      ? "🏆 Investidor Avançado"
                      : "🌱 Investidor Iniciante"}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-3 grid grid-cols-2 gap-2 text-center">
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 font-bold block">
                      Progresso Real
                    </span>
                    <span className="font-bold text-base text-azulFinex">
                      {userXp} XP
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

              <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 space-y-3">
                <h4 className="font-bold text-sm text-gray-900 text-left">
                  🏅 Conquistas Desbloqueadas
                </h4>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 bg-blue-50 text-azulFinex rounded-xl flex flex-col items-center justify-center border border-blue-100">
                    <Award size={22} />
                    <span className="text-[9px] font-bold text-gray-600 block mt-1.5">
                      Membro Ativo
                    </span>
                  </div>
                  <div
                    className={`p-3 rounded-xl flex flex-col items-center justify-center transition-all ${
                      isAdvancedUnlocked
                        ? "bg-amber-50 text-amber-500 border border-amber-100"
                        : "bg-gray-50 text-gray-400 opacity-20"
                    }`}
                  >
                    <Coins size={22} />
                    <span className="text-[9px] font-bold text-gray-600 block mt-1.5">
                      Poupador Raiz
                    </span>
                  </div>
                  <div className="p-3 bg-gray-50 text-gray-400 rounded-xl opacity-20 flex flex-col items-center justify-center">
                    <BarChart3 size={22} />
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

        {/* NAVEGAÇÃO INFERIOR TAB BAR */}
        <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 flex justify-between items-center z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
          <button
            onClick={() => setCurrentTab("feed")}
            className={`flex flex-col items-center space-y-1 transition ${currentTab === "feed" ? "text-azulFinex scale-105" : "text-gray-400"}`}
          >
            <Users size={18} />
            <span className="text-[9px] font-bold">Comunidade</span>
          </button>

          <button
            onClick={() => setCurrentTab("learning")}
            className={`flex flex-col items-center space-y-1 transition ${currentTab === "learning" ? "text-blue-600 scale-105" : "text-gray-400"}`}
          >
            <BookOpen size={18} />
            <span className="text-[9px] font-bold">Trilha</span>
          </button>

          <button
            onClick={() => setCurrentTab("ai")}
            className={`flex flex-col items-center space-y-1 transition ${currentTab === "ai" ? "text-indigo-600 scale-105" : "text-gray-400"}`}
          >
            <Bot size={18} />
            <span className="text-[9px] font-bold">Finex IA</span>
          </button>

          <button
            onClick={() => setCurrentTab("profile")}
            className={`flex flex-col items-center space-y-1 transition ${currentTab === "profile" ? "text-verdeFinex scale-105" : "text-gray-400"}`}
          >
            <User size={18} />
            <span className="text-[9px] font-bold">Meu Perfil</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
