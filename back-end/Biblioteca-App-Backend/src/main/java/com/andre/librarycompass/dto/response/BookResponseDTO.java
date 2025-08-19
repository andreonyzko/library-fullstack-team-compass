package com.andre.librarycompass.dto.response;

import com.andre.librarycompass.entity.Book;
import com.andre.librarycompass.entity.enums.BookStatus;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BookResponseDTO {
    private Long id;
    private String title;
    private String author;
    private Integer yearPublication;
    private BookStatus status;
    private boolean disponivel;
    private Long userId;

    // Create BookResponseDTO from a Book entity
    public BookResponseDTO(Book book){
        id = book.getId();
        title = book.getTitle();
        author = book.getAuthor();
        yearPublication = book.getYearPublication();
        status = book.getStatus();
        this.disponivel = (book.getStatus() == BookStatus.DISPONIVEL);

        if(book.getLoan()!= null && book.getLoan().getUser()!= null) {
            this.userId = book.getLoan().getUser().getId();
        } else {
            this.userId = null;
        }
    }
}