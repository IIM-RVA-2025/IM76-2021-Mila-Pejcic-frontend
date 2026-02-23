import { Sala } from "./sala.model";
import { Film } from "./film.model";

export class Rezervacija {
  id!: number;
  brojOsoba!: number;
  cenaKarte!: number;
  datum!: Date;     // npr "2025-03-10T00:00:00"
  placeno!: boolean;
  sala!: Sala;
  film!: Film;
  vreme?: string; // "HH:mm" - ne ide u bazu

}
