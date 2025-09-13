import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenorNumero } from './menor-numero';

describe('MenorNumero', () => {
  let component: MenorNumero;
  let fixture: ComponentFixture<MenorNumero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenorNumero]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenorNumero);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
