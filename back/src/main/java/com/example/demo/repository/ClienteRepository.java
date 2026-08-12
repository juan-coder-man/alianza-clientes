package com.example.demo.repository;

import java.util.Date;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.entity.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Integer> {
	@Query("SELECT c FROM Cliente c WHERE "
            + "c.sharedKey = :sharedKey OR :sharedKey IS NULL")
	List<Cliente> findBySharedKey(@Param("sharedKey") String sharedKey);
	
	@Query("SELECT c FROM Cliente c WHERE "
            + "(:sharedKey IS NULL OR c.sharedKey = :sharedKey) AND "
            + "(:businessId IS NULL OR c.businessId = :businessId) AND "
            + "(:email IS NULL OR c.email = :email) AND "
            + "(:phone IS NULL OR c.phone = :phone) AND "
            + "(:dateAdded IS NULL OR c.dateAdded = :dateAdded)")
    List<Cliente> advancedQuery(
            @Param("sharedKey") String sharedKey,
            @Param("businessId") String businessId,
            @Param("email") String email,
            @Param("phone") String phone,
			@Param("dateAdded") Date dateAdded);
}
