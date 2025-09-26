import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { GithubService } from '../../../../core/services/github.service';
import { Repo } from '../../../../core/models/repository.model';
import { Subject, combineLatest, of } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  startWith,
  catchError,
  map,
  takeUntil,
  tap
} from 'rxjs/operators';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit, OnDestroy {
  // form controls
  query = new FormControl('');
  languageFilter = new FormControl<string>('All');
  starsFilter = new FormControl<string>('All');

  availableLanguages: string[] = [
    'JavaScript',
    'TypeScript',
    'Python',
    'Java',
    'C++',
    'C#',
    'Dart',
    'Swift'
  ];

  repos: Repo[] = [];
  loading = false;
  error = '';
  private destroy$ = new Subject<void>();

  constructor(private github: GithubService) {}

  ngOnInit(): void {
    combineLatest([
      this.query.valueChanges.pipe(
        startWith(''),
        debounceTime(400),
        distinctUntilChanged()
      ),
      this.languageFilter.valueChanges.pipe(startWith('All')),
      this.starsFilter.valueChanges.pipe(startWith('All'))
    ])
      .pipe(
        tap(() => {
          this.loading = true;
          this.error = '';
        }),
        switchMap(([searchTerm, language, stars]) => {
          if (!searchTerm || searchTerm.trim() === '') {
            return of({ items: [] });
          }

          return this.github.searchRepos(searchTerm).pipe(
            catchError(() => {
              this.error = 'Failed to load repositories. Try again later.';
              return of({ items: [] });
            }),
            map((res: any) => {
              let repos: Repo[] = res.items || [];

              // language filter
              if (language && language !== 'All') {
                repos = repos.filter(r => r.language === language);
              }

              // stars filter
              if (stars && stars !== 'All') {
                const threshold = parseInt(stars.replace('>', ''), 10);
                repos = repos.filter(r => r.stargazers_count > threshold);
              }

              return { items: repos };
            })
          );
        }),
        takeUntil(this.destroy$)
      )
      .subscribe(res => {
        this.repos = res.items;
        this.loading = false;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
