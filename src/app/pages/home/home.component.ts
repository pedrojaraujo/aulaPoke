import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { TypeFilterComponent } from '../../components/type-filter/type-filter.component';
import { PokemonCardComponent } from '../../components/pokemon-card/pokemon-card.component';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, TypeFilterComponent, PokemonCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  pokemons: any[] = [];
  loading = false;

  private query = '';
  private selectedType = '';

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.loadInitial();
  }

  onSearch(term: string) {
    this.query = (term || '').toLowerCase().trim();
  }

  onTypeSelected(type: string) {
    this.selectedType = type || '';
  }

  get visiblePokemons(): any[] {
    return this.pokemons.filter(p => {
      const nameOk = !this.query || p.name?.toLowerCase().includes(this.query);
      const typeOk = !this.selectedType || p.types?.some((t: any) => t.type?.name === this.selectedType);
      return nameOk && typeOk;
    });
  }

  private loadInitial(): void {
    this.loading = true;
    // Carrega os 50 primeiros usando getPokemonDetails que já existe no serviço
    const max = 50;
    let loaded = 0;
    for (let id = 1; id <= max; id++) {
      this.pokemonService.getPokemonDetails(String(id)).subscribe({
        next: (p) => this.pokemons.push(p),
        error: () => {},
        complete: () => {
          loaded++;
          if (loaded === max) this.loading = false;
        }
      });
    }
  }
}