import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput, IonItem, IonLabel, 
  IonCardHeader, IonAvatar, IonCard, IonCardTitle, IonCardSubtitle, IonList, IonIcon, IonButtons 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [
    IonButtons, IonIcon, IonList, IonCardSubtitle, IonCardTitle, IonCard, IonAvatar, IonCardHeader, 
    IonLabel, IonItem, IonInput, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, 
    CommonModule, FormsModule
  ]
})
export class PerfilPage implements OnInit {

  // Variables del formulario
  nombre: string = '';
  telefono: string = '';
  correo: string = '';

  constructor(private router: Router) { }

  ngOnInit() {}

  // Método para regresar a la página de inicio
  regresar() {
    this.router.navigate(['/inicio']);
  }

  // Método para guardar cambios (simulado)
  guardarCambios() {
    console.log('Datos guardados:');
    console.log('Nombre:', this.nombre);
    console.log('Teléfono:', this.telefono);
    console.log('Correo:', this.correo);
    alert('¡Cambios guardados (simulado)!');
  }
}
