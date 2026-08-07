import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Image as ImageIcon, 
  Heart, 
  MessageSquare, 
  X, 
  User, 
  Clock, 
  Send,
  Film,
  Play,
  Trash2
} from 'lucide-react';
import { UserProfile, GalleryPhoto } from '../types';
import { parseMediaUrl } from '../utils/media';

interface MediaGalleryProps {
  currentUser: UserProfile;
}

export default function MediaGallery({ currentUser }: MediaGalleryProps) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<string>('All');

  // Selected Photo for Lightbox Modal
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [newCommentText, setNewCommentText] = useState('');
  const [commentSubmitting, setCommentSubmitting] = useState(false);

  const fetchPhotos = async () => {
    try {
      const response = await fetch('/api/gallery');
      if (response.ok) {
        const data = await response.json();
        setPhotos(data.photos || []);
      } else {
        setError('Failed to fetch gallery images.');
      }
    } catch (err) {
      console.error('Error fetching gallery:', err);
      setError('Connection error while loading gallery.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleLike = async (photoId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      const response = await fetch(`/api/gallery/${photoId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: currentUser.email }),
      });

      if (response.ok) {
        const data = await response.json();
        // Update both photos state and active selectedPhoto in lightbox if open
        setPhotos(prev => prev.map(p => p.id === photoId ? data.photo : p));
        if (selectedPhoto && selectedPhoto.id === photoId) {
          setSelectedPhoto(data.photo);
        }
      }
    } catch (err) {
      console.error('Error toggling like:', err);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPhoto || !newCommentText.trim()) return;

    setCommentSubmitting(true);
    try {
      const response = await fetch(`/api/gallery/${selectedPhoto.id}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: currentUser.email,
          text: newCommentText
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Update list and modal
        setPhotos(prev => prev.map(p => p.id === selectedPhoto.id ? data.photo : p));
        setSelectedPhoto(data.photo);
        setNewCommentText('');
      }
    } catch (err) {
      console.error('Error posting comment:', err);
    } finally {
      setCommentSubmitting(false);
    }
  };

  const handleDeletePhoto = async (photoId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    try {
      const response = await fetch(`/api/gallery/${photoId}`, {
        method: 'DELETE',
        headers: { 
          'Content-Type': 'application/json',
          'x-admin-role': currentUser.role === 'admin' ? 'admin' : '',
          'x-user-email': currentUser.email
        }
      });

      if (response.ok) {
        setPhotos(prev => prev.filter(p => p.id !== photoId));
        if (selectedPhoto && selectedPhoto.id === photoId) {
          setSelectedPhoto(null);
        }
      } else {
        const data = await response.json().catch(() => ({}));
        console.warn(data.error || "Failed to delete media post.");
      }
    } catch (err) {
      console.error('Error deleting photo:', err);
    }
  };

  const filteredPhotos = photos.filter(photo => {
    if (filter === 'All') return true;
    return photo.tag === filter;
  });

  const categories = ['All', 'Cultural Events', 'Sports & Athletics', 'School Heritage', 'Alumni Gathering'];

  // Lightbox Media URL parser
  const parsedModal = selectedPhoto ? parseMediaUrl(selectedPhoto.url, selectedPhoto.mediaType) : null;

  return (
    <div className="space-y-8" id="media-gallery-component">
      
      {/* 1. Header Segment */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#0D5230]/30 pb-5">
        <div className="space-y-1">
          <h2 className="text-2xl font-serif font-black text-[#0D5230] uppercase tracking-tight flex items-center gap-2">
            <Camera className="h-6 w-6" />
            <span>Nostalgic Media Gallery</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-sans">
            Explore and cherish real-life snapshots of Taki House sports, cultural events, campus life, and reunions.
          </p>
        </div>
      </div>

      {/* 2. Category Select Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 font-sans" id="gallery-filters">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              filter === cat
                ? 'bg-[#0D5230] text-white shadow-[2px_2px_0px_0px_rgba(13,82,48,0.2)]'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0D5230] hover:text-[#0D5230]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs font-sans">
          {error}
        </div>
      )}

      {/* 3. Beautiful Media Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center p-12 bg-white border border-slate-200 min-h-[250px]">
          <div className="h-7 w-7 border-2 border-[#0D5230] border-t-transparent rounded-full animate-spin mb-2" />
          <p className="text-xs font-mono uppercase text-slate-500 tracking-wider">Unrolling School Film...</p>
        </div>
      ) : filteredPhotos.length === 0 ? (
        <div className="text-center py-12 bg-white border-2 border-[#0D5230]/20 font-sans">
          <ImageIcon className="h-10 w-10 text-slate-400 mx-auto mb-3" />
          <p className="text-sm font-serif italic text-slate-600">No photos published in the "{filter}" album yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-photos-grid">
          {filteredPhotos.map((photo, index) => {
            const hasLiked = photo.likes.includes(currentUser.email.toLowerCase().trim());
            const parsed = parseMediaUrl(photo.url, photo.mediaType);
            
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                onClick={() => setSelectedPhoto(photo)}
                className="bg-white border-2 border-slate-200 hover:border-[#0D5230] cursor-pointer transition-all flex flex-col group shadow-sm hover:shadow-[4px_4px_12px_rgba(13,82,48,0.08)]"
              >
                {/* Photo/Video Media Wrapper */}
                <div className="relative h-48 overflow-hidden bg-slate-900 flex items-center justify-center">
                  {parsed.mediaType === 'video' ? (
                    parsed.isEmbed ? (
                      <div className="relative w-full h-full bg-slate-950 flex items-center justify-center">
                        <iframe
                          src={parsed.displayUrl}
                          className="w-full h-full border-0 pointer-events-none opacity-80"
                          title={photo.title}
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                          <div className="p-3 bg-[#0D5230] text-white rounded-full shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="h-6 w-6 fill-white ml-0.5" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full h-full bg-slate-950 flex items-center justify-center">
                        <video src={parsed.displayUrl} className="w-full h-full object-cover opacity-80" muted />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                          <div className="p-3 bg-[#0D5230] text-white rounded-full shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="h-6 w-6 fill-white ml-0.5" />
                          </div>
                        </div>
                      </div>
                    )
                  ) : (
                    <img
                      src={parsed.displayUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600";
                      }}
                    />
                  )}
                  <span className="absolute bottom-3 left-3 bg-[#0D5230] text-[9px] text-white font-sans font-bold px-2 py-0.5 uppercase tracking-wider z-10 flex items-center gap-1">
                    {parsed.mediaType === 'video' && <Film className="h-3 w-3 inline" />}
                    <span>{photo.tag}</span>
                  </span>
                  {(currentUser.role === 'admin' || photo.uploadedBy?.email?.toLowerCase() === currentUser.email.toLowerCase()) && (
                    <button
                      onClick={(e) => handleDeletePhoto(photo.id, e)}
                      className="absolute top-2 right-2 p-1.5 bg-red-600/90 hover:bg-red-700 text-white rounded z-20 shadow transition-transform hover:scale-105 cursor-pointer"
                      title="Delete media post"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Card Details */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-serif font-black text-sm text-[#1A1A1A] group-hover:text-[#0D5230] transition-colors leading-tight">
                      {photo.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-sans line-clamp-2 leading-relaxed">
                      {photo.description || "Nostalgic snapshot of school activities."}
                    </p>
                  </div>

                  {/* Card Interactions and Info */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] font-sans text-slate-500">
                    <div className="flex items-center gap-1 font-bold">
                      <User className="h-3.5 w-3.5 text-slate-400" />
                      <span className="truncate max-w-[100px]">{photo.uploadedBy.name}</span>
                      <span className="text-slate-400">('{photo.uploadedBy.batchYear.toString().slice(-2)})</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => handleLike(photo.id, e)}
                        className={`flex items-center gap-1 cursor-pointer transition-colors hover:text-red-500 font-bold ${
                          hasLiked ? 'text-red-500' : 'text-slate-400'
                        }`}
                        title={hasLiked ? "Unlike photo" : "Like photo"}
                      >
                        <Heart className={`h-3.5 w-3.5 ${hasLiked ? 'fill-red-500' : ''}`} />
                        <span>{photo.likes.length}</span>
                      </button>

                      <div className="flex items-center gap-1 font-bold text-slate-400">
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>{photo.comments.length}</span>
                      </div>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      )}

      {/* 5. Immersive Lightbox Modal with Likes and Comments */}
      <AnimatePresence>
        {selectedPhoto && parsedModal && (
          <div 
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedPhoto(null)}
          >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white w-full max-w-4xl max-h-[90vh] md:max-h-[85vh] rounded-none border-2 border-slate-800 shadow-2xl overflow-hidden flex flex-col md:flex-row font-serif"
              >
                
                {/* Left Side: Massive Image/Video View */}
                <div className="md:w-3/5 bg-slate-950 flex flex-col justify-between relative min-h-[300px] md:min-h-0">
                  
                  {/* Photo Tag Badge */}
                  <span className="absolute top-4 left-4 bg-[#0D5230] text-[9px] text-white font-sans font-bold px-2 py-0.5 uppercase tracking-wider z-10 flex items-center gap-1">
                    {parsedModal.mediaType === 'video' && <Film className="h-3 w-3" />}
                    <span>{selectedPhoto.tag}</span>
                  </span>

                  <div className="flex-1 flex items-center justify-center overflow-hidden bg-black/30">
                    {parsedModal.mediaType === 'video' ? (
                      parsedModal.isEmbed ? (
                        <iframe
                          src={parsedModal.displayUrl}
                          className="w-full h-[320px] md:h-[480px] border-0"
                          title={selectedPhoto.title}
                          allow="autoplay; encrypted-media; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video
                          src={parsedModal.displayUrl}
                          controls
                          className="max-h-[50vh] md:max-h-[80vh] w-full object-contain bg-black"
                        />
                      )
                    ) : (
                      <img
                        src={parsedModal.displayUrl}
                        alt={selectedPhoto.title}
                        className="max-h-[50vh] md:max-h-[80vh] w-full object-contain"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600";
                        }}
                      />
                    )}
                  </div>

                  {/* Image overlay description block */}
                  <div className="bg-black/75 p-4 border-t border-white/10 text-white space-y-1 text-left">
                    <h3 className="font-bold text-base tracking-tight">{selectedPhoto.title}</h3>
                    {selectedPhoto.description && (
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">{selectedPhoto.description}</p>
                    )}
                  </div>
                </div>

              {/* Right Side: Comments and Interactions Ledger */}
              <div className="md:w-2/5 flex flex-col justify-between bg-slate-50 border-t md:border-t-0 md:border-l border-slate-200 max-h-[50vh] md:max-h-full">
                
                {/* Header segment */}
                <div className="p-4 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
                  <div className="text-left font-sans text-xs">
                    <span className="text-[9px] font-bold text-slate-500 uppercase block tracking-wider">Shared By Ex-Student</span>
                    <span className="font-serif font-black text-slate-950 text-sm block leading-tight">{selectedPhoto.uploadedBy.name}</span>
                    <span className="text-slate-600 block text-[10px] mt-0.5">Batch of {selectedPhoto.uploadedBy.batchYear} • {new Date(selectedPhoto.uploadedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {(currentUser.role === 'admin' || selectedPhoto.uploadedBy?.email?.toLowerCase() === currentUser.email.toLowerCase()) && (
                      <button
                        onClick={(e) => handleDeletePhoto(selectedPhoto.id, e)}
                        className="p-1.5 hover:bg-red-50 text-red-600 border border-red-200 rounded-none transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-bold"
                        title="Delete Post"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Delete</span>
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedPhoto(null)}
                      className="p-1.5 hover:bg-slate-100 border border-slate-200 rounded-none text-slate-500 hover:text-slate-950 transition-colors cursor-pointer"
                      title="Close Overlay"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Comment Scroll View */}
                <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[250px] md:max-h-none text-left">
                  
                  {/* Photo details inside sidebar */}
                  <div className="pb-3 border-b border-dashed border-slate-200 flex items-center justify-between text-xs font-sans">
                    <span className="font-bold text-slate-600">Alumni Activity Ledger</span>
                    
                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleLike(selectedPhoto.id)}
                        className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] border font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          selectedPhoto.likes.includes(currentUser.email.toLowerCase().trim())
                            ? 'bg-red-50 border-red-200 text-red-600'
                            : 'bg-white border-slate-200 text-slate-500 hover:border-red-400 hover:text-red-500'
                        }`}
                      >
                        <Heart className={`h-3 w-3 ${selectedPhoto.likes.includes(currentUser.email.toLowerCase().trim()) ? 'fill-red-600' : ''}`} />
                        <span>{selectedPhoto.likes.length} Likes</span>
                      </button>
                    </div>
                  </div>

                  {selectedPhoto.comments.length === 0 ? (
                    <div className="text-center py-10 font-sans">
                      <MessageSquare className="h-7 w-7 text-slate-300 mx-auto mb-1.5" />
                      <p className="text-xs italic text-slate-500">No memories written here yet.</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Be the first to leave a comment below!</p>
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {selectedPhoto.comments.map(c => (
                        <div key={c.id} className="text-xs border-b border-slate-100 pb-2.5 last:border-0 last:pb-0">
                          <div className="flex items-center justify-between font-sans text-[10px] text-slate-500 mb-1">
                            <span className="font-bold text-[#0D5230]">{c.authorName} <span className="font-normal text-slate-400">('{c.authorBatch.toString().slice(-2)})</span></span>
                            <span className="font-mono">{new Date(c.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                          </div>
                          <p className="text-slate-800 font-sans leading-relaxed">{c.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                </div>

                {/* Comment Submission Form */}
                <form 
                  onSubmit={handleCommentSubmit}
                  className="p-3 bg-white border-t border-slate-200 flex gap-2 shrink-0 font-sans"
                >
                  <input
                    type="text"
                    required
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="Write a comment / old memory..."
                    className="flex-1 px-3 py-2 border-2 border-slate-200 focus:border-[#0D5230] focus:outline-none text-xs"
                  />
                  <button
                    type="submit"
                    disabled={commentSubmitting || !newCommentText.trim()}
                    className="px-3.5 py-2 bg-[#0D5230] text-white hover:bg-[#0A4025] flex items-center justify-center transition-all cursor-pointer disabled:opacity-40"
                    title="Send Comment"
                  >
                    {commentSubmitting ? (
                      <div className="h-3 w-3 border border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="h-3.5 w-3.5" />
                    )}
                  </button>
                </form>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
