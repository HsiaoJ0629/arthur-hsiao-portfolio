import { Component, OnDestroy } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subscription, filter } from 'rxjs';

/** Paths of the demo pages; the single "Demos" nav item is highlighted on any of them. */
const DEMO_PATHS = ['/demo', '/mfa-demo'];

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnDestroy {
  onDemoPage = false;
  private sub: Subscription;

  constructor(private router: Router) {
    this.onDemoPage = this.isDemoUrl(this.router.url);
    this.sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(e => (this.onDemoPage = this.isDemoUrl(e.urlAfterRedirects)));
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  /** Runs only on click, so it is safe with prerendering. index.html applies the stored theme before paint. */
  toggleTheme(): void {
    const root = document.documentElement;
    const next = root.dataset['theme'] === 'dark' ? 'light' : 'dark';
    root.dataset['theme'] = next;
    try { localStorage.setItem('theme', next); } catch { /* private mode: the choice is not saved */ }
  }

  private isDemoUrl(url: string): boolean {
    const path = url.split(/[?#]/)[0];
    return DEMO_PATHS.includes(path);
  }
}
