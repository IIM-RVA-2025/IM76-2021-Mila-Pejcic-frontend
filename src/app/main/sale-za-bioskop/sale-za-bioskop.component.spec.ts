import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaleZaBioskopComponent } from './sale-za-bioskop.component';

describe('SaleZaBioskopComponent', () => {
  let component: SaleZaBioskopComponent;
  let fixture: ComponentFixture<SaleZaBioskopComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SaleZaBioskopComponent]
    });
    fixture = TestBed.createComponent(SaleZaBioskopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
