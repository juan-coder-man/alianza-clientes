package com.example.demo.service;

import java.util.Date;
import java.util.List;

import com.example.demo.entity.Cliente;

public interface ClienteService {
	List<Cliente> findAll();

	List<Cliente> findBySharedKey(String sharedKey);

	List<Cliente> advancedQuery(String sharedKey, String businessId, String email, String phone, Date dateAdded);

	Cliente findById(int id);

	Cliente save(Cliente cliente);

	Cliente update(int id, Cliente cliente);

	void deleteById(int id);
}
