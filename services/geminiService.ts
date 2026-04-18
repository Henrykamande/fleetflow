
import { GoogleGenAI } from "@google/genai";
import type { Trip, Expense } from '../types';

// IMPORTANT: This key is managed externally and should not be hardcoded.
// It is assumed to be available in the execution environment.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set for Gemini service.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateFinancialSummary = async (trips: Trip[], expenses: Expense[]): Promise<string> => {
  if (!API_KEY) {
    return "Gemini API key is not configured. Please set the API_KEY environment variable.";
  }
  
  const totalIncome = trips.reduce((sum, trip) => sum + trip.amount, 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.cost, 0);
  
  const prompt = `
    Analyze the following financial data for a vehicle fleet and provide a concise, insightful summary in markdown format.

    Data Overview:
    - Total Income: KSH ${totalIncome.toLocaleString()} from ${trips.length} trips.
    - Total Expenses: KSH ${totalExpenses.toLocaleString()} from ${expenses.length} expense records.

    Recent Trips:
    ${trips.slice(0, 5).map(t => `- ${t.description}: KSH ${t.amount.toLocaleString()}`).join('\n')}

    Recent Expenses:
    ${expenses.slice(0, 5).map(e => `- ${e.category} (${e.description}): KSH ${e.cost.toLocaleString()}`).join('\n')}

    Based on this data, please provide:
    1. A brief overall performance summary (profit/loss).
    2. One key insight or observation.
    3. One actionable recommendation for improvement.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating summary with Gemini:", error);
    return "Error: Could not generate AI summary. Please check your connection or API key.";
  }
};
