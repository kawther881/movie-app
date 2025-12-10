import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Movie } from '../interfaces/movie';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
    private http=inject(HttpClient)
    private apiKey=environment.apiKey
    public wishList:Movie[]=[]

    public movieList:Movie[]=[]

    getMovieList():Observable<Movie[]>{
     return this.http.get(
      `https://api.themoviedb.org/3/movie/now_playing?api_key=${this.apiKey}`).pipe(
        map((Response:any)=>Response.results)
      )
    }
  getMovieById(id:number):Observable<Movie>{
    return this.http.get(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${this.apiKey}`).pipe(
        map((Response:any)=>Response)
    )

  }
}
