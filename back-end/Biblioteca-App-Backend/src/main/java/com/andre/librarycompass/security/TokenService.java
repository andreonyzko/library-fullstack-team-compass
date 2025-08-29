package com.andre.librarycompass.security;

import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.exception.TokenException;
import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTCreationException;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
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

    @Value("${api.security.token.issuer}")
    private String issuer;

    // Generate new token
    public String generateToken(User user){
        try{
            Algorithm algorithm = Algorithm.HMAC256(secretKey);
            return JWT.create()
                    .withIssuer(issuer)
                    .withSubject(user.getEmail())
                    .withExpiresAt(generateExpirationDate())
                    .withClaim("name", user.getUsername())
                    .withClaim("role", user.getRole().toString())
                    .sign(algorithm);

        }
        catch(JWTCreationException exception){
            throw new TokenException("Erro ao gerar token");
        }
    }

    // Verify token
    public String validateToken(String token){
        try{
            Algorithm algorithm = Algorithm.HMAC256(secretKey);
            return JWT.require(algorithm)
                    .withIssuer(issuer)
                    .build()
                    .verify(token)
                    .getSubject();
        }
        catch(JWTVerificationException ignored){
            throw new TokenException("Token inválido ou expirado");
        }
    }

    // Generate token expiration Date
    private Date generateExpirationDate() {
        LocalDateTime expirationDate = LocalDateTime.now().plusMinutes(600);
        return Date.from(expirationDate.atZone(ZoneId.systemDefault()).toInstant());
    }

    // Get datas from token
    public Map<String, Object> getClaims(String token){
        Algorithm algorithm = Algorithm.HMAC256(secretKey);
        try{
            DecodedJWT decoded =  JWT.require(algorithm)
                    .withIssuer(issuer).build().verify(token);

            Map<String, Object> claims = new HashMap<>();
            claims.put("expiration", decoded.getExpiresAt());
            claims.put("email", decoded.getSubject());
            claims.put("name", decoded.getClaim("name"));
            claims.put("role", decoded.getClaim("role"));

            return claims;
        }
        catch(JWTVerificationException ignored){
            throw new TokenException("Token inválido ou expirado");
        }
    }
}
