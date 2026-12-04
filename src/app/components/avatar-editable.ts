import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIcon } from '@ng-icons/core';

@Component({
    selector: 'app-avatar-editable',
    standalone: true,
    imports: [CommonModule, NgIcon],
    template: `
        <div class="position-relative d-inline-block avatar-container" 
             (mouseenter)="showButton = true" 
             (mouseleave)="showButton = false">
            <img [src]="imageSrc" 
                 class="rounded-circle" 
                 [width]="size" 
                 [height]="size" 
                 [alt]="alt">
            @if (mostrarGorroFestivo()) {
                <svg class="gorro-festivo" viewBox="0 0 48 32" aria-hidden="true" style="stroke:#171717;stroke-width:.8;stroke-linejoin:round">
                    <path d="M7 25C11 15 17 7 27 3c4 6 8 13 14 22H7Z" fill="#d93445"/>
                    <path d="M3 24h42v7H3z" fill="#fff"/>
                    <circle cx="28" cy="4" r="4" fill="#fff"/>
                </svg>
            }
            @if (editable && showButton) {
                <button 
                    class="btn btn-primary btn-sm rounded-circle position-absolute edit-button"
                    (click)="onEdit()"
                    type="button">
                    <ng-icon name="lucidePencil" size="16" />
                </button>
            }
        </div>
    `,
    styles: [`
        .avatar-container {
            cursor: pointer;
        }
        .edit-button {
            bottom: 5px;
            right: 5px;
            width: 32px;
            height: 32px;
            padding: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        .gorro-festivo {
            position: absolute;
            width: 120px;
            height: 86px;
            top: -45px;
            right: -18px;
            transform: rotate(20deg);
            pointer-events: none;
        }
    `]
})
export class AvatarEditableComponent {
    @Input() imageSrc: string = 'assets/images/users/User-1.png';
    @Input() size: number = 120;
    @Input() alt: string = 'Foto de perfil';
    @Input() editable: boolean = false;
    @Output() edit = new EventEmitter<void>();

    showButton = false;

    mostrarGorroFestivo(): boolean {
        const hoy = new Date();
        const mes = hoy.getMonth();
        const dia = hoy.getDate();
        return (mes === 11 && dia >= 18) || (mes === 0 && dia <= 7);
    }

    onEdit() {
        this.edit.emit();
    }
}
