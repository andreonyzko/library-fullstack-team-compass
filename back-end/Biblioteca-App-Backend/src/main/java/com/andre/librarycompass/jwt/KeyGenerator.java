package com.andre.librarycompass.jwt;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Component;

import io.jsonwebtoken.Jwts;

@Component
public class KeyGenerator {
    private SecretKey key = null;

    public SecretKey getKey() {
        if (key == null) {
            key = Jwts.SIG.HS256.key().build();
        }
        return key;
    }
}
