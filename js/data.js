export const APP_DATA = {
  avatars: [
    { id: "turquesa", color: "#4fc3b8", label: "Exploradora turquesa" },
    { id: "amarillo", color: "#f6cf4f", label: "Explorador amarillo" },
    { id: "coral", color: "#f39b80", label: "Aventurera coral" },
    { id: "azul", color: "#9dadc3", label: "Viajero azul" },
  ],
  destinations: [
    {
      id: "izamal",
      name: "Izamal",
      nickname: "Ciudad amarilla",
      description: "Historia, cultura y arquitectura colonial",
      available: true,
      imageClass: "photo-izamal",
    },
    {
      id: "valladolid",
      name: "Valladolid",
      nickname: "Ciudad de las aguas",
      description: "Cenotes y cultura maya",
      available: false,
      imageClass: "photo-valladolid",
    },
    {
      id: "mani",
      name: "Maní",
      nickname: "Pueblo de tradición",
      description: "Cochinita pibil y patrimonio",
      available: false,
      imageClass: "photo-mani",
    },
    {
      id: "sisal",
      name: "Sisal",
      nickname: "Puerto mágico",
      description: "Playa, naturaleza y pesca",
      available: false,
      imageClass: "photo-sisal",
    },
  ],
  route: {
    id: "ruta-cultural-izamal",
    title: "Ruta guiada de Izamal",
    subtitle: "3 puntos culturales · ~90 min · 100 pts",
    missionTitle: "Descubre la historia de Izamal",
    missionDescription: "Visita 3 puntos clave y desbloquea una insignia cultural.",
    badge: "Explorador Cultural",
    reward: 100,
  },
  places: [
    {
      id: "convento-san-antonio",
      name: "Convento de San Antonio de Padua",
      shortName: "Convento de San Antonio de Padua",
      location: "Izamal, Yucatán · Centro histórico",
      category: "Patrimonio Colonial · Siglo XVI",
      imageClass: "photo-convento",
      history:
        "El Convento de San Antonio de Padua fue construido en el siglo XVI sobre una plataforma maya. Es uno de los conventos franciscanos más grandes del continente americano. Su imponente fachada amarilla y su atrio son símbolo de Izamal.",
      fact:
        "Su atrio cerrado es considerado uno de los más grandes del mundo y combina historia colonial con la memoria de una antigua ciudad maya.",
      recommendation:
        "Visítalo temprano, lleva agua y observa los detalles de los corredores. Es un punto ideal para comenzar la ruta cultural.",
    },
    {
      id: "kinich-kakmo",
      name: "Pirámide Kinich Kakmó",
      shortName: "Pirámide Kinich Kakmó",
      location: "Izamal, Yucatán · Zona arqueológica",
      category: "Herencia Maya",
      imageClass: "photo-piramide",
      history:
        "Kinich Kakmó fue un templo dedicado al dios solar maya. Desde su estructura se aprecia la relación entre la ciudad actual y su pasado prehispánico.",
      fact:
        "Su nombre se asocia con una guacamaya de fuego que, según la tradición, descendía para recibir ofrendas bajo el sol.",
      recommendation:
        "Sube con calma y usa calzado cómodo. El calor puede ser fuerte durante el mediodía.",
    },
    {
      id: "mercado-local",
      name: "Mercado local",
      shortName: "Mercado local",
      location: "Izamal, Yucatán · Centro",
      category: "Vida cotidiana",
      imageClass: "photo-mercado",
      history:
        "El mercado local reúne sabores, artesanías y conversaciones cotidianas que muestran la vida cultural de Izamal más allá de sus monumentos.",
      fact:
        "Los mercados son puntos clave para reconocer ingredientes, oficios y tradiciones que siguen vivas en la comunidad.",
      recommendation:
        "Pregunta por platillos locales y observa los colores de textiles, frutas y productos artesanales.",
    },
  ],
  experiences: [
    {
      title: "Recorrido cultural con guía local",
      label: "Experiencia destacada",
      description: "Conoce la historia y leyendas de Izamal con un guía certificado y apasionado.",
      action: "Contactar guía",
      imageClass: "photo-guide",
      accent: "teal",
    },
    {
      title: "Taller artesanal",
      label: "Aliado local",
      description: "Explora técnicas y productos elaborados por artesanos locales de Izamal.",
      action: "Guardar",
      imageClass: "photo-artesania",
      accent: "coral",
    },
    {
      title: "Evento cultural",
      label: "Próximo evento",
      description: "Consulta actividades temporales y celebraciones de la agenda cultural.",
      action: "Ver información",
      imageClass: "photo-evento",
      accent: "navy",
    },
  ],
};

const PROFILE_KEY = "rutaMagicaProfile";
const PROGRESS_KEY = "rutaMagicaProgress";

export function loadProfile() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY)) || null;
  } catch {
    return null;
  }
}

export function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadProgress() {
  try {
    return (
      JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {
        completedPlaces: [],
        points: 0,
        badgeUnlocked: false,
        savedRoutes: 0,
        favorites: 0,
      }
    );
  } catch {
    return {
      completedPlaces: [],
      points: 0,
      badgeUnlocked: false,
      savedRoutes: 0,
      favorites: 0,
    };
  }
}

export function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}
