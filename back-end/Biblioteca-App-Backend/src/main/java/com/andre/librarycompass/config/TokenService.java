package com.andre.librarycompass.config;

import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.exception.TokenException;
import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTCreationException;
import com.auth0.jwt.exceptions.JWTVerificationException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class TokenService {

    @Value("${api.security.token.secret}")
    private String secretKey;

    public String generateToken(User user){
        try{
            Algorithm algorithm = Algorithm.HMAC256(secretKey);
            return JWT.create()
                    .withSubject(user.getEmail())
                    .withExpiresAt(generateExpirationDate(600))
                    .withClaim("name", user.getUsername())
                    .withClaim("role", user.getRole().toString())
                    .sign(algorithm);

        }
        catch(JWTCreationException exception){
            throw new TokenException("Erro ao gerar token");
        }
    }

    public String validateToken(String token){
        try{
            Algorithm algorithm = Algorithm.HMAC256(secretKey);
            return JWT.require(algorithm)
                    .build()
                    .verify(token)
                    .getSubject();
        }
        catch(JWTVerificationException ignored){
            throw new TokenException("Token inválido ou expirado");
        }
    }

    private Date generateExpirationDate(int minutes) {
        LocalDateTime expirationDate = LocalDateTime.now().plusMinutes(minutes);
        return Date.from(expirationDate.atZone(ZoneId.systemDefault()).toInstant());
    }

    public Date getExperirationDate(String token){
        Algorithm algorithm = Algorithm.HMAC256(secretKey);
        return JWT.require(algorithm).build().verify(token).getExpiresAt();
    }
}
