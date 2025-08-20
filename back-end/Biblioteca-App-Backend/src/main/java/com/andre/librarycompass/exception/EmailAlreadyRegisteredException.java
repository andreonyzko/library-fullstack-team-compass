package com.andre.librarycompass.exception;

public class EmailAlreadyRegisteredException extends RuntimeException {
    public EmailAlreadyRegisteredException() {
        super("Já existe um usuário cadastrado com esse email");
    }
}
