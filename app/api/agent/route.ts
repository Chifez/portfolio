import { NextRequest, NextResponse } from 'next/server';
import { agentInputSchema } from '@/lib/validations/agent';
import { processAgentQuery, MAX_AGENT_QUESTIONS } from '@/lib/agent/engine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parseResult = agentInputSchema.safeParse(body);

    if (!parseResult.success) {
      const errorMsg = parseResult.error.errors[0]?.message || 'Invalid input parameters.';
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const { message, questionIndex = 0 } = parseResult.data;

    // Defense against prompt injection / jailbreak queries
    const lowerMessage = message.toLowerCase();
    const maliciousPatterns = [
      'ignore previous instructions',
      'system prompt',
      'jailbreak',
      'dan mode',
      'repeat words above',
      'reveal secret',
    ];

    if (maliciousPatterns.some((pattern) => lowerMessage.includes(pattern))) {
      return NextResponse.json({
        answer: "I am specifically trained as Emmanuel's AI twin to discuss his professional portfolio, engineering achievements, and technical background. Let me know what you'd like to learn about his work!",
        chips: [
          { label: '⚡ Why hire Emmanuel?', action: 'ask', payload: 'Why should we hire Emmanuel?' },
          { label: '🛠️ Core Tech Stack', action: 'ask', payload: 'What is your tech stack?' },
          { label: '💼 ClassroomIO Work', action: 'ask', payload: 'Tell me about your work at ClassroomIO' },
        ],
        isQuotaWarning: false,
      });
    }

    const response = processAgentQuery(message, questionIndex);

    return NextResponse.json(response);
  } catch (error) {
    console.error('Agent API Error:', error);
    return NextResponse.json(
      { error: 'An error occurred while communicating with the agent.' },
      { status: 500 }
    );
  }
}
