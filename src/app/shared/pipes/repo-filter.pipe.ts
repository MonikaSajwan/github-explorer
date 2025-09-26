import { Pipe, PipeTransform } from '@angular/core';
import { Repo } from '../../core/models/repository.model';

@Pipe({
  name: 'repoFilter'
})
export class RepoFilterPipe implements PipeTransform {

  transform(repos: Repo[], language: string = '', stars: string = ''): Repo[] {
    if (!repos) return [];

    return repos.filter(repo => {
      // Language filter
      if (language && repo.language !== language) {
        return false;
      }

      // Stars filter
      if (stars) {
        const starCount = repo.stargazers_count;
        switch (stars) {
          case '>1000':
            if (starCount <= 1000) return false;
            break;
          case '>10000':
            if (starCount <= 10000) return false;
            break;
          case '>50000':
            if (starCount <= 50000) return false;
            break;
        }
      }

      return true;
    });
  }
}
