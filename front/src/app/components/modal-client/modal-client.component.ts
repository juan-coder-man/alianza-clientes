import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Cliente } from 'src/app/models/cliente.model';
import { ClienteService } from 'src/app/services/cliente.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-modal-client',
  templateUrl: './modal-client.component.html',
  styleUrls: ['./modal-client.component.scss'],
})
export class ModalClientComponent implements OnInit {
  @Input() title!: string;
  @Input() onDisplay!: boolean;
  @Input() idToUpdate!: number;
  @Output() showModalChange = new EventEmitter<Cliente>();
  cliente: Cliente = new Cliente();

  miFormulario: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private clienteService: ClienteService
  ) {
    this.miFormulario = this.formBuilder.group({
      sharedKey: ['', Validators.maxLength(15)],
      businessId: ['', Validators.maxLength(25)],
      email: ['', [Validators.email, Validators.maxLength(35)]],
      phone: ['', [Validators.minLength(7), Validators.maxLength(10)]],
      dateAdded: [''],
    });
  }

  ngOnInit(): void {
    if (this.onDisplay) {
      Object.keys(this.miFormulario.controls).forEach((key) => {
        this.miFormulario.get(key)!.setValidators(Validators.required);
        this.miFormulario.get(key)!.updateValueAndValidity();
        this.miFormulario.updateValueAndValidity();
      });
    }
    if (this.idToUpdate) {
      this.searchClienteById();
    }
  }

  searchClienteById() {
    this.clienteService.findById(this.idToUpdate).subscribe((cliente) => {
      this.cliente.id = cliente.id;
      this.miFormulario.patchValue({
        sharedKey: cliente.sharedKey,
        businessId: cliente.businessId,
        email: cliente.email,
        phone: cliente.phone,
        dateAdded: cliente.dateAdded,
      });
    });
  }

  closeModal() {
    this.showModalChange.emit();
  }

  onSubmit() {
    if (this.onDisplay) {
      if (this.miFormulario.valid) {
        this.asignarValoresToClient();
        this.showModalChange.emit(this.cliente);
      } else {
        Swal.fire(
          ``,
          `Para crear un cliente debes diligenciar todo el formulario correctamente. ¡Verifica los campos y vuelve a intentarlo!`,
          'warning'
        );
      }
    } else {
      this.asignarValoresToClient();
      this.showModalChange.emit(this.cliente);
    }
  }

  asignarValoresToClient() {
    this.cliente.sharedKey = this.miFormulario.value.sharedKey;
    this.cliente.businessId = this.miFormulario.value.businessId;
    this.cliente.email = this.miFormulario.value.email;
    this.cliente.phone = this.miFormulario.value.phone;
    this.cliente.dateAdded = this.miFormulario.value.dateAdded;
  }
}
