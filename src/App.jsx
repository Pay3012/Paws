import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

function App() {
  const [catUrl, setCatUrl] = useState("https://cataas.com/cat?timestamp=" + Date.now());
  const [swipeCount, setSwipeCount] = useState(0);
  const [likedCats, setLikedCats] = useState([]);
  const [direction, setDirection] = useState(0);

  const loadNewCat = () => {
    setCatUrl("https://cataas.com/cat?timestamp=" + Date.now());
  };

  const handleSwipe = (dir) => {
    if (swipeCount >= 10) return;

    if (dir === 1) {
      setLikedCats((prev) => [...prev, catUrl]);
    }

    setSwipeCount((prev) => prev + 1);
    setDirection(dir);

    if (swipeCount + 1 < 10) {
      setTimeout(() => loadNewCat(), 300); //delay for animation
    }
  };

  if (swipeCount >= 10) {
    return (
      <div className="results">
        <h1>Results</h1>
        <p>You liked {likedCats.length} out of 10 cats 🐱</p>
        <div className="liked-list">
          {likedCats.map((url, i) => (
            <img key={i} src={url} alt={`Liked cat ${i}`} className="liked-cat" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="swipe-container">
      <h2>Swipe left or right depending on if you like the cat!</h2>
      <AnimatePresence>
        <motion.img
          key={catUrl}
          src={catUrl}
          alt="Random cat"
          className="cat-img"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(e, info) => {
            if (info.offset.x > 100) {
              handleSwipe(1); //right
            } else if (info.offset.x < -100) {
              handleSwipe(-1); //left
            }
          }}
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ x: direction === 1 ? 300 : -300, opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      </AnimatePresence>
      <p>⬅️Dislike &nbsp;&nbsp;&nbsp;&nbsp; Like➡️</p>
      <p>({swipeCount}/10)</p>
    </div>
  );
}

export default App;
