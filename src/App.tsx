import { useState } from "react";
import { Wand2, Clock, Heart, Shuffle, Sparkles } from "lucide-react";

interface Spread {
  name: string;
  cardCount: number;
  positions: string[];
  icon: React.ElementType;
}

const spreads: Spread[] = [
  {
    name: "Three Card Spread",
    cardCount: 3,
    positions: ["Situation", "Action", "Outcome"],
    icon: Wand2,
  },
  {
    name: "Past, Present, Future",
    cardCount: 3,
    positions: ["Past", "Present", "Future"],
    icon: Clock,
  },
  {
    name: "Relationship Spread",
    cardCount: 5,
    positions: ["You", "Partner", "Foundation", "Challenge", "Potential"],
    icon: Heart,
  },
];

const TOTAL_CARDS = 78;

export default function App() {
  const [selectedSpread, setSelectedSpread] = useState<Spread | null>(
    spreads[0]
  );
  const [drawnCards, setDrawnCards] = useState<number[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  const drawCards = () => {
    if (!selectedSpread) return;

    setIsDrawing(true);
    setDrawnCards([]);
    setHasDrawn(true);

    setTimeout(() => {
      const deck = Array.from({ length: TOTAL_CARDS }, (_, i) => i);
      const drawn: number[] = [];

      for (let i = 0; i < selectedSpread.cardCount; i++) {
        const randomIndex = Math.floor(Math.random() * deck.length);
        drawn.push(deck.splice(randomIndex, 1)[0]);
      }

      setDrawnCards(drawn);
      setIsDrawing(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-6 md:p-10 font-sans flex flex-col items-center antialiased relative overflow-hidden">
      {/* Animated gradient BG */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-purple-900/10 to-gray-900 animate-gradient-xy -z-10"></div>

      <header className="w-full max-w-5xl mb-8 md:mb-12 text-center z-10">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Sparkles className="w-8 h-8 text-purple-400 animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-bold text-purple-300 tracking-tight">
            Mystic Insights
          </h1>
          <Sparkles className="w-8 h-8 text-purple-400 animate-pulse" />
        </div>
        <p className="text-lg text-gray-400">
          Select your spread and unveil the cards.
        </p>
      </header>

      <main className="w-full max-w-5xl flex flex-col items-center gap-8 md:gap-10 z-10">
        {/* Spread Selector */}
        <section className="w-full bg-gray-800/60 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-gray-700/50">
          <h2 className="text-xl font-semibold mb-5 text-purple-300 border-b border-gray-700 pb-3">
            Choose Your Spread
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {spreads.map((spread) => {
              const Icon = spread.icon;
              const isSelected = selectedSpread?.name === spread.name;

              return (
                <button
                  key={spread.name}
                  onClick={() => {
                    setSelectedSpread(spread);
                    setDrawnCards([]);
                    setHasDrawn(false);
                  }}
                  className={`flex flex-col items-center p-5 rounded-xl border-2 transition-all duration-300 transform hover:-translate-y-1 
                    ${
                      isSelected
                        ? "bg-purple-900/60 border-purple-500 shadow-lg ring-2 ring-purple-500/50 scale-105"
                        : "bg-gray-700/40 border-gray-600/50 hover:border-purple-600/70 hover:bg-gray-700/60"
                    }`}
                >
                  <Icon
                    className={`w-7 h-7 mb-3 ${
                      isSelected ? "text-purple-300" : "text-gray-400"
                    }`}
                  />
                  <span
                    className={`font-semibold text-base ${
                      isSelected ? "text-white" : "text-gray-300"
                    }`}
                  >
                    {spread.name}
                  </span>
                  <span
                    className={`text-xs mt-1.5 font-mono ${
                      isSelected ? "text-purple-300" : "text-gray-500"
                    }`}
                  >
                    {spread.cardCount} cards
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Draw Cards Button */}
        <button
          onClick={drawCards}
          disabled={!selectedSpread || isDrawing}
          className={`flex items-center justify-center gap-3 w-full md:w-auto px-10 py-4 rounded-full text-lg font-bold transition-all shadow-lg 
            ${
              !selectedSpread || isDrawing
                ? "bg-gray-600 text-gray-400 cursor-not-allowed opacity-70"
                : "bg-purple-600 text-white hover:bg-purple-500 hover:scale-105"
            }`}
        >
          {isDrawing ? (
            <>
              <Shuffle className="w-5 h-5 animate-spin" /> Drawing...
            </>
          ) : (
            <>
              <Shuffle className="w-5 h-5" /> Draw Cards
            </>
          )}
        </button>

        {/* Card Display */}
        <section className="w-full min-h-[350px] bg-gray-800/60 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-xl border border-gray-700/50 flex flex-col items-center justify-center">
          {!selectedSpread ? (
            <p className="text-gray-500 text-center text-lg">
              Please select a spread first.
            </p>
          ) : !hasDrawn && !isDrawing ? (
            <div className="text-center px-4 py-8 flex flex-col items-center gap-4">
              <selectedSpread.icon className="w-12 h-12 text-gray-600" />
              <p className="text-gray-400 text-lg leading-relaxed">
                Ready to draw{" "}
                <span className="font-bold text-purple-300">
                  {selectedSpread.cardCount}
                </span>{" "}
                cards for the <br />
                <span className="font-semibold text-purple-300">
                  {selectedSpread.name}
                </span>
              </p>
            </div>
          ) : (
            <div className="w-full">
              <h3 className="text-2xl font-semibold text-purple-300 mb-8 text-center tracking-wide">
                {selectedSpread.name}
              </h3>

              <div
                className={`grid gap-5 md:gap-8 justify-items-center grid-cols-2 sm:grid-cols-3 ${
                  selectedSpread.cardCount === 5
                    ? "lg:grid-cols-5 md:grid-cols-3"
                    : "lg:grid-cols-3"
                }`}
              >
                {selectedSpread.positions.map((position, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center transition-all duration-500 ${
                      drawnCards.length > 0 || isDrawing
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <p className="text-sm text-gray-400 mb-3 uppercase tracking-wider h-5">
                      {position}
                    </p>

                    <div
                      className={`relative flex items-center justify-center w-28 h-44 md:w-32 md:h-48 bg-gray-900/50 border-2 border-gray-600/70 rounded-xl shadow-lg group hover:border-purple-500/80 transition-all ${
                        isDrawing ? "animate-pulse bg-gray-700/30" : ""
                      }`}
                    >
                      {drawnCards[index] !== undefined ? (
                        <span className="text-5xl md:text-6xl font-bold text-purple-300 font-serif italic group-hover:scale-110 transition-transform">
                          {drawnCards[index]}
                        </span>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          {isDrawing && (
                            <Shuffle className="w-8 h-8 text-gray-500 animate-spin" />
                          )}
                        </div>
                      )}

                      <div className="absolute inset-1 border border-purple-900/50 rounded-lg opacity-50 group-hover:border-purple-700/70"></div>

                      <div className="absolute top-2 left-2 text-xs font-mono text-purple-700/60 group-hover:text-purple-500/80">
                        {drawnCards[index] !== undefined
                          ? `0${drawnCards[index]}`.slice(-2)
                          : "--"}
                      </div>
                      <div className="absolute bottom-2 right-2 text-xs font-mono text-purple-700/60 transform rotate-180 group-hover:text-purple-500/80">
                        {drawnCards[index] !== undefined
                          ? `0${drawnCards[index]}`.slice(-2)
                          : "--"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="mt-12 text-center text-gray-600 text-xs z-10">
        Disclaimer: Tarot readings are intended for introspection and
        entertainment purposes only.
      </footer>
    </div>
  );
}
