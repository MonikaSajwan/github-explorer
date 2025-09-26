import { Pipe, PipeTransform } from '@angular/core';
import { Repo } from 'src/app/core/models/repository.model';

@Pipe({
  name: 'bookmarkFilter'
})
export class BookmarkFilterPipe implements PipeTransform {
  transform(repos: Repo[] | null, searchTerm: string): Repo[] {
    if (!repos) return [];  // 👈 handle null safely
    if (!searchTerm) return repos;
    const lower = searchTerm.toLowerCase();
    return repos.filter(r =>
      r.full_name.toLowerCase().includes(lower) ||
      (r.description || '').toLowerCase().includes(lower)
    );
  }
}
