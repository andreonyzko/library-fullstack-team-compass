package com.andre.librarycompass.controller;

import com.andre.librarycompass.dto.request.BookDTO;
import com.andre.librarycompass.dto.response.BookResponseDTO;
import com.andre.librarycompass.dto.response.LoanResponseDTO;
import com.andre.librarycompass.entity.User;
import com.andre.librarycompass.entity.enums.UserRole;
import com.andre.librarycompass.exception.UnauthorizedException;
import com.andre.librarycompass.service.BookService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@AllArgsConstructor // Generate constructor with all fields as params

@RestController
@RequestMapping("/api/books")
public class BookRestController {

    private final BookService bookService;

    // GET /api/books: List all books.
    @GetMapping
    public ResponseEntity<List<BookResponseDTO>> getAllBooks(){
        List<BookResponseDTO> books = bookService.findAll();
        return ResponseEntity.ok(books);
    }

    // GET /api/books/{id}: Search book by id.
    @GetMapping("/{bookId}")
    public ResponseEntity<BookResponseDTO> getBook(@PathVariable Long bookId){
        BookResponseDTO book = bookService.findById(bookId);
        return ResponseEntity.ok(book);
    }

    // POST /api/books: Register new book.
    @PostMapping
    public ResponseEntity<BookResponseDTO> registerBook(@Valid @RequestBody BookDTO bookDTO){
        BookResponseDTO book = bookService.save(bookDTO, null);
        URI location = URI.create("/api/books/" + book.getId());
        return ResponseEntity.created(location).body(book);
    }

    // PUT /api/books/{id}: Update an existing book.
    @PutMapping("/{bookId}")
    public ResponseEntity<BookResponseDTO> updateBook(@PathVariable Long bookId, @Valid @RequestBody BookDTO bookDTO){
        BookResponseDTO book = bookService.save(bookDTO, bookId);
        return ResponseEntity.ok(book);
    }

    // DELETE /api/books/{id}: Delete book by id.
    @DeleteMapping("/{bookId}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long bookId){
        bookService.deleteById(bookId);
        return ResponseEntity.noContent().build();
    }

    // POST /api/books/{bookId}/loan/{userId}: Loan a book to an user.
    @PostMapping("{bookId}/loan/{userId}")
    public ResponseEntity<LoanResponseDTO> loanBookToUser(@PathVariable Long bookId, @PathVariable Long userId, @AuthenticationPrincipal User user){
        if(user.getRole() == UserRole.USER && userId != user.getId()) throw new UnauthorizedException();

        LoanResponseDTO loan = bookService.loanBookToUser(bookId, userId);
        return ResponseEntity.ok(loan);
    }

    // POST /api/books/{bookId}/return: Return a book.
    @PostMapping("/{bookId}/return")
    public ResponseEntity<BookResponseDTO> returnBook(@PathVariable Long bookId, @AuthenticationPrincipal User user){
        if(user.getRole() == UserRole.USER && bookService.findById(bookId).getUserId() != user.getId()){
            throw new UnauthorizedException();
        }

        BookResponseDTO book = bookService.returnBook(bookId);
        return ResponseEntity.ok(book);
    }
}
