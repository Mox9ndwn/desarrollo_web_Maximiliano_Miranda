package com.adoptnet.tarea4.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "nota")
public class Nota {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    
    @NotNull(message = "El aviso_id es obligatorio")
    @Column(name = "aviso_id", nullable = false)
    private Integer avisoId;
    
    @NotNull(message = "La nota es obligatoria")
    @Min(value = 1, message = "La nota mínima es 1")
    @Max(value = 7, message = "La nota máxima es 7")
    @Column(name = "nota", nullable = false)
    private Integer nota;
    
    // Relación con AvisoAdopcion (opcional, depende de si quieres mapearla)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "aviso_id", insertable = false, updatable = false)
    private AvisoAdopcion aviso;
    
    // Constructores
    public Nota() {
    }
    
    public Nota(Integer avisoId, Integer nota) {
        this.avisoId = avisoId;
        this.nota = nota;
    }
    
    // Getters y Setters
    public Integer getId() {
        return id;
    }
    
    public void setId(Integer id) {
        this.id = id;
    }
    
    public Integer getAvisoId() {
        return avisoId;
    }
    
    public void setAvisoId(Integer avisoId) {
        this.avisoId = avisoId;
    }
    
    public Integer getNota() {
        return nota;
    }
    
    public void setNota(Integer nota) {
        this.nota = nota;
    }
    
    public AvisoAdopcion getAviso() {
        return aviso;
    }
    
    public void setAviso(AvisoAdopcion aviso) {
        this.aviso = aviso;
    }
}