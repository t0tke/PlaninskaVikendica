import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateVikendicaComponent } from './create-vikendica.component';

describe('CreateVikendicaComponent', () => {
  let component: CreateVikendicaComponent;
  let fixture: ComponentFixture<CreateVikendicaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateVikendicaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateVikendicaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
