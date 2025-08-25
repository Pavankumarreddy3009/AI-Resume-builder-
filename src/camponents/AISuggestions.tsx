"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ----------------- types ----------------- */
type SuggestionType = "summary" | "experience" | "skill";
type Suggestion = {
    id: string;
    type: SuggestionType;
    content: string;
    confidence: number;
};

/* ----------------- component ----------------- */
export default function AISuggestions() {
    const [isOpen, setIsOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    const [suggestions, setSuggestions] = useState<Suggestion[]>([
        {
            id: "1",
            type: "summary",
            content:
                "Experienced software developer with 5+ years in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable solutions and leading development teams.",
            confidence: 0.95,
        },
        {
            id: "2",
            type: "experience",
            content:
                "Led development of microservices architecture resulting in 40% performance improvement and 60% reduction in deployment time.",
            confidence: 0.88,
        },
        {
            id: "3",
            type: "skill",
            content: "React, TypeScript, Node.js, AWS, Docker, Kubernetes, PostgreSQL, Redis",
            confidence: 0.92,
        },
    ]);

    const [selectedType, setSelectedType] = useState<"all" | SuggestionType>("all");

    // simple toast state (internal lightweight replacement for useToast)
    const [toasts, setToasts] = useState<{ id: string; text: string; kind?: "success" | "info" }[]>([]);
    const showToast = (text: string, kind: "success" | "info" = "info", ms = 2500) => {
        const id = Date.now().toString();
        setToasts((t) => [...t, { id, text, kind }]);
        setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), ms);
    };

    const filteredSuggestions =
        selectedType === "all" ? suggestions : suggestions.filter((s) => s.type === selectedType);

    const getConfidenceColor = (c: number) => {
        if (c >= 0.9) return "text-green-600";
        if (c >= 0.8) return "text-yellow-600";
        return "text-red-600";
    };

    const getConfidenceText = (c: number) => {
        if (c >= 0.9) return "High";
        if (c >= 0.8) return "Medium";
        return "Low";
    };

    const handleUseSuggestion = (s: Suggestion) => {
        // This is where you'd insert suggestion into resume form or clipboard
        showToast("Inserted suggestion into the form (demo)", "success");
        // example: copy to clipboard (optional)
        navigator.clipboard?.writeText(s.content).catch(() => { });
    };

    // regenerates single suggestion (calls /api/generate if present)
    const handleRegenerateSuggestion = async (id: string) => {
        setIsGenerating(true);
        try {
            const target = suggestions.find((x) => x.id === id);
            if (!target) return showToast("Suggestion not found", "info");

            // try fetching from your API; fallback to dummy content if API missing
            let text = `Regenerated ${target.type} suggestion (demo) — tweak the server at /api/generate to return real content.`;
            try {
                const res = await fetch("/api/generate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ type: target.type }),
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data?.text) text = data.text;
                }
            } catch (err) {
                // ignore, use fallback
            }

            setSuggestions((prev) => prev.map((s) => (s.id === id ? { ...s, content: text, confidence: Math.random() * 0.25 + 0.75 } : s)));
            showToast("Suggestion regenerated", "success");
        } finally {
            setIsGenerating(false);
        }
    };

    // generate new set of suggestions (calls /api/generate for each type if available)
    const handleGenerateNewSuggestions = async () => {
        setIsGenerating(true);
        try {
            const types: SuggestionType[] = ["summary", "experience", "skill"];
            const results: Suggestion[] = [];

            for (const t of types) {
                let text = `Generated ${t} suggestion (demo). Replace /api/generate to get real AI results.`;
                try {
                    const res = await fetch("/api/generate", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ type: t }),
                    });
                    if (res.ok) {
                        const data = await res.json();
                        if (data?.text) text = data.text;
                    }
                } catch {
                    // fallback - ignore
                }

                results.push({
                    id: `${Date.now()}-${t}`,
                    type: t,
                    content: text,
                    confidence: Math.random() * 0.25 + 0.75,
                });
            }

            setSuggestions(results);
            showToast("New suggestions generated", "success");
        } finally {
            setIsGenerating(false);
        }
    };

    // small keyboard shortcut: press 's' to toggle suggestions (optional)
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === "s") setIsOpen((v) => !v);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    return (
        <>
            {/* ------- fixed chatbot button (one instance) ------- */}
            <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsOpen((v) => !v)}
                className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-xl z-[9999] flex items-center justify-center"
                aria-label="Open AI Suggestions"
            >
                <span className="text-xl">🤖</span>
            </motion.button>

            {/* ------- suggestions panel ------- */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 18 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 18 }}
                        transition={{ duration: 0.22 }}
                        className="fixed bottom-24 right-6 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-[9998] overflow-hidden"
                    >
                        {/* header */}
                        <div className="p-3 border-b border-gray-100">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-xl">🤖</span>
                                    <h4 className="font-semibold text-gray-900">AI Suggestions</h4>
                                </div>
                                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Intelligent recommendations for your resume</p>
                        </div>

                        {/* filter tabs */}
                        <div className="p-3 border-b border-gray-100">
                            <div className="flex gap-2">
                                {(["all", "summary", "experience", "skill"] as const).map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => setSelectedType(t as any)}
                                        className={`px-2 py-1 rounded-md text-xs font-medium ${selectedType === t ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:text-gray-900"}`}
                                    >
                                        {t.charAt(0).toUpperCase() + t.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* list */}
                        <div className="max-h-96 overflow-y-auto">
                            {filteredSuggestions.length === 0 ? (
                                <div className="p-6 text-center text-gray-600">
                                    <div className="text-3xl mb-2">🤔</div>
                                    <div className="text-sm">No suggestions for this category</div>
                                </div>
                            ) : (
                                filteredSuggestions.map((s, idx) => (
                                    <motion.div
                                        key={s.id}
                                        initial={{ opacity: 0, x: -6 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.2, delay: idx * 0.06 }}
                                        className="p-3 border-b last:border-b-0 hover:bg-gray-50"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="text-xs uppercase text-gray-500">{s.type}</div>
                                            <div className="flex items-center gap-2">
                                                <div className={`text-xs font-medium ${getConfidenceColor(s.confidence)}`}>{getConfidenceText(s.confidence)}</div>
                                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                            </div>
                                        </div>

                                        <div className="text-sm text-gray-700 mb-3 leading-relaxed">{s.content}</div>

                                        <div className="flex gap-2">
                                            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => handleUseSuggestion(s)} className="px-3 py-1 bg-blue-600 text-white text-xs rounded-md">Use This</motion.button>

                                            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => handleRegenerateSuggestion(s.id)} disabled={isGenerating} className="px-3 py-1 border border-gray-300 text-xs rounded-md text-gray-600 hover:bg-gray-50 disabled:opacity-50">
                                                {isGenerating ? "..." : "Regenerate"}
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* footer */}
                        <div className="p-3 bg-gray-50">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleGenerateNewSuggestions}
                                disabled={isGenerating}
                                className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-md text-white bg-gradient-to-r from-blue-600 to-indigo-600 disabled:opacity-50"
                            >
                                {isGenerating ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <span>✨ Generate New Suggestions</span>}
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* small toast area */}
            <div className="fixed bottom-6 right-24 flex flex-col gap-2 z-[10000]">
                <AnimatePresence>
                    {toasts.map((t) => (
                        <motion.div key={t.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className={`px-3 py-2 rounded-md shadow-md bg-white border ${t.kind === "success" ? "border-green-200" : "border-gray-200"}`}>
                            <div className="text-sm text-gray-800">{t.text}</div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </>
    );
}
