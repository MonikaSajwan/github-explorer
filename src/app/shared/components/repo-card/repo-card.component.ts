import { Component, Input, OnInit } from '@angular/core';
import { Repo } from '../../../core/models/repository.model';
import { Store } from '@ngrx/store';
import { Observable, firstValueFrom } from 'rxjs';
import * as FavoritesActions from '../../../store/favorites/favorites.actions';
import { isRepoFavorited } from '../../../store/favorites/favorites.selectors';

@Component({
  selector: 'app-repo-card',
  templateUrl: './repo-card.component.html',
  styleUrls: ['./repo-card.component.scss']
})
export class RepoCardComponent implements OnInit {
  @Input() repo!: Repo;
  isFavorite$!: Observable<boolean>;

  constructor(private store: Store) {}

  ngOnInit() {
    this.isFavorite$ = this.store.select(isRepoFavorited(this.repo.id));
  }

  async toggleFavorite(event: Event) {
    event.stopPropagation();

    const isFav = await firstValueFrom(this.store.select(isRepoFavorited(this.repo.id)));

    if (isFav) {
      this.store.dispatch(FavoritesActions.removeFavorite({ id: this.repo.id }));
    } else {
      this.store.dispatch(FavoritesActions.addFavorite({ repo: this.repo }));
    }
  }
   getLanguageColor(language: string | undefined): string {
  if (!language) return '#9ca3af'; // default gray


  // Otherwise, generate color from string
  let hash = 0;
  for (let i = 0; i < language.length; i++) {
    hash = language.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 60%, 50%)`; // colorful, consistent
}
}
