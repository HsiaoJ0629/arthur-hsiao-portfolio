import { Component } from '@angular/core';
import { MAILTO, PROFILE } from '../../profile';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  email = PROFILE.email;
  linkedInUrl = PROFILE.linkedInUrl;
  githubUrl = PROFILE.githubUrl;
  mailto = MAILTO;
  year = new Date().getFullYear();
}
