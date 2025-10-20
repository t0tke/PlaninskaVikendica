import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetaljiPageComponent } from './detalji-page.component';

describe('DetaljiPageComponent', () => {
  let component: DetaljiPageComponent;
  let fixture: ComponentFixture<DetaljiPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetaljiPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetaljiPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
