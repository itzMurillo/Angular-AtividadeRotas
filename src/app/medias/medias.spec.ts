import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Medias } from './medias';

describe('Medias', () => {
  let component: Medias;
  let fixture: ComponentFixture<Medias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Medias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Medias);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
