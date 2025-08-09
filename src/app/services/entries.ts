import { Injectable, inject, Injector, runInInjectionContext } from '@angular/core';
import { Firestore, collectionData, collection, docData, doc, addDoc, updateDoc, deleteDoc, query, orderBy } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Entry {
  id?: string;
  firstandlast: string;
  phonenum: string;
  date: any;
  status: string;
  line: string;
}

@Injectable({ providedIn: 'root' })
export class EntriesService {
  private collectionName = 'CustomerCollection';
  constructor(private injector: Injector) {}

  getAll(): Observable<Entry[]> {
    return runInInjectionContext(this.injector, () => {
      const firestore = inject(Firestore);
      const entriesRef = collection(firestore, this.collectionName);
      const q = query(entriesRef, orderBy('date', 'desc'));
      return collectionData(q, { idField: 'id' }) as Observable<Entry[]>;
    });
  }

  getById(id: string): Observable<Entry> {
    return runInInjectionContext(this.injector, () => {
      const firestore = inject(Firestore);
      const entryDoc = doc(firestore, `${this.collectionName}/${id}`);
      return docData(entryDoc, { idField: 'id' }) as Observable<Entry>;
    });
  }

  add(entry: Entry) {
    return runInInjectionContext(this.injector, () => {
      const firestore = inject(Firestore);
      entry.date = new Date();
      const entriesRef = collection(firestore, this.collectionName);
      return addDoc(entriesRef, entry);
    });
  }

  update(id: string, entry: Partial<Entry>) {
    return runInInjectionContext(this.injector, () => {
      const firestore = inject(Firestore);
      const entryDoc = doc(firestore, `${this.collectionName}/${id}`);
      // Always preserve the original time, even if the date is changed
      return docData(entryDoc, { idField: 'id' }).toPromise().then((original: any) => {
        let originalDate = original?.date ? new Date(original.date.seconds ? original.date.seconds * 1000 : original.date) : new Date();
        let newDate: Date;
        if ('date' in entry && entry.date !== undefined && entry.date !== null) {
          newDate = entry.date instanceof Date ? new Date(entry.date) : new Date(entry.date);
        } else {
          newDate = new Date(originalDate);
        }
        // Always copy the time from the original date to the new date
        newDate.setHours(originalDate.getHours(), originalDate.getMinutes(), originalDate.getSeconds(), originalDate.getMilliseconds());
        entry.date = newDate;
        return updateDoc(entryDoc, entry as any);
      });
    });
  }

  delete(id: string) {
    return runInInjectionContext(this.injector, () => {
      const firestore = inject(Firestore);
      const entryDoc = doc(firestore, `${this.collectionName}/${id}`);
      return deleteDoc(entryDoc);
    });
  }
}