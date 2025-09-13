import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificarImpar } from './verificar-impar';

describe('VerificarImpar', () => {
  let component: VerificarImpar;
  let fixture: ComponentFixture<VerificarImpar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerificarImpar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerificarImpar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
