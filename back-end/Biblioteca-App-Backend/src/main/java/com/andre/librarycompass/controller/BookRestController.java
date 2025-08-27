package com.andre.librarycompass.controller;

import com.andre.librarycompass.dto.request.BookDTO;
import com.andre.librarycompass.dto.response.BookResponseDTO;
import com.andre.librarycompass.dto.response.LoanResponseDTO;
import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.entity.enums.UserRole;
import com.andre.librarycompass.exception.UnauthorizedException;
import com.andre.librarycompass.service.BookService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/books")
public class BookRestController {

    // Services declaration
    private final BookService bookService;

    // Services instantiation
    @Autowired
    public BookRestController(BookService bookService){
        this.bookService = bookService;
    }

    // GET /api/livros: List all books.
    @GetMapping
    public ResponseEntity<List<BookResponseDTO>> getAllBooks(){
        List<BookResponseDTO> books = bookService.findAll();
        return ResponseEntity.ok(books);
    }

    // GET /api/livros/{id}: Search book by id.
    @GetMapping("/{bookId}")
    public ResponseEntity<BookResponseDTO> getBook(@PathVariable Long bookId){
        BookResponseDTO book = bookService.findById(bookId);
        return ResponseEntity.ok(book);
    }

    // POST /api/livros: Register new book.
    @PostMapping
    public ResponseEntity<BookResponseDTO> registerBook(@Valid @RequestBody BookDTO bookDTO){
        BookResponseDTO book = bookService.save(bookDTO, null);
        URI location = URI.create("/api/books/" + book.getId());
        return ResponseEntity.created(location).body(book);
    }

    // PUT /api/livros/{id}: Update an existing book.
    @PutMapping("/{bookId}")
    public ResponseEntity<BookResponseDTO> updateBook(@PathVariable Long bookId, @Valid @RequestBody BookDTO bookDTO){
        BookResponseDTO book = bookService.save(bookDTO, bookId);
        return ResponseEntity.ok(book);
    }

    // DELETE /api/livros/{id}: Delete book by id.
    @DeleteMapping("/{bookId}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long bookId){
        bookService.deleteById(bookId);
        return ResponseEntity.noContent().build();
    }

    // POST /api/livros/{livroId}/emprestar/{usuarioId}: Loan a book to an user.
    @PostMapping("{bookId}/loan/{userId}")
    public ResponseEntity<LoanResponseDTO> loanBookToUser(@PathVariable Long bookId, @PathVariable Long userId, @AuthenticationPrincipal User user){
        if(user.getRole() == UserRole.USER && userId != user.getId()) throw new UnauthorizedException();

        LoanResponseDTO loan = bookService.loanBookToUser(bookId, userId);
        return ResponseEntity.ok(loan);
    }

    // POST /api/livros/{livroId}/devolver: Give back a book.
    @PostMapping("/{bookId}/return")
    public ResponseEntity<BookResponseDTO> giveBackBook(@PathVariable Long bookId, @AuthenticationPrincipal User user){
        if(user.getRole() == UserRole.USER && bookService.findById(bookId).getUserId() != user.getId()){
            throw new UnauthorizedException();
        }

        BookResponseDTO book = bookService.giveBackBook(bookId);
        return ResponseEntity.ok(book);
    }
}
