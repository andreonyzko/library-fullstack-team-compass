package com.andre.librarycompass.jwt;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import com.andre.librarycompass.exception.TokenException;
import io.jsonwebtoken.JwtException;
import org.springframework.stereotype.Service;

import com.andre.librarycompass.AccessToken;
import com.andre.librarycompass.dto.response.UserResponseDTO;

import io.jsonwebtoken.Jwts;

@Service
public class JwtService {

    private final KeyGenerator keyGenerator;

    public JwtService(KeyGenerator keyGenerator) {
        this.keyGenerator = keyGenerator;
    }

    public AccessToken generateToken(UserResponseDTO userResponseDTO) {
        String token = Jwts.builder()
                .signWith(keyGenerator.getKey()) // assign the key for signing
                .setSubject(userResponseDTO.getEmail()) // Set the subject (email) of the token
                .expiration(generateExpirationDate(600)) // 600 minutes expiration
                .claims(getClaims(userResponseDTO))
                .compact();

        return new AccessToken(token);
    }

    private Date generateExpirationDate(int minutes) {
        LocalDateTime expirationDate = LocalDateTime.now().plusMinutes(minutes);
        return Date.from(expirationDate.atZone(ZoneId.systemDefault()).toInstant());
    }

    private Map<String, Object> getClaims(UserResponseDTO userResponseDTO) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("name", userResponseDTO.getEmail());
        claims.put("role", userResponseDTO.getRole());
        return claims;
    }

    public String getEmailFromToken(String token){
        try{
            return Jwts.parser().verifyWith(keyGenerator.getKey()).build().
                    parseSignedClaims(token).
                    getPayload().getSubject();
        }
        catch (Exception e){
            throw new TokenException(e.getMessage());
        }
    }
}