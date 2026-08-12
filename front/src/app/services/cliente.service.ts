import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Cliente } from '../models/cliente.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private URL_API = `${environment.URL_API}/clientes`;

  private MisClientes: Cliente[] = [];
  private MisClientesObservados = new BehaviorSubject<Cliente[]>([]);
  public MisClientesObservados$ = this.MisClientesObservados.asObservable();

  constructor(private http: HttpClient) {}

  findAll(): Observable<Cliente[]> {
    const url = `${this.URL_API}/all`;
    return this.http.get<Cliente[]>(url);
  }

  findById(id: number): Observable<Cliente> {
    const url = `${this.URL_API}/find-by-id/${id}`;
    return this.http.get<Cliente>(url);
  }

  findBySharedKey(sharedKey: string): Observable<Cliente[]> {
    const url = `${this.URL_API}/find-by-sharedkey`;
    let params = new HttpParams();
    if (sharedKey) {
      params = params.set('sharedKey', sharedKey);
    }
    return this.http.get<Cliente[]>(url, {params});
  }

  public advancedQuery(cliente: Cliente): Observable<Cliente[]> {
    const url = `${this.URL_API}/advanced-query`;
    let params = new HttpParams();
    if (cliente.sharedKey) {
      params = params.set('sharedKey', cliente.sharedKey);
    }
    if (cliente.businessId) {
      params = params.set('businessId', cliente.businessId);
    }
    if (cliente.email) {
      params = params.set('email', cliente.email);
    }
    if (cliente.phone) {
      params = params.set('phone', cliente.phone);
    }
    if (cliente.dateAdded) {
      params = params.set('dateAdded', cliente.dateAdded.toString());
    }
    return this.http.get<Cliente[]>(url, { params });
  }

  create(cliente: Cliente): Observable<Cliente> {
    const url = `${this.URL_API}/create-one`;
    return this.http.post<Cliente>(url, cliente);
  }

  update(id: number, cliente: Cliente): Observable<Cliente> {
    const url = `${this.URL_API}/update/${id}`;
    return this.http.put<Cliente>(url, cliente);
  }

  deleteById(id: number): Observable<void> {
    const url = `${this.URL_API}/delete/${id}`;
    return this.http.delete<void>(url);
  }

  setClients(clientes: Cliente[]) {
    this.MisClientes.splice(0, this.MisClientes.length);
    this.MisClientes.push(...clientes);
    this.MisClientesObservados.next(this.MisClientes);
  }

  addCliente(cliente: Cliente) {
    this.MisClientes.push(cliente);
    this.MisClientesObservados.next(this.MisClientes);
  }

  deleteCliente(cliente: Cliente) {
    let i = this.MisClientes.indexOf(cliente);
    this.MisClientes.splice(i, 1);
    this.MisClientesObservados.next(this.MisClientes);
  }

  reemplazarCliente(cliente: Cliente) {
    let index = this.MisClientes.findIndex(c => c.id === cliente.id);
    this.MisClientes[index] = cliente;
    this.MisClientesObservados.next(this.MisClientes);
  }
}
