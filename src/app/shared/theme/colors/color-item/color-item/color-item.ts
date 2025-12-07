import { Component, input, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-color-item',
  imports: [],
  templateUrl: './color-item.html',
  styleUrl: './color-item.css',
})
export class ColorItem {
  private snackBar = inject(MatSnackBar);

  colorHex = input<string>('');
  colorName = input<string>('');

  async copyColorCode() {
    try {
      await navigator.clipboard.writeText(this.colorHex());
      this.snackBar.open('Copied color name to clipboard!', '', {
        duration: 2000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
      });
    } catch (err) {
      console.error('Failed to copy color code:', err);
      this.snackBar.open('Failed to copy color code', '', {
        duration: 2000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
      });
    }
  }
}
