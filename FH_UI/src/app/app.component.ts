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

  ngOnInit(): void {
    const apiBaseUrl = environment.apiBaseUrl.replace(/\/+$/, '');

    this.http.get<ImagesResponse>(`${apiBaseUrl}/files`).subscribe({
      next: (response) => {
        this.userImages = response.data.map((image) => ({
          ...image,
          imgUrl: new URL(image.imgUrl, apiBaseUrl || window.location.origin).toString()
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
}
