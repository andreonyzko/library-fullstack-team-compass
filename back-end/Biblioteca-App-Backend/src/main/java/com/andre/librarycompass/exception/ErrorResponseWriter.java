package com.andre.librarycompass.exception;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.LocalDateTime;

@AllArgsConstructor

@Component
public class ErrorResponseWriter {
    private final ObjectMapper mapper;

    // Put ErrorResponse fields at request response
    public void write(HttpServletRequest req, HttpServletResponse res, HttpStatus status, String error, String message) throws IOException {
        res.setStatus(status.value());
        res.setContentType("application/json");

        ErrorResponse response = new ErrorResponse(
                LocalDateTime.now(),
                status.value(),
                error,
                message,
                req.getRequestURI()
        );

        mapper.writeValue(res.getWriter(), response);
    }
}
