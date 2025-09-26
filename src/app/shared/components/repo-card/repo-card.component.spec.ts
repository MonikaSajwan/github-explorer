import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepoCardComponent } from './repo-card.component';
import { provideMockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Repo } from 'src/app/core/models/repository.model';

describe('RepoCardComponent', () => {
  let component: RepoCardComponent;
  let fixture: ComponentFixture<RepoCardComponent>;
const mockRepo: Repo = {
  id: 1,
  name: 'test',
  full_name: 'test/repo',
  description: 'A mock repo',
  stargazers_count: 42,
  forks_count: 5,   // 👈 add this
  owner: {
    login: 'testuser',
    avatar_url: 'http://example.com/avatar.png'
  },
  language: 'TypeScript'
};

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],  
      declarations: [RepoCardComponent],
       providers: [provideMockStore({ initialState: { favorites: { ids: [], entities: {} } } })]

    });
    fixture = TestBed.createComponent(RepoCardComponent);
    component = fixture.componentInstance;
      component.repo = mockRepo;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
