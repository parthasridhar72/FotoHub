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

  it('should upload all selected files as multipart image fields', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const http = TestBed.inject(HttpTestingController);
    const apiBaseUrl = environment.apiBaseUrl.replace(/\/+$/, '');
    http.expectOne(`${apiBaseUrl}/files`).flush({ status: 'success', data: [] });

    const firstFile = new File(['first'], 'first.png', { type: 'image/png' });
    const secondFile = new File(['second'], 'second.jpg', { type: 'image/jpeg' });
    const selectedFiles = new DataTransfer();
    selectedFiles.items.add(firstFile);
    selectedFiles.items.add(secondFile);

    fixture.componentInstance.onFileSelected(selectedFiles.files);

    const request = http.expectOne(`${apiBaseUrl}/upload`);
    expect(request.request.method).toBe('POST');
    expect((request.request.body as FormData).getAll('image')).toEqual([firstFile, secondFile]);
    request.flush({ status: 'success', message: 'Files uploaded successfully' });
    expect(fixture.componentInstance.uploadSuccessMessage).toBe('Files uploaded successfully');
  });

  it('should open and close the upload dialog', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne(`${environment.apiBaseUrl.replace(/\/+$/, '')}/files`)
      .flush({ status: 'success', data: [] });

    const compiled = fixture.nativeElement as HTMLElement;
    const dialog = compiled.querySelector('dialog');
    const openButton = compiled.querySelector<HTMLButtonElement>('[aria-label="Open upload dialog"]');

    openButton?.click();
    expect(dialog?.open).toBeTrue();

    compiled.querySelector<HTMLButtonElement>('[aria-label="Close"]')?.click();
    expect(dialog?.open).toBeFalse();
  });
});
