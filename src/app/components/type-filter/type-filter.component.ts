import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-type-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './type-filter.component.html',
  styleUrls: ['./type-filter.component.css']
})
export class TypeFilterComponent implements OnInit {
  @Output() typeSelected = new EventEmitter<string>();
  types: any[] = [];

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.pokemonService.getTypes().subscribe((data: any) => {
      this.types = data.results;
    });
  }

  onFilter(type: string) {
    this.typeSelected.emit(type);
  }
}