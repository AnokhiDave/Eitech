

import React, { useState, useRef } from "react";

export default function TestimonialForm({ onAddTestimonial, onClose}) {
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(false);

  // Ref for file input
  const fileInputRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("designation", designation);
      formData.append("message", message);
      formData.append("rating", rating);
      if (avatar) formData.append("avatar", avatar);

      const res = await fetch("http://localhost:5000/api/testimonials", {
        method: "POST",
        body: formData
      });
      const data = await res.json();

      if (data.success) {
        // Add new testimonial to parent state
        onAddTestimonial(data.testimonial);

        // Reset form
        setName("");
        setDesignation("");
        setMessage("");
        setRating(5);
        setAvatar(null);
        fileInputRef.current.value = null;  // <-- use ref to clear file input

        // Close modal
        if (onClose) onClose();  // <-- this will close the popup
      } else {
        alert(data.message || "Failed to submit testimonial");
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting testimonial");
    } finally {
      setLoading(false);
    }
  };



  return (
    <form className="testimonial-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Designation / Company"
        value={designation}
        onChange={(e) => setDesignation(e.target.value)}
        required
      />
      <textarea
        placeholder="Your Testimonial"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Rating (1-5)"
        value={rating}
        min={1}
        max={5}
        onChange={(e) => setRating(e.target.value)}
        required
      />
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}       // use the ref here
        onChange={(e) => setAvatar(e.target.files[0])}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Testimonial"}
      </button>

      <style>{`
        .testimonial-form { display: flex; flex-direction: column; gap: 10px; max-width: 400px; margin: 0 auto; }
        .testimonial-form input, .testimonial-form textarea { padding: 10px; border-radius: 6px; border: 1px solid #ccc; }
        .testimonial-form button { padding: 12px; background: #5838e9; color: white; border: none; border-radius: 8px; cursor: pointer; }
        .testimonial-form button:hover { background: #4526b0; }
      `}</style>
    </form>
  );
}
