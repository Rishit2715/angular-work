import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { AddMovieFormComponent } from './components/add-movie-form/add-movie-form';
import { MovieListComponent } from './components/movie-list/movie-list';
import { MovieService } from './services/movie.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AddMovieFormComponent, MovieListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  private movieService = inject(MovieService);

  // Expose service signals as component properties
  movies = this.movieService.movies;
  selectedMovie = this.movieService.selectedMovie;
  movieCount = this.movieService.movieCount;
  hasMovies = this.movieService.hasMovies;
  selectedMovieTitle = this.movieService.selectedMovieTitle;

  // Method to clear selection (used in template)
  clearSelection(): void {
    this.movieService.clearSelection();
  }
}