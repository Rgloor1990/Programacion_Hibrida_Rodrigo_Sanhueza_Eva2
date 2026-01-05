import { TestBed } from '@angular/core/testing';

import { DatabaseServicio } from './database';

describe('Database', () => {
  let service: DatabaseServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatabaseServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
