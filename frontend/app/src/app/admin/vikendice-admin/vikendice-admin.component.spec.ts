import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VikendiceAdminComponent } from './vikendice-admin.component';

describe('VikendiceAdminComponent', () => {
  let component: VikendiceAdminComponent;
  let fixture: ComponentFixture<VikendiceAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VikendiceAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VikendiceAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
