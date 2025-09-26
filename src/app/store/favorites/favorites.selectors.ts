import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FavoritesState } from './favorites.reducer';

export const selectFavoritesState =
  createFeatureSelector<FavoritesState>('favorites');

export const selectAllFavorites = createSelector(
  selectFavoritesState,
  (state: FavoritesState) => state.ids.map(id => state.entities[id]).filter(Boolean)
);

export const isRepoFavorited = (id: number) =>
  createSelector(selectFavoritesState, (state: FavoritesState) =>
    state.ids.includes(id)
  );
