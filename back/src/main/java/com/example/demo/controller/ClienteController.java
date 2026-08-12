package com.example.demo.controller;

import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.Cliente;
import com.example.demo.service.ClienteService;

@RestController
@RequestMapping("/api/clientes")
public class ClienteController {

	@Autowired
	private ClienteService clienteService;

	@GetMapping("/all")
	public ResponseEntity<List<Cliente>> findAll() {
		System.out.println("Controlador: findAll");
		List<Cliente> clientes = clienteService.findAll();
		if (clientes.isEmpty()) {
			System.out.println("Controlador findAll vacio");
			return ResponseEntity.notFound().build();
		} else {
			System.out.println("Controlador findAll con respuesta");
			return ResponseEntity.ok(clientes);
		}
	}

	@GetMapping("/find-by-id/{id}")
	public ResponseEntity<Cliente> findById(@PathVariable int id) {
		System.out.println("Controlador: findById");
		Cliente cliente = clienteService.findById(id);
		if (cliente == null) {
			System.out.println("Controlador findById vacio");
			return ResponseEntity.notFound().build();
		} else {
			System.out.println("Controlador findById con respuesta");
			return ResponseEntity.ok(cliente);
		}
	}

	@GetMapping("/find-by-sharedkey")
	public ResponseEntity<List<Cliente>> findBySharedKey(
			@RequestParam(name = "sharedKey", required = false) String sharedKey) {
		System.out.println("Controlador: findBySharedKey");
		List<Cliente> clientes = clienteService.findBySharedKey(sharedKey);
		if (clientes.isEmpty()) {
			System.out.println("Controlador findBySharedKey vacio");
			return ResponseEntity.notFound().build();
		} else {
			System.out.println("Controlador findBySharedKey con respuesta");
			return ResponseEntity.ok(clientes);
		}
	}

	@GetMapping("/advanced-query")
	public ResponseEntity<List<Cliente>> buscarClientes(
			@RequestParam(name = "sharedKey", required = false) String sharedKey,
			@RequestParam(name = "businessId", required = false) String businessId,
			@RequestParam(name = "email", required = false) String email,
			@RequestParam(name = "phone", required = false) String phone,
			@RequestParam(name = "dateAdded", required = false) @DateTimeFormat(pattern = "yyyy-MM-dd") Date dateAdded) {
		System.out.println("Controlador: buscarClientes");
		List<Cliente> clientes = clienteService.advancedQuery(sharedKey, businessId, email, phone, dateAdded);
		if (clientes.isEmpty()) {
			System.out.println("Controlador buscarClientes vacio");
			return ResponseEntity.notFound().build();
		} else {
			System.out.println("Controlador buscarClientes con respuesta");
			return ResponseEntity.ok(clientes);
		}
	}

	@PostMapping("/create-one")
	public ResponseEntity<Cliente> create(@RequestBody Cliente cliente) {
		System.out.println("Controlador: create");
		try {
			Cliente nuevoCliente = clienteService.save(cliente);
			return ResponseEntity.created(null).body(nuevoCliente);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}

	@PutMapping("/update/{id}")
	public ResponseEntity<Cliente> update(@PathVariable int id, @RequestBody Cliente cliente) {
		System.out.println("Controlador: update");
		try {
			Cliente clienteActualizado = clienteService.update(id, cliente);
			return ResponseEntity.ok(clienteActualizado);
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}

	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> deleteById(@PathVariable int id) {
		System.out.println("Controlador: deleteById");
		try {
			clienteService.deleteById(id);
			return ResponseEntity.noContent().build();
		} catch (Exception e) {
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}

	@GetMapping("/test")
	public ResponseEntity<String> test() {
		return ResponseEntity.ok("HOLA");
	}
}
