import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';

export function createDebouncedStream(
  input$: Observable<string>,
  debounceMs = 300
): Observable<string> {
  return input$.pipe(
    filter(q => !!q && q.trim().length > 0),
    debounceTime(debounceMs),
    distinctUntilChanged()
  );
}
