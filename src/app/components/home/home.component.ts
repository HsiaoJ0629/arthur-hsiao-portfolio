import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AboutComponent } from '../about/about.component';
import { AiWorkflowComponent } from '../ai-workflow/ai-workflow.component';
import { MAILTO, PROFILE } from '../../profile';

interface Service {
  title: string;
  text: string;
}

interface Project {
  area: string;
  title: string;
  text: string;
  tags: string[];
  url: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, AboutComponent, AiWorkflowComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  profile = PROFILE;
  mailto = MAILTO;

  services: Service[] = [
    { title: 'Backend', text: 'RESTful APIs and microservices in Java, Spring Boot and Node.js.' },
    { title: 'Frontend', text: 'Responsive, interactive interfaces with Angular, TypeScript and modern CSS.' },
    { title: 'Databases', text: 'Schema design and query tuning in MySQL and PostgreSQL.' },
    { title: 'Cloud & DevOps', text: 'Containerised deploys on Docker and AWS with CI/CD pipelines.' }
  ];

  facts = [
    { value: '6+ yrs', label: 'Shipping production code in fintech and healthcare' },
    { value: '1,000+', label: 'Loan applications a month on systems I build' },
    { value: '~70%', label: 'Less manual data entry, with AWS Textract OCR' },
    { value: '~50%', label: 'Faster developer ramp-up, with a Claude Code knowledge base' }
  ];

  projects: Project[] = [
    {
      area: 'Backend · Fintech',
      title: 'Rental Proof',
      text:
        'Renters prove their income to an agent without sharing payslips. Large payroll imports carry on from the ' +
        'last saved chunk after a crash, and checks run in the background through Kafka with a transactional outbox.',
      tags: ['Java 21', 'Spring Boot', 'Spring Batch', 'Kafka', 'PostgreSQL', 'Testcontainers'],
      url: `${PROFILE.githubUrl}/rental-proof`
    },
    {
      area: 'AI · RAG',
      title: 'AI customer support module',
      text:
        'A support bot any company can plug its documents into. It answers with sources, and learns only what a person ' +
        'approves. With qwen3:8b it got 28 of 28 answerable held-out questions right in my own small test set.',
      tags: ['Python', 'RAG', 'Embeddings', 'Ollama', 'Evals'],
      url: `${PROFILE.githubUrl}/ai-customer-support-module`
    },
    {
      area: 'Developer tool · npm',
      title: 'ahpixeleditor',
      text:
        'A browser pixel-art editor that Claude draws on live through MCP. You and the AI share one undo history, ' +
        'so any AI step can be reverted while your own edits stay.',
      tags: ['Angular', 'TypeScript', 'Node.js', 'MCP', 'Published on npm'],
      url: `${PROFILE.githubUrl}/ahpixeleditor`
    }
  ];

  demoFeatures: string[] = ['Real-time search', 'Sorting', 'Pagination', 'CRUD', 'REST API'];
  mfaFeatures: string[] = ['TOTP (RFC 6238)', 'Web Crypto API', 'Replay protection', 'Lockout'];

  print(): void {
    window.print();
  }
}
