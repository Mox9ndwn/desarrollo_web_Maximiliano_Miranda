package com.adoptnet.tarea4.controller;

import com.adoptnet.tarea4.dto.NotaResponse;
import com.adoptnet.tarea4.model.Nota;
import com.adoptnet.tarea4.service.NotaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class ApiController {
    
    @Autowired
    private NotaService notaService;
    
    /*
     Endpoint para agregar una nueva nota a un aviso
     POST /api/nota
     Body: { "avisoId": 1, "nota": 6 }
     */
    @PostMapping("/nota")
    public ResponseEntity<NotaResponse> agregarNota(@RequestBody Map<String, Integer> request) {
        try {
            Integer avisoId = request.get("avisoId");
            Integer notaValor = request.get("nota");
            
            // Validaciones básicas
            if (avisoId == null || notaValor == null) {
                return ResponseEntity
                    .badRequest()
                    .body(new NotaResponse(false, "avisoId y nota son requeridos"));
            }
            
            // Agregar la nota
            Nota nota = notaService.agregarNota(avisoId, notaValor);
            
            // Calcular nuevo promedio
            Double nuevoPromedio = notaService.calcularPromedio(avisoId);
            
            // Respuesta exitosa
            NotaResponse response = new NotaResponse(
                true, 
                "Nota agregada exitosamente", 
                nuevoPromedio
            );
            
            return ResponseEntity.ok(response);
            
        } catch (IllegalArgumentException e) {
            // Error de validación (nota fuera del rango)
            return ResponseEntity
                .badRequest()
                .body(new NotaResponse(false, e.getMessage()));
                
        } catch (Exception e) {
            // Error inesperado
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new NotaResponse(false, "Error al agregar la nota: " + e.getMessage()));
        }
    }
    
    /*
     Endpoint para obtener el promedio actual de un aviso
     GET /api/nota/{avisoId}/promedio
     */
    @GetMapping("/nota/{avisoId}/promedio")
    public ResponseEntity<Map<String, Object>> obtenerPromedio(@PathVariable Integer avisoId) {
        try {
            Double promedio = notaService.calcularPromedio(avisoId);
            
            return ResponseEntity.ok(Map.of(
                "success", true,
                "promedio", promedio != null ? promedio : "-"
            ));
            
        } catch (Exception e) {
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                    "success", false,
                    "error", e.getMessage()
                ));
        }
    }
}