import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Livre } from "../models/livre.model";

@Injectable({
    providedIn: 'root'
})
export class LivreService {
    private apiUrl = 'http://localhost:8080/api/v1/livres';

    constructor(private http: HttpClient) {}

    // Récupérer tous les livres
    getLivres(): Observable<Livre[]> {
        return this.http.get<Livre[]>(this.apiUrl);
    }

    // Ajouter un livre (Nécessite l'auth car ton API est blindée !)
    ajouterLivre(livre: Livre): Observable<Livre> {
        const headers = new HttpHeaders({
            'Authorization': 'Basic ' + btoa('admin:password123')
        });
        return this.http.post<Livre>(this.apiUrl, livre, { headers });
    }
}