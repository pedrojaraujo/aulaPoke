import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-detail.component.html',
  styleUrls: ['./pokemon-detail.component.css']
})
export class PokemonDetailComponent implements OnInit {
  public pokemon: any | null = null;

  constructor(private route: ActivatedRoute, private pokemonService: PokemonService) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.pokemonService.getPokemonDetails(id).subscribe(data => {
        this.pokemon = data;
      });
    }
  }

  public get typesList(): string {
    return this.pokemon?.types?.map((t: any) => t.type.name).join(', ') ?? '';
  }

  public get abilitiesList(): string {
    return this.pokemon?.abilities?.map((a: any) => a.ability.name).join(', ') ?? '';
  }
}