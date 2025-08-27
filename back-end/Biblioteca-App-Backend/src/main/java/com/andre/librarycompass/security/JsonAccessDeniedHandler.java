package com.andre.librarycompass.security;

import com.andre.librarycompass.exception.ErrorResponseWriter;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@AllArgsConstructor

@Component
public class JsonAccessDeniedHandler implements AccessDeniedHandler {

    private final ErrorResponseWriter writer;

    @Override
    public void handle(HttpServletRequest req, HttpServletResponse res, AccessDeniedException err) throws IOException, ServletException {
        writer.write(req, res, HttpStatus.FORBIDDEN, "Acesso negado", "Você não tem permissão para esse recurso");
    }
}
