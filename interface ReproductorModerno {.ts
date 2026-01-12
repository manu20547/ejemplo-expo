interface ReproductorModerno {
  reproducir(archivo: string): void;
}
class ReproductorMP3 {
  reproducirMP3(nombreArchivo: string): void {
    console.log(`Reproduciendo MP3: ${nombreArchivo}`);
  }
}
class MP4Adapter implements ReproductorModerno {
  private reproductorMP3: ReproductorMP3;

  constructor(reproductorMP3: ReproductorMP3) {
    this.reproductorMP3 = reproductorMP3;
  }

  reproducir(archivo: string): void {
    if (archivo.endsWith(".mp4")) {
      console.log(`Adaptando MP4 a MP3: ${archivo}`);
      this.reproductorMP3.reproducirMP3(archivo.replace(".mp4", ".mp3"));
    } else {
      console.log(`Formato no soportado directamente: ${archivo}`);
    }
  }
}
const miReproductorMP3 = new ReproductorMP3();
const adapter = new MP4Adapter(miReproductorMP3);

console.log("Intentando reproducir MP4:");
adapter.reproducir("cancion.mp4");

console.log("\nIntentando reproducir MP3 directamente (no se adapta):");
adapter.reproducir("vieja_cancion.mp3");
