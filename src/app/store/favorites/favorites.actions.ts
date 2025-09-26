import { createAction, props } from '@ngrx/store';
import { Repo } from '../../core/models/repository.model';

export const addFavorite = createAction('[Favorites] Add', props<{ repo: Repo }>());
export const removeFavorite = createAction('[Favorites] Remove', props<{ id: number }>());
export const loadFavorites = createAction('[Favorites] Load', props<{ favorites: { ids: number[], entities: { [id: number]: Repo } } }>());
