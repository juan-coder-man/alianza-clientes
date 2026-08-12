import { Component, OnInit } from '@angular/core';
import { Cliente } from 'src/app/models/cliente.model';
import { ClienteService } from 'src/app/services/cliente.service';
import { CsvService } from 'src/app/services/csv.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.scss'],
})
export class ClientsComponent implements OnInit {
  clientes: Cliente[] = [];
  idToUpdate!: number;

  showModalAdvanceSearch = false;
  showModalCrear = false;
  showModalEditar = false;

  constructor(
    private clienteService: ClienteService,
    private csvService: CsvService
  ) {}

  ngOnInit(): void {
    this.clienteService.MisClientesObservados$.subscribe((data) => {
      this.clientes = data;
    });
    this.searchClients();
  }

  searchClients() {
    this.clienteService.findAll().subscribe((clientes) => {
      this.clienteService.setClients(clientes);
    });
  }

  searchClientsBySharedKey(sharedKey: string): void {
    this.clienteService.findBySharedKey(sharedKey).subscribe((clientes) => {
      this.clienteService.setClients(clientes);
    });
  }

  searchClientsByAdvancedQuery(cliente: Cliente) {
    this.clienteService.advancedQuery(cliente).subscribe((clientes) => {
      this.clienteService.setClients(clientes);
    });
  }

  createNewClient(cliente: Cliente){
    this.clienteService.create(cliente).subscribe(cliente => {
      this.clienteService.addCliente(cliente);
      Swal.fire(
        `${cliente.businessId}`,
        `Cliente creado exitosamente`,
        'success'
      );
    });
  }

  updateNewClient(id: number, cliente: Cliente){
    this.clienteService.update(id, cliente).subscribe(cliente => {
      this.clienteService.reemplazarCliente(cliente);
      Swal.fire(
        `${cliente.businessId}`,
        `Cliente actualizado exitosamente`,
        'success'
      );
    })
  }

  deleteClient(cliente: Cliente) {
    Swal.fire({
      title: `${cliente.businessId}`,
      text: 'Este cambio sera permanente. ¿seguro deseas eliminar este cliente?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Si, eliminar',
      cancelButtonText: 'No, cancelar',
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.clienteService.deleteById(cliente.id!).subscribe(() => {
          this.clienteService.deleteCliente(cliente);
          Swal.fire(
            `${cliente.businessId}`,
            `Cliente eliminado exitosamente`,
            'success'
          );
        });
      }
    });
  }

  exportCsv() {
    const data = this.clientes.map((cliente) => {
      return {
        id: cliente.id,
        sharedKey: cliente.sharedKey,
        businessId: cliente.businessId,
        email: cliente.email,
        phone: cliente.phone,
        dateAdded: cliente.dateAdded,
      };
    });
    const fileName = 'clientes.csv';
    this.csvService.exportToCsv(data, fileName);
  }

  openModalCrear() {
    this.showModalCrear = true;
  }
  closeModalCrear(client: Cliente) {
    if (client) {
      this.createNewClient(client);
    }
    this.showModalCrear = false;
  }

  openModalEditar(id: number) {
    this.idToUpdate = id;
    this.showModalEditar = true;
  }
  closeModalEditar(client: Cliente) {
    if (client) {
      this.updateNewClient(client.id!, client);
    }
    this.showModalEditar = false;
  }

  openModalAdvanceSearch() {
    this.showModalAdvanceSearch = true;
  }

  closeModalAdvanceSearch(client: Cliente) {
    if (!client) {
      client = new Cliente();
      this.searchClientsByAdvancedQuery(client);
      this.showModalAdvanceSearch = false;
    } else {
      this.searchClientsByAdvancedQuery(client);
    }
  }
}
