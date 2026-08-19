import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { Movie, featuredMovie, findMovie } from '../data/movies';
import {
  DATES,
  DEFAULT_DATE_ID,
  DateOption,
  TIMES,
  TimeOption,
  timeToClock,
} from '../data/showtimes';
import { DEFAULT_SELECTION, Seat, SEAT_MAP, seatById } from '../data/seats';

export type Ticket = {
  id: string;
  movie: Movie;
  date: DateOption;
  time: TimeOption;
  seats: Seat[];
  row: number;
  section: Seat['section'];
  total: number;
};

type BookingState = {
  movie: Movie;
  date: DateOption;
  time: TimeOption | null;
  seatIds: string[];
  seats: Seat[];
  tickets: Ticket[];
  total: number;
  clock: string;
  seatSummary: string;
  rowLabel: string;
  section: Seat['section'];
  setMovie: (movie: Movie) => void;
  setDate: (date: DateOption) => void;
  setTime: (time: TimeOption) => void;
  toggleSeat: (seatId: string) => void;
  confirmPurchase: () => Ticket;
  resetSelection: () => void;
};

const BookingContext = createContext<BookingState | null>(null);

const initialDate =
  DATES.find(d => d.id === DEFAULT_DATE_ID) ??
  DATES[Math.floor(DATES.length / 2)];

/** Seed tickets so the Tickets tab has a populated carousel before you book. */
const seedTickets = (): Ticket[] => {
  const pair = DEFAULT_SELECTION.map(id => seatById(id)!).filter(Boolean);
  const single = [seatById('r3c4')!].filter(Boolean);
  const trio = [seatById('r5c2')!, seatById('r5c3')!].filter(Boolean);

  const make = (
    id: string,
    movie: Movie,
    date: DateOption,
    time: TimeOption,
    seats: Seat[],
  ): Ticket => ({
    id,
    movie,
    date,
    time,
    seats,
    row: seats[0].row + 1,
    section: seats[0].section,
    total: seats.length * movie.price,
  });

  return [
    make('seed-doctor-strange', featuredMovie, initialDate, TIMES[2], pair),
    make('seed-batman', findMovie('the-batman'), DATES[3], TIMES[4], single),
    make('seed-avatar', findMovie('avatar-2'), DATES[1], TIMES[1], trio),
  ];
};

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [movie, setMovie] = useState<Movie>(featuredMovie);
  const [date, setDate] = useState<DateOption>(initialDate);
  const [time, setTime] = useState<TimeOption | null>(null);
  const [seatIds, setSeatIds] = useState<string[]>(DEFAULT_SELECTION);
  const [tickets, setTickets] = useState<Ticket[]>(seedTickets);

  const seats = useMemo(
    () =>
      seatIds
        .map(id => seatById(id))
        .filter((s): s is Seat => Boolean(s))
        .sort((a, b) => a.number - b.number),
    [seatIds],
  );

  const toggleSeat = useCallback((seatId: string) => {
    setSeatIds(prev =>
      prev.includes(seatId)
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId],
    );
  }, []);

  const resetSelection = useCallback(() => {
    setSeatIds([]);
    setTime(null);
  }, []);

  const handleSetMovie = useCallback((next: Movie) => {
    setMovie(next);
    setSeatIds(DEFAULT_SELECTION);
    setTime(null);
    setDate(initialDate);
  }, []);

  const total = seats.length * movie.price;
  const clock = time ? timeToClock(time.label) : timeToClock(TIMES[2].label);
  const section = seats[0]?.section ?? 'VIP';
  const rowLabel = seats.length ? String(seats[0].row + 1) : '—';
  const seatSummary = seats.length
    ? seats.map(s => s.number).join(' , ')
    : 'None';

  const confirmPurchase = useCallback((): Ticket => {
    const chosenTime = time ?? TIMES[2];
    const ticket: Ticket = {
      id: `${movie.id}-${date.id}-${chosenTime.id}-${seatIds.join('_')}`,
      movie,
      date,
      time: chosenTime,
      seats,
      row: (seats[0]?.row ?? 0) + 1,
      section: seats[0]?.section ?? 'VIP',
      total: seats.length * movie.price,
    };
    setTickets(prev => [ticket, ...prev.filter(t => t.id !== ticket.id)]);
    return ticket;
  }, [movie, date, time, seats, seatIds]);

  const value = useMemo<BookingState>(
    () => ({
      movie,
      date,
      time,
      seatIds,
      seats,
      tickets,
      total,
      clock,
      seatSummary,
      rowLabel,
      section,
      setMovie: handleSetMovie,
      setDate,
      setTime,
      toggleSeat,
      confirmPurchase,
      resetSelection,
    }),
    [
      movie,
      date,
      time,
      seatIds,
      seats,
      tickets,
      total,
      clock,
      seatSummary,
      rowLabel,
      section,
      handleSetMovie,
      toggleSeat,
      confirmPurchase,
      resetSelection,
    ],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
};

export const useBooking = (): BookingState => {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used inside a BookingProvider');
  }
  return ctx;
};

export { SEAT_MAP };
