// src/app/services/entries.ts
import { Injectable }      from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { map }             from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class EntriesService {
  constructor(private afs: AngularFirestore) {}

  getAll() {
    return this.afs.collection('entries', ref => ref.orderBy('date', 'desc'))
      .snapshotChanges()
      .pipe(
        map(actions =>
          actions.map(a => {
            const data = a.payload.doc.data() as any;
            const id   = a.payload.doc.id;
            return { id, ...data };
          })
        )
      );
  }

  // ... add, update, delete methods here
}
