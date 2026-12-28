import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { environment } from '../environments/environment';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        RouterTestingModule
      ],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'FH_UI'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('FH_UI');
  });

  it('should request images from the API and use the API origin for image URLs', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const apiBaseUrl = environment.apiBaseUrl.replace(/\/+$/, '');
    const request = TestBed.inject(HttpTestingController).expectOne(`${apiBaseUrl}/files`);
    expect(request.request.method).toBe('GET');
    request.flush({
      status: 'success',
      data: [{ imgUrl: '/images/photo.jpg', alt: 'Test photo' }]
    });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const image = compiled.querySelector('img');
    expect(image?.getAttribute('src')).toBe(`${apiBaseUrl}/images/photo.jpg`);
    expect(image?.getAttribute('alt')).toBe('Test photo');
  });
});
