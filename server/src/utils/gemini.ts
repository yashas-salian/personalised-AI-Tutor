import { GoogleGenAI } from "@google/genai"
import { Context } from "hono"

interface Question {
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
}

interface YouTubeLink {
    title: string;
    url: string;
    duration?: string;
    description?: string;
}


interface ApiResponse {
    error: boolean;
    success: boolean;
    data?: any;
    message?: string;
    debug?: {
        rawResponse: string;
        cleaned: string;
        questionCount?: number;
    };
}

export const generateQuestions = async ({
    c,
    subject,
    topic,
    level,
    questionCount = 5,
    customPrompt
}: {
    c: Context;
    subject: string;
    topic: string;
    level: string;
    questionCount?: number;
    customPrompt?: string;
}) => {
    try {
        const model = new GoogleGenAI({ apiKey: c.env.GEMINI_API_KEY })

        const defaultPrompt = `Generate ${questionCount} ${level.toLowerCase()} level practice questions for:
                Subject: ${subject}
                Topic: ${topic}
                Level: ${level}
                Return ONLY a JSON array with objects containing:
                - question: string
                - options: array of 4 options (A, B, C, D format)
                - correctAnswer: string (the correct option letter)
                - explanation: string

                Make sure the JSON is properly formatted and parseable. Do not include any markdown formatting or code blocks.`

        const prompt = customPrompt || defaultPrompt;

        const response = await model.models.generateContent({
            model: 'gemini-2.0-flash',
            contents: [{
                role: 'user',
                parts: [{ text: prompt }]
            }]
        })

        const text = response?.candidates?.[0]?.content?.parts?.[0]?.text
        if (!text) throw new Error("No response content found")

        // Better cleaning logic
        let cleaned = text.trim()

        // Remove markdown code blocks
        cleaned = cleaned.replace(/```json\n?/gi, '').replace(/```\n?/gi, '')

        // Try to extract JSON array if it's embedded in other text
        const jsonMatch = cleaned.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            cleaned = jsonMatch[0];
        }

        const parsedResponse = JSON.parse(cleaned) as Question[]

        // Return the Hono JSON response
        return {
            data: parsedResponse,
            debug: {
                rawResponse: text,
                cleaned: cleaned,
                questionCount: parsedResponse.length
            }
        }

    } catch (error) {
        const errorResponse: ApiResponse = {
            error: true,
            message: error instanceof Error ? error.message : "Failed to generate questions",
            success: false
        };
        return c.json(errorResponse, 500);
    }
}

export const generateFeedback = async ({
    subject,
    topic,
    level,
    score,
    subtopic,
    c,
    customPrompt
}: {
    subject: string
    topic: string
    level: string
    score: number
    subtopic: string
    c: Context
    customPrompt?: string
}) => {
    try {
        const model = new GoogleGenAI({ apiKey: c.env.GEMINI_API_KEY })

        const defaultPrompt = `Provide constructive feedback for a student who scored ${score}% on a ${level} level test in ${topic} (${subject}).

        Weak areas identified: 

        Include:
        1. Performance analysis
        2. Specific improvement suggestions for weak areas
        3. Study recommendations and resources
        4. Encouragement and next steps
        Keep it concise but helpful (max 200 words).`

        const prompt = customPrompt || defaultPrompt

        const result = await model.models.generateContent({
            model: 'gemini-2.0-flash',
            contents: [{
                role: 'user',
                parts: [{ text: prompt }]
            }],
        })

        const res = result?.candidates?.[0]?.content?.parts?.[0]?.text

        if (!res) {
            throw new Error("No response content found")
        }

        const successResponse: ApiResponse = {
            error: false,
            data: res.trim(),
            success: true
        };
        return c.json(successResponse)

    } catch (error) {
        const errorResponse: ApiResponse = {
            error: true,
            message: error instanceof Error ? error.message : "Failed to generate feedback",
            success: false
        };
        return c.json(errorResponse, 500);
    }

}
export const generateYtLinks = async ({
    c,
    std,
    subject,
    topic,
    subtopic,
    level,
}: {
    c: Context;
    std: string;
    subject: string;
    topic: string;
    subtopic: string,
    level: string;
}) => {
    try {
        const model = new GoogleGenAI({ apiKey: c.env.GEMINI_API_KEY })

        const defaultPrompt = `
You are an academic assistant helping a Class ${std} student in Subject: ${subject}.

The student is of level - ${level}

Based on the level, recommend suitable YouTube video playlists for Topic: ${topic}, Subtopic: ${subtopic}:

For Beginner: Suggest beginner-friendly playlists that cover fundamentals step by step (playlists).
For Intermediate: Suggest comprehensive videos that strengthen core topics (3 to 8 hrs).
For Advanced: Suggest focused videos for higher-level concepts and exam preparation (below 2 hrs).

Return ONLY a JSON array with objects containing:
- title: string (video/playlist title)
- url: string (YouTube URL)
- duration: string (approximate duration)
- description: string (brief description of content)

Ensure content is appropriate for Class ${std}, Subject: ${subject}, Topic: ${topic}, Subtopic: ${subtopic}.
Make sure the JSON is properly formatted and parseable. Do not include any markdown formatting or code blocks.
`;

        const response = await model.models.generateContent({
            model: 'gemini-2.0-flash',
            contents: [{
                role: 'user',
                parts: [{ text: defaultPrompt }]
            }]
        })

        const text = response?.candidates?.[0]?.content?.parts?.[0]?.text
        if (!text) throw new Error("No response content found")

        // Better cleaning logic
        let cleaned = text.trim()

        // Remove markdown code blocks
        cleaned = cleaned.replace(/```json\n?/gi, '').replace(/```\n?/gi, '')

        // Try to extract JSON array if it's embedded in other text
        const jsonMatch = cleaned.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            cleaned = jsonMatch[0];
        }

        const parsedResponse = JSON.parse(cleaned) as YouTubeLink[]

        // Return the Hono JSON response (FIXED: was returning plain object)
        return c.json({
            error: false,
            data: parsedResponse,
            success: true,
            debug: {
                rawResponse: text,
                cleaned: cleaned,
                linkCount: parsedResponse.length,
                level: level,
                subject: subject,
                topic: topic,
                subtopic: subtopic
            }
        })

    } catch (error) {
        // console.error('Generate YouTube Links Error:', error);
        const errorResponse: ApiResponse = {
            error: true,
            message: error instanceof Error ? error.message : "Failed to generate YouTube links",
            success: false
        };
        return c.json(errorResponse, 500);
    }
}

