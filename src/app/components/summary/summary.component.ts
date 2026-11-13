import { Component } from '@angular/core';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrl: './summary.component.scss'
})
export class SummaryComponent {
  summary =
    'Full stack developer with 6+ years designing and delivering scalable web applications in fintech ' +
    'and healthcare. My core stack is Angular, Spring Boot and Node.js, with a track record in process ' +
    'automation, secure API integrations, production reliability and technical leadership. I also modernise ' +
    'legacy systems and use AI-assisted development to streamline how teams work.';
}
