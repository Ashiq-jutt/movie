export type Movie = {
  id: string;
  title: string;
  subtitle?: string;
  poster: string;
  /** Portrait art for the detail hero and the ticket face. */
  hero: string;
  synopsis: string;
  rating: string;
  runtime: string;
  genres: string[];
  price: number;
};

const img = (path: string, size: 'w500' | 'w780' = 'w500') =>
  `https://image.tmdb.org/t/p/${size}${path}`;

const DOCTOR_STRANGE: Movie = {
  id: 'doctor-strange-2',
  title: 'Doctor Strange',
  subtitle: 'in the Multiverse of Madness',
  poster: img('/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg'),
  hero: img('/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg', 'w780'),
  synopsis:
    'Dr. Stephen Strange casts a forbidden spell that opens the doorway to the multiverse, including alternate versions of himself, whose threat to humanity is too great for the combined forces of Strange, Wong, and Wanda Maximoff.',
  rating: '7.4',
  runtime: '2h 6m',
  genres: ['Fantasy', 'Action', 'Adventure'],
  price: 15,
};

export const nowPlaying: Movie[] = [
  {
    id: 'sonic-2',
    title: 'Sonic the Hedgehog 2',
    subtitle: 'The blue blur is back',
    poster: img('/6DrHO1jr3qVrViUO6s6kFiAGM7.jpg'),
    hero: img('/6DrHO1jr3qVrViUO6s6kFiAGM7.jpg', 'w780'),
    synopsis:
      'After settling in Green Hills, Sonic is eager to prove he has what it takes to be a true hero. His test comes when Dr. Robotnik returns with a new partner, Knuckles, in search of an emerald that has the power to destroy civilisations.',
    rating: '7.6',
    runtime: '2h 2m',
    genres: ['Action', 'Family', 'Comedy'],
    price: 12,
  },
  {
    id: 'morbius',
    title: 'Morbius',
    subtitle: 'A new Marvel legend arrives',
    poster: img('/6JjfSchsU6daXk2AKX8EEBjO3Fm.jpg'),
    hero: img('/6JjfSchsU6daXk2AKX8EEBjO3Fm.jpg', 'w780'),
    synopsis:
      'Dangerously ill with a rare blood disorder and determined to save others suffering his same fate, Dr. Michael Morbius attempts a desperate gamble. What at first appears to be a radical success soon reveals itself to be a remedy potentially worse than the disease.',
    rating: '6.2',
    runtime: '1h 44m',
    genres: ['Action', 'Fantasy', 'Horror'],
    price: 13,
  },
  DOCTOR_STRANGE,
  {
    id: 'top-gun-maverick',
    title: 'Top Gun',
    subtitle: 'Maverick',
    poster: img('/62HCnUTziyWcpDaBO2i1DX17ljH.jpg'),
    hero: img('/62HCnUTziyWcpDaBO2i1DX17ljH.jpg', 'w780'),
    synopsis:
      'After more than thirty years of service as one of the Navy top aviators, Pete "Maverick" Mitchell is where he belongs, pushing the envelope as a courageous test pilot and dodging the advancement in rank that would ground him.',
    rating: '8.2',
    runtime: '2h 11m',
    genres: ['Action', 'Drama'],
    price: 16,
  },
  {
    id: 'uncharted',
    title: 'Uncharted',
    subtitle: 'Fortune favours the bold',
    poster: img('/tlZpSxYuBRoVJBOpUrPdQe9FmFq.jpg'),
    hero: img('/tlZpSxYuBRoVJBOpUrPdQe9FmFq.jpg', 'w780'),
    synopsis:
      'A young street-smart, Nathan Drake and his wisecracking partner Victor "Sully" Sullivan embark on a dangerous pursuit of the greatest treasure never found while also tracking clues that may lead to Nathan long-lost brother.',
    rating: '7.1',
    runtime: '1h 56m',
    genres: ['Action', 'Adventure'],
    price: 12,
  },
];

export const comingSoon: Movie[] = [
  {
    id: 'wakanda-forever',
    title: 'Black Panther',
    subtitle: 'Wakanda Forever',
    poster: img('/sv1xJUazXeYqALzczSZ3O6nkH75.jpg'),
    hero: img('/sv1xJUazXeYqALzczSZ3O6nkH75.jpg', 'w780'),
    synopsis:
      'Queen Ramonda, Shuri, M’Baku, Okoye and the Dora Milaje fight to protect their nation from intervening world powers in the wake of King T’Challa’s death.',
    rating: '7.3',
    runtime: '2h 41m',
    genres: ['Action', 'Adventure', 'Drama'],
    price: 15,
  },
  {
    id: 'aquaman-2',
    title: 'Aquaman 2',
    subtitle: 'and the Lost Kingdom',
    poster: img('/8xV47NDrjdZDpkVcCFqkdHa3T0C.jpg'),
    hero: img('/8xV47NDrjdZDpkVcCFqkdHa3T0C.jpg', 'w780'),
    synopsis:
      'Black Manta seeks revenge on Aquaman for his father death. Wielding the Black Trident power, he becomes a formidable foe. To defend Atlantis, Aquaman forges an alliance with his imprisoned brother.',
    rating: '6.6',
    runtime: '2h 4m',
    genres: ['Action', 'Adventure', 'Fantasy'],
    price: 14,
  },
  {
    id: 'avatar-2',
    title: 'Avatar 2',
    subtitle: 'The Way of Water',
    poster: img('/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg'),
    hero: img('/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg', 'w780'),
    synopsis:
      'Set more than a decade after the events of the first film, learn the story of the Sully family, the trouble that follows them, the lengths they go to keep each other safe, and the tragedies they endure.',
    rating: '7.6',
    runtime: '3h 12m',
    genres: ['Science Fiction', 'Adventure', 'Action'],
    price: 18,
  },
  {
    id: 'thor-love-thunder',
    title: 'Thor',
    subtitle: 'Love and Thunder',
    poster: img('/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg'),
    hero: img('/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg', 'w780'),
    synopsis:
      'After his retirement is interrupted by Gorr the God Butcher, a galactic killer who seeks the extinction of the gods, Thor enlists the help of King Valkyrie, Korg and ex-girlfriend Jane Foster.',
    rating: '6.4',
    runtime: '1h 59m',
    genres: ['Fantasy', 'Action', 'Comedy'],
    price: 14,
  },
  {
    id: 'jurassic-dominion',
    title: 'Jurassic World',
    subtitle: 'Dominion',
    poster: img('/kAVRgw7GgK1CfYEJq8ME6EvRIgU.jpg'),
    hero: img('/kAVRgw7GgK1CfYEJq8ME6EvRIgU.jpg', 'w780'),
    synopsis:
      'Four years after the destruction of Isla Nublar, dinosaurs now live and hunt alongside humans all over the world. This fragile balance will reshape the future and determine, once and for all, whether human beings are to remain the apex predators.',
    rating: '6.9',
    runtime: '2h 27m',
    genres: ['Adventure', 'Action', 'Science Fiction'],
    price: 15,
  },
];

export const topMovies: Movie[] = [
  {
    id: 'the-batman',
    title: 'The Batman',
    subtitle: 'Unmask the truth',
    poster: img('/74xTEgt7R36Fpooo50r9T25onhq.jpg'),
    hero: img('/74xTEgt7R36Fpooo50r9T25onhq.jpg', 'w780'),
    synopsis:
      'In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.',
    rating: '7.7',
    runtime: '2h 57m',
    genres: ['Crime', 'Mystery', 'Thriller'],
    price: 16,
  },
  {
    id: 'the-northman',
    title: 'The Northman',
    subtitle: 'Conquer your fate',
    poster: img('/zhLKlUaF1SEpO58ppHIAyENkwgw.jpg'),
    hero: img('/zhLKlUaF1SEpO58ppHIAyENkwgw.jpg', 'w780'),
    synopsis:
      'Prince Amleth is on the verge of becoming a man when his father is brutally murdered by his uncle, who kidnaps the boy mother. Two decades later, Amleth is now a Viking who is on a mission to save his mother and take revenge.',
    rating: '7.1',
    runtime: '2h 17m',
    genres: ['Action', 'Adventure', 'Drama'],
    price: 13,
  },
  {
    id: 'spider-man-no-way-home',
    title: 'Spider-Man',
    subtitle: 'No Way Home',
    poster: img('/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg'),
    hero: img('/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', 'w780'),
    synopsis:
      'Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of being a super-hero. When he asks for help from Doctor Strange the stakes become even more dangerous, forcing him to discover what it truly means to be Spider-Man.',
    rating: '8.0',
    runtime: '2h 28m',
    genres: ['Action', 'Adventure', 'Science Fiction'],
    price: 15,
  },
  {
    id: 'everything-everywhere',
    title: 'Everything Everywhere',
    subtitle: 'All at Once',
    poster: img('/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg'),
    hero: img('/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg', 'w780'),
    synopsis:
      'An ageing Chinese immigrant is swept up in an insane adventure, where she alone can save what is important to her by connecting with the lives she could have led in other universes.',
    rating: '7.8',
    runtime: '2h 20m',
    genres: ['Action', 'Adventure', 'Science Fiction'],
    price: 14,
  },
];

export const sections: { title: string; data: Movie[] }[] = [
  { title: 'Now Playing', data: nowPlaying },
  { title: 'Coming Soon', data: comingSoon },
  { title: 'Top movies', data: topMovies },
];

export const allMovies: Movie[] = [...nowPlaying, ...comingSoon, ...topMovies];

export const featuredMovie = DOCTOR_STRANGE;

export const findMovie = (id: string) =>
  allMovies.find(m => m.id === id) ?? featuredMovie;
