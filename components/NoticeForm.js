import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function NoticeForm({ initialValues = {}, onSubmit, submitButtonText = "Save Notice" }) {
  const [title, setTitle] = useState(initialValues.title || '');
  const [body, setBody] = useState(initialValues.body || '');
  const [category, setCategory] = useState(initialValues.category || 'General');
  const [priority, setPriority] = useState(initialValues.priority || 'Normal');
  const [imageUrl, setImageUrl] = useState(initialValues.imageUrl || '');

  const getFormattedDate = (dateVal) => {
    if (!dateVal) return '';
    try {
      const d = new Date(dateVal);
      if (isNaN(d.getTime())) return '';
      return d.toISOString().split('T')[0];
    } catch {
      return '';
    }
  };

  const [publishDate, setPublishDate] = useState(getFormattedDate(initialValues.publishDate));

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageError, setImageError] = useState('');
  const [clientErrors, setClientErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const validateForm = () => {
    const errors = {};
    if (!title.trim()) {
      errors.title = 'Title is required';
    } else if (title.trim().length > 150) {
      errors.title = 'Title must be 150 characters or less';
    }

    if (!body.trim()) {
      errors.body = 'Body is required';
    }

    if (!category) {
      errors.category = 'Category is required';
    }

    if (!priority) {
      errors.priority = 'Priority is required';
    }

    if (!publishDate) {
      errors.publishDate = 'Publish date is required';
    } else {
      const d = new Date(publishDate);
      if (isNaN(d.getTime())) {
        errors.publishDate = 'Must be a valid date';
      }
    }

    setClientErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    setImageError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        setImageUrl(data.url);
      } else {
        setImageError(data.error || 'Failed to upload image.');
      }
    } catch (err) {
      console.error('Upload error:', err);
      setImageError('Network error uploading image.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleRemoveImage = () => {
    setImageUrl('');
    const fileInput = document.getElementById('notice-image-input');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit({
        title: title.trim(),
        body: body.trim(),
        category,
        priority,
        publishDate: new Date(publishDate).toISOString(),
        imageUrl: imageUrl || null,
      });
    } catch (err) {
      console.error('Submit error:', err);
      setSubmitError(err.message || 'An unexpected error occurred.');
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">

      {submitError && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm font-medium">
          {submitError}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="notice-title" className="text-sm font-semibold text-slate-700">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="notice-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all ${clientErrors.title ? 'border-red-400 bg-red-50/10' : 'border-slate-200'
            }`}
          placeholder="Enter notice title"
          maxLength={155}
        />
        {clientErrors.title && (
          <p className="text-xs text-red-500 mt-1">{clientErrors.title}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="notice-body" className="text-sm font-semibold text-slate-700">
          Body <span className="text-red-500">*</span>
        </label>
        <textarea
          id="notice-body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
          className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-y ${clientErrors.body ? 'border-red-400 bg-red-50/10' : 'border-slate-200'
            }`}
          placeholder="Write the full content of the notice here..."
        />
        {clientErrors.body && (
          <p className="text-xs text-red-500 mt-1">{clientErrors.body}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="notice-category" className="text-sm font-semibold text-slate-700">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            id="notice-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer"
          >
            <option value="General">General</option>
            <option value="Exam">Exam</option>
            <option value="Event">Event</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="notice-priority" className="text-sm font-semibold text-slate-700">
            Priority <span className="text-red-500">*</span>
          </label>
          <select
            id="notice-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer"
          >
            <option value="Normal">Normal</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="notice-publish-date" className="text-sm font-semibold text-slate-700">
          Publish Date <span className="text-red-500">*</span>
        </label>
        <input
          id="notice-publish-date"
          type="date"
          value={publishDate}
          onChange={(e) => setPublishDate(e.target.value)}
          className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer ${clientErrors.publishDate ? 'border-red-400 bg-red-50/10' : 'border-slate-200'
            }`}
        />
        {clientErrors.publishDate && (
          <p className="text-xs text-red-500 mt-1">{clientErrors.publishDate}</p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-slate-700">
          Image (Optional)
        </label>

        {imageUrl ? (
          <div className="relative group/img rounded-xl border border-slate-100 overflow-hidden w-full max-w-sm aspect-video bg-slate-50">
            <img
              src={imageUrl}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover/img:opacity-100 flex items-center justify-center transition-opacity duration-200">
              <button
                type="button"
                onClick={handleRemoveImage}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors cursor-pointer"
              >
                Remove Image
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="notice-image-input"
              className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100/50 transition-all ${imageError ? 'border-red-300' : 'border-slate-250'
                }`}
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
                {uploadingImage ? (
                  <>
                    <svg className="animate-spin h-8 w-8 text-indigo-500 mb-2" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <p className="text-sm font-medium text-slate-500">Uploading image...</p>
                  </>
                ) : (
                  <>
                    <svg className="w-8 h-8 text-slate-400 mb-2" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    <p className="text-sm text-slate-500 font-semibold">Click to upload image</p>
                    <p className="text-xs text-slate-400 mt-1">PNG, JPG, JPEG up to 10MB</p>
                  </>
                )}
              </div>
              <input
                id="notice-image-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                disabled={uploadingImage}
                className="hidden"
              />
            </label>
          </div>
        )}

        {imageError && (
          <p className="text-xs text-red-500 mt-1">{imageError}</p>
        )}
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-slate-100 justify-end">
        <Link
          href="/"
          className="px-5 py-2.5 text-sm font-bold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 hover:scale-[1.02] active:scale-[0.98] rounded-xl transition-all duration-200 cursor-pointer"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isSubmitting || uploadingImage}
          className={`px-6 py-2.5 text-sm font-bold text-white hover:scale-[1.02] active:scale-[0.98] disabled:scale-100 disabled:bg-slate-400 disabled:cursor-not-allowed rounded-xl shadow-md transition-all duration-250 cursor-pointer ${submitButtonText.toLowerCase().includes('update')
              ? 'bg-gradient-to-r from-indigo-650 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-indigo-100 hover:shadow-lg hover:shadow-indigo-200/50'
              : 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-teal-100 hover:shadow-lg hover:shadow-teal-200/50'
            }`}
        >
          {isSubmitting ? 'Saving...' : submitButtonText}
        </button>
      </div>

    </form>
  );
}
