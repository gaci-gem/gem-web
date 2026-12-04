import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AppVersion, VersionService } from '@core/services/version';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss'],
  imports: [
    CommonModule
  ]
})
export class Footer implements OnInit {
  versionInfo?: AppVersion;
  isProdBuild = false;
  mostrarFuegosArtificiales = false;
  particulas: { x: number; y: number; delay: number; color: string }[] = [];
  private clicksVersion = 0;
  private readonly coloresFuegos = ['#ff4d6d', '#ffd166', '#06d6a0', '#4cc9f0', '#f72585'];

  constructor(
    private versionService: VersionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.versionService.getVersion().subscribe(data => {
      this.versionInfo = data;
      this.cdr.detectChanges();
    });

    this.versionService.getRuntimeConfig().subscribe(config => {
      this.isProdBuild = config.environment?.toLowerCase() === 'prod';
      this.cdr.detectChanges();
    });
  }

  registrarClickVersion(): void {
    this.clicksVersion++;

    if (this.clicksVersion < 10) return;

    this.clicksVersion = 0;
    this.particulas = Array.from({ length: 180 }, (_, indice) => ({
      x: 8 + Math.random() * 84,
      y: 8 + Math.random() * 72,
      delay: (indice % 15) * 35,
      color: this.coloresFuegos[indice % this.coloresFuegos.length],
    }));
    this.mostrarFuegosArtificiales = true;

    window.setTimeout(() => {
      this.mostrarFuegosArtificiales = false;
      this.cdr.detectChanges();
    }, 5000);
  }
}
