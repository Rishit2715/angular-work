import { Component, inject, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../models/movie.interface';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-list.html',
  styleUrls: ['./movie-list.css']
})
export class MovieListComponent {
  movies = input<Movie[]>([]);
  private movieService = inject(MovieService);

  onDelete(id: number) {
    this.movieService.deleteMovie(id);
  }

  onSelect(id: number) {
    this.movieService.selectMovie(id);
  }
}