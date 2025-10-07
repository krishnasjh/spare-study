import { config } from 'dotenv';
config();

import '@/ai/flows/smart-replies.ts';
import '@/ai/flows/summarize-chat.ts';
import '@/ai/flows/ai-powered-post-generation.ts';
import '@/ai/flows/translate-message.ts';
import '@/ai/flows/handle-ai-admin-command.ts';