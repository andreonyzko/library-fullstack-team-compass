package com.andre.librarycompass.exception;

public class UnauthorizedException extends RuntimeException {
    public UnauthorizedException() {
        super("Acesso negado");
    }
}
