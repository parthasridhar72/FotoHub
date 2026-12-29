import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { environment } from '../environments/environment';

interface ImageItem {
  imgUrl: string;
  alt: string;
}

interface ImagesResponse {
  status: string;
  data: ImageItem[];
}

interface UploadResponse {
  status: string;
  message: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'FH_UI';

  storageUsed = 10;
  storageAvl = 15

  placeHolderTitle : string = "Search \"My Image\""

  userImages: ImageItem[] = [];
  imageLoadError = '';

  constructor(private http: HttpClient) {}

  apiBaseUrl = environment.apiBaseUrl.replace(/\/+$/, '');
  uploadSuccessMessage = "";
  uploadErrorMessage = "";

  ngOnInit(): void {

    this.http.get<ImagesResponse>(`${this.apiBaseUrl}/files`).subscribe({
      next: (response) => {
        this.userImages = response.data.map((image) => ({
          ...image,
          imgUrl: new URL(image.imgUrl, this.apiBaseUrl || window.location.origin).toString()
        }));
      },
      error: (error: unknown) => {
        console.error('Failed to load images from the API', error);
        this.imageLoadError = 'Unable to load images.';
      }
    });
  }

  changePlaceHolderTitle() {
    this.placeHolderTitle = "Search your photos and memories"
  }

  onFileSelected(files: FileList | null): void {
    this.uploadSuccessMessage = '';
    this.uploadErrorMessage = '';

    if (!files || files.length === 0) {
      this.uploadErrorMessage = 'Select at least one image to upload.';
      return;
    }

    const formData = new FormData();
    for (let index = 0; index < files.length; index += 1) {
      formData.append('image', files[index]);
    }

    this.http.post<UploadResponse>(`${this.apiBaseUrl}/upload`, formData)
      .subscribe({
        next: (response : any) => {
          this.uploadSuccessMessage = response.message;
        },
        error: (error) => {
          this.uploadErrorMessage = error.error?.message || error.message || 'Unable to upload files.';
        }
      });
  }
}
