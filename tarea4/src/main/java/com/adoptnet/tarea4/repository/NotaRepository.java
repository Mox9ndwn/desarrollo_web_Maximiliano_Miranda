package com.adoptnet.tarea4.repository;

import com.adoptnet.tarea4.model.Nota;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotaRepository extends JpaRepository<Nota, Integer> {
    
    // Obtener todas las notas de un aviso específico
    List<Nota> findByAvisoId(Integer avisoId);
    
    // Calcular promedio de notas para un aviso
    @Query("SELECT AVG(n.nota) FROM Nota n WHERE n.avisoId = :avisoId")
    Double calcularPromedioByAvisoId(@Param("avisoId") Integer avisoId);
}