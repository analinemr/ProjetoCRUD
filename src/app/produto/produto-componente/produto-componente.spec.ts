import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdutoComponente } from './produto-componente';

describe('ClienteComponente', () => {
  let component: ProdutoComponente;
  let fixture: ComponentFixture<ProdutoComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdutoComponente],
    }).compileComponents();

    fixture = TestBed.createComponent(ProdutoComponente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
