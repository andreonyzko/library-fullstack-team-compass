package com.andre.librarycompass.security;

import com.andre.librarycompass.exception.ErrorResponseWriter;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;

@AllArgsConstructor

@Component
public class JsonAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final ErrorResponseWriter writer;

    @Override
    public void commence(HttpServletRequest req, HttpServletResponse res, AuthenticationException err) throws IOException, ServletException {
        writer.write(req, res, HttpStatus.UNAUTHORIZED, "Não autenticado", "Token ausente ou inválido");
    }
}
