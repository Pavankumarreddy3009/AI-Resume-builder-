import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
    try {
        const { type } = await req.json();
        const prompt = `Generate a ${type} section for a professional resume. Keep it concise and impactful.`;

        const completion = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7,
        });

        const text = completion.choices[0]?.message?.content || "";

        return NextResponse.json({ text });
    } catch (error) {
        console.error("OpenAI Error:", error);
        return NextResponse.json({ error: "Failed to generate text" }, { status: 500 });
    }
}
