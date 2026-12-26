import { Component } from '@angular/core';
import { PROFILE } from '../../profile';

interface Step {
  title: string;
  text: string;
}

interface Guide {
  title: string;
  slug: string;
}

/** "Working with AI" section: how I use Claude Code, and the AH Dev Studio guides site. */
@Component({
  selector: 'app-ai-workflow',
  templateUrl: './ai-workflow.component.html',
  styleUrl: './ai-workflow.component.scss'
})
export class AiWorkflowComponent {
  studioUrl = PROFILE.studioUrl;
  agentLoopUrl = `${PROFILE.githubUrl}/rental-proof/blob/main/docs/ai-workflow.md`;

  steps: Step[] = [
    { title: 'Plan', text: 'Split the change into small steps in a roadmap file, so every session has a clear place to stop.' },
    { title: 'Delegate', text: 'Hand the big reads and first drafts to agents. Gemini runs as an MCP tool, so Claude’s context stays free for thinking.' },
    { title: 'Review', text: 'Read every change before it lands. The AI drafts; I decide what ships.' },
    { title: 'Test', text: 'A full build and the test suite, every time.' },
    { title: 'Ship', text: 'Release it, then write up what worked and what the AI got wrong.' }
  ];

  tools: string[] = ['Claude Code', 'CLAUDE.md', 'Skills', 'Hooks', 'Subagents', 'MCP servers', 'Plan mode'];

  guides: Guide[] = [
    { title: 'CLAUDE.md best practices', slug: 'claude-md' },
    { title: 'Claude Code hooks, with examples', slug: 'claude-code-hooks' },
    { title: 'Claude + Gemini via MCP: setup guide', slug: 'claude-gemini-mcp' }
  ];
}
