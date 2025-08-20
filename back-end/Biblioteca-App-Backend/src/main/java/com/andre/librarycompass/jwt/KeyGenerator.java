package com.andre.librarycompass.jwt;

import javax.crypto.SecretKey;

import io.jsonwebtoken.SignatureAlgorithm;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.security.Keys;

@Component
public class KeyGenerator {
    private SecretKey key = null;

    public SecretKey getKey() {
        if (key == null) {
            key = Keys.secretKeyFor(SignatureAlgorithm.HS256);
        }
        return key;
    }
}
