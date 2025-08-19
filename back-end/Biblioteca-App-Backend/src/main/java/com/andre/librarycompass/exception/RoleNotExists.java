package com.andre.librarycompass.exception;

public class RoleNotExists extends RuntimeException {
    public RoleNotExists() {
        super("Não foi possível encontrar o cargo informado, deve ser ADMIN ou USER");
    }
}
