package com.adoptnet.tarea4.repository;

import com.adoptnet.tarea4.model.AvisoAdopcion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AvisoAdopcionRepository extends JpaRepository<AvisoAdopcion, Integer> {
    // Spring Data JPA genera automáticamente los métodos básicos
}