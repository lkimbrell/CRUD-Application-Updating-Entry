import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Book } from 'src/app/service/Book';
import { CrudService } from 'src/app/service/crud.service';

@Component({
  selector: 'app-edit-book',
  templateUrl: './edit-book.component.html'
})
export class EditBookComponent implements OnInit {
  bookForm: FormGroup;
  bookId = '';
  errorMessage = '';
  loading = true;

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private crudService: CrudService
  ) {
    this.bookForm = this.formBuilder.group({
      isbn: [''],
      title: [''],
      author: [''],
      description: [''],
      published_year: [''],
      publisher: ['']
    });
  }

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id') || '';
    this.crudService.GetBook(this.bookId).subscribe({
      next: (book: Book) => {
        this.bookForm.patchValue(book);
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load this book.';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    this.crudService.UpdateBook(this.bookId, this.bookForm.value).subscribe({
      next: () => this.router.navigateByUrl('/books-list'),
      error: () => {
        this.errorMessage = 'Unable to update this book. Please try again.';
      }
    });
  }
}
