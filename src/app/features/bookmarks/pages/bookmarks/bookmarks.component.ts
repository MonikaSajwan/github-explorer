import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Repo } from '../../../../core/models/repository.model';
import { selectAllFavorites } from '../../../../store/favorites/favorites.selectors';
import * as FavoritesActions from '../../../../store/favorites/favorites.actions';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bookmarks',
  templateUrl: './bookmarks.component.html',
  styleUrls: ['./bookmarks.component.scss']
})
export class BookmarksComponent {
  favorites$: Observable<Repo[]>;
  searchTerm: string = '';

   constructor(private store: Store, private router: Router) {
    this.favorites$ = this.store.select(selectAllFavorites);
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
goToDetails(repo: Repo): void {
    this.router.navigate(['/repo', repo.owner.login, repo.name]);
  }

  removeBookmark(repo: Repo, event: Event): void {
    event.stopPropagation(); // prevent row navigation
    this.store.dispatch(FavoritesActions.removeFavorite({ id: repo.id }));
  }
}
