import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultaProduto } from './consulta-produto';

describe('ConsultaProduto', () => {
  let component: ConsultaProduto;
  let fixture: ComponentFixture<ConsultaProduto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultaProduto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultaProduto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
