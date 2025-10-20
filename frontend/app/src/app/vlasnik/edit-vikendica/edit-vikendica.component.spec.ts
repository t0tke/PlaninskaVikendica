import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditVikendicaComponent } from './edit-vikendica.component';

describe('EditVikendicaComponent', () => {
  let component: EditVikendicaComponent;
  let fixture: ComponentFixture<EditVikendicaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditVikendicaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditVikendicaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
