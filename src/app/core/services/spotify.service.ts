import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class SpotifyService {
  constructor(private http: HttpClient) {
    console.log('Spotify Service Listo');
  }

  getNewRelease() {
    const headers = new HttpHeaders({
      'Authorization':
        'Bearer BQASS6inLXR_iVc7po7c3JXcOkyV2tA0h35pmqys0tMvs8h8biRAqTi1cs_-a_W8NagoilIdKSkk6Em48f53MeUu_1-V1EvruniBeM8XKaHooT4Ld3nwgezb0PTF1mxTJOH8riQUQIE',
    });
    return this.http.get('https://api.spotify.com/v1/browse/new-releases?limit=50', { headers });
   
  }

  getArtista(termino:string){
    const headers = new HttpHeaders({
      'Authorization':
        'Bearer BQASS6inLXR_iVc7po7c3JXcOkyV2tA0h35pmqys0tMvs8h8biRAqTi1cs_-a_W8NagoilIdKSkk6Em48f53MeUu_1-V1EvruniBeM8XKaHooT4Ld3nwgezb0PTF1mxTJOH8riQUQIE',
    });
    return this.http.get(`https://api.spotify.com/v1/search?q=${termino}&type=artist&limit=15`, { headers });
  }
}
