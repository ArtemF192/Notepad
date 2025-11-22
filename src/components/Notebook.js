import React, { useState } from 'react';
import './Notebook.css';

const Notebook = () => {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState({ id: null, title: '', text: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleNewNote = () => {
    setCurrentNote({ id: null, title: 'Новая запись', text: '' });
    setIsEditing(true);
  };

  const handleSaveNote = () => {
    if (currentNote.text.trim() === '') {
      alert('Запись не может быть пустой!');
      return;
    }

    if (currentNote.id === null) {
      const newNote = {
        id: Date.now(),
        title: currentNote.text.slice(0, 30) + (currentNote.text.length > 30 ? '...' : ''),
        text: currentNote.text,
        date: new Date().toLocaleString()
      };
      setNotes([...notes, newNote]);
    } else {
      const updatedNotes = notes.map(note =>
        note.id === currentNote.id
          ? {
              ...note,
              title: currentNote.text.slice(0, 30) + (currentNote.text.length > 30 ? '...' : ''),
              text: currentNote.text,
              date: new Date().toLocaleString()
            }
          : note
      );
      setNotes(updatedNotes);
    }

    setCurrentNote({ id: null, title: '', text: '' });
    setIsEditing(false);
  };

  const handleSelectNote = (note) => {
    setCurrentNote({ id: note.id, title: note.title, text: note.text });
    setIsEditing(true);
  };

  const handleDeleteNote = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Вы уверены, что хотите удалить эту запись?')) {
      const filteredNotes = notes.filter(note => note.id !== id);
      setNotes(filteredNotes);
      
      if (currentNote.id === id) {
        setCurrentNote({ id: null, title: '', text: '' });
        setIsEditing(false);
      }
    }
  };

  const handleCancel = () => {
    setCurrentNote({ id: null, title: '', text: '' });
    setIsEditing(false);
  };

  const filteredNotes = notes.filter(note =>
    note.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="notebook">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Мои записи</h2>
          <button className="new-note-btn" onClick={handleNewNote}>
            + Новая запись
          </button>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Поиск записей..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="notes-list">
          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              {searchTerm ? 'Записи не найдены' : 'Записей пока нет'}
            </div>
          ) : (
            filteredNotes.map(note => (
              <div
                key={note.id}
                className={`note-item ${currentNote.id === note.id ? 'active' : ''}`}
                onClick={() => handleSelectNote(note)}
              >
                <div className="note-title">{note.title}</div>
                <div className="note-date">{note.date}</div>
                <button
                  className="delete-btn"
                  onClick={(e) => handleDeleteNote(note.id, e)}
                  title="Удалить запись"
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="main-content">
        {isEditing ? (
          <div className="editor">
            <h3>{currentNote.id ? 'Редактирование записи' : 'Новая запись'}</h3>
            <textarea
              value={currentNote.text}
              onChange={(e) => setCurrentNote({ ...currentNote, text: e.target.value })}
              placeholder="Начните писать здесь..."
              className="note-textarea"
              autoFocus
            />
            <div className="editor-buttons">
              <button onClick={handleSaveNote} className="save-btn">
                Сохранить
              </button>
              <button onClick={handleCancel} className="cancel-btn">
                Отмена
              </button>
            </div>
          </div>
        ) : (
          <div className="welcome-screen">
            <p>Выберите запись слева или создайте новую</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notebook;