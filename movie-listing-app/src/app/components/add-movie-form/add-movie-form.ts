import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../models/movie.interface';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-add-movie-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-movie-form.html',
  styleUrls: ['./add-movie-form.css']
})
export class AddMovieFormComponent {
  private movieService = inject(MovieService);

  title = '';
  year!: number;
  actors = '';
  movieImgUrl = '';

  addMovie() {
    const newMovie = {
      title: this.title,
      year: this.year,
      actors: this.actors.split(',').map(a => a.trim()),
      movieImgUrl: this.movieImgUrl
    };

    this.movieService.addMovie(newMovie);

    this.title = '';
    this.year = 0;
    this.actors = '';
    this.movieImgUrl = '';
  }
}