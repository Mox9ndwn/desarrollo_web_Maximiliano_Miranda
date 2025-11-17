package com.adoptnet.tarea4.dto;

public class NotaResponse {
    
    private boolean success;
    private String message;
    private Double nuevoPromedio;
    private String error;
    
    // Constructor para éxito
    public NotaResponse(boolean success, String message, Double nuevoPromedio) {
        this.success = success;
        this.message = message;
        this.nuevoPromedio = nuevoPromedio;
    }
    
    // Constructor para error
    public NotaResponse(boolean success, String error) {
        this.success = success;
        this.error = error;
    }
    
    // Getters y Setters
    public boolean isSuccess() {
        return success;
    }
    
    public void setSuccess(boolean success) {
        this.success = success;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
    
    public Double getNuevoPromedio() {
        return nuevoPromedio;
    }
    
    public void setNuevoPromedio(Double nuevoPromedio) {
        this.nuevoPromedio = nuevoPromedio;
    }
    
    public String getError() {
        return error;
    }
    
    public void setError(String error) {
        this.error = error;
    }
}