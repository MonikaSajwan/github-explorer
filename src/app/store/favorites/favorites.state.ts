import { Repo } from "src/app/core/models/repository.model";

export interface FavoritesState {
  ids: number[];
  entities: { [id: number]: Repo };
}
