import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) { }
  getPokemonList(limit: number = 20, offset: number = 0) {
    return this.http.get(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`).pipe(
      switchMap((res: any) => {
        const requests = res.results.map((pokemon: any) => this.http.get(pokemon.url));
        return forkJoin(requests);
      })
    );
  }

  getPokemonByName(name: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/pokemon/${name.toLocaleLowerCase()}`);
  }

  getTypes(): Observable<any> {
    return this.http.get(`${this.baseUrl}/type`);
  }
  getPokemonByType(type: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/type/${type}`).pipe(
      switchMap((res: any) => {
        const requests = res.pokemon.map((p: any) => this.http.get(p.pokemon.url));
        return forkJoin(requests);
      })
    );
  }


  getPokemonDetails(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/pokemon/${id}`);
  }
}
