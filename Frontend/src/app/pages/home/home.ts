import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-home',
  imports: [RouterModule,MatButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
