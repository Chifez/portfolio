import { z } from 'zod';

export const agentInputSchema = z.object({
  message: z
    .string()
    .min(1, { message: 'Please enter a question or prompt.' })
    .max(200, { message: 'Message exceeds maximum character limit of 200.' })
    .trim(),
  sessionId: z.string().optional(),
  questionIndex: z.number().int().nonnegative().optional(),
});

export type AgentInput = z.infer<typeof agentInputSchema>;

export interface AgentActionChip {
  label: string;
  action: 'ask' | 'link' | 'scroll' | 'email';
  payload: string;
}

export interface AgentMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: number;
  chips?: AgentActionChip[];
  isQuotaWarning?: boolean;
}
