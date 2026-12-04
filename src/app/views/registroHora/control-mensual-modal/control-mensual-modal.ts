import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ControlMensualUsuario } from '@core/interfaces/registro-hora';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig } from 'primeng/dynamicdialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-control-mensual-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, InputTextModule, SelectModule, TableModule],
  template: `
    <div class="d-flex gap-2 mb-3">
      <input pInputText type="text" [(ngModel)]="filtro" placeholder="Buscar usuario..." class="flex-grow-1" />
      <p-select [options]="estados" [(ngModel)]="estadoFiltro" optionLabel="label" optionValue="value" placeholder="Filtrar por estado" [showClear]="true" />
    </div>
    <p-table [value]="usuariosVisibles" size="small" [scrollable]="true" [paginator]="true" [rows]="10" [rowsPerPageOptions]="[10, 25, 50]" [tableStyle]="{ 'min-width': '75rem' }" currentPageReportTemplate="Mostrando {first} a {last} de {totalRecords} usuarios" [showCurrentPageReport]="true">
      <ng-template #header><tr><th>Ignorar</th><th>Usuario</th><th>Días hábiles</th><th>Cargados</th><th>Faltantes</th><th>Horas</th><th>Días adicionales</th><th>Estado</th></tr></ng-template>
      <ng-template #body let-item><tr>
        <td><p-button [text]="true" [icon]="ignorados.has(item.usuario.id) ? 'pi pi-eye-slash' : 'pi pi-eye'" [attr.aria-label]="ignorados.has(item.usuario.id) ? 'Incluir usuario' : 'Ignorar usuario'" (onClick)="alternarIgnorado(item.usuario.id)" /></td>
        <td>{{ item.usuario.apellido }}, {{ item.usuario.nombre }}</td><td>{{ item.diasLaborales }}</td><td>{{ item.diasCargados }}</td><td>{{ item.diasFaltantes.length }}</td><td>{{ item.totalHorasFormateadas }}</td><td>{{ item.diasFueraDeCalendario.length }}</td><td>{{ textoEstado(item) }}</td>
      </tr></ng-template>
      <ng-template #emptymessage><tr><td colspan="8" class="text-center py-3">No hay usuarios para mostrar.</td></tr></ng-template>
    </p-table>
  `,
})
export class ControlMensualModal {
  private readonly config = inject(DynamicDialogConfig);
  readonly usuarios: ControlMensualUsuario[] = this.config.data?.usuarios ?? [];
  readonly ignorados = new Set<string>();
  filtro = '';
  estadoFiltro: ControlMensualUsuario['estado'] | null = null;
  readonly estados = [
    { label: 'Carga completa', value: 'completa' as const },
    { label: 'Días faltantes', value: 'dias-faltantes' as const },
    { label: 'Sin carga', value: 'sin-carga' as const },
  ];

  get usuariosVisibles(): ControlMensualUsuario[] {
    const filtro = this.filtro.trim().toLocaleLowerCase();
    return this.usuarios.filter(item => {
      if (this.ignorados.has(item.usuario.id)) return false;
      if (this.estadoFiltro && item.estado !== this.estadoFiltro) return false;
      if (!filtro) return true;
      const usuario = item.usuario;
      return `${usuario.nombre} ${usuario.apellido} ${usuario.usuario}`.toLocaleLowerCase().includes(filtro);
    });
  }

  alternarIgnorado(usuarioId: string): void {
    this.ignorados.has(usuarioId) ? this.ignorados.delete(usuarioId) : this.ignorados.add(usuarioId);
  }

  textoEstado(item: ControlMensualUsuario): string {
    return item.estado === 'completa' ? 'Carga completa' : item.estado === 'sin-carga' ? 'Sin carga' : 'Días faltantes';
  }
}
