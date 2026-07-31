"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { Plus, Library, BookMarked, CheckCircle2, BookOpenCheck } from "lucide-react";
import { api } from "@/lib/api";
import Navbar from "@/components/Navbar";
import StatsCard from "@/components/StatsCard";
import FilterBar from "@/components/FilterBar";
import BookCard from "@/components/BookCard";
import BookModal from "@/components/BookModal";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [status, setStatus] = useState("");
  const [tag, setTag] = useState("");
  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { user } = await api.me();
        setUser(user);
        await loadBooks();
      } catch (err) {
        toast.error("Session expire ho gaya, dobara login karo");
      } finally {
        setLoading(false);
      }
    })();
    
  }, []);

  async function loadBooks() {
    const { books } = await api.getBooks();
    setBooks(books);
  }

  const allTags = useMemo(() => {
    const set = new Set();
    books.forEach((b) => b.tags?.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [books]);

  // console.log(allTags);
  

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      if (status && b.status !== status) return false;
      if (tag && !b.tags?.includes(tag)) return false;
      if (search) {
        const q = search.toLowerCase();
        if (
          !b.title.toLowerCase().includes(q) &&
          !b.author.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [books, status, tag, search]);

  const stats = useMemo(() => {
    return {
      total: books.length,
      wantToRead: books.filter((b) => b.status === "want-to-read").length,
      reading: books.filter((b) => b.status === "reading").length,
      completed: books.filter((b) => b.status === "completed").length,
    };
  }, [books]);

  function openAddModal() {
    setEditingBook(null);
    setModalOpen(true);
  }

  function openEditModal(book) {
    setEditingBook(book);
    setModalOpen(true);
  }

  async function handleModalSubmit(payload) {
    try {
      if (editingBook) {
        const { book } = await api.updateBook(editingBook._id, payload);
        setBooks((prev) => prev.map((b) => (b._id === book._id ? book : b)));
        toast.success("Book update ho gayi");
      } else {
        const { book } = await api.createBook(payload);
        setBooks((prev) => [book, ...prev]);
        toast.success("Book add ho gayi 📚");
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleStatusChange(book, newStatus) {
    const prevBooks = books;
    setBooks((prev) =>
      prev.map((b) => (b._id === book._id ? { ...b, status: newStatus } : b))
    );
    try {
      await api.updateBook(book._id, { status: newStatus });
    } catch (err) {
      setBooks(prevBooks);
      toast.error(err.message);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.deleteBook(deleteTarget._id);
      setBooks((prev) => prev.filter((b) => b._id !== deleteTarget._id));
      toast.success("Book delete ho gayi");
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar userName={user?.name} />

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-bold text-2xl">Dashboard</h1>
            <p className="text-sm text-slate-400 mt-1">
              Dashboard overview
            </p>
          </div>
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-accent hover:bg-accent/90 transition-all hover:scale-[1.03] px-4 py-2.5 rounded-xl font-medium text-sm shadow-glow"
          >
            <Plus className="w-4 h-4" />
            Book Add Karo
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <StatsCard
            icon={<Library className="w-5 h-5 text-accent" />}
            label="Total Books"
            value={stats.total}
            accentClass="bg-accent/15"
            delay={0}
          />
          <StatsCard
            icon={<BookMarked className="w-5 h-5 text-slate-300" />}
            label="Want to Read"
            value={stats.wantToRead}
            accentClass="bg-slate-500/15"
            delay={0.05}
          />
          <StatsCard
            icon={<BookOpenCheck className="w-5 h-5 text-accent2" />}
            label="Reading"
            value={stats.reading}
            accentClass="bg-accent2/15"
            delay={0.1}
          />
          <StatsCard
            icon={<CheckCircle2 className="w-5 h-5 text-emerald-400" />}
            label="Completed"
            value={stats.completed}
            accentClass="bg-emerald-500/15"
            delay={0.15}
          />
        </div>

        <div className="mb-6">
          <FilterBar
            status={status}
            setStatus={setStatus}
            tag={tag}
            setTag={setTag}
            allTags={allTags}
            search={search}
            setSearch={setSearch}
          />
        </div>

        {filteredBooks.length === 0 ? (
          <EmptyState hasBooks={books.length > 0} onAdd={openAddModal} />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book._id}
                  book={book}
                  onEdit={openEditModal}
                  onDelete={setDeleteTarget}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <BookModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleModalSubmit}
        initialBook={editingBook}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Book delete karni hai?"
        description={`"${deleteTarget?.title}" hamesha ke liye delete ho jayegi. Ye action wapas nahi ho sakta.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}

function EmptyState({ hasBooks, onAdd }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 glass border border-dashed border-border rounded-2xl">
      <div className="text-4xl mb-4">{hasBooks ? "🔍" : "📚"}</div>
      <h3 className="font-display font-semibold text-lg mb-1">
        {hasBooks ? "Koi book nahi mili" : "Shelf abhi khaali hai"}
      </h3>
      <p className="text-sm text-slate-400 mb-6 max-w-sm">
        {hasBooks
          ? "Filters change karke try karo, ya naya search karo."
          : "Apni pehli kitaab add karke shuru karo."}
      </p>
      {!hasBooks && (
        <button
          onClick={onAdd}
          className="flex items-center gap-2 bg-accent hover:bg-accent/90 transition-all hover:scale-[1.03] px-4 py-2.5 rounded-xl font-medium text-sm shadow-glow"
        >
          <Plus className="w-4 h-4" />
          Pehli Book Add Karo
        </button>
      )}
    </div>
  );
}
