import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EquipmentStateService } from '../../services/equipment-state.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class Navbar implements OnInit {
  protected readonly state = inject(EquipmentStateService);
  protected readonly theme = inject(ThemeService);

  ngOnInit(): void {}

  toggleTheme(): void {
    this.theme.toggle();
  }
}
