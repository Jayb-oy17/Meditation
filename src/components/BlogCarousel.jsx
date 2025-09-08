// components/BlogCarousel.jsx
import React, { useEffect, useState } from "react";

const BlogCarousel = ({ darkMode }) => {
  const [currentPost, setCurrentPost] = useState(1);

  const blogPosts = [
    {
      title:
        "In a world that's always on, finding silence is rare—and sacred. Meditation isn’t about escaping life, it’s about tuning in. Every breath is an invitation to return to yourself. It’s in the stillness that you’ll hear what the noise of the world drowns out: your own truth, your calm, your strength.This is your space to reconnect—with your breath, your thoughts, and your soul.",
      time: "25:00 C",
      date: "22 January 2025",
    },
    {
      title:
        "You recharge your phone every night—why not your mind? Constant stress, overthinking, and digital overload wear us down. Meditation is your mental reset. A daily ritual of slowing down, so you can move forward with clarity and purpose.It’s not about having no thoughts. It’s about choosing which ones deserve your attention.",
      time: "15:00 C",
      date: "21 January 2025",
    },
    {
      title:
        "Life isn’t lived in the past or future—it’s only ever happening now. But most of us are too distracted to notice. Through meditation, you awaken to the richness of the present. The breath becomes your anchor. The moment becomes your home.Start living—not just existing.",
      time: "18:00 C",
      date: "20 January 2025",
    },
    {
      title:
        "Stillness is not weakness. In fact, it takes strength to slow down in a fast-paced world. Meditation is where inner power is cultivated. Each session is a return to your center, a place where stress softens and resilience rises.When the outside world feels chaotic, your calm becomes your power.",
      time: "28:00 C",
      date: "19 January 2025",
    },
    {
      title:
        "You don’t need to meditate for hours or sit on a mountain top. You just need to begin—one breath at a time. Over time, the benefits ripple outward: better focus, deeper sleep, less anxiety, more gratitude.Transformation doesn’t happen in a day. But it begins today.",
      time: "15:00 C",
      date: "18 January 2025",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPost((prev) => (prev + 1) % blogPosts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [blogPosts.length]);

  const nextPost = () => {
    setCurrentPost((prev) => (prev + 1) % blogPosts.length);
  };

  const prevPost = () => {
    setCurrentPost((prev) => (prev - 1 + blogPosts.length) % blogPosts.length);
  };

  return (
    <div
      className={`p-3 rounded-lg text-center ${
        darkMode ? "bg-black bg-opacity-10" : "bg-black bg-opacity-20"
      } backdrop-blur-md mt-6`}
    >
      <h3 className="text-xl font-semibold mb-4">Newest post</h3>

      <div className="flex items-center justify-between">
        <button
          className="bg-white text-black bg-opacity-30 rounded-full w-8 h-8 flex items-center justify-center text-3xl"
          onClick={prevPost}
        >
          ‹
        </button>

        <div className="flex-1 mx-4 text-center">
          <p className="mb-2">{blogPosts[currentPost].title}</p>
          <div className="flex justify-center flex-wrap text-center space-x-4 text-sm opacity-80">
            <span>{blogPosts[currentPost].time}</span>
            <span>{blogPosts[currentPost].date}</span>
          </div>
        </div>

        <button
          className="bg-white text-black bg-opacity-30 rounded-full w-8 h-8 flex items-center justify-center text-3xl"
          onClick={nextPost}
        >
          ›
        </button>
      </div>

      <div className="flex justify-center space-x-2 mt-4">
        {blogPosts.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === currentPost ? "bg-black" : "bg-black bg-opacity-30"
            }`}
            onClick={() => setCurrentPost(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default BlogCarousel;
