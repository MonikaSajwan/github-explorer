import { of } from 'rxjs';
import { createDebouncedStream } from './search.helper';

it('should emit only the last debounced value', (done) => {
  const result: string[] = [];
  createDebouncedStream(of('angular','angular','react'), 1).subscribe({
    next: v => result.push(v),
    complete: () => {
      expect(result).toEqual(['react']); // ✅ only last survives
      done();
    }
  });
});
