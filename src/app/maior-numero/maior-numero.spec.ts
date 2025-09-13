import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaiorNumero } from './maior-numero';

describe('MaiorNumero', () => {
  let component: MaiorNumero;
  let fixture: ComponentFixture<MaiorNumero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaiorNumero]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaiorNumero);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
