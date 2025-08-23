package com.andre.librarycompass.config;

import com.andre.librarycompass.jwt.JwtService;
import com.andre.librarycompass.service.AppUserDetailsService; // <-- MUDANÇA 1: Importamos nossa classe
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@AllArgsConstructor
public class JwtFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final AppUserDetailsService userDetailsService; // <-- MUDANÇA 2: Usamos nossa classe aqui

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {

        String token = getToken(request);

        if(token != null){
            String email = jwtService.getEmailFromToken(token);
            UserDetails userDetails = userDetailsService.loadUserByUsername(email);
            authUser(userDetails);
        }

        filterChain.doFilter(request, response);
    }

    private String getToken(HttpServletRequest request){
        String headerAuthorization = request.getHeader("Authorization");

        if(headerAuthorization == null || !headerAuthorization.startsWith("Bearer ")) return null;

        return headerAuthorization.split(" ")[1];
    }

    private void authUser(UserDetails userDetails){
        UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(userDetails,
                null, // Não passamos credenciais aqui
                userDetails.getAuthorities());

        SecurityContextHolder.getContext().setAuthentication(authentication);
    }
}