import { Component, OnInit, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import colorData from '../../../shared/json/colors.json';
import { ColorItem } from './color-item/color-item/color-item';

@Component({
  selector: 'app-colors',
  imports: [ColorItem, FormsModule],
  templateUrl: './colors.html',
  styleUrl: './colors.css',
})
export class Colors implements OnInit {
  colorJSON = colorData;
  jsonData = { key: '', value: '' };
  colorsArray: { key: string; value: string }[] = [];
  searchTerm = signal('');

  filteredColors = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) {
      return this.colorsArray;
    }
    return this.colorsArray.filter(
      (color) => color.key.toLowerCase().includes(term) || color.value.toLowerCase().includes(term)
    );
  });

  ngOnInit(): void {
    this.colorsArray = Object.entries(this.colorJSON).map(([key, value]) => ({ key, value }));
  }
}
