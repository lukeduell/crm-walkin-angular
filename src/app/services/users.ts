import { Injectable } from '@angular/core';
import { collection, collectionData, doc, Firestore, addDoc, deleteDoc, updateDoc, DocumentReference } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface UserRecordModel {
  id?: string;
  email: string;
  displayName: string;
  role: 'admin' | 'user' | 'customer';
}

@Injectable({ providedIn: 'root' })
export class UsersService {
  private usersCollection;

  constructor(private firestore: Firestore) {
    this.usersCollection = collection(this.firestore, 'UsersCollection');
  }

  getAllUsers(): Observable<UserRecordModel[]> {
    return collectionData(this.usersCollection, { idField: 'id' }) as Observable<UserRecordModel[]>;
  }

  addUser(newUser: UserRecordModel): Promise<DocumentReference> {
    return addDoc(this.usersCollection, newUser);
  }

  deleteUser(docId: string): Promise<void> {
    return deleteDoc(doc(this.usersCollection, docId));
  }

  updateUserRole(docId: string, newRole: 'admin' | 'user' | 'customer'): Promise<void> {
    return updateDoc(doc(this.usersCollection, docId), { role: newRole });
  }

  updateUser(docId: string, data: Partial<UserRecordModel>): Promise<void> {
    return updateDoc(doc(this.usersCollection, docId), data);
  }
}
