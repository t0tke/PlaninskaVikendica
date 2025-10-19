import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VikendiceGridComponent } from './vikendice-grid.component';

describe('VikendiceGridComponent', () => {
  let component: VikendiceGridComponent;
  let fixture: ComponentFixture<VikendiceGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VikendiceGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VikendiceGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
