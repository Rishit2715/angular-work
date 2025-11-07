import { Injectable, signal, computed } from '@angular/core';
import { Movie } from '../components/models/movie.interface';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private _movies = signal<Movie[]>([]);
  private _selectedMovie = signal<Movie | null>(null);

  readonly movies = this._movies.asReadonly();
  readonly selectedMovie = this._selectedMovie.asReadonly();

  readonly movieCount = computed(() => this._movies().length);
  readonly hasMovies = computed(() => this._movies().length > 0);
  readonly selectedMovieTitle = computed(() => this._selectedMovie()?.title || 'No movie selected');

  addMovie(movie: Omit<Movie, 'id'>): void {
    const newMovie: Movie = {
      ...movie,
      id: this.generateId()
    };

    this._movies.update(movies => [...movies, newMovie]);
    console.log('Movie added successfully:', newMovie);
  }

  deleteMovie(id: number): void {
    this._movies.update(movies => movies.filter(m => m.id !== id));

    if (this._selectedMovie()?.id === id) {
      this._selectedMovie.set(null);
    }
  }

  selectMovie(id: number): void {
    const movie = this._movies().find(m => m.id === id);
    if (!movie) {
      throw new Error('Movie not found');
    }

    this._selectedMovie.set(movie);
    console.log('Movie selected:', movie.title);
  }

  clearSelection(): void {
    this._selectedMovie.set(null);
  }

  private generateId(): number {
    const existingIds = this._movies().map(m => m.id);
    return existingIds.length > 0 ? Math.max(...existingIds) + 1 : 1;
  }
}
