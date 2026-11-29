import React, { useMemo, useState } from 'react';
import type { Book, ViewMode, BookFilter } from '../types/book';
import { PREDEFINED_GENRES, hasAssignedGenres } from '../constants/genres';
import { autoClassifyBookGenres } from '../services/databazeKnihApi';
import { BookDetailModal } from './BookDetailModal';
import { BookCover } from './BookCover';
import { StarRating } from './StarRating';
import {
  Search, Filter, LayoutGrid, List, CheckCircle2, XCircle,
  Trash2, Eye, User, Tag, BookOpen, ArrowUpDown, Sparkles, Layers, X, RefreshCw, Check
} from 'lucide-react';

interface BookDatabaseProps {
  books: Book[];
  onUpdateBook: (book: Book) => void;
  onAssignGenres: (assignments: ReadonlyMap<string, string[]>) => number;
  onDeleteBook: (id: string) => void;
  onSelectScannerTab: () => void;
}

export const BookDatabase: React.FC<BookDatabaseProps> = ({
  books,
  onUpdateBook,
  onAssignGenres,
  onDeleteBook,
  onSelectScannerTab
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Filters state
  const [filters, setFilters] = useState<BookFilter>({
    searchQuery: '',
    selectedCategory: '',
    selectedAuthor: '',
    statusFilter: 'all',
    ratingFilter: 'all'
  });

  const [sortBy, setSortBy] = useState<'title' | 'author' | 'addedAt' | 'rating'>('addedAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Auto-classify progress states
  const [isClassifying, setIsClassifying] = useState(false);
  const [classifySuccess, setClassifySuccess] = useState<string | null>(null);

  // Derive category counts for predefined genres & any existing custom genres
  const genreCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    books.forEach(b => {
      b.categories.forEach(c => {
        if (c.trim()) {
          counts[c.trim()] = (counts[c.trim()] || 0) + 1;
        }
      });
    });
    return counts;
  }, [books]);

  // Derive unique categories for filter select dropdown
  const categoriesList = useMemo(() => {
    const set = new Set<string>();
    PREDEFINED_GENRES.forEach(g => set.add(g.label));
    books.forEach(b => {
      b.categories.forEach(c => {
        if (c.trim()) set.add(c.trim());
      });
    });
    return Array.from(set);
  }, [books]);

  const authors = useMemo(() => {
    const set = new Set<string>();
    books.forEach(b => {
      b.authors.forEach(a => {
        if (a.trim()) set.add(a.trim());
      });
    });
    return Array.from(set).sort();
  }, [books]);

  // Filtered & Sorted books
  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      // Search text (matches title, author, or isbn)
      const normalize = (value: string) => value.toLocaleLowerCase('cs').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const query = normalize(filters.searchQuery).trim();
      const searchableText = normalize([
        book.title, ...book.authors, book.isbn, book.publisher || '',
        book.description || '', book.categories.join(' '), book.notes || ''
      ].join(' '));
      const matchesQuery = !query || query.split(/\s+/).every(term => searchableText.includes(term));

      // Category filter
      const matchesCategory = !filters.selectedCategory ||
        book.categories.includes(filters.selectedCategory);

      // Author filter
      const matchesAuthor = !filters.selectedAuthor ||
        book.authors.includes(filters.selectedAuthor);

      // Status filter
      const matchesStatus =
        filters.statusFilter === 'all' ||
        (filters.statusFilter === 'available' && book.isAvailable) ||
        (filters.statusFilter === 'borrowed' && !book.isAvailable);

      // Rating filter
      const bookRating = book.rating || 0;
      const matchesRating =
        filters.ratingFilter === 'all' ||
        (filters.ratingFilter === '5' && bookRating === 5) ||
        (filters.ratingFilter === '4+' && bookRating >= 4) ||
        (filters.ratingFilter === '3+' && bookRating >= 3) ||
        (filters.ratingFilter === 'unrated' && bookRating === 0);

      return matchesQuery && matchesCategory && matchesAuthor && matchesStatus && matchesRating;
    }).sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'title') {
        comparison = a.title.localeCompare(b.title, 'cs');
      } else if (sortBy === 'author') {
        const authorA = a.authors[0] || '';
        const authorB = b.authors[0] || '';
        comparison = authorA.localeCompare(authorB, 'cs');
      } else if (sortBy === 'addedAt') {
        comparison = new Date(a.addedAt).getTime() - new Date(b.addedAt).getTime();
      } else if (sortBy === 'rating') {
        comparison = (a.rating || 0) - (b.rating || 0);
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [books, filters, sortBy, sortOrder]);

  const handleResetFilters = () => {
    setFilters({
      searchQuery: '',
      selectedCategory: '',
      selectedAuthor: '',
      statusFilter: 'all',
      ratingFilter: 'all'
    });
  };

  // Auto-classify all or unassigned books using Databazeknih.cz taxonomy
  const handleAutoClassifyAll = async () => {
    if (books.length === 0 || isClassifying) return;
    setIsClassifying(true);
    setClassifySuccess(null);

    try {
      const assignments = new Map<string, string[]>();
      for (const book of books) {
        if (hasAssignedGenres(book.categories)) continue;
        const genres = await autoClassifyBookGenres(book);
        if (hasAssignedGenres(genres)) assignments.set(book.id, genres);
      }

      const updatedCount = onAssignGenres(assignments);
      setClassifySuccess(updatedCount > 0
        ? `Počet knih s nově přiřazeným žánrem: ${updatedCount}.`
        : 'Pro nezařazené knihy se nenašel nový žánr.');

      setTimeout(() => setClassifySuccess(null), 5000);
    } catch {
      setClassifySuccess('Nastala chyba při zařazování žánrů.');
    } finally {
      setIsClassifying(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Playful Banner & Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-white via-rose-50/30 to-amber-50/30 p-6 rounded-3xl border border-rose-100 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">📚</span>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">
              Knihovní databáze
            </h2>
            <span className="text-xs bg-[#800020] text-white px-3 py-1 rounded-full font-bold shadow-2xs animate-pulse">
              {filteredBooks.length} {filteredBooks.length === 1 ? 'kniha' : filteredBooks.length >= 2 && filteredBooks.length <= 4 ? 'knihy' : 'knih'}
            </span>
          </div>
          <p className="text-xs text-gray-600 font-medium pl-8">
            Prohlížejte, vyhledávejte a spravujte svou kolekci knih přehledně na jednom místě ✨
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Auto-classify button according to Databazeknih.cz */}
          {books.length > 0 && (
            <button
              onClick={handleAutoClassifyAll}
              disabled={isClassifying}
              title="Automaticky analyzovat a zařadit knihy do žánrů podle databazeknih.cz"
              className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100/80 border border-[#800020]/30 text-[#800020] text-xs font-bold rounded-lg shadow-2xs transition flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isClassifying ? 'animate-spin' : ''}`} />
              <span>{isClassifying ? 'Zařazuji žánry...' : 'Zařadit žánry dle DK'}</span>
            </button>
          )}

          {/* View Mode Toggle */}
          <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition duration-150 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-[#800020] shadow-xs font-medium'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
              title="Mřížka"
              aria-label="Zobrazit knihy v mřížce"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-md transition duration-150 cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white text-[#800020] shadow-xs font-medium'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
              title="Tabulka"
              aria-label="Zobrazit knihy v tabulce"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onSelectScannerTab}
            className="px-4 py-2 bg-[#800020] hover:bg-[#660019] text-white text-xs font-semibold rounded-lg shadow transition cursor-pointer flex items-center space-x-1.5"
          >
            <span>+ Přidat knihu</span>
          </button>
        </div>
      </div>

      {classifySuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center space-x-2.5 text-xs font-bold animate-fade-in shadow-2xs">
          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{classifySuccess}</span>
        </div>
      )}

      {/* Visual Genre Tab / Card Selector */}
      <div className="bg-white p-4 rounded-3xl border border-gray-200/90 shadow-xs space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-gray-500">
            <Sparkles className="w-4 h-4 text-[#800020]" />
            <span>Kategorie & Žánry</span>
          </div>
          {filters.selectedCategory && (
            <button
              onClick={() => setFilters({ ...filters, selectedCategory: '' })}
              className="text-xs font-semibold text-[#800020] hover:underline cursor-pointer"
            >
              Zobrazit všechny žánry
            </button>
          )}
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-thin">
          <button
            onClick={() => setFilters({ ...filters, selectedCategory: '' })}
            className={`flex-shrink-0 px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition duration-200 flex items-center space-x-2 cursor-pointer ${
              !filters.selectedCategory
                ? 'bg-[#800020] text-white border-[#800020] shadow-sm'
                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
            }`}
          >
            <span>📚 Všechny žánry</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${!filters.selectedCategory ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-700'}`}>
              {books.length}
            </span>
          </button>

          {PREDEFINED_GENRES.map(genre => {
            const count = genreCounts[genre.label] || 0;
            const isSelected = filters.selectedCategory === genre.label;

            return (
              <button
                key={genre.id}
                onClick={() => setFilters({ ...filters, selectedCategory: isSelected ? '' : genre.label })}
                className={`flex-shrink-0 px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition duration-200 flex items-center space-x-2 cursor-pointer ${
                  isSelected
                    ? 'bg-[#800020] text-white border-[#800020] shadow-sm'
                    : 'bg-white text-gray-800 border-gray-200 hover:border-rose-300 hover:bg-rose-50/40'
                }`}
              >
                <span>{genre.emoji} {genre.name}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : count > 0
                    ? 'bg-rose-100 text-[#800020]'
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-4">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
            placeholder="Hledej název, autora, ISBN, nakladatele nebo poznámku…"
            aria-label="Hledat v knihovně"
            className="w-full min-h-12 pl-10 pr-12 py-3 border border-gray-300 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-[#800020] focus:border-[#800020]"
          />
          {filters.searchQuery && (
            <button
              type="button"
              onClick={() => setFilters({ ...filters, searchQuery: '' })}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              aria-label="Vymazat hledání"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
          {/* Category Filter */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Žánr / Kategorie
            </label>
            <select
              value={filters.selectedCategory}
              onChange={(e) => setFilters({ ...filters, selectedCategory: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg text-xs text-gray-900 bg-white"
            >
              <option value="">Všechny žánry ({categoriesList.length})</option>
              {categoriesList.map((cat, idx) => (
                <option key={idx} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Author Filter */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Autor
            </label>
            <select
              value={filters.selectedAuthor}
              onChange={(e) => setFilters({ ...filters, selectedAuthor: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg text-xs text-gray-900 bg-white"
            >
              <option value="">Všichni autoři ({authors.length})</option>
              {authors.map((auth, idx) => (
                <option key={idx} value={auth}>
                  {auth}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Dostupnost
            </label>
            <select
              value={filters.statusFilter}
              onChange={(e) => setFilters({ ...filters, statusFilter: e.target.value as BookFilter['statusFilter'] })}
              className="w-full p-2 border border-gray-300 rounded-lg text-xs text-gray-900 bg-white"
            >
              <option value="all">Všechny knihy</option>
              <option value="available">Pouze dostupné v knihovně</option>
              <option value="borrowed">Pouze vypůjčené knihy</option>
            </select>
          </div>

          {/* Rating Filter */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Hodnocení
            </label>
            <select
              value={filters.ratingFilter}
              onChange={(e) => setFilters({ ...filters, ratingFilter: e.target.value as BookFilter['ratingFilter'] })}
              className="w-full p-2 border border-gray-300 rounded-lg text-xs text-gray-900 bg-white"
            >
              <option value="all">Všechna hodnocení</option>
              <option value="5">Pouze 5 hvězdiček (★★★★★)</option>
              <option value="4+">4 a více hvězdiček (★★★★☆+)</option>
              <option value="3+">3 a více hvězdiček (★★★☆☆+)</option>
              <option value="unrated">Zatím nehodnoceno</option>
            </select>
          </div>

          {/* Sorting */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
              Řazení
            </label>
            <div className="flex space-x-1">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full p-2 border border-gray-300 rounded-lg text-xs text-gray-900 bg-white"
              >
                <option value="addedAt">Nejnověji přidané</option>
                <option value="rating">Podle hodnocení ★</option>
                <option value="title">Název (A-Z)</option>
                <option value="author">Autor (A-Z)</option>
              </select>
              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-2.5 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-lg text-gray-700 cursor-pointer"
                title={sortOrder === 'asc' ? 'Vzestupně' : 'Sestupně'}
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters / Reset */}
        {(filters.searchQuery || filters.selectedCategory || filters.selectedAuthor || filters.statusFilter !== 'all' || filters.ratingFilter !== 'all') && (
          <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs text-gray-500">
            <span className="flex items-center space-x-1">
              <Filter className="w-3.5 h-3.5 text-[#800020]" />
              <span>Aktivní filtr – zobrazeno <strong>{filteredBooks.length}</strong> ze {books.length} knih</span>
            </span>
            <button
              onClick={handleResetFilters}
              className="text-[#800020] hover:underline font-semibold cursor-pointer"
            >
              Vymazat filtry
            </button>
          </div>
        )}
      </div>

      {/* Main Content List / Grid */}
      {filteredBooks.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto">
            <BookOpen className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Žádné knihy neodpovídají zadaným kritériím</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-md mx-auto">
              {books.length === 0
                ? 'Vaše databáze je momentálně prázdná. Přidejte první knihu naskenováním čárového kódu nebo zadáním ISBN.'
                : 'Zkuste upravit nebo resetovat vyhledávací filtry pro zobrazení knih.'}
            </p>
          </div>
          {books.length === 0 ? (
            <button
              onClick={onSelectScannerTab}
              className="px-5 py-2.5 bg-[#800020] text-white text-xs font-semibold rounded-xl shadow hover:bg-[#660019] cursor-pointer inline-flex items-center space-x-2"
            >
              <span>Načíst první knihu</span>
            </button>
          ) : (
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 border border-gray-300 text-gray-700 text-xs font-medium rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              Resetovat vyhledávání
            </button>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredBooks.map(book => (
            <div
              key={book.id}
              className="bg-white border border-gray-200/80 rounded-3xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition duration-300 flex flex-col justify-between group"
            >
              {/* Cover & Status */}
              <div
                className="relative bg-gray-50 border-b border-gray-100 flex items-center justify-center p-4 cursor-pointer min-h-[230px]"
                onClick={() => setSelectedBook(book)}
              >
                <BookCover
                  coverUrl={book.coverUrl}
                  title={book.title}
                  authors={book.authors}
                  categories={book.categories}
                  className="w-32 h-48 shadow-xs group-hover:scale-105 transition duration-200"
                />

                {/* Status Badge */}
                <div className="absolute top-3 right-3 z-20">
                  {book.isAvailable ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Dostupná
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-[#800020] border border-rose-300 shadow-2xs">
                      <XCircle className="w-3 h-3 mr-1" />
                      Vypůjčená
                    </span>
                  )}
                </div>
              </div>

              {/* Book Info */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div
                  className="cursor-pointer"
                  onClick={() => setSelectedBook(book)}
                >
                  <h3 className="font-bold text-sm text-gray-900 line-clamp-2 hover:text-[#800020] transition">
                    {book.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 flex items-center line-clamp-1">
                    <User className="w-3 h-3 mr-1 text-gray-400 flex-shrink-0" />
                    <span>{book.authors.join(', ') || 'Neznámý autor'}</span>
                  </p>
                  {(book.edition || book.publishedDate) && (
                    <p className="text-[11px] text-gray-500 mt-0.5 flex items-center space-x-1">
                      {book.edition && (
                        <span className="font-semibold text-[#800020] flex items-center mr-1">
                          <Layers className="w-3 h-3 inline mr-0.5" />
                          {book.edition}
                        </span>
                      )}
                      {book.publishedDate && <span>({book.publishedDate})</span>}
                    </p>
                  )}
                </div>

                  {/* Rating display / inline rating */}
                  <div className="flex items-center justify-between py-1 px-2 bg-amber-50/50 rounded-lg border border-amber-100">
                    <StarRating
                      rating={book.rating || 0}
                      onRatingChange={(newRating) => onUpdateBook({ ...book, rating: newRating })}
                      size="sm"
                    />
                    <span className="text-[10px] font-bold text-amber-900">
                      {book.rating ? `${book.rating}/5` : '—'}
                    </span>
                  </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-1">
                  {book.categories.slice(0, 2).map((cat, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600"
                    >
                      <Tag className="w-2.5 h-2.5 mr-1 text-[#800020]" />
                      {cat}
                    </span>
                  ))}
                  {book.categories.length > 2 && (
                    <span className="text-[10px] text-gray-400 self-center">
                      +{book.categories.length - 2}
                    </span>
                  )}
                </div>

                {/* Borrow Info if borrowed */}
                {!book.isAvailable && book.borrowedTo && (
                  <div className="text-[11px] bg-rose-50 p-2 rounded text-[#800020] border border-rose-100">
                    Vypůjčil/a: <strong>{book.borrowedTo}</strong>
                  </div>
                )}

                {/* Bottom Card Actions */}
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedBook(book)}
                    className="text-xs font-semibold text-gray-700 hover:text-[#800020] flex items-center space-x-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Detail</span>
                  </button>

                  <button
                    onClick={() => {
                      if (confirm(`Opravdu chcete smazat knihu "${book.title}"?`)) {
                        onDeleteBook(book.id);
                      }
                    }}
                    className="text-gray-400 hover:text-red-600 p-1 rounded transition cursor-pointer"
                    title="Smazat"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-700">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase tracking-wider font-bold">
                <tr>
                  <th className="py-3 px-4">Kniha / Název</th>
                  <th className="py-3 px-4">Autor</th>
                  <th className="py-3 px-4">Hodnocení</th>
                  <th className="py-3 px-4">Žánr</th>
                  <th className="py-3 px-4">ISBN</th>
                  <th className="py-3 px-4">Stav dostupnosti</th>
                  <th className="py-3 px-4 text-right">Akce</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredBooks.map(book => (
                  <tr key={book.id} className="hover:bg-gray-50/80 transition">
                    <td className="py-3 px-4 font-semibold text-gray-900">
                      <div className="flex items-center space-x-3">
                        <BookCover
                          coverUrl={book.coverUrl}
                          title={book.title}
                          authors={book.authors}
                          categories={book.categories}
                          className="w-9 h-12 flex-shrink-0 rounded"
                          size="sm"
                        />
                        <div>
                          <span
                            onClick={() => setSelectedBook(book)}
                            className="hover:text-[#800020] cursor-pointer block line-clamp-1"
                          >
                            {book.title}
                          </span>
                          <span className="text-[10px] text-gray-400 font-normal">
                            {book.edition ? <strong className="text-[#800020] mr-1">[{book.edition}]</strong> : ''}
                            {book.publisher && `${book.publisher} `}
                            {book.publishedDate && `(${book.publishedDate})`}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-medium text-gray-800">
                      {book.authors.join(', ') || 'Neznámý'}
                    </td>

                    <td className="py-3 px-4">
                      <StarRating
                        rating={book.rating || 0}
                        onRatingChange={(newRating) => onUpdateBook({ ...book, rating: newRating })}
                        size="sm"
                      />
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1">
                        {book.categories.map((c, i) => (
                          <span key={i} className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-[10px]">
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono text-gray-500">
                      {book.isbn || '—'}
                    </td>

                    <td className="py-3 px-4">
                      {book.isAvailable ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Dostupná
                        </span>
                      ) : (
                        <div>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-[#800020] border border-rose-200">
                            <XCircle className="w-3 h-3 mr-1" />
                            Vypůjčená
                          </span>
                          {book.borrowedTo && (
                            <span className="block text-[10px] text-gray-500 mt-0.5">
                              {book.borrowedTo}
                            </span>
                          )}
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => setSelectedBook(book)}
                          className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded text-xs font-semibold cursor-pointer"
                        >
                          Detail
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Opravdu chcete smazat knihu "${book.title}"?`)) {
                              onDeleteBook(book.id);
                            }
                          }}
                          className="p-1 text-gray-400 hover:text-red-600 rounded transition cursor-pointer"
                          title="Smazat"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail & Edit Modal */}
      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          allBooks={books}
          onClose={() => setSelectedBook(null)}
          onSelectBook={(b) => setSelectedBook(b)}
          onUpdate={(updated) => {
            onUpdateBook(updated);
            setSelectedBook(updated);
          }}
          onDelete={(id) => {
            onDeleteBook(id);
            setSelectedBook(null);
          }}
        />
      )}
    </div>
  );
};
