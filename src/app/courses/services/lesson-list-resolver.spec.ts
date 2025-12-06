import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { lessonListResolver } from './lesson-list-resolver';

describe('lessonListResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) => 
      TestBed.runInInjectionContext(() => lessonListResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
