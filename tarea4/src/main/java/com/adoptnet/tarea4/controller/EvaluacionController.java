package com.adoptnet.tarea4.controller;

import com.adoptnet.tarea4.model.AvisoAdopcion;
import com.adoptnet.tarea4.repository.AvisoAdopcionRepository;
import com.adoptnet.tarea4.service.NotaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class EvaluacionController {
    
    @Autowired
    private AvisoAdopcionRepository avisoRepository;
    
    @Autowired
    private NotaService notaService;
    
    
    //Página principal con listado de avisos y evaluaciones
    @GetMapping("/")
    public String index(Model model) {
        // Obtiene todos los avisos
        List<AvisoAdopcion> avisos = avisoRepository.findAll();
        
        // Calcula promedio de notas
        Map<Integer, Double> promedios = new HashMap<>();
        for (AvisoAdopcion aviso : avisos) {
            Double promedio = notaService.calcularPromedio(aviso.getId());
            promedios.put(aviso.getId(), promedio);
        }
        
        model.addAttribute("avisos", avisos);
        model.addAttribute("promedios", promedios);
        
        return "evaluacion";
    }
    

     // Página alternativa para ver el listado
    @GetMapping("/evaluacion")
    public String evaluacion(Model model) {
        return index(model);
    }
}