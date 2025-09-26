import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookmarksComponent } from './bookmarks.component';
import { provideMockStore } from '@ngrx/store/testing';
import { FormsModule } from '@angular/forms';
import { BookmarkFilterPipe } from 'src/app/shared/pipes/bookmarks-filter.pipe';

describe('BookmarksComponent', () => {
  let component: BookmarksComponent;
  let fixture: ComponentFixture<BookmarksComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BookmarksComponent, BookmarkFilterPipe],
          imports: [FormsModule], 
        providers: [provideMockStore({ initialState: { favorites: { ids: [], entities: {} } } })]
    });
    fixture = TestBed.createComponent(BookmarksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
