import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

interface WorkHistory {
  company: string;
  role: string;
  sector: string;
  start_year: number;
  end_year: number | string;
  responsibilities: string[];
  skills: string[];
}

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrl: './history.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistoryComponent {
  /** Skill picked in the skills panel; roles that use it are highlighted, others fade. */
  @Input() selectedSkill = '';

  workHistorys: WorkHistory[] = [
    {
      company: 'Attvest Finance',
      role: 'Senior Developer',
      sector: 'Fintech',
      start_year: 2022,
      end_year: 'Present',
      responsibilities: [
        'Design and maintain the full stack systems behind 1,000+ loan applications a month: a Loan Origination System, CRM and Online Acceptance platform, built in Java (Spring Boot) and Angular.',
        'Led automated workflows and AWS Textract OCR for invoice data extraction, cutting manual data entry by ~70% and saving an estimated 20+ hours a month.',
        'Architected API integrations with illion BankFeeds (bank transaction data) and SendGrid (transactional email), enabling end-to-end digital loan processing.',
        'Implemented MFA (OTP/TOTP) across the financial platforms, ensuring compliance with Australian financial security standards.',
        'Built a C# (.NET Framework) backend service to replace slow third-party API calls, making data fetching ~70% faster and letting us customise the response data.',
        'Built a Sales & Client Training Portal from scratch, improving product adoption and reducing client onboarding time by ~30%.',
        'Set team coding standards and built a Markdown onboarding knowledge base with Claude Code, cutting new-developer ramp-up time by ~50%.',
        'Own production issues end to end, resolving incidents quickly to keep broker-facing operations running.',
      ],
      skills: [
        'Java', 'TypeScript', 'JavaScript', 'C#', 'HTML', 'CSS', 'SASS', 'Angular', 'Angular Material', 'Bootstrap',
        'Spring Boot', '.NET Framework', 'MySQL', 'Docker', 'Git', 'Bitbucket', 'Jenkins', 'WildFly', 'RESTful APIs', 'Agile Development',
        'Microservices Architecture', 'AWS S3', 'AWS Textract', 'MFA (OTP/TOTP)', 'illion BankFeeds',
        'SendGrid', 'Claude Code',
      ],
    },
    {
      company: 'Sterling Systems',
      role: 'Junior Programmer',
      sector: 'Healthcare systems',
      start_year: 2020,
      end_year: 2022,
      responsibilities: [
        'Led the full migration of a legacy Patient Administration System to a modern Angular and Node.js stack, improving performance and reducing maintenance overhead by ~40%.',
        'Developed the Patient Administration System and an Online Booking Platform with a real-time synchronised calendar, scheduling 10+ clinical resources across departments.',
        'Designed and maintained PostgreSQL schemas for sensitive medical records; query optimisations cut average report load time by ~35%.',
        'Delivered technical consultations and system demonstrations to stakeholders, and reduced post-launch support tickets through proactive issue resolution.',
      ],
      skills: [
        'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Angular', 'Angular Material', 'Bootstrap',
        'Node.js', 'Express.js', 'PostgreSQL', 'Git', 'RESTful APIs',
      ],
    },
  ];

  education = {
    degree: 'Master of IT (Computer Science)',
    school: 'Queensland University of Technology (QUT)',
    focus: 'Focus areas: Artificial Intelligence, Machine Learning and Project Management.',
  };

  uses(wh: WorkHistory): boolean {
    return !!this.selectedSkill && wh.skills.includes(this.selectedSkill);
  }

  isDimmed(wh: WorkHistory): boolean {
    return !!this.selectedSkill && !wh.skills.includes(this.selectedSkill);
  }

  displayDate(wh: WorkHistory): string {
    return `${wh.start_year} — ${wh.end_year}`;
  }
}
