import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookListComponent } from './pages/book-list/book-list.component';
import { AddBookComponent } from './pages/add-book/add-book.component';
import { UpdateBookComponent } from './pages/update-book/update-book.component';
import { DeleteBookComponent } from './pages/delete-book/delete-book.component';

const routes: Routes = [
  { path: '', component: BookListComponent },
  { path: 'add', component: AddBookComponent },
  { path: 'update', component: UpdateBookComponent },
  { path: 'delete', component: DeleteBookComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
