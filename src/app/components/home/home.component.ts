import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AboutComponent } from '../about/about.component';
import { AiWorkflowComponent } from '../ai-workflow/ai-workflow.component';
import { MAILTO, PROFILE } from '../../profile';

interface Service {
  title: string;
  text: string;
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

  demoFeatures: string[] = ['Real-time search', 'Sorting', 'Pagination', 'CRUD', 'REST API'];
  mfaFeatures: string[] = ['TOTP (RFC 6238)', 'Web Crypto API', 'Replay protection', 'Lockout'];

  print(): void {
    window.print();
  }
}
