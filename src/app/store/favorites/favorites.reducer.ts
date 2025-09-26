import { createReducer, on } from '@ngrx/store';
import * as FavoritesActions from './favorites.actions';
import { Repo } from '../../core/models/repository.model';

export interface FavoritesState {
  ids: number[];
  entities: { [id: number]: Repo };
}

export const initialState: FavoritesState = {
  ids: [],
  entities: {}
};

export const favoritesReducer = createReducer(
  initialState,
  on(FavoritesActions.addFavorite, (state, { repo }) => ({
    ...state,
    ids: state.ids.includes(repo.id) ? state.ids : [...state.ids, repo.id],
    entities: { ...state.entities, [repo.id]: repo }
  })),
  on(FavoritesActions.removeFavorite, (state, { id }) => {
    const { [id]: removed, ...rest } = state.entities;
    return {
      ...state,
      ids: state.ids.filter(x => x !== id),
      entities: rest
    }
  }),
  on(FavoritesActions.loadFavorites, (state, { favorites }) => ({
    ...state,
    ids: favorites.ids,
    entities: favorites.entities
  }))
);
