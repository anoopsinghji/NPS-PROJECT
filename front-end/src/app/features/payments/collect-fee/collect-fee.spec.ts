import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollectFee } from './collect-fee';

describe('CollectFee', () => {
  let component: CollectFee;
  let fixture: ComponentFixture<CollectFee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollectFee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollectFee);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
