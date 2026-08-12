package com.example.demo.service;

import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.entity.Cliente;
import com.example.demo.repository.ClienteRepository;

@Service
public class ClienteServiceImpl implements ClienteService {
	
	@Autowired
	private ClienteRepository clienteRepository;

	@Override
	public List<Cliente> findAll() {
		return clienteRepository.findAll();
	}

	@Override
	public Cliente findById(int id) {
		return clienteRepository.findById(id).orElse(null);
	}
	
	@Override
	public List<Cliente> findBySharedKey(String sharedKey) {
		return clienteRepository.findBySharedKey(sharedKey);
	}
	
	@Override
	public List<Cliente> advancedQuery(String sharedKey, String businessId, String email, String phone, Date dateAdded) {
	    return clienteRepository.advancedQuery(sharedKey, businessId, email, phone, dateAdded);
	}

	@Override
	public Cliente save(Cliente cliente) {
		return clienteRepository.save(cliente);
	}

	@Override
	public Cliente update(int id, Cliente cliente) {
		cliente.setId(id);
		return clienteRepository.save(cliente);
	}

	@Override
	public void deleteById(int id) {
		clienteRepository.deleteById(id);
	}

}
