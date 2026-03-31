import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable soft input — no hard borders, shadow-based depth.
 * Used outside the main form flow (e.g. any future fields).
 */
const InputField = ({ label, placeholder, value, onChange, type = 'text' }) => {
  const [isFocused, setIsFocused] = useState(false);

  const inputStyle = {
    fontFamily: "'Nunito', sans-serif",
    background: isFocused ? '#ffffff' : 'rgba(255,245,249,0.8)',
    border: 'none',
    outline: 'none',
    boxShadow: isFocused
      ? '0 0 0 2px rgba(244,114,182,0.25), 0 8px 24px rgba(244,114,182,0.12)'
      : '0 2px 12px rgba(244,114,182,0.08)',
    transition: 'all 0.25s ease',
    borderRadius: '1rem',
    padding: '0.75rem 1rem',
    width: '100%',
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#9d174d',
  };

  if (type === 'file') {
    return (
      <div className="space-y-2">
        <label
          className="block text-pink-600 font-bold text-sm"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          {label}
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={e => onChange(e.target.files[0])}
          className="w-full text-pink-500 text-sm font-bold file:mr-3 file:py-2 file:px-5 file:rounded-full file:border-0 file:font-bold file:bg-pink-100 file:text-pink-600 hover:file:bg-pink-200 file:cursor-pointer"
        />
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <motion.label
        className="block text-pink-600 font-bold text-sm select-none"
        animate={isFocused ? { x: [0, 3, 0] } : {}}
        transition={{ duration: 0.25 }}
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        {label}
      </motion.label>

      {type === 'textarea' ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          style={{ ...inputStyle, resize: 'none', minHeight: 100 }}
          className="placeholder-pink-300"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          style={inputStyle}
          className="placeholder-pink-300"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      )}
    </div>
  );
};

export default InputField;
