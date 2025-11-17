package com.adoptnet.tarea4.service;

import com.adoptnet.tarea4.model.Nota;
import com.adoptnet.tarea4.repository.NotaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotaService {
    
    @Autowired
    private NotaRepository notaRepository;
    

     // Obtiene todas las notas de un aviso
    public List<Nota> obtenerNotasPorAviso(Integer avisoId) {
        return notaRepository.findByAvisoId(avisoId);
    }
    

     // Calcula el promedio de notas de un aviso
     // Retorna null si no hay notas
    public Double calcularPromedio(Integer avisoId) {
        Double promedio = notaRepository.calcularPromedioByAvisoId(avisoId);
        if (promedio != null) {
            // Redondear a 1 decimal
            return Math.round(promedio * 10.0) / 10.0;
        }
        return null;
    }
    

     // Agrega una nueva nota a un aviso
     // Valida que la nota esté entre 1 y 7
    @Transactional
    public Nota agregarNota(Integer avisoId, Integer notaValor) throws IllegalArgumentException {
        // Validar nota
        if (notaValor < 1 || notaValor > 7) {
            throw new IllegalArgumentException("La nota debe estar entre 1 y 7");
        }
        
        Nota nota = new Nota(avisoId, notaValor);
        return notaRepository.save(nota);
    }
}